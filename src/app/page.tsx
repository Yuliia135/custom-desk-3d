'use client';

import dynamic from 'next/dynamic';
import { Header } from '@/components/Header';
import { ControlsPanel } from '@/components/configurator/ControlsPanel';

const CanvasContainer = dynamic(
  () => import('@/components/3d/CanvasContainer').then((mod) => mod.CanvasContainer),
  { ssr: false }
);

export default function HomePage() {
  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-neutral-950">
      <Header />
      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">
        <div className="flex-1 h-full relative">
          <CanvasContainer />
        </div>
        <div className="w-full lg:w-[420px] xl:w-[460px] h-full">
          <ControlsPanel />
        </div>
      </main>
    </div>
  );
}