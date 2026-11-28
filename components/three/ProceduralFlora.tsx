'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '@/stores/useEcosystemStore';
import { FoliageShaderMaterial } from '@/shaders/foliageShader';

export function ProceduralFlora() {
  const floraGroupRef = useRef<THREE.Group>(null);
  const foliageMaterialRef = useRef<THREE.ShaderMaterial>(null);

  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const mode = useEcosystemStore((state) => state.mode);
  const params = useEcosystemStore((state) => state.params);

  // Custom Foliage Shader Material instance
  const foliageShader = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(FoliageShaderMaterial.uniforms),
      vertexShader: FoliageShaderMaterial.vertexShader,
      fragmentShader: FoliageShaderMaterial.fragmentShader,
      side: THREE.DoubleSide,
    });
  }, []);

  // Generate Procedural Trees Data (Center Ancient Tree + Surrounding Grove)
  const trees = useMemo(() => {
    const list: Array<{
      pos: [number, number, number];
      scale: [number, number, number];
      rotationY: number;
      isHero?: boolean;
    }> = [
      // Ancient Center Tree
      { pos: [0.3, 0.45, -0.4], scale: [1.2, 1.3, 1.2], rotationY: 0.4, isHero: true },
      // Secondary Forest Grove
      { pos: [-1.4, 0.4, -0.8], scale: [0.85, 0.95, 0.85], rotationY: 1.2 },
      { pos: [1.6, 0.35, -0.9], scale: [0.95, 1.05, 0.95], rotationY: 2.1 },
      { pos: [1.3, 0.4, 0.8], scale: [0.75, 0.85, 0.75], rotationY: 0.8 },
      { pos: [-1.2, 0.38, 0.9], scale: [0.8, 0.9, 0.8], rotationY: 2.8 },
      { pos: [-0.2, 0.45, -1.6], scale: [0.9, 1.0, 0.9], rotationY: 1.5 },
      { pos: [0.9, 0.42, 1.5], scale: [0.65, 0.75, 0.65], rotationY: 3.1 },
    ];
    return list;
  }, []);

  // Instanced Grass blades across the island
  const grassCount = 450;
  const grassData = useMemo(() => {
    const matrices: THREE.Matrix4[] = [];
    const dummy = new THREE.Object3D();

    for (let i = 0; i < grassCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.5 + Math.random() * 2.3;
      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;

      // Avoid placing in the main river channel
      if (Math.abs(x - (-0.3 * z)) < 0.45) continue;

      const y = 0.45 + Math.sin(x * 1.2) * Math.cos(z * 1.2) * 0.2;
      dummy.position.set(x, y, z);
      dummy.rotation.y = Math.random() * Math.PI * 2;
      dummy.rotation.x = (Math.random() - 0.5) * 0.2;
      dummy.rotation.z = (Math.random() - 0.5) * 0.2;
      const s = 0.6 + Math.random() * 0.7;
      dummy.scale.set(s, s * (1.2 + Math.random() * 0.8), s);
      dummy.updateMatrix();
      matrices.push(dummy.matrix.clone());
    }
    return matrices;
  }, []);

  const grassMeshRef = useRef<THREE.InstancedMesh>(null);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Update foliage shader uniforms
    if (foliageShader) {
      foliageShader.uniforms.uTime.value = time;
      foliageShader.uniforms.uWindStrength.value = params.windIntensity;

      // Season progress mapping (Spring: 0, Summer: 1, Autumn: 2, Winter: 3)
      let seasonVal = 1.0;
      if (params.season === 'spring') seasonVal = 0.0;
      else if (params.season === 'summer') seasonVal = 1.0;
      else if (params.season === 'autumn') seasonVal = 2.0;
      else if (params.season === 'winter') seasonVal = 3.0;

      // In story mode, map chapters to season progress smoothly
      if (mode === 'story') {
        if (scrollProgress >= 0.52 && scrollProgress < 0.72) {
          // Chapter 4: The Seasons cycle
          const seasonPhase = (scrollProgress - 0.52) / 0.20;
          seasonVal = seasonPhase * 3.99;
        } else if (scrollProgress >= 0.72) {
          // Chapter 5 & 6
          seasonVal = 1.0;
        }
      }

      foliageShader.uniforms.uSeasonProgress.value = seasonVal;
      foliageShader.uniforms.uNightMode.value =
        params.timeOfDay === 'night' || (mode === 'story' && scrollProgress >= 0.75) ? 1.0 : 0.0;
    }

    // Flora growth scale linked to scroll timeline
    if (floraGroupRef.current) {
      let floraGrowth = 1.0;
      if (mode === 'story') {
        if (scrollProgress < 0.20) {
          floraGrowth = 0.001; // Not yet sprouted
        } else if (scrollProgress < 0.42) {
          // Sprouting & branching
          const t = (scrollProgress - 0.20) / 0.22;
          floraGrowth = THREE.MathUtils.smoothstep(t, 0.0, 1.0);
        } else {
          floraGrowth = 1.0;
        }
        floraGroupRef.current.scale.set(floraGrowth, floraGrowth, floraGrowth);
      } else {
        floraGroupRef.current.scale.set(1, 1, 1);
      }
    }

    // Update grass matrices with dynamic growth
    if (grassMeshRef.current && grassData.length > 0) {
      // Grass density control
      const visibleCount = Math.floor(grassData.length * params.vegetationDensity);
      grassMeshRef.current.count = visibleCount;
      for (let i = 0; i < visibleCount; i++) {
        grassMeshRef.current.setMatrixAt(i, grassData[i]);
      }
      grassMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  // Calculate visible tree slice based on user slider
  const visibleTrees = useMemo(() => {
    const maxTrees = Math.max(1, Math.floor(trees.length * params.treeDensity));
    return trees.slice(0, maxTrees);
  }, [trees, params.treeDensity]);

  return (
    <group ref={floraGroupRef}>
      {/* Individual Trees (Trunk + Foliage Canopies) */}
      {visibleTrees.map((tree, idx) => (
        <group
          key={idx}
          position={tree.pos}
          scale={tree.scale}
          rotation={[0, tree.rotationY, 0]}
        >
          {/* Gnarled Organic Trunk */}
          <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[tree.isHero ? 0.16 : 0.09, tree.isHero ? 0.28 : 0.16, 1.5, 12]} />
            <meshStandardMaterial color="#4A3423" roughness={0.92} metalness={0.04} />
          </mesh>

          {/* Branching limbs */}
          <mesh position={[-0.2, 1.2, 0.1]} rotation={[0.3, 0.2, 0.6]} castShadow>
            <cylinderGeometry args={[0.07, 0.1, 0.7, 8]} />
            <meshStandardMaterial color="#4A3423" roughness={0.92} />
          </mesh>
          <mesh position={[0.2, 1.3, -0.1]} rotation={[-0.2, -0.3, -0.5]} castShadow>
            <cylinderGeometry args={[0.06, 0.09, 0.65, 8]} />
            <meshStandardMaterial color="#4A3423" roughness={0.92} />
          </mesh>

          {/* Foliage Canopy (Multi-layered spheres with Custom Foliage Shader) */}
          <group position={[0, 1.7, 0]}>
            <mesh position={[0, 0.3, 0]} material={foliageShader} castShadow>
              <sphereGeometry args={[tree.isHero ? 1.05 : 0.72, 16, 16]} />
            </mesh>
            <mesh position={[-0.45, 0.0, 0.25]} material={foliageShader} castShadow>
              <sphereGeometry args={[tree.isHero ? 0.8 : 0.55, 14, 14]} />
            </mesh>
            <mesh position={[0.45, 0.1, -0.2]} material={foliageShader} castShadow>
              <sphereGeometry args={[tree.isHero ? 0.85 : 0.58, 14, 14]} />
            </mesh>
            <mesh position={[0.1, 0.5, 0.35]} material={foliageShader} castShadow>
              <sphereGeometry args={[tree.isHero ? 0.7 : 0.48, 14, 14]} />
            </mesh>
          </group>
        </group>
      ))}

      {/* Instanced Grass Blades */}
      <instancedMesh
        ref={grassMeshRef}
        args={[undefined, undefined, grassCount]}
        castShadow
        receiveShadow
      >
        <coneGeometry args={[0.04, 0.45, 4]} />
        <meshStandardMaterial color="#52734D" roughness={0.7} />
      </instancedMesh>
    </group>
  );
}
