'use client';

import React from 'react';
import { useConfiguratorStore } from '@/store/useConfiguratorStore';

export const Header: React.FC = () => {
  const { cameraPreset, setCameraPreset } = useConfiguratorStore();

  return (
    <header className="h-14 border-b border-neutral-800 bg-neutral-900/90 backdrop-blur-md px-5 flex items-center justify-between shrink-0 z-20">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-sm">
          3D
        </div>
        <div className="font-bold text-sm tracking-tight text-white">
          DeskStudio
        </div>
      </div>

      {/* Camera view presets */}
      <div className="flex items-center gap-1.5 bg-neutral-950/80 p-1 rounded-xl border border-neutral-800 text-xs">
        <button
          onClick={() => setCameraPreset('ISO')}
          className={`px-2.5 py-1 rounded-lg font-medium transition ${
            cameraPreset === 'ISO'
              ? 'bg-neutral-800 text-white'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
          }`}
        >
          Isometric
        </button>
        <button
          onClick={() => setCameraPreset('FRONT')}
          className={`px-2.5 py-1 rounded-lg font-medium transition ${
            cameraPreset === 'FRONT'
              ? 'bg-neutral-800 text-white'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
          }`}
        >
          Front
        </button>
        <button
          onClick={() => setCameraPreset('TOP')}
          className={`px-2.5 py-1 rounded-lg font-medium transition ${
            cameraPreset === 'TOP'
              ? 'bg-neutral-800 text-white'
              : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
          }`}
        >
          Top
        </button>
        <button
          onClick={() => setCameraPreset('RESET')}
          className="px-2.5 py-1 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800/60 transition"
          title="Reset Camera Angle"
        >
          ↺
        </button>
      </div>
    </header>
  );
};