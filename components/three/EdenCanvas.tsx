'use client';

import React, { Suspense, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SeedCore } from './SeedCore';
import { FloatingIsland } from './FloatingIsland';
import { RootSystem } from './RootSystem';
import { ProceduralFlora } from './ProceduralFlora';
import { WaterFlow } from './WaterFlow';
import { Atmosphere } from './Atmosphere';
import { Wildlife } from './Wildlife';
import { HotspotMarkers } from './HotspotMarkers';
import { CameraController } from './CameraController';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function EdenCanvas() {
  const mode = useEcosystemStore((state) => state.mode);
  const selectedHotspot = useEcosystemStore((state) => state.selectedHotspot);
  const setIsLoaded = useEcosystemStore((state) => state.setIsLoaded);
  const setLoadProgress = useEcosystemStore((state) => state.setLoadProgress);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Simulate smooth loading transition
  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 25) + 15;
      if (progress >= 100) {
        progress = 100;
        setLoadProgress(100);
        setIsLoaded(true);
        clearInterval(interval);
      } else {
        setLoadProgress(progress);
      }
    }, 120);

    return () => clearInterval(interval);
  }, [setIsLoaded, setLoadProgress]);

  // Enable free orbit controls when in Creator mode or Explore mode (without a locked hotspot)
  const enableOrbit = mode === 'creator' || (mode === 'explore' && !selectedHotspot);

  return (
    <div className="w-full h-full relative pointer-events-auto">
      <Canvas
        ref={canvasRef}
        gl={{
          antialias: true,
          powerPreference: 'high-performance',
          alpha: true,
          preserveDrawingBuffer: true, // Enables screenshot export
        }}
        dpr={[1, 1.75]} // Cap DPR at 1.75 for peak performance
        shadows
        camera={{ position: [0, 0, 1.8], fov: 45, near: 0.1, far: 50 }}
        className="w-full h-full"
      >
        <color attach="background" args={['#07110C']} />
        <fog attach="fog" args={['#07110C', 8, 26]} />

        <Suspense fallback={null}>
          <CameraController />

          {/* Core Procedural 3D Ecosystem Group */}
          <group position={[0, 0, 0]}>
            <SeedCore />
            <FloatingIsland />
            <RootSystem />
            <ProceduralFlora />
            <WaterFlow />
            <Atmosphere />
            <Wildlife />
            <HotspotMarkers />
          </group>

          {/* Interactive Free Orbit Controls for Explore & Creator modes */}
          {enableOrbit && (
            <OrbitControls
              enableDamping
              dampingFactor={0.06}
              minDistance={2.5}
              maxDistance={12.0}
              maxPolarAngle={Math.PI / 2 + 0.15}
              minPolarAngle={0.2}
            />
          )}
        </Suspense>
      </Canvas>
    </div>
  );
}
