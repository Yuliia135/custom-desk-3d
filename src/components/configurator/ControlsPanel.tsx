'use client';

import React, { useState } from 'react';
import { useConfiguratorStore } from '@/store/useConfiguratorStore';
import { DeskConfig } from '@/schemas/desk';
import dynamic from 'next/dynamic';

// Checkout UI and its icons load only when the user opens it
const CheckoutModal = dynamic(() => import('./CheckoutModal').then((m) => m.CheckoutModal), { ssr: false });

const MATERIALS: { id: DeskConfig['tabletopMaterial']; label: string; color: string; rateM2: number }[] = [
  { id: 'OAK_NATURAL', label: 'Natural Oak', color: '#c29a6b', rateM2: 180 },
  { id: 'WALNUT_DARK', label: 'Dark Walnut', color: '#4a3324', rateM2: 240 },
  { id: 'ASH_LIGHT', label: 'Light Ash', color: '#dec7a7', rateM2: 160 },
  { id: 'LAMINATE_MATTE_BLACK', label: 'Matte Graphite Black', color: '#1e1e1e', rateM2: 85 },
  { id: 'LAMINATE_WARM_WHITE', label: 'Warm Silk White', color: '#f2eee9', rateM2: 85 },
];

const LEG_STYLES: { id: DeskConfig['legStyle']; label: string; desc: string; cost: number }[] = [
  { id: 'SQUARE_FOUR_LEG', label: 'Classic 4-Leg (Square)', desc: 'Heavy-duty 50×50 mm steel profile', cost: 80 },
  { id: 'ROUND_FOUR_LEG', label: 'Scandinavian Round', desc: 'Minimalist Ø45 mm cylindrical tube', cost: 100 },
  { id: 'DUAL_MOTOR_STANDING', label: 'Standing Desk (Dual-Motor)', desc: 'Smooth electric height adjustment', cost: 280 },
];

const LEG_MATERIALS: { id: DeskConfig['legMaterial']; label: string; color: string }[] = [
  { id: 'STEEL_BLACK', label: 'Matte Black', color: '#171717' },
  { id: 'STEEL_WHITE', label: 'Gloss White', color: '#ececec' },
  { id: 'BRUSHED_CHROME', label: 'Brushed Chrome', color: '#b5b5b5' },
];

const LED_PRESETS = [
  { id: 'OFF', label: 'Off', color: '#333333' },
  { id: '#00f3ff', label: 'Cyan', color: '#00f3ff' },
  { id: '#10b981', label: 'Emerald', color: '#10b981' },
  { id: '#ff007f', label: 'Magenta', color: '#ff007f' },
  { id: '#ffaa00', label: 'Amber', color: '#ffaa00' },
];

const ENV_PRESETS: { id: DeskConfig['envPreset']; label: string }[] = [
  { id: 'city', label: 'Studio Clean' },
  { id: 'apartment', label: 'Warm Loft' },
  { id: 'night', label: 'Cyber Night' },
];

