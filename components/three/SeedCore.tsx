'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function SeedCore() {
  const groupRef = useRef<THREE.Group>(null);
  const shellLeftRef = useRef<THREE.Mesh>(null);
  const shellRightRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shootRef = useRef<THREE.Group>(null);
  const rootsRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);

  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const mode = useEcosystemStore((state) => state.mode);

  // Procedural spiral particles orbiting the seed
  const particleCount = 200;
  const [particlePositions, particleScales] = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      const angle = i * 0.25;
      const radius = 0.4 + (i / particleCount) * 1.8;
      const y = (Math.random() - 0.5) * 1.6;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
      scales[i] = Math.random() * 0.8 + 0.2;
    }
    return [positions, scales];
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Floating breathing motion
    groupRef.current.position.y = Math.sin(time * 1.2) * 0.08;
    groupRef.current.rotation.y += delta * 0.2;

    // Seed visibility & scale: prominent in Chapter 1 (0 to 0.20), shrinks as island awakens
    let seedScale = 1.0;
    if (scrollProgress < 0.15) {
      seedScale = 1.0 + Math.sin(time * 2.0) * 0.03;
    } else if (scrollProgress < 0.35) {
      // Scale down and sink down towards island soil core
      const t = (scrollProgress - 0.15) / 0.2;
      seedScale = THREE.MathUtils.lerp(1.0, 0.25, t);
      groupRef.current.position.y = THREE.MathUtils.lerp(0.0, -0.6, t);
    } else {
      seedScale = 0.2;
      groupRef.current.position.y = -0.7;
    }

    if (mode === 'creator') {
      // In creator mode, keep seed embedded as root origin
      seedScale = 0.15;
      groupRef.current.position.y = -0.7;
    }

    groupRef.current.scale.setScalar(seedScale);

    // Opening animation of seed shell
    const openProgress = Math.min(1.0, Math.max(0.0, scrollProgress / 0.18));
    if (shellLeftRef.current && shellRightRef.current) {
      shellLeftRef.current.rotation.z = -openProgress * 0.65;
      shellLeftRef.current.position.x = -openProgress * 0.15;
      shellRightRef.current.rotation.z = openProgress * 0.65;
      shellRightRef.current.position.x = openProgress * 0.15;
    }

    // Embryo core pulsing
    if (coreRef.current) {
      const pulse = 1.0 + Math.sin(time * 3.5) * 0.15 + openProgress * 0.3;
      coreRef.current.scale.setScalar(pulse);
    }

    // Shoot emergence upwards
    if (shootRef.current) {
      const shootScale = Math.min(1.0, Math.max(0.0, (scrollProgress - 0.04) / 0.14));
      shootRef.current.scale.set(shootScale, shootScale * 1.4, shootScale);
      shootRef.current.position.y = 0.2 + shootScale * 0.25;
    }

    // Root tendrils emergence downwards
    if (rootsRef.current) {
      const rootScale = Math.min(1.0, Math.max(0.0, (scrollProgress - 0.03) / 0.15));
      rootsRef.current.scale.set(rootScale, rootScale * 1.5, rootScale);
      rootsRef.current.position.y = -0.2 - rootScale * 0.3;
    }

    // Orbiting particles rotation
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.15;
      particlesRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Seed Shell Left Half */}
      <mesh ref={shellLeftRef} position={[-0.05, 0, 0]} castShadow>
        <sphereGeometry args={[0.32, 24, 24, 0, Math.PI]} />
        <meshStandardMaterial
          color="#3B2616"
          roughness={0.78}
          metalness={0.12}
          bumpScale={0.05}
        />
      </mesh>

      {/* Seed Shell Right Half */}
      <mesh ref={shellRightRef} position={[0.05, 0, 0]} castShadow>
        <sphereGeometry args={[0.32, 24, 24, Math.PI, Math.PI]} />
        <meshStandardMaterial
          color="#422C1A"
          roughness={0.78}
          metalness={0.12}
          bumpScale={0.05}
        />
      </mesh>

      {/* Glowing Bioluminescent Embryo Core */}
      <mesh ref={coreRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshStandardMaterial
          color="#B9EF78"
          emissive="#7CAE35"
          emissiveIntensity={1.8}
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>

      {/* Emerging Shoot (Radicle & Plumule) */}
      <group ref={shootRef} scale={[0.001, 0.001, 0.001]}>
        {/* Tender stem */}
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.025, 0.04, 0.4, 12]} />
          <meshStandardMaterial color="#B9EF78" roughness={0.4} emissive="#52734D" emissiveIntensity={0.3} />
        </mesh>
        {/* First pair of cotyledon leaves */}
        <mesh position={[-0.08, 0.35, 0]} rotation={[0, 0, 0.6]}>
          <boxGeometry args={[0.14, 0.02, 0.08]} />
          <meshStandardMaterial color="#DCE8B5" roughness={0.3} />
        </mesh>
        <mesh position={[0.08, 0.35, 0]} rotation={[0, 0, -0.6]}>
          <boxGeometry args={[0.14, 0.02, 0.08]} />
          <meshStandardMaterial color="#DCE8B5" roughness={0.3} />
        </mesh>
      </group>

      {/* Primary Root Anchor */}
      <group ref={rootsRef} scale={[0.001, 0.001, 0.001]}>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.035, 0.01, 0.5, 12]} />
          <meshStandardMaterial color="#D8C39E" roughness={0.8} />
        </mesh>
        <mesh position={[-0.08, -0.35, 0.04]} rotation={[0, 0, -0.4]}>
          <cylinderGeometry args={[0.018, 0.005, 0.3, 8]} />
          <meshStandardMaterial color="#D8C39E" roughness={0.8} />
        </mesh>
        <mesh position={[0.08, -0.38, -0.04]} rotation={[0, 0, 0.45]}>
          <cylinderGeometry args={[0.018, 0.005, 0.32, 8]} />
          <meshStandardMaterial color="#D8C39E" roughness={0.8} />
        </mesh>
      </group>

      {/* Orbiting Fibonacci / Halo Dust Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#B9EF78"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
