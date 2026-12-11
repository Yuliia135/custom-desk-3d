'use client';

import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { DeskConfig } from '@/schemas/desk';
import { useConfiguratorStore } from '@/store/useConfiguratorStore';

const TABLETOP_COLORS: Record<DeskConfig['tabletopMaterial'], { color: string; roughness: number; metalness: number }> = {
  OAK_NATURAL: { color: '#c29a6b', roughness: 0.75, metalness: 0.05 },
  WALNUT_DARK: { color: '#4a3324', roughness: 0.65, metalness: 0.05 },
  ASH_LIGHT: { color: '#dec7a7', roughness: 0.8, metalness: 0.02 },
  LAMINATE_MATTE_BLACK: { color: '#1e1e1e', roughness: 0.4, metalness: 0.1 },
  LAMINATE_WARM_WHITE: { color: '#f2eee9', roughness: 0.35, metalness: 0.05 },
};

const LEG_PRESETS: Record<DeskConfig['legMaterial'], { color: string; roughness: number; metalness: number }> = {
  STEEL_BLACK: { color: '#252528', roughness: 0.5, metalness: 0.6 },
  STEEL_WHITE: { color: '#f5f5f5', roughness: 0.3, metalness: 0.5 },
  BRUSHED_CHROME: { color: '#cccccc', roughness: 0.2, metalness: 0.95 },
};

