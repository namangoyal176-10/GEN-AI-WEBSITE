'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useEcosystemStore, HOTSPOTS_DATA } from '@/stores/useEcosystemStore';
import { HotspotInfo } from '@/types/ecosystem';

export function HotspotMarkers() {
  const mode = useEcosystemStore((state) => state.mode);
  const selectedHotspot = useEcosystemStore((state) => state.selectedHotspot);
  const selectHotspot = useEcosystemStore((state) => state.selectHotspot);
  const hoveredHotspot = useEcosystemStore((state) => state.hoveredHotspot);
  const setHoveredHotspot = useEcosystemStore((state) => state.setHoveredHotspot);

  // Markers are visible in 'explore' mode, and also in Chapter 3/6 of story mode
  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const isVisible =
    mode === 'explore' || (mode === 'story' && scrollProgress >= 0.35 && scrollProgress <= 0.55);

  if (!isVisible) return null;

  return (
    <group>
      {HOTSPOTS_DATA.map((spot) => (
        <HotspotPoint
          key={spot.id}
          spot={spot}
          isSelected={selectedHotspot?.id === spot.id}
          isHovered={hoveredHotspot === spot.id}
          onSelect={() => selectHotspot(spot)}
          onHover={(hover) => setHoveredHotspot(hover ? spot.id : null)}
        />
      ))}
    </group>
  );
}

function HotspotPoint({
  spot,
  isSelected,
  isHovered,
  onSelect,
  onHover,
}: {
  spot: HotspotInfo;
  isSelected: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHover: (hover: boolean) => void;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ringRef.current) {
      const scale = 1.0 + Math.sin(time * 3.0) * 0.25;
      ringRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={spot.worldPosition}>
      {/* 3D Pulse Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.09, 0.13, 24]} />
        <meshBasicMaterial
          color={isSelected ? '#B9EF78' : isHovered ? '#DCE8B5' : '#EDE5D5'}
          transparent
          opacity={0.8}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Central Interactive Click Sphere */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          onHover(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshBasicMaterial color={isSelected ? '#B9EF78' : '#DCE8B5'} />
      </mesh>

      {/* Elegant Floating HTML Pill */}
      <Html
        position={[0, 0.22, 0]}
        center
        distanceFactor={6}
        style={{
          pointerEvents: 'none',
          transition: 'all 0.3s ease',
          opacity: isHovered || isSelected ? 1 : 0.85,
          transform: `scale(${isHovered || isSelected ? 1.05 : 0.95})`,
        }}
      >
        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelect();
          }}
          style={{ pointerEvents: 'auto' }}
          className={`flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-mono tracking-wider uppercase border transition-all whitespace-nowrap shadow-lg ${
            isSelected
              ? 'bg-[#B9EF78] text-[#07110C] border-[#B9EF78] font-semibold'
              : isHovered
              ? 'bg-[#101C15]/95 text-[#DCE8B5] border-[#DCE8B5]'
              : 'bg-[#07110C]/80 text-[#EDE5D5] border-[#52734D]/50 hover:border-[#DCE8B5]'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
          <span>{spot.name}</span>
        </button>
      </Html>
    </group>
  );
}
