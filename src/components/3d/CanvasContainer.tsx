'use client';

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { StudioScene } from './StudioScene';
import { useConfiguratorStore } from '@/store/useConfiguratorStore';

export const CanvasContainer: React.FC = () => {
  const width = useConfiguratorStore((state) => state.config.width);
  const depth = useConfiguratorStore((state) => state.config.depth);
  const height = useConfiguratorStore((state) => state.config.height);
  const areaM2 = ((width * depth) / 10000).toFixed(2);

  return (
    <div className="relative w-full h-full bg-neutral-950 overflow-hidden">
      <Canvas
        shadows
        // Render only when something changes (camera move, option change, animation)
        // instead of 60 times per second: much lower CPU/GPU and battery use when idle
        frameloop="demand"
        // Cap the pixel ratio: on 3x phone screens full resolution costs a lot of GPU time
        dpr={[1, 1.75]}
        camera={{ position: [2.4, 1.9, 2.6], fov: 40 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        role="img"
        aria-label={`3D preview of the configured desk, ${width} by ${depth} centimetres, ${height} centimetres high. Drag to rotate, scroll to zoom.`}
      >
        <color attach="background" args={['#1c1c22']} />
        <StudioScene />
      </Canvas>

      {/* Top-left badges */}
      <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none z-10">
        <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-mono shadow-lg">
          <span className="text-neutral-400">DIMENSIONS:</span>{' '}
          <span className="text-emerald-400 font-semibold">
            {width} × {depth} × {height} cm
          </span>
        </div>
        <div className="bg-neutral-900/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-lg text-xs font-mono shadow-lg">
          <span className="text-neutral-400">SURFACE AREA:</span>{' '}
          <span className="text-neutral-200">{areaM2} m²</span>
        </div>
      </div>

      {/* Bottom-left controls hint */}
      <div className="absolute bottom-4 left-4 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 px-3 py-1.5 rounded-lg text-xs text-neutral-300 pointer-events-none hidden sm:block z-10">
        <span aria-hidden="true">🖱️ </span>Left Click - Rotate • Right Click - Pan • Scroll - Zoom
      </div>
    </div>
  );
};