export const ControlsPanel: React.FC = () => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const {
    config,
    chairTucked,
    updateDimension,
    setTabletopMaterial,
    setLegStyle,
    setLegMaterial,
    toggleAddon,
    toggleChairTucked,
    setLedColor,
    setEnvPreset,
    resetDimensions,
  } = useConfiguratorStore();
  const areaM2 = (config.width * config.depth) / 10000;

  const selectedMaterial = MATERIALS.find((m) => m.id === config.tabletopMaterial) || MATERIALS[0];
  const selectedLegStyle = LEG_STYLES.find((s) => s.id === config.legStyle) || LEG_STYLES[0];
  const selectedLegMaterial = LEG_MATERIALS.find((l) => l.id === config.legMaterial) || LEG_MATERIALS[0];

  const baseFee = 150;
  const tabletopCost = Math.round(areaM2 * selectedMaterial.rateM2);
  const frameCost = selectedLegStyle.cost + (config.legMaterial === 'STEEL_WHITE' ? 15 : config.legMaterial === 'BRUSHED_CHROME' ? 45 : 0);
  let addonsCost = 0;
  if (config.cableManagement) addonsCost += 35;
  if (config.wirelessCharger) addonsCost += 45;
  if (config.ledColor !== 'OFF') addonsCost += 40;

  const totalAmount = baseFee + tabletopCost + frameCost + addonsCost;

  return (
    <div className="flex flex-col bg-neutral-900 border-t border-neutral-800 text-neutral-100 p-5 lg:h-full lg:overflow-y-auto lg:border-t-0 lg:border-l">
      <div className="space-y-6 flex-1">
        {/* Environment Lighting */}
        <section className="space-y-2">
          <h2 id="env-heading" className="text-xs font-bold uppercase tracking-wider text-neutral-400">Studio Environment</h2>
          <div role="group" aria-labelledby="env-heading" className="grid grid-cols-3 gap-2">
            {ENV_PRESETS.map((env) => (
              <button
                key={env.id}
                type="button"
                aria-pressed={config.envPreset === env.id}
                onClick={() => setEnvPreset(env.id)}
                className={`p-2 rounded-xl border text-center transition text-xs ${
                  config.envPreset === env.id
                    ? 'border-emerald-500 bg-emerald-950/30 text-white font-semibold'
                    : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                {env.label}
              </button>
            ))}
          </div>
        </section>

        {/* Sit / Stand Presets */}
        <section className="space-y-2">
          <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-neutral-400">
            <h2 id="height-heading">Quick Height Presets</h2>
            <span className="font-mono text-emerald-400 font-semibold">{config.height} cm</span>
          </div>
          <div role="group" aria-labelledby="height-heading" className="grid grid-cols-2 gap-2">
            <button
              type="button"
              aria-pressed={config.height === 75}
              onClick={() => updateDimension('height', 75)}
              className={`p-2.5 rounded-xl border text-center transition text-xs flex items-center justify-center gap-1.5 ${
                config.height === 75
                  ? 'border-emerald-500 bg-emerald-950/30 text-white font-semibold'
                  : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <span aria-hidden="true">🪑</span> Sitting (75 cm)
            </button>
            <button
              type="button"
              aria-pressed={config.height === 110}
              onClick={() => updateDimension('height', 110)}
              className={`p-2.5 rounded-xl border text-center transition text-xs flex items-center justify-center gap-1.5 ${
                config.height === 110
                  ? 'border-emerald-500 bg-emerald-950/30 text-white font-semibold'
                  : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
              }`}
            >
              <span aria-hidden="true">🧍</span> Standing (110 cm)
            </button>
          </div>
        </section>

        {/* 3D Setup Visualizers */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-400">3D Setup Visualizers</h2>
          <div className="space-y-2">
            <div className="rounded-xl border border-neutral-800 bg-neutral-950/40 hover:border-neutral-700 transition">
              <label className="flex items-center justify-between p-3 cursor-pointer">
                <div>
                  <div className="text-xs font-medium text-neutral-200"><span aria-hidden="true">🪑 </span>Ergonomic Task Chair</div>
                  <div className="text-[11px] text-neutral-400">Visual scale & legroom clearance preview</div>
                </div>
                <input
                  type="checkbox"
                  checked={config.showChair}
                  onChange={() => toggleAddon('showChair')}
                  className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                />
              </label>
              {config.showChair && (
                <div className="px-3 pb-3 pt-1">
                  <button
                    type="button"
                    aria-pressed={chairTucked}
                    onClick={toggleChairTucked}
                    className={`w-full py-2 px-3 rounded-lg text-xs font-semibold border transition flex items-center justify-center gap-1.5 ${
                      chairTucked
                        ? 'border-emerald-500 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-950/60'
                        : 'border-neutral-700 bg-neutral-800/80 text-neutral-200 hover:bg-neutral-800'
                    }`}
                  >
                    {chairTucked ? 'Pull Chair Out' : 'Slide Chair Under Desk'}
                  </button>
                </div>
              )}
            </div>

            <label className="flex items-center justify-between p-3 rounded-xl border border-neutral-800 bg-neutral-950/40 hover:border-neutral-700 cursor-pointer transition">
              <div>
                <div className="text-xs font-medium text-neutral-200"><span aria-hidden="true">🖥️ </span>34&quot; UltraWide Curved Monitor</div>
                <div className="text-[11px] text-neutral-400">Visual screen setup preview</div>
              </div>
              <input
                type="checkbox"
                checked={config.showMonitor}
                onChange={() => toggleAddon('showMonitor')}
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-neutral-800 bg-neutral-950/40 hover:border-neutral-700 cursor-pointer transition">
              <div>
                <div className="text-xs font-medium text-neutral-200"><span aria-hidden="true">💻 </span>Workstation & Desk Mat</div>
                <div className="text-[11px] text-neutral-400">Felt desk mat + 3D laptop preview</div>
              </div>
              <input
                type="checkbox"
                checked={config.showWorkstation}
                onChange={() => toggleAddon('showWorkstation')}
                className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
              />
            </label>
          </div>
        </section>

        {/* Tabletop Dimensions */}
        <section className="space-y-3.5">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
              <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Tabletop Dimensions
            </h2>
            <button
              type="button"
              onClick={resetDimensions}
              className="text-[11px] text-neutral-400 hover:text-emerald-400 transition"
            >
              Reset Default
            </button>
          </div>

          <div className="space-y-3 bg-neutral-950/60 p-4 rounded-xl border border-neutral-800">
            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="range-width" className="text-neutral-400">Width</label>
                <span className="font-mono text-emerald-400 font-semibold">{config.width} cm</span>
              </div>
              <input
                type="range"
                min={100}
                max={220}
                step={5}
                value={config.width}
                id="range-width"
                aria-valuetext={`${config.width} cm`}
                onChange={(e) => updateDimension('width', Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="range-depth" className="text-neutral-400">Depth</label>
                <span className="font-mono text-emerald-400 font-semibold">{config.depth} cm</span>
              </div>
              <input
                type="range"
                min={60}
                max={100}
                step={5}
                value={config.depth}
                id="range-depth"
                aria-valuetext={`${config.depth} cm`}
                onChange={(e) => updateDimension('depth', Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1.5">
                <label htmlFor="range-height" className="text-neutral-400">Height</label>
                <span className="font-mono text-emerald-400 font-semibold">{config.height} cm</span>
              </div>
              <input
                type="range"
                min={65}
                max={125}
                step={1}
                value={config.height}
                id="range-height"
                aria-valuetext={`${config.height} cm`}
                onChange={(e) => updateDimension('height', Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>
        </section>

        {/* Tabletop Material */}
        <section className="space-y-2.5">
          <h2 id="material-heading" className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Tabletop Material & Finish
          </h2>
          <div role="group" aria-labelledby="material-heading" className="grid grid-cols-1 gap-2">
            {MATERIALS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={config.tabletopMaterial === item.id}
                onClick={() => setTabletopMaterial(item.id)}
                className={`flex items-center justify-between p-3 rounded-xl border text-left transition ${
                  config.tabletopMaterial === item.id
                    ? 'border-emerald-500 bg-emerald-950/20 text-white'
                    : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="w-5 h-5 rounded-full border border-neutral-700 shadow-inner" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-medium">{item.label}</span>
                </div>
                <span className="text-[11px] font-mono text-neutral-400">${item.rateM2}/m²</span>
              </button>
            ))}
          </div>
        </section>

        {/* Smart RGB LED Backlight */}
        <section className="space-y-2.5">
          <h2 id="led-heading" className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Smart RGB Ambient Backlight (+$40)
          </h2>
          <div role="group" aria-labelledby="led-heading" className="grid grid-cols-5 gap-2">
            {LED_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                aria-pressed={config.ledColor === preset.id}
                aria-label={`Backlight: ${preset.label}`}
                onClick={() => setLedColor(preset.id)}
                className={`p-2 rounded-xl border text-center transition flex flex-col items-center gap-1 ${
                  config.ledColor === preset.id
                    ? 'border-emerald-500 bg-emerald-950/30 text-white font-semibold'
                    : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                <span
                  aria-hidden="true" className="w-4 h-4 rounded-full border border-neutral-700 shadow-lg"
                  style={{ backgroundColor: preset.color }}
                />
                <span className="text-[10px]">{preset.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Frame Architecture */}
        <section className="space-y-2.5">
          <h2 id="frame-heading" className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Frame & Leg Architecture
          </h2>
          <div role="group" aria-labelledby="frame-heading" className="grid grid-cols-1 gap-2">
            {LEG_STYLES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={config.legStyle === item.id}
                onClick={() => setLegStyle(item.id)}
                className={`w-full p-3 rounded-xl border text-left transition ${
                  config.legStyle === item.id
                    ? 'border-emerald-500 bg-emerald-950/20 text-white'
                    : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="text-xs font-semibold">{item.label}</div>
                  <span className="text-xs font-mono text-emerald-400">+${item.cost}</span>
                </div>
                <div className="text-[11px] text-neutral-400 mt-0.5">{item.desc}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Metal Coating */}
        <section className="space-y-2.5">
          <h2 id="coating-heading" className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Metal Frame Coating
          </h2>
          <div role="group" aria-labelledby="coating-heading" className="grid grid-cols-3 gap-2">
            {LEG_MATERIALS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={config.legMaterial === item.id}
                onClick={() => setLegMaterial(item.id)}
                className={`p-2.5 rounded-xl border text-center transition flex flex-col items-center gap-1.5 ${
                  config.legMaterial === item.id
                    ? 'border-emerald-500 bg-emerald-950/20 text-white'
                    : 'border-neutral-800 bg-neutral-950/40 text-neutral-400 hover:border-neutral-700'
                }`}
              >
                <span aria-hidden="true" className="w-4 h-4 rounded-full border border-neutral-700 shadow-inner" style={{ backgroundColor: item.color }} />
                <span className="text-[10px] font-medium leading-tight">{item.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Paid Hardware Accessories */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-2">
            <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
            Hardware Accessories
          </h2>
          <div className="space-y-2">
            <label className="flex items-center justify-between p-3 rounded-xl border border-neutral-800 bg-neutral-950/40 hover:border-neutral-700 cursor-pointer transition">
              <div>
                <div className="text-xs font-medium text-neutral-200">Cable Management Tray</div>
                <div className="text-[11px] text-neutral-400">Under-desk concealed cable organizer</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-emerald-400">+$35</span>
                <input
                  type="checkbox"
                  checked={config.cableManagement}
                  onChange={() => toggleAddon('cableManagement')}
                  className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                />
              </div>
            </label>

            <label className="flex items-center justify-between p-3 rounded-xl border border-neutral-800 bg-neutral-950/40 hover:border-neutral-700 cursor-pointer transition">
              <div>
                <div className="text-xs font-medium text-neutral-200">Integrated 15W Qi Charger</div>
                <div className="text-[11px] text-neutral-400">Flush-embedded wireless charging pad</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-emerald-400">+$45</span>
                <input
                  type="checkbox"
                  checked={config.wirelessCharger}
                  onChange={() => toggleAddon('wirelessCharger')}
                  className="w-4 h-4 accent-emerald-500 rounded cursor-pointer"
                />
              </div>
            </label>
          </div>
        </section>
      </div>

      {/* Sticky Price Breakdown & Checkout Action */}
      <div className="p-4 border-t border-neutral-800 bg-neutral-900/95 backdrop-blur-md shrink-0 space-y-3.5 mt-4">
        <div className="space-y-1.5 text-xs text-neutral-400">
          <div className="flex justify-between">
            <span>Manufacturing & Assembly:</span>
            <span className="font-mono text-neutral-300">${baseFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tabletop ({areaM2.toFixed(2)} m²):</span>
            <span className="font-mono text-neutral-300">${tabletopCost.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span>Frame & Coating:</span>
            <span className="font-mono text-neutral-300">${frameCost.toFixed(2)}</span>
          </div>
          {addonsCost > 0 && (
            <div className="flex justify-between">
              <span>Accessories & RGB:</span>
              <span className="font-mono text-neutral-300">${addonsCost.toFixed(2)}</span>
            </div>
          )}
          <div className="flex justify-between items-baseline pt-2 border-t border-neutral-800 text-sm">
            <span className="font-semibold text-white">Total:</span>
            <span className="text-2xl font-bold font-mono text-emerald-400">
              ${totalAmount.toFixed(2)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsCheckoutOpen(true)}
          className="w-full py-3.5 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:scale-[0.99] text-neutral-950 font-bold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
        >
          Checkout via Stripe
        </button>
      </div>

      {/* Custom In-App Checkout Modal */}
      {isCheckoutOpen && (
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        config={config}
        totalAmount={totalAmount}
        materialLabel={selectedMaterial.label}
        legStyleLabel={selectedLegStyle.label}
        legMaterialLabel={selectedLegMaterial.label}
      />
      )}
    </div>
  );
};