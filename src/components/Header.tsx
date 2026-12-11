'use client';

import React from 'react';
import { useConfiguratorStore } from '@/store/useConfiguratorStore';

const VIEWS = [
  { id: 'ISO', label: 'Isometric' },
  { id: 'FRONT', label: 'Front' },
  { id: 'TOP', label: 'Top' },
] as const;

export const Header: React.FC = () => {
  const cameraPreset = useConfiguratorStore((s) => s.cameraPreset);
  const setCameraPreset = useConfiguratorStore((s) => s.setCameraPreset);

  return (
    <header className="h-14 border-b border-neutral-800 bg-neutral-900/90 backdrop-blur-md px-5 flex items-center justify-between shrink-0 z-20">
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-sm"
        >
          3D
        </div>
        <h1 className="font-bold text-sm tracking-tight text-white">
          DeskStudio<span className="sr-only"> - 3D custom desk configurator</span>
        </h1>
      </div>

      {/* Camera view presets */}
      <div
        role="group"
        aria-label="Camera view"
        className="flex items-center gap-1.5 bg-neutral-950/80 p-1 rounded-xl border border-neutral-800 text-xs"
      >
        {VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            aria-pressed={cameraPreset === view.id}
            onClick={() => setCameraPreset(view.id)}
            className={`px-2.5 py-1 rounded-lg font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400 ${
              cameraPreset === view.id
                ? 'bg-neutral-800 text-white'
                : 'text-neutral-300 hover:text-white hover:bg-neutral-800/60'
            }`}
          >
            {view.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setCameraPreset('RESET')}
          className="px-2.5 py-1 rounded-lg text-neutral-300 hover:text-white hover:bg-neutral-800/60 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400"
          aria-label="Reset camera angle"
          title="Reset camera angle"
        >
          <span aria-hidden="true">↺</span>
        </button>
      </div>
    </header>
  );
};
