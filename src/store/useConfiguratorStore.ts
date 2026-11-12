import { create } from 'zustand';
import { DeskConfig } from '@/schemas/desk';

interface ConfiguratorState {
  config: DeskConfig;
  cameraPreset: 'ISO' | 'FRONT' | 'TOP' | 'RESET';
  chairTucked: boolean;
  updateDimension: (key: 'width' | 'depth' | 'height', value: number) => void;
  setTabletopMaterial: (material: DeskConfig['tabletopMaterial']) => void;
  setLegMaterial: (material: DeskConfig['legMaterial']) => void;
  setLegStyle: (style: DeskConfig['legStyle']) => void;
  toggleAddon: (key: 'cableManagement' | 'wirelessCharger' | 'showWorkstation' | 'showMonitor' | 'showChair') => void;
  toggleChairTucked: () => void;
  setLedColor: (color: string) => void;
  setEnvPreset: (envPreset: DeskConfig['envPreset']) => void;
  setCameraPreset: (preset: 'ISO' | 'FRONT' | 'TOP' | 'RESET') => void;
  resetDimensions: () => void;
}

const DEFAULT_CONFIG: DeskConfig = {
  width: 140,
  depth: 70,
  height: 75,
  tabletopMaterial: 'OAK_NATURAL',
  legMaterial: 'STEEL_BLACK',
  legStyle: 'SQUARE_FOUR_LEG',
  cableManagement: false,
  wirelessCharger: false,
  ledColor: 'OFF',
  showWorkstation: false,
  showMonitor: false,
  showChair: false,
  envPreset: 'city',
};

export const useConfiguratorStore = create<ConfiguratorState>((set) => ({
  config: DEFAULT_CONFIG,
  cameraPreset: 'ISO',
  chairTucked: false,
  updateDimension: (key, value) =>
    set((state) => ({ config: { ...state.config, [key]: value } })),
  setTabletopMaterial: (tabletopMaterial) =>
    set((state) => ({ config: { ...state.config, tabletopMaterial } })),
  setLegMaterial: (legMaterial) =>
    set((state) => ({ config: { ...state.config, legMaterial } })),
  setLegStyle: (legStyle) =>
    set((state) => ({ config: { ...state.config, legStyle } })),
  toggleAddon: (key) =>
    set((state) => ({
      config: { ...state.config, [key]: !state.config[key] },
    })),
  toggleChairTucked: () =>
    set((state) => ({ chairTucked: !state.chairTucked })),
  setLedColor: (ledColor) =>
    set((state) => ({ config: { ...state.config, ledColor } })),
  setEnvPreset: (envPreset) =>
    set((state) => ({ config: { ...state.config, envPreset } })),
  setCameraPreset: (cameraPreset) => set({ cameraPreset }),
  resetDimensions: () =>
    set((state) => ({
      config: { ...state.config, width: 140, depth: 70, height: 75 },
    })),
}));