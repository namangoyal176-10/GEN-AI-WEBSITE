'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function RootSystem() {
  const groupRef = useRef<THREE.Group>(null);
  const myceliumPointsRef = useRef<THREE.Points>(null);

  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const mode = useEcosystemStore((state) => state.mode);

  // Generate procedural subterranean root tendrils hanging down through strata
  const rootSplines = useMemo(() => {
    const splines: THREE.Vector3[][] = [];
    const rootCount = 14;

    for (let i = 0; i < rootCount; i++) {
      const angle = (i / rootCount) * Math.PI * 2;
      const radius = 1.0 + Math.sin(i * 3.7) * 0.7;
      const startX = Math.cos(angle) * radius;
      const startZ = Math.sin(angle) * radius;

      const points = [
        new THREE.Vector3(startX, 0.0, startZ),
        new THREE.Vector3(startX * 0.9 + 0.1, -0.6, startZ * 0.9 - 0.1),
        new THREE.Vector3(startX * 0.75 - 0.2, -1.3, startZ * 0.75 + 0.15),
        new THREE.Vector3(startX * 0.4 + 0.1, -2.1, startZ * 0.4 - 0.1),
        new THREE.Vector3(startX * 0.2, -2.8, startZ * 0.2),
      ];
      splines.push(points);
    }
    return splines;
  }, []);

  // Generate mycelium network nodes
  const nodeCount = 160;
  const [nodePositions, nodeOpacities] = useMemo(() => {
    const pos = new Float32Array(nodeCount * 3);
    const op = new Float32Array(nodeCount);

    for (let i = 0; i < nodeCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.5 + Math.random() * 2.2;
      const y = -0.3 - Math.random() * 1.8;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
      op[i] = Math.random();
    }
    return [pos, op];
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Growth progression: begins at scroll 0.10, fully spreads by 0.35
    let growth = 1.0;
    if (mode === 'story') {
      if (scrollProgress < 0.08) {
        growth = 0.001;
      } else if (scrollProgress < 0.35) {
        const t = (scrollProgress - 0.08) / 0.27;
        growth = THREE.MathUtils.smoothstep(t, 0.0, 1.0);
      } else {
        growth = 1.0;
      }
      groupRef.current.scale.set(growth, growth, growth);
    } else {
      groupRef.current.scale.set(1, 1, 1);
    }

    // Mycelium node pulse
    if (myceliumPointsRef.current) {
      const mat = myceliumPointsRef.current.material as THREE.PointsMaterial;
      mat.opacity = 0.45 + Math.sin(time * 2.5) * 0.25;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Root Tendril Meshes */}
      {rootSplines.map((pts, idx) => {
        const curve = new THREE.CatmullRomCurve3(pts);
        const tubeGeo = new THREE.TubeGeometry(curve, 20, 0.04 - (idx % 3) * 0.008, 8, false);
        return (
          <mesh key={idx} geometry={tubeGeo} receiveShadow castShadow>
            <meshStandardMaterial
              color="#A37952"
              roughness={0.9}
              metalness={0.05}
            />
          </mesh>
        );
      })}

      {/* Bioluminescent Mycelial Spores / Nutrient Grid */}
      <points ref={myceliumPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[nodePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#B9EF78"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
