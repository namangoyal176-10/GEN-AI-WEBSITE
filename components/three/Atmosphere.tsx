'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function Atmosphere() {
  const sunLightRef = useRef<THREE.DirectionalLight>(null);
  const ambientLightRef = useRef<THREE.AmbientLight>(null);
  const rainPointsRef = useRef<THREE.Points>(null);
  const snowPointsRef = useRef<THREE.Points>(null);
  const firefliesRef = useRef<THREE.Points>(null);
  const dustRef = useRef<THREE.Points>(null);
  const cloudsGroupRef = useRef<THREE.Group>(null);
  const godRaysGroupRef = useRef<THREE.Group>(null);

  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const mode = useEcosystemStore((state) => state.mode);
  const params = useEcosystemStore((state) => state.params);

  // Rain particles
  const rainCount = 600;
  const [rainPositions, rainVelocities] = useMemo(() => {
    const pos = new Float32Array(rainCount * 3);
    const vel = new Float32Array(rainCount);
    for (let i = 0; i < rainCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8.0;
      pos[i * 3 + 1] = Math.random() * 8.0;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8.0;
      vel[i] = 0.2 + Math.random() * 0.15;
    }
    return [pos, vel];
  }, []);

  // Snow particles
  const snowCount = 450;
  const [snowPositions, snowWobbles] = useMemo(() => {
    const pos = new Float32Array(snowCount * 3);
    const wob = new Float32Array(snowCount);
    for (let i = 0; i < snowCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 8.0;
      pos[i * 3 + 1] = Math.random() * 7.0;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8.0;
      wob[i] = Math.random() * Math.PI * 2;
    }
    return [pos, wob];
  }, []);

  // Fireflies (Nocturnal glowing biotics)
  const fireflyCount = 90;
  const fireflyPositions = useMemo(() => {
    const pos = new Float32Array(fireflyCount * 3);
    for (let i = 0; i < fireflyCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.5 + Math.random() * 2.6;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = 0.3 + Math.random() * 2.2;
      pos[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  // Golden sunbeam dust motes
  const dustCount = 180;
  const dustPositions = useMemo(() => {
    const pos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 4.0;
      pos[i * 3 + 1] = Math.random() * 3.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 4.0;
    }
    return pos;
  }, []);

  // Procedural Clouds Data
  const cloudMeshes = useMemo(() => {
    const list: Array<{ pos: [number, number, number]; scale: [number, number, number] }> = [
      { pos: [-3.0, 3.5, -2.0], scale: [1.8, 0.6, 1.2] },
      { pos: [2.5, 4.0, -1.5], scale: [2.2, 0.7, 1.4] },
      { pos: [-0.5, 4.2, 2.5], scale: [1.6, 0.5, 1.1] },
      { pos: [3.2, 3.2, 1.8], scale: [1.9, 0.6, 1.3] },
    ];
    return list;
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // Determine current effective timeOfDay and weather based on scroll or params
    let effectiveTime = params.timeOfDay;
    let effectiveWeather = params.weather;

    if (mode === 'story') {
      if (scrollProgress < 0.15) {
        effectiveTime = 'night'; // Darkness for Seed
      } else if (scrollProgress < 0.35) {
        effectiveTime = 'sunrise'; // Dawn breaking
      } else if (scrollProgress < 0.72) {
        effectiveTime = 'daylight'; // Full daylight
      } else if (scrollProgress < 0.88) {
        // Sunset into Night (Chapter 5: The Hidden World)
        effectiveTime = scrollProgress < 0.80 ? 'sunset' : 'night';
      } else {
        effectiveTime = 'night'; // Grand celestial Eden view
      }

      // Story weather triggers
      if (scrollProgress >= 0.52 && scrollProgress < 0.57) effectiveWeather = 'rain'; // Spring showers
      else if (scrollProgress >= 0.67 && scrollProgress < 0.72) effectiveWeather = 'snow'; // Winter snow
    }

    // Dynamic Lighting interpolation
    if (sunLightRef.current && ambientLightRef.current) {
      if (effectiveTime === 'sunrise') {
        sunLightRef.current.color.set('#F4A261');
        sunLightRef.current.intensity = 1.4;
        sunLightRef.current.position.set(-6, 3, 4);
        ambientLightRef.current.color.set('#3A2A22');
        ambientLightRef.current.intensity = 0.5;
      } else if (effectiveTime === 'sunset') {
        sunLightRef.current.color.set('#E76F51');
        sunLightRef.current.intensity = 1.6;
        sunLightRef.current.position.set(6, 2.5, -3);
        ambientLightRef.current.color.set('#432B2B');
        ambientLightRef.current.intensity = 0.5;
      } else if (effectiveTime === 'night') {
        sunLightRef.current.color.set('#90CAF9'); // Moonlight
        sunLightRef.current.intensity = 0.45;
        sunLightRef.current.position.set(3, 7, 3);
        ambientLightRef.current.color.set('#0A1510');
        ambientLightRef.current.intensity = 0.25;
      } else {
        // Daylight
        sunLightRef.current.color.set('#FFFDF0');
        sunLightRef.current.intensity = 1.8;
        sunLightRef.current.position.set(4, 7, 5);
        ambientLightRef.current.color.set('#1D3124');
        ambientLightRef.current.intensity = 0.65;
      }
    }

    // Animate Rain
    if (rainPointsRef.current) {
      const showRain = effectiveWeather === 'rain';
      rainPointsRef.current.visible = showRain;
      if (showRain) {
        const pos = rainPointsRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < rainCount; i++) {
          pos[i * 3 + 1] -= rainVelocities[i];
          if (pos[i * 3 + 1] < -2.5) pos[i * 3 + 1] = 7.0;
        }
        rainPointsRef.current.geometry.attributes.position.needsUpdate = true;
      }
    }

    // Animate Snow
    if (snowPointsRef.current) {
      const showSnow = effectiveWeather === 'snow' || params.season === 'winter';
      snowPointsRef.current.visible = showSnow;
      if (showSnow) {
        const pos = snowPointsRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < snowCount; i++) {
          pos[i * 3 + 1] -= 0.025;
          pos[i * 3] += Math.sin(time + snowWobbles[i]) * 0.01;
          if (pos[i * 3 + 1] < -2.5) pos[i * 3 + 1] = 7.0;
        }
        snowPointsRef.current.geometry.attributes.position.needsUpdate = true;
      }
    }

    // Animate Fireflies (Night)
    if (firefliesRef.current) {
      const showFireflies = effectiveTime === 'night' || (mode === 'story' && scrollProgress >= 0.72);
      firefliesRef.current.visible = showFireflies;
      if (showFireflies) {
        const pos = firefliesRef.current.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < fireflyCount; i++) {
          pos[i * 3] += Math.sin(time * 0.8 + i) * 0.006;
          pos[i * 3 + 1] += Math.cos(time * 0.6 + i) * 0.005;
          pos[i * 3 + 2] += Math.sin(time * 0.7 + i * 2) * 0.006;
        }
        firefliesRef.current.geometry.attributes.position.needsUpdate = true;
      }
    }

    // Animate Sunbeam Dust Motes
    if (dustRef.current) {
      const pos = dustRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < dustCount; i++) {
        pos[i * 3 + 1] -= 0.003;
        pos[i * 3] += Math.sin(time * 0.3 + i) * 0.002;
        if (pos[i * 3 + 1] < 0.0) pos[i * 3 + 1] = 3.5;
      }
      dustRef.current.geometry.attributes.position.needsUpdate = true;
    }

    // Animate Clouds slow drift
    if (cloudsGroupRef.current) {
      cloudsGroupRef.current.rotation.y = time * 0.02 * (0.5 + params.windIntensity);
      cloudsGroupRef.current.visible = params.cloudDensity > 0.05;
      cloudsGroupRef.current.scale.setScalar(0.7 + params.cloudDensity * 0.6);
    }

    // Animate God Rays
    if (godRaysGroupRef.current) {
      const showRays = effectiveTime === 'sunrise' || effectiveTime === 'daylight';
      godRaysGroupRef.current.visible = showRays;
      if (showRays) {
        godRaysGroupRef.current.rotation.y = time * 0.015;
      }
    }
  });

  return (
    <group>
      {/* Dynamic Lighting System */}
      <ambientLight ref={ambientLightRef} intensity={0.5} />
      <directionalLight
        ref={sunLightRef}
        position={[4, 7, 5]}
        intensity={1.6}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={0.5}
        shadow-camera-far={25}
        shadow-camera-left={-5}
        shadow-camera-right={5}
        shadow-camera-top={5}
        shadow-camera-bottom={-5}
      />

      {/* Volumetric Style Sun Rays (Soft luminous translucent cones) */}
      <group ref={godRaysGroupRef} position={[2, 4, 2]} rotation={[0.4, 0.2, -0.3]}>
        {[0, 1.2, 2.4, 3.6].map((rot, i) => (
          <mesh key={i} rotation={[0.2, rot, 0.1]} position={[(i - 1.5) * 0.8, 0, 0]}>
            <coneGeometry args={[0.9, 8, 16, 1, true]} />
            <meshBasicMaterial
              color="#DCE8B5"
              transparent
              opacity={0.06}
              blending={THREE.AdditiveBlending}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>

      {/* Procedural Floating Cumulus Clouds */}
      <group ref={cloudsGroupRef}>
        {cloudMeshes.map((c, i) => (
          <group key={i} position={c.pos} scale={c.scale}>
            <mesh castShadow receiveShadow>
              <sphereGeometry args={[0.8, 16, 16]} />
              <meshStandardMaterial
                color="#F4F5EB"
                roughness={0.9}
                transparent
                opacity={0.75}
              />
            </mesh>
            <mesh position={[0.5, 0.1, 0]}>
              <sphereGeometry args={[0.6, 14, 14]} />
              <meshStandardMaterial
                color="#F4F5EB"
                roughness={0.9}
                transparent
                opacity={0.75}
              />
            </mesh>
            <mesh position={[-0.45, 0.05, 0.2]}>
              <sphereGeometry args={[0.65, 14, 14]} />
              <meshStandardMaterial
                color="#F4F5EB"
                roughness={0.9}
                transparent
                opacity={0.75}
              />
            </mesh>
          </group>
        ))}
      </group>

      {/* Rain Particles */}
      <points ref={rainPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[rainPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#A7C7E7"
          transparent
          opacity={0.65}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Snow Particles */}
      <points ref={snowPointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[snowPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#FFFFFF"
          transparent
          opacity={0.8}
        />
      </points>

      {/* Fireflies (Nocturnal glowing orbs) */}
      <points ref={firefliesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[fireflyPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.07}
          color="#B9EF78"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>

      {/* Golden Sun Dust Motes */}
      <points ref={dustRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.035}
          color="#E2A44F"
          transparent
          opacity={0.5}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
