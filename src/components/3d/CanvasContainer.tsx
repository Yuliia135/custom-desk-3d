'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { StudioScene } from './StudioScene';
import { useConfiguratorStore } from '@/store/useConfiguratorStore';

export const CanvasContainer: React.FC = () => {
  const config = useConfiguratorStore((state) => state.config);
  const areaM2 = ((config.width * config.depth) / 10000).toFixed(2);

  return (
    <div className="relative w-full h-full bg-neutral-950 overflow-hidden">
      <Canvas
        shadows
        camera={{ position: [2.4, 1.9, 2.6], fov: 40 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={['#1c1c22']} />
        <StudioScene />
      </Canvas>

      {/* Top-Left English Badges */}
      <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none z-10">
        <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-mono shadow-lg">
          <span className="text-neutral-500">DIMENSIONS:</span>{' '}
          <span className="text-emerald-400 font-semibold">
            {config.width} × {config.depth} × {config.height} cm
          </span>
        </div>
        <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-mono shadow-lg">
          <span className="text-neutral-500">SURFACE AREA:</span>{' '}
          <span className="text-neutral-200">{areaM2} m²</span>
        </div>
      </div>

      {/* Bottom-Left Controls Hint */}
      <div className="absolute bottom-4 left-4 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-lg text-xs text-neutral-400 pointer-events-none hidden sm:block z-10">
        🖱️ Left Click — Rotate • Right Click — Pan • Scroll — Zoom
      </div>
    </div>
  );
};