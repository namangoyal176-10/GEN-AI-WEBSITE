'use client';

import React, { useEffect, useState } from 'react';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function CinematicLoader() {
  const isLoaded = useEcosystemStore((state) => state.isLoaded);
  const loadProgress = useEcosystemStore((state) => state.loadProgress);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    if (isLoaded) {
      const timer = setTimeout(() => {
        setShouldRender(false);
      }, 700); // Smooth fadeout duration
      return () => clearTimeout(timer);
    }
  }, [isLoaded]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#07110C] text-[#F4F5EB] transition-opacity duration-700 ease-out ${
        isLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center text-center px-6 max-w-md">
        {/* Glowing Seed Graphic with Organic Breathing Ring */}
        <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#52734D]/30 animate-ping opacity-40" />
          <div className="absolute inset-2 rounded-full border border-[#B9EF78]/20 animate-spin-slow" />
          <div className="w-8 h-12 rounded-full bg-gradient-to-b from-[#B9EF78] via-[#7CAE35] to-[#3B2616] shadow-lg shadow-[#B9EF78]/30 animate-pulse" />
        </div>

        {/* Brand Title */}
        <h1 className="font-serif text-4xl sm:text-5xl tracking-widest text-[#F4F5EB] mb-2">
          EDEN<span className="text-[#B9EF78]">.</span>
        </h1>

        <p className="font-serif italic text-lg text-[#EDE5D5]/80 mb-6">
          Life is taking shape.
        </p>

        {/* Progress Bar & Percentage */}
        <div className="w-48 h-1 bg-[#101C15] rounded-full overflow-hidden border border-[#52734D]/30 mb-3">
          <div
            className="h-full bg-gradient-to-r from-[#52734D] to-[#B9EF78] transition-all duration-300"
            style={{ width: `${loadProgress}%` }}
          />
        </div>

        <span className="font-mono text-xs text-[#92A38B] tracking-widest">
          SYSTEM_AWAKENING : {loadProgress}%
        </span>
      </div>
    </div>
  );
}
