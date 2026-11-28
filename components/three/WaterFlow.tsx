'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '@/stores/useEcosystemStore';
import { WaterShaderMaterial } from '@/shaders/waterShader';

export function WaterFlow() {
  const riverMeshRef = useRef<THREE.Mesh>(null);
  const waterfallMeshRef = useRef<THREE.Mesh>(null);
  const sprayPointsRef = useRef<THREE.Points>(null);

  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const mode = useEcosystemStore((state) => state.mode);
  const params = useEcosystemStore((state) => state.params);

  // Custom River Water Material
  const riverMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.clone(WaterShaderMaterial.uniforms),
      vertexShader: WaterShaderMaterial.vertexShader,
      fragmentShader: WaterShaderMaterial.fragmentShader,
      transparent: true,
      side: THREE.DoubleSide,
    });
  }, []);

  // River surface geometry curving from rear slope to front cliff edge
  const riverGeo = useMemo(() => {
    // Generate curved ribbon along path
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.1, 0.46, -1.9),
      new THREE.Vector3(-0.1, 0.43, -1.0),
      new THREE.Vector3(-0.25, 0.38, 0.0),
      new THREE.Vector3(-0.35, 0.35, 1.1),
      new THREE.Vector3(-0.45, 0.31, 2.3), // Falls off cliff here
    ]);

    // Create ribbon plane along curve
    const points = curve.getPoints(36);
    const width = 0.52;
    const vertices: number[] = [];
    const uvs: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const tangent = curve.getTangent(i / (points.length - 1)).normalize();
      const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

      const left = p.clone().addScaledVector(normal, -width * 0.5);
      const right = p.clone().addScaledVector(normal, width * 0.5);

      vertices.push(left.x, left.y, left.z);
      vertices.push(right.x, right.y, right.z);

      const vNorm = i / (points.length - 1);
      uvs.push(0, vNorm);
      uvs.push(1, vNorm);

      if (i < points.length - 1) {
        const row1 = i * 2;
        const row2 = (i + 1) * 2;
        indices.push(row1, row1 + 1, row2);
        indices.push(row1 + 1, row2 + 1, row2);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Waterfall vertical drop geometry falling off edge [-0.45, 0.31, 2.3] down to [-0.45, -2.4, 2.3]
  const waterfallGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(0.58, 2.8, 12, 24);
    geo.translate(-0.45, -1.0, 2.3);
    return geo;
  }, []);

  // Waterfall splash mist particles
  const sprayCount = 120;
  const [sprayPositions, sprayVelocities] = useMemo(() => {
    const pos = new Float32Array(sprayCount * 3);
    const vel = new Float32Array(sprayCount * 3);

    for (let i = 0; i < sprayCount; i++) {
      pos[i * 3] = -0.45 + (Math.random() - 0.5) * 0.6;
      pos[i * 3 + 1] = -2.2 + Math.random() * 0.8;
      pos[i * 3 + 2] = 2.3 + (Math.random() - 0.5) * 0.6;

      vel[i * 3] = (Math.random() - 0.5) * 0.02;
      vel[i * 3 + 1] = 0.01 + Math.random() * 0.025;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
    }
    return [pos, vel];
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Water flow animation uniforms
    if (riverMaterial) {
      riverMaterial.uniforms.uTime.value = time;
      riverMaterial.uniforms.uIsFrozen.value = params.season === 'winter' ? 0.95 : 0.0;
      riverMaterial.uniforms.uOpacity.value = 0.85 * params.waterVisibility;
    }

    // Water emergence in story mode (begins in Chapter 3: 0.32 -> 0.52)
    let waterOpacity = 1.0;
    if (mode === 'story') {
      if (scrollProgress < 0.30) {
        waterOpacity = 0.0;
      } else if (scrollProgress < 0.45) {
        waterOpacity = (scrollProgress - 0.30) / 0.15;
      } else {
        waterOpacity = 1.0;
      }
    }

    if (riverMeshRef.current) {
      riverMeshRef.current.visible = waterOpacity > 0.05 && params.waterVisibility > 0.05;
    }
    if (waterfallMeshRef.current) {
      waterfallMeshRef.current.visible = waterOpacity > 0.05 && params.waterVisibility > 0.05;
    }

    // Animate splash spray
    if (sprayPointsRef.current) {
      const positions = sprayPointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < sprayCount; i++) {
        positions[i * 3] += sprayVelocities[i * 3];
        positions[i * 3 + 1] += sprayVelocities[i * 3 + 1];
        positions[i * 3 + 2] += sprayVelocities[i * 3 + 2];

        // Reset spray particles once they dissipate
        if (positions[i * 3 + 1] > -1.5) {
          positions[i * 3] = -0.45 + (Math.random() - 0.5) * 0.5;
          positions[i * 3 + 1] = -2.3;
          positions[i * 3 + 2] = 2.3 + (Math.random() - 0.5) * 0.5;
        }
      }
      sprayPointsRef.current.geometry.attributes.position.needsUpdate = true;
      sprayPointsRef.current.visible = waterOpacity > 0.2 && params.season !== 'winter';
    }
  });

  return (
    <group>
      {/* Curving River */}
      <mesh ref={riverMeshRef} geometry={riverGeo} material={riverMaterial} />

      {/* Cascading Waterfall */}
      <mesh ref={waterfallMeshRef} geometry={waterfallGeo} material={riverMaterial} />

      {/* Waterfall Spray Mist */}
      <points ref={sprayPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[sprayPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          color="#DCE8B5"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
