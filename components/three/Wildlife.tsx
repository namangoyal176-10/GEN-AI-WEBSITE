'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function Wildlife() {
  const groupRef = useRef<THREE.Group>(null);
  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const mode = useEcosystemStore((state) => state.mode);
  const season = useEcosystemStore((state) => state.params.season);

  // Generate 5 animated butterflies with flapping wings
  const butterflies = useMemo(() => {
    return [
      { radius: 1.6, speed: 0.8, yBase: 1.2, phase: 0.0, color: '#B9EF78' },
      { radius: 2.1, speed: 0.65, yBase: 1.6, phase: 1.8, color: '#F4A261' },
      { radius: 1.8, speed: 0.9, yBase: 1.4, phase: 3.2, color: '#DCE8B5' },
      { radius: 2.4, speed: 0.55, yBase: 1.8, phase: 4.5, color: '#E76F51' },
    ];
  }, []);

  const wingRefs = useRef<Array<{ left: THREE.Mesh | null; right: THREE.Mesh | null; parent: THREE.Group | null }>>([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // In story mode, butterflies appear once ecosystem awakens (scroll >= 0.35)
    let visible = true;
    if (mode === 'story' && scrollProgress < 0.35) visible = false;
    if (season === 'winter') visible = false; // Hibernation in winter

    if (groupRef.current) {
      groupRef.current.visible = visible;
    }

    if (!visible) return;

    butterflies.forEach((b, i) => {
      const entry = wingRefs.current[i];
      if (!entry || !entry.parent || !entry.left || !entry.right) return;

      const angle = time * b.speed + b.phase;
      const x = Math.cos(angle) * b.radius;
      const z = Math.sin(angle) * b.radius;
      const y = b.yBase + Math.sin(time * 2.5 + b.phase) * 0.25;

      entry.parent.position.set(x, y, z);
      // Face direction of travel
      entry.parent.rotation.y = -angle + Math.PI / 2;

      // Wing flutter animation
      const flap = Math.sin(time * 22.0 + b.phase) * 0.7;
      entry.left.rotation.z = flap;
      entry.right.rotation.z = -flap;
    });
  });

  return (
    <group ref={groupRef}>
      {butterflies.map((b, i) => (
        <group
          key={i}
          ref={(el) => {
            if (!wingRefs.current[i]) {
              wingRefs.current[i] = { left: null, right: null, parent: null };
            }
            wingRefs.current[i].parent = el;
          }}
        >
          {/* Butterfly thorax */}
          <mesh>
            <cylinderGeometry args={[0.012, 0.012, 0.08, 6]} />
            <meshStandardMaterial color="#1F1A17" />
          </mesh>

          {/* Left Wing */}
          <mesh
            ref={(el) => {
              if (wingRefs.current[i]) wingRefs.current[i].left = el;
            }}
            position={[-0.05, 0, 0]}
          >
            <planeGeometry args={[0.1, 0.08]} />
            <meshStandardMaterial
              color={b.color}
              side={THREE.DoubleSide}
              transparent
              opacity={0.9}
              emissive={b.color}
              emissiveIntensity={0.25}
            />
          </mesh>

          {/* Right Wing */}
          <mesh
            ref={(el) => {
              if (wingRefs.current[i]) wingRefs.current[i].right = el;
            }}
            position={[0.05, 0, 0]}
          >
            <planeGeometry args={[0.1, 0.08]} />
            <meshStandardMaterial
              color={b.color}
              side={THREE.DoubleSide}
              transparent
              opacity={0.9}
              emissive={b.color}
              emissiveIntensity={0.25}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
}