const ErgonomicChair: React.FC<{ depthM: number; tucked: boolean }> = ({ depthM, tucked }) => {
  const chairRef = useRef<THREE.Group>(null);
  const starAngles = [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5);

  // Smooth slide animation between pulled-out and tucked-under-desk positions
  // The canvas renders on demand, so keep requesting frames only while the chair is still moving
  useFrame((state, delta) => {
    if (!chairRef.current) return;
    const targetZ = tucked ? depthM / 2 + 0.04 : depthM / 2 + 0.48;
    const z = chairRef.current.position.z;
    if (Math.abs(z - targetZ) < 0.0005) {
      chairRef.current.position.z = targetZ;
      return;
    }
    chairRef.current.position.z = THREE.MathUtils.damp(z, targetZ, 6, Math.min(delta, 0.1));
    state.invalidate();
  });

  const backrestGeo = useMemo(() => {
    const thickness = 0.022;
    const frontPts = [
      new THREE.Vector2(0.01, 0.0),
      new THREE.Vector2(-0.042, 0.14),
      new THREE.Vector2(0.012, 0.34),
      new THREE.Vector2(-0.008, 0.48),
    ];
    const backPts = [...frontPts]
      .reverse()
      .map((p) => new THREE.Vector2(p.x + thickness, p.y));

    const shape = new THREE.Shape();
    shape.moveTo(frontPts[0].x, frontPts[0].y);
    shape.splineThru(frontPts.slice(1));
    shape.lineTo(backPts[0].x, backPts[0].y);
    shape.splineThru(backPts.slice(1));
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.4,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.008,
      bevelSegments: 5,
      curveSegments: 28,
    });
    geo.translate(0, 0, -0.2);
    return geo;
  }, []);

  const headrestGeo = useMemo(() => {
    const thickness = 0.024;
    const frontPts = [
      new THREE.Vector2(0.006, 0.0),
      new THREE.Vector2(-0.016, 0.05),
      new THREE.Vector2(0.0, 0.1),
    ];
    const backPts = [...frontPts]
      .reverse()
      .map((p) => new THREE.Vector2(p.x + thickness, p.y));

    const shape = new THREE.Shape();
    shape.moveTo(frontPts[0].x, frontPts[0].y);
    shape.splineThru(frontPts.slice(1));
    shape.lineTo(backPts[0].x, backPts[0].y);
    shape.splineThru(backPts.slice(1));
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.008,
      bevelSegments: 4,
      curveSegments: 16,
    });
    geo.translate(0, 0, -0.12);
    return geo;
  }, []);

  return (
    <group ref={chairRef} position={[0, 0, depthM / 2 + 0.48]}>
      {/* 5-Star Spider Base + Casters */}
      <mesh position={[0, 0.065, 0]} castShadow>
        <cylinderGeometry args={[0.045, 0.055, 0.04, 24]} />
        <meshStandardMaterial color="#2a2a30" roughness={0.3} metalness={0.8} />
      </mesh>

      {starAngles.map((angle, idx) => (
        <group key={idx} rotation={[0, angle, 0]}>
          <mesh position={[0, 0.052, 0.15]} rotation={[0.14, 0, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.032, 0.022, 0.28]} />
            <meshStandardMaterial color="#2a2a30" roughness={0.35} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.032, 0.28]} castShadow>
            <cylinderGeometry args={[0.008, 0.008, 0.02, 12]} />
            <meshStandardMaterial color="#888890" roughness={0.2} metalness={0.9} />
          </mesh>
          <mesh position={[0, 0.022, 0.28]} rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
            <cylinderGeometry args={[0.022, 0.022, 0.036, 20]} />
            <meshStandardMaterial color="#18181b" roughness={0.6} metalness={0.2} />
          </mesh>
        </group>
      ))}

      {/* Telescopic Gas Lift */}
      <mesh position={[0, 0.17, 0]} castShadow>
        <cylinderGeometry args={[0.026, 0.03, 0.2, 20]} />
        <meshStandardMaterial color="#1c1c20" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0, 0.31, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.14, 20]} />
        <meshStandardMaterial color="#d4d4d8" roughness={0.15} metalness={0.95} />
      </mesh>

      {/* Under-Seat Tilt Mechanism & Lever */}
      <mesh position={[0, 0.382, 0.01]} castShadow>
        <boxGeometry args={[0.16, 0.04, 0.2]} />
        <meshStandardMaterial color="#1e1e22" roughness={0.5} metalness={0.7} />
      </mesh>
      <mesh position={[0.14, 0.375, 0.04]} rotation={[0, 0, -0.15]} castShadow>
        <cylinderGeometry args={[0.006, 0.006, 0.14, 12]} />
        <meshStandardMaterial color="#2e2e34" roughness={0.4} metalness={0.7} />
      </mesh>

      {/* Contoured Seat Cushion */}
      <RoundedBox
        args={[0.48, 0.062, 0.46]}
        position={[0, 0.435, -0.02]}
        radius={0.025}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#25252b" roughness={0.85} metalness={0.05} />
      </RoundedBox>
      <mesh position={[0, 0.422, -0.24]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.022, 0.022, 0.44, 16]} />
        <meshStandardMaterial color="#25252b" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Rear Spine Arm */}
      <mesh position={[0, 0.375, 0.14]} rotation={[-0.08, 0, 0]} castShadow>
        <boxGeometry args={[0.055, 0.032, 0.22]} />
        <meshStandardMaterial color="#2a2a30" roughness={0.35} metalness={0.8} />
      </mesh>
      <mesh position={[0, 0.56, 0.25]} rotation={[-0.06, 0, 0]} castShadow>
        <boxGeometry args={[0.05, 0.38, 0.024]} />
        <meshStandardMaterial color="#2a2a30" roughness={0.35} metalness={0.8} />
      </mesh>

      {/* Seamless S-Curve Ergonomic Backrest */}
      <mesh
        geometry={backrestGeo}
        position={[0, 0.49, 0.215]}
        rotation={[0, -Math.PI / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#232329" roughness={0.85} metalness={0.08} />
      </mesh>

      {/* Curved Headrest */}
      <mesh position={[0, 0.99, 0.23]} rotation={[0.12, 0, 0]} castShadow>
        <boxGeometry args={[0.038, 0.08, 0.018]} />
        <meshStandardMaterial color="#2a2a30" roughness={0.35} metalness={0.8} />
      </mesh>
      <mesh
        geometry={headrestGeo}
        position={[0, 1.01, 0.205]}
        rotation={[0, -Math.PI / 2, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#25252b" roughness={0.85} metalness={0.08} />
      </mesh>

      {/* Sculpted 3D Armrests */}
      {[-0.265, 0.265].map((x, i) => (
        <group key={i} position={[x, 0.43, -0.02]}>
          <mesh position={[x > 0 ? -0.03 : 0.03, -0.02, 0]} castShadow>
            <boxGeometry args={[0.08, 0.024, 0.04]} />
            <meshStandardMaterial color="#2a2a30" roughness={0.35} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.08, 0]} castShadow>
            <cylinderGeometry args={[0.016, 0.018, 0.18, 16]} />
            <meshStandardMaterial color="#3a3a42" roughness={0.3} metalness={0.85} />
          </mesh>
          <RoundedBox
            args={[0.075, 0.026, 0.24]}
            position={[0, 0.175, -0.02]}
            radius={0.01}
            smoothness={4}
            castShadow
          >
            <meshStandardMaterial color="#202025" roughness={0.65} metalness={0.1} />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
};

export const Desk3D: React.FC<{ config: DeskConfig }> = ({ config }) => {
  const chairTucked = useConfiguratorStore((state) => state.chairTucked);

  const widthM = config.width / 100;
  const depthM = config.depth / 100;
  const heightM = config.height / 100;

  const topThickness = 0.035;
  const legThickness = 0.05;
  const legHeight = heightM - topThickness;
  const legCenterY = legHeight / 2;
  const topCenterY = heightM - topThickness / 2;

  const topMat = TABLETOP_COLORS[config.tabletopMaterial];
  const legMatData = LEG_PRESETS[config.legMaterial];

  const legPositions = useMemo(() => {
    const x = widthM / 2 - 0.06 - legThickness / 2;
    const z = depthM / 2 - 0.06 - legThickness / 2;
    return [
      [-x, legCenterY, -z] as const,
      [x, legCenterY, -z] as const,
      [-x, legCenterY, z] as const,
      [x, legCenterY, z] as const,
    ];
  }, [widthM, depthM, legCenterY]);

  return (
    <group position={[0, 0, 0]}>
      {/* Tabletop */}
      <mesh position={[0, topCenterY, 0]} castShadow receiveShadow>
        <boxGeometry args={[widthM, topThickness, depthM]} />
        <meshStandardMaterial
          color={topMat.color}
          roughness={topMat.roughness}
          metalness={topMat.metalness}
        />
      </mesh>

      {/* Corrected LED Backlight */}
      {config.ledColor !== 'OFF' && (
        <group position={[0, topCenterY - topThickness / 2, -depthM / 2 + 0.005]}>
          <mesh>
            <boxGeometry args={[widthM * 0.9, 0.006, 0.008]} />
            <meshBasicMaterial color={config.ledColor} />
          </mesh>
          {[-widthM * 0.38, 0, widthM * 0.38].map((xPos, idx) => (
            <pointLight
              key={idx}
              color={config.ledColor}
              intensity={2.2}
              distance={3.0}
              decay={2}
              position={[xPos, -0.02, -0.08]}
            />
          ))}
        </group>
      )}

      {/* Ergonomic 3D Office Task Chair with Smooth Tuck Animation */}
      {config.showChair && <ErgonomicChair depthM={depthM} tucked={chairTucked} />}

      {/* 34" Curved UltraWide Monitor & Mount Arm */}
      {config.showMonitor && (
        <group position={[0, topCenterY + topThickness / 2, -depthM / 2 + 0.12]}>
          <mesh position={[0, 0.02, -0.04]} castShadow>
            <boxGeometry args={[0.08, 0.04, 0.08]} />
            <meshStandardMaterial color="#1a1a1e" roughness={0.3} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.18, -0.04]} castShadow>
            <cylinderGeometry args={[0.015, 0.015, 0.32, 16]} />
            <meshStandardMaterial color="#222228" roughness={0.2} metalness={0.9} />
          </mesh>
          <group position={[0, 0.28, 0.02]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.72, 0.32, 0.015]} />
              <meshStandardMaterial color="#121216" roughness={0.1} metalness={0.9} />
            </mesh>
            <mesh position={[0, 0, 0.008]}>
              <planeGeometry args={[0.7, 0.3]} />
              <meshStandardMaterial color="#181820" roughness={0.2} metalness={0.3} />
            </mesh>
          </group>
        </group>
      )}

      {/* Workstation Accessories (Felt Desk Mat + Detailed Laptop) */}
      {config.showWorkstation && (
        <group position={[0, topCenterY + topThickness / 2, 0]}>
          <mesh position={[0, 0.001, 0.02]} receiveShadow>
            <boxGeometry args={[widthM * 0.52, 0.003, depthM * 0.45]} />
            <meshStandardMaterial color="#2a2a30" roughness={0.9} />
          </mesh>

          <group position={[0, 0.007, 0.02]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.32, 0.008, 0.22]} />
              <meshStandardMaterial color="#c0c0c8" roughness={0.3} metalness={0.8} />
            </mesh>

            <mesh position={[0, 0.0044, -0.028]} receiveShadow>
              <boxGeometry args={[0.276, 0.001, 0.104]} />
              <meshStandardMaterial color="#18181c" roughness={0.7} metalness={0.1} />
            </mesh>

            {[-0.064, -0.046, -0.028, -0.01].map((zPos, rowIdx) =>
              Array.from({ length: 12 }).map((_, colIdx) => (
                <mesh
                  key={`${rowIdx}-${colIdx}`}
                  position={[-0.121 + colIdx * 0.022, 0.0054, zPos]}
                >
                  <boxGeometry args={[0.017, 0.0018, 0.014]} />
                  <meshStandardMaterial color="#141418" roughness={0.5} />
                </mesh>
              ))
            )}
            {[-0.118, -0.094, -0.07, 0.07, 0.094, 0.118].map((xPos, idx) => (
              <mesh key={`bot-${idx}`} position={[xPos, 0.0054, 0.008]}>
                <boxGeometry args={[0.019, 0.0018, 0.014]} />
                <meshStandardMaterial color="#141418" roughness={0.5} />
              </mesh>
            ))}
            <mesh position={[0, 0.0054, 0.008]}>
              <boxGeometry args={[0.108, 0.0018, 0.014]} />
              <meshStandardMaterial color="#141418" roughness={0.5} />
            </mesh>

            <mesh position={[0, 0.0044, 0.062]} receiveShadow>
              <boxGeometry args={[0.115, 0.0012, 0.068]} />
              <meshStandardMaterial color="#9e9ea8" roughness={0.25} metalness={0.6} />
            </mesh>

            <mesh position={[0, 0.004, -0.108]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.004, 0.004, 0.24, 12]} />
              <meshStandardMaterial color="#2a2a30" roughness={0.4} metalness={0.8} />
            </mesh>

            <group position={[0, 0.006, -0.108]} rotation={[-0.22, 0, 0]}>
              <mesh position={[0, 0.095, 0]} castShadow>
                <boxGeometry args={[0.32, 0.19, 0.005]} />
                <meshStandardMaterial color="#b8b8c2" roughness={0.28} metalness={0.85} />
              </mesh>
              <mesh position={[0, 0.095, 0.0028]}>
                <boxGeometry args={[0.312, 0.182, 0.001]} />
                <meshStandardMaterial color="#101014" roughness={0.3} />
              </mesh>
              <mesh position={[0, 0.095, 0.0036]}>
                <planeGeometry args={[0.298, 0.168]} />
                <meshStandardMaterial
                  color="#182232"
                  emissive="#0f172a"
                  emissiveIntensity={0.65}
                  roughness={0.2}
                />
              </mesh>
            </group>
          </group>
        </group>
      )}

      {/* Legs Architecture */}
      {config.legStyle === 'ROUND_FOUR_LEG' ? (
        legPositions.map((pos, idx) => (
          <mesh key={idx} position={pos} castShadow receiveShadow>
            <cylinderGeometry args={[legThickness / 2, legThickness / 2, legHeight, 32]} />
            <meshStandardMaterial {...legMatData} />
          </mesh>
        ))
      ) : config.legStyle === 'DUAL_MOTOR_STANDING' ? (
        <group>
          {[-1, 1].map((side) => {
            const frameX = (widthM / 2 - 0.15) * side;
            return (
              <group key={side} position={[frameX, 0, 0]}>
                <mesh position={[0, legCenterY, 0]} castShadow receiveShadow>
                  <boxGeometry args={[0.07, legHeight, 0.09]} />
                  <meshStandardMaterial {...legMatData} />
                </mesh>
                <mesh position={[0, 0.015, 0]} castShadow receiveShadow>
                  <boxGeometry args={[0.08, 0.03, depthM * 0.85]} />
                  <meshStandardMaterial {...legMatData} />
                </mesh>
                <mesh position={[0, heightM - topThickness - 0.015, 0]} castShadow receiveShadow>
                  <boxGeometry args={[0.08, 0.03, depthM * 0.7]} />
                  <meshStandardMaterial {...legMatData} />
                </mesh>
              </group>
            );
          })}
          <mesh position={[0, heightM - topThickness - 0.04, 0]} castShadow>
            <boxGeometry args={[widthM * 0.65, 0.04, 0.06]} />
            <meshStandardMaterial {...legMatData} />
          </mesh>
        </group>
      ) : (
        legPositions.map((pos, idx) => (
          <mesh key={idx} position={pos} castShadow receiveShadow>
            <boxGeometry args={[legThickness, legHeight, legThickness]} />
            <meshStandardMaterial {...legMatData} />
          </mesh>
        ))
      )}

      {/* Cable Tray */}
      {config.cableManagement && (
        <mesh position={[0, heightM - topThickness - 0.05, -depthM / 4]} castShadow receiveShadow>
          <boxGeometry args={[widthM * 0.6, 0.07, 0.14]} />
          <meshStandardMaterial {...legMatData} />
        </mesh>
      )}

      {/* Qi Charger */}
      {config.wirelessCharger && (
        <group position={[widthM / 2 - 0.2, heightM + 0.001, depthM / 2 - 0.2]}>
          <mesh receiveShadow position={[0, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.002, 32]} />
            <meshStandardMaterial color="#222225" roughness={0.4} metalness={0.2} />
          </mesh>
          <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <ringGeometry args={[0.042, 0.045, 32]} />
            <meshStandardMaterial color="#55555a" roughness={0.2} metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <ringGeometry args={[0.02, 0.024, 32]} />
            <meshStandardMaterial color="#10b981" roughness={0.3} metalness={0.5} />
          </mesh>
          <mesh position={[0, 0.0015, 0]}>
            <cylinderGeometry args={[0.005, 0.005, 0.002, 16]} />
            <meshStandardMaterial color="#10b981" roughness={0.2} />
          </mesh>
        </group>
      )}
    </group>
  );
};