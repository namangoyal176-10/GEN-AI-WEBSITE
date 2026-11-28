'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function FloatingIsland() {
  const islandGroupRef = useRef<THREE.Group>(null);
  const terrainMeshRef = useRef<THREE.Mesh>(null);
  const strataMeshRef = useRef<THREE.Mesh>(null);
  const bedrockMeshRef = useRef<THREE.Mesh>(null);

  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const mode = useEcosystemStore((state) => state.mode);
  const season = useEcosystemStore((state) => state.params.season);
  const environment = useEcosystemStore((state) => state.params.environment);

  // Generate sculpted organic top terrain geometry with river basin & hills
  const terrainGeo = useMemo(() => {
    const geo = new THREE.CylinderGeometry(3.2, 2.9, 0.5, 48, 6);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      // Only sculpt upper rim & surface
      if (v.y >= 0.1) {
        // Organic undulating rolling hills
        const hill1 = Math.sin(v.x * 1.2) * Math.cos(v.z * 1.2) * 0.4;
        const hill2 = Math.cos(v.x * 2.2 + 0.8) * Math.sin(v.z * 2.0) * 0.22;
        
        // River valley depression curving from center-back [-0.2, 0, -1.8] to front-left [-0.4, 0, 1.8]
        const riverCurve = -0.3 * v.z;
        const distToRiver = Math.abs(v.x - riverCurve);
        const riverDepression = distToRiver < 0.65 ? (0.65 - distToRiver) * 0.35 : 0;

        v.y += hill1 + hill2 - riverDepression;
      } else {
        // Natural craggy perimeter
        const crag = Math.sin(v.x * 3.0) * Math.cos(v.z * 3.0) * 0.15;
        v.x += crag * 0.2;
        v.z += crag * 0.2;
      }
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Generate middle geological strata (soil layers & sedimentary rings)
  const strataGeo = useMemo(() => {
    const geo = new THREE.CylinderGeometry(2.9, 1.8, 1.4, 36, 8);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      // Rough sedimentary banding
      const rough = Math.sin(v.y * 12.0) * 0.08 + Math.cos(v.x * 4.0) * 0.06;
      v.x += rough;
      v.z += rough;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Generate bottom inverted craggy bedrock cone / stalactite spires
  const bedrockGeo = useMemo(() => {
    const geo = new THREE.ConeGeometry(1.8, 2.2, 32, 6);
    geo.rotateX(Math.PI); // Invert cone pointing downwards
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      // Craggy rock erosion facets
      const noise = (Math.sin(v.x * 5.0) + Math.cos(v.z * 5.0)) * 0.12 * (1.0 - Math.abs(v.y) / 2.2);
      v.x += noise;
      v.z += noise;
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Dynamic seasonal / environmental colors
  const surfaceColor = useMemo(() => {
    if (season === 'winter') return '#E4EDF2'; // Snow cover
    if (season === 'autumn') return '#7D6438'; // Earthy fallen mulch
    if (environment === 'desert') return '#C89D66'; // Arid sand/stone
    if (environment === 'alpine') return '#4E614A'; // Mountain meadow
    if (environment === 'tropical') return '#1A5328'; // Deep rainforest moss
    return '#3B5933'; // Temperate mossy topsoil
  }, [season, environment]);

  useFrame((state, delta) => {
    if (!islandGroupRef.current) return;
    const time = state.clock.getElapsedTime();

    // Gentle levitation breathing
    islandGroupRef.current.position.y = Math.sin(time * 0.8) * 0.04;

    // Emergence animation during Chapter 2 (scroll 0.15 -> 0.35)
    let emergence = 1.0;
    if (mode === 'story') {
      if (scrollProgress < 0.12) {
        emergence = 0.001; // Hidden in seed phase
      } else if (scrollProgress < 0.32) {
        // Rise and expand from beneath the seed
        const t = (scrollProgress - 0.12) / 0.20;
        emergence = THREE.MathUtils.smoothstep(t, 0.0, 1.0);
      } else {
        emergence = 1.0;
      }
      islandGroupRef.current.scale.set(emergence, emergence, emergence);
      islandGroupRef.current.position.y = (1.0 - emergence) * -3.0;
    } else {
      islandGroupRef.current.scale.set(1, 1, 1);
      islandGroupRef.current.position.y = 0;
    }
  });

  return (
    <group ref={islandGroupRef} position={[0, 0, 0]}>
      {/* Upper Topography / Lush Topsoil */}
      <mesh
        ref={terrainMeshRef}
        geometry={terrainGeo}
        position={[0, 0.25, 0]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial
          color={surfaceColor}
          roughness={0.88}
          metalness={0.06}
          flatShading={false}
        />
      </mesh>

      {/* Geological Cross-Section Strata (Sedimentary Earth) */}
      <mesh
        ref={strataMeshRef}
        geometry={strataGeo}
        position={[0, -0.65, 0]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial
          color="#422E1F"
          roughness={0.95}
          metalness={0.05}
          bumpScale={0.12}
        />
      </mesh>

      {/* Basaltic Bedrock Cone / Inverted Floating Spire */}
      <mesh
        ref={bedrockMeshRef}
        geometry={bedrockGeo}
        position={[0, -2.1, 0]}
        receiveShadow
        castShadow
      >
        <meshStandardMaterial
          color="#221C19"
          roughness={0.92}
          metalness={0.15}
          flatShading={true}
        />
      </mesh>
    </group>
  );
}
