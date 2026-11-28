'use client';

import { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function CameraController() {
  const { camera } = useThree();

  const mode = useEcosystemStore((state) => state.mode);
  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const selectedHotspot = useEcosystemStore((state) => state.selectedHotspot);

  // Mouse cursor parallax vector
  const mouseParallax = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseParallax.current.x = (e.clientX / window.innerWidth - 0.5) * 0.4;
      mouseParallax.current.y = (e.clientY / window.innerHeight - 0.5) * 0.4;
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((_, delta) => {
    const lerpSpeed = Math.min(1.0, delta * 3.2);

    if (mode === 'story') {
      // Calculate keyframe positions along scroll progress
      let targetCamPos = new THREE.Vector3(0, 0, 1.8);
      let targetLookAt = new THREE.Vector3(0, 0, 0);

      if (scrollProgress < 0.15) {
        // Chapter 1: The Seed (Macro close-up)
        const t = scrollProgress / 0.15;
        targetCamPos.set(
          THREE.MathUtils.lerp(0.0, 0.4, t) + mouseParallax.current.x,
          THREE.MathUtils.lerp(0.0, 0.1, t) - mouseParallax.current.y,
          THREE.MathUtils.lerp(1.7, 2.3, t)
        );
        targetLookAt.set(0, 0, 0);
      } else if (scrollProgress < 0.32) {
        // Chapter 2: The Awakening (Cross-section view)
        const t = (scrollProgress - 0.15) / 0.17;
        targetCamPos.set(
          THREE.MathUtils.lerp(0.4, 2.6, t) + mouseParallax.current.x * 0.6,
          THREE.MathUtils.lerp(0.1, 1.2, t) - mouseParallax.current.y * 0.6,
          THREE.MathUtils.lerp(2.3, 4.0, t)
        );
        targetLookAt.set(0, THREE.MathUtils.lerp(0.0, -0.4, t), 0);
      } else if (scrollProgress < 0.52) {
        // Chapter 3: The Balance (Complete ecosystem flourishing)
        const t = (scrollProgress - 0.32) / 0.20;
        targetCamPos.set(
          THREE.MathUtils.lerp(2.6, 3.8, t) + mouseParallax.current.x * 0.5,
          THREE.MathUtils.lerp(1.2, 2.4, t) - mouseParallax.current.y * 0.5,
          THREE.MathUtils.lerp(4.0, 4.4, t)
        );
        targetLookAt.set(0, THREE.MathUtils.lerp(-0.4, 0.4, t), 0);
      } else if (scrollProgress < 0.72) {
        // Chapter 4: The Seasons (Orbiting around the island)
        const t = (scrollProgress - 0.52) / 0.20;
        targetCamPos.set(
          THREE.MathUtils.lerp(3.8, -3.2, t) + mouseParallax.current.x * 0.5,
          THREE.MathUtils.lerp(2.4, 2.0, t) - mouseParallax.current.y * 0.5,
          THREE.MathUtils.lerp(4.4, 4.2, t)
        );
        targetLookAt.set(0, 0.3, 0);
      } else if (scrollProgress < 0.88) {
        // Chapter 5: The Hidden World (Nocturnal intimacy & fireflies)
        const t = (scrollProgress - 0.72) / 0.16;
        targetCamPos.set(
          THREE.MathUtils.lerp(-3.2, 1.8, t) + mouseParallax.current.x * 0.4,
          THREE.MathUtils.lerp(2.0, 0.9, t) - mouseParallax.current.y * 0.4,
          THREE.MathUtils.lerp(4.2, 3.4, t)
        );
        targetLookAt.set(0, 0.2, 0);
      } else {
        // Chapter 6: EDEN (Full miniature terrarium suspended in space)
        const t = (scrollProgress - 0.88) / 0.12;
        targetCamPos.set(
          THREE.MathUtils.lerp(1.8, 0.0, t) + mouseParallax.current.x * 0.3,
          THREE.MathUtils.lerp(0.9, 3.2, t) - mouseParallax.current.y * 0.3,
          THREE.MathUtils.lerp(3.4, 7.6, t)
        );
        targetLookAt.set(0, 0.0, 0);
      }

      camera.position.lerp(targetCamPos, lerpSpeed);
      const currentLookAt = new THREE.Vector3();
      camera.getWorldDirection(currentLookAt);
      const desiredDir = targetLookAt.clone().sub(camera.position).normalize();
      currentLookAt.lerp(desiredDir, lerpSpeed);
      camera.lookAt(camera.position.clone().add(currentLookAt));
    } else if (mode === 'explore') {
      if (selectedHotspot) {
        // Focus on selected biological hotspot
        const targetPos = new THREE.Vector3(...selectedHotspot.cameraPosition);
        const targetLook = new THREE.Vector3(...selectedHotspot.cameraTarget);

        camera.position.lerp(targetPos, lerpSpeed);
        camera.lookAt(targetLook);
      }
    }
  });

  return null;
}
