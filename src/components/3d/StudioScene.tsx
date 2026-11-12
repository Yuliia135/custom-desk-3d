'use client';

import React, { useEffect, useRef, Suspense } from 'react';
import { OrbitControls, ContactShadows, Environment } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { Desk3D } from './Desk3D';
import { useConfiguratorStore } from '@/store/useConfiguratorStore';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';

export const StudioScene: React.FC = () => {
  const config = useConfiguratorStore((state) => state.config);
  const cameraPreset = useConfiguratorStore((state) => state.cameraPreset);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  useEffect(() => {
    if (!controlsRef.current) return;
    const h = config.height / 200;

    if (cameraPreset === 'ISO' || cameraPreset === 'RESET') {
      camera.position.set(2.4, 1.9, 2.6);
      controlsRef.current.target.set(0, h, 0);
    } else if (cameraPreset === 'FRONT') {
      camera.position.set(0, h, 3.0);
      controlsRef.current.target.set(0, h, 0);
    } else if (cameraPreset === 'TOP') {
      camera.position.set(0, 3.4, 0.01);
      controlsRef.current.target.set(0, 0, 0);
    }
    controlsRef.current.update();
  }, [cameraPreset, camera, config.height]);

  return (
    <>
      <ambientLight intensity={config.envPreset === 'night' ? 0.3 : 0.8} />
      <directionalLight position={[4, 7, 4]} intensity={config.envPreset === 'night' ? 0.5 : 1.4} castShadow />
      <directionalLight position={[-4, 4, -3]} intensity={0.6} />

      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.4}
        scale={12}
        blur={2.5}
        far={2}
      />

      <gridHelper args={[12, 24, 0x33333d, 0x22222a]} position={[0, 0.001, 0]} />

      <Suspense fallback={null}>
        <Desk3D config={config} />
        <Environment preset={config.envPreset} environmentIntensity={config.envPreset === 'night' ? 0.3 : 0.8} />
      </Suspense>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.05}
        minDistance={1.2}
        maxDistance={5.0}
        target={[0, config.height / 200, 0]}
      />
    </>
  );
};