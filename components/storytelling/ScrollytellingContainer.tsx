'use client';

import React, { useEffect, useRef } from 'react';
import { useEcosystemStore } from '@/stores/useEcosystemStore';
import { EdenCanvas } from '@/components/three/EdenCanvas';
import { ChapterOverlays } from './ChapterOverlays';
import { natureAudio } from '@/lib/audioSynthesis';

export function ScrollytellingContainer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const setScrollProgress = useEcosystemStore((state) => state.setScrollProgress);
  const mode = useEcosystemStore((state) => state.mode);
  const params = useEcosystemStore((state) => state.params);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          const totalScroll = containerRef.current.offsetHeight - window.innerHeight;
          const scrolled = -rect.top;
          const progress = Math.max(0, Math.min(1, scrolled / totalScroll));

          setScrollProgress(progress);

          // Dynamic soundscape adaptation
          if (natureAudio) {
            natureAudio.updateAtmosphere({
              timeOfDay: progress > 0.72 ? 'night' : progress > 0.35 ? 'daylight' : 'sunrise',
              weather: progress >= 0.52 && progress < 0.57 ? 'rain' : params.weather,
              wind: params.windIntensity,
            });
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once on mount to establish position
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollProgress, params.weather, params.windIntensity]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${
        mode === 'story'
          ? 'h-[750vh] sm:h-[850vh]'
          : 'h-screen overflow-hidden'
      }`}
    >
      {/* Sticky Fullscreen WebGL Viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden z-10">
        <EdenCanvas />
        <ChapterOverlays />
      </div>
    </div>
  );
}
