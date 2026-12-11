'use client';

import dynamic from 'next/dynamic';
import { Header } from '@/components/Header';
import { ControlsPanel } from '@/components/configurator/ControlsPanel';
import { SceneErrorBoundary } from '@/components/3d/SceneErrorBoundary';

function ScenePlaceholder() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-[#1c1c22]"
      role="status"
      aria-live="polite"
    >
      <span className="text-xs text-neutral-400">Loading 3D preview...</span>
    </div>
  );
}

const CanvasContainer = dynamic(
  () => import('@/components/3d/CanvasContainer').then((mod) => mod.CanvasContainer),
  { ssr: false, loading: () => <ScenePlaceholder /> }
);

export default function HomePage() {
  // Mobile: normal page scroll with the 3D view pinned on top. Desktop (lg+): fixed app layout.
  return (
    <div className="flex flex-col min-h-dvh w-full bg-neutral-950 lg:h-dvh lg:overflow-hidden">
      <Header />
      <main className="flex-1 flex flex-col lg:flex-row lg:overflow-hidden relative">
        <p className="sr-only">
          DeskStudio is an interactive 3D desk configurator. Set the width, depth and height of the
          tabletop, choose a wood or laminate finish, a leg style and frame coating, add a cable tray,
          wireless charger or RGB backlight, and see the total price update in real time.
        </p>
        <div className="sticky top-0 z-10 h-[45dvh] shrink-0 relative lg:static lg:z-auto lg:h-full lg:flex-1">
          <SceneErrorBoundary>
            <CanvasContainer />
          </SceneErrorBoundary>
        </div>
        <div id="configurator" className="w-full lg:w-[420px] xl:w-[460px] lg:h-full">
          <ControlsPanel />
        </div>
      </main>
    </div>
  );
}
