'use client';

import React from 'react';
import { ArrowDown, Sparkles, Sliders, Compass, RefreshCw } from 'lucide-react';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function ChapterOverlays() {
  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const mode = useEcosystemStore((state) => state.mode);
  const setMode = useEcosystemStore((state) => state.setMode);

  if (mode !== 'story') return null;

  // Chapter 1: The Seed (0% - 15%)
  const ch1Visible = scrollProgress >= 0 && scrollProgress < 0.16;
  // Chapter 2: The Awakening (15% - 32%)
  const ch2Visible = scrollProgress >= 0.16 && scrollProgress < 0.33;
  // Chapter 3: The Balance (32% - 52%)
  const ch3Visible = scrollProgress >= 0.33 && scrollProgress < 0.53;
  // Chapter 4: The Seasons (52% - 72%)
  const ch4Visible = scrollProgress >= 0.53 && scrollProgress < 0.73;
  // Chapter 5: The Hidden World (72% - 88%)
  const ch5Visible = scrollProgress >= 0.73 && scrollProgress < 0.89;
  // Chapter 6: EDEN (88% - 100%)
  const ch6Visible = scrollProgress >= 0.89;

  return (
    <div className="pointer-events-none fixed inset-0 z-30 flex flex-col justify-between p-6 sm:p-12 lg:p-16">
      {/* Top Space Reservation for Navbar */}
      <div className="h-16" />

      {/* Center Dynamic Chapter Editorial Content */}
      <div className="max-w-4xl mx-auto w-full my-auto">
        {/* CHAPTER 1: THE SEED */}
        {ch1Visible && (
          <div className="space-y-6 text-center animate-fadeIn duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101C15]/80 border border-[#B9EF78]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B9EF78] animate-ping" />
              <span className="scientific-tag text-[#B9EF78]">01 / THE GENESIS</span>
            </div>

            <h2 className="font-serif editorial-headline text-[#F4F5EB]">
              Everything begins <br />
              <span className="italic text-[#DCE8B5]">with something small.</span>
            </h2>

            <p className="font-sans text-base sm:text-xl text-[#EDE5D5]/80 max-w-xl mx-auto leading-relaxed">
              Every beginning is invisible. Before a forest, before a river, before an entire world — there is possibility.
            </p>

            <div className="pt-4 flex flex-col items-center gap-3">
              <button
                onClick={() => {
                  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
                  window.scrollTo({ top: 0.18 * scrollHeight, behavior: 'smooth' });
                }}
                className="pointer-events-auto px-7 py-3 rounded-full bg-[#B9EF78] text-[#07110C] font-semibold text-sm tracking-wider uppercase hover:bg-[#DCE8B5] transition-all shadow-xl hover:scale-105 active:scale-95"
              >
                Begin the journey
              </button>
              <div className="flex items-center gap-2 text-xs font-mono text-[#92A38B] tracking-widest animate-bounce pt-2">
                <ArrowDown className="w-3.5 h-3.5" />
                <span>Scroll to awaken life</span>
              </div>
            </div>
          </div>
        )}

        {/* CHAPTER 2: THE AWAKENING */}
        {ch2Visible && (
          <div className="space-y-5 text-left max-w-xl animate-fadeIn duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101C15]/80 border border-[#DCE8B5]/20">
              <span className="scientific-tag text-[#DCE8B5]">02 / THE AWAKENING</span>
            </div>

            <h2 className="font-serif editorial-headline text-[#F4F5EB]">
              Life finds <br />
              <span className="italic text-[#EDE5D5]">a way.</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#EDE5D5]/80 leading-relaxed">
              Beneath the surface, an unseen network connects everything. Roots anchor into primeval mineral strata, exchanging moisture for fungal nitrogen, forming the living pedestal of the island.
            </p>

            <div className="pt-2 flex items-center gap-4 text-xs font-mono text-[#92A38B]">
              <span className="px-2.5 py-1 rounded bg-[#101C15]/80 border border-[#52734D]/40">
                PEDOSPHERE : STRATIFIED
              </span>
              <span className="px-2.5 py-1 rounded bg-[#101C15]/80 border border-[#52734D]/40">
                ROOT_MASS : 84%
              </span>
            </div>
          </div>
        )}

        {/* CHAPTER 3: THE BALANCE */}
        {ch3Visible && (
          <div className="space-y-5 text-left max-w-xl animate-fadeIn duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101C15]/80 border border-[#52734D]">
              <span className="scientific-tag text-[#B9EF78]">03 / THE BALANCE</span>
            </div>

            <h2 className="font-serif editorial-headline text-[#F4F5EB]">
              Nothing exists <br />
              <span className="italic text-[#B9EF78]">alone.</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#EDE5D5]/80 leading-relaxed">
              Every drop, every leaf and every living organism is part of something greater. Alpine snowmelt feeds the cascading river, nourishing the moss beds and canopy trees.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => setMode('explore')}
                className="pointer-events-auto flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#101C15]/90 border border-[#B9EF78] text-[#B9EF78] hover:bg-[#B9EF78] hover:text-[#07110C] text-xs font-mono tracking-wider transition-all"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Inspect Ecological Hotspots</span>
              </button>
            </div>
          </div>
        )}

        {/* CHAPTER 4: THE SEASONS */}
        {ch4Visible && (
          <div className="space-y-5 text-right ml-auto max-w-xl animate-fadeIn duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101C15]/80 border border-[#E2A44F]/40">
              <span className="scientific-tag text-[#E2A44F]">04 / THE SEASONS</span>
            </div>

            <h2 className="font-serif editorial-headline text-[#F4F5EB]">
              Change is <br />
              <span className="italic text-[#E2A44F]">nature&apos;s constant.</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#EDE5D5]/80 leading-relaxed">
              Spring tender blossoms surrender to summer&apos;s emerald vigor, glowing in autumn copper before resting beneath winter frost. Nature does not resist metamorphosis; it thrives within it.
            </p>

            <div className="pt-2 flex justify-end gap-2 text-xs font-mono text-[#92A38B]">
              <span className="px-2 py-0.5 rounded bg-[#101C15]/80 border border-[#52734D]/50 text-[#78B65A]">
                SPRING
              </span>
              <span className="px-2 py-0.5 rounded bg-[#101C15]/80 border border-[#52734D]/50 text-[#2C6B38]">
                SUMMER
              </span>
              <span className="px-2 py-0.5 rounded bg-[#101C15]/80 border border-[#52734D]/50 text-[#D37424]">
                AUTUMN
              </span>
              <span className="px-2 py-0.5 rounded bg-[#101C15]/80 border border-[#52734D]/50 text-[#E3EEF7]">
                WINTER
              </span>
            </div>
          </div>
        )}

        {/* CHAPTER 5: THE HIDDEN WORLD */}
        {ch5Visible && (
          <div className="space-y-5 text-left max-w-xl animate-fadeIn duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#101C15]/80 border border-[#90CAF9]/40">
              <span className="scientific-tag text-[#90CAF9]">05 / THE HIDDEN WORLD</span>
            </div>

            <h2 className="font-serif editorial-headline text-[#F4F5EB]">
              Even darkness <br />
              <span className="italic text-[#B9EF78]">is alive.</span>
            </h2>

            <p className="font-sans text-base sm:text-lg text-[#EDE5D5]/80 leading-relaxed">
              When the world becomes quiet, another world awakens. Moonlight reflects upon the river surface while fireflies and bioluminescent fungal threads illuminate the subterranean depths.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs font-mono text-[#B9EF78]">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>BIOLUMINESCENCE ACTIVE : 450nm PHOTON FLUX</span>
            </div>
          </div>
        )}

        {/* CHAPTER 6: EDEN */}
        {ch6Visible && (
          <div className="space-y-6 text-center animate-fadeIn duration-700">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#101C15]/90 border border-[#B9EF78]">
              <span className="scientific-tag text-[#B9EF78]">06 / EDEN COMPLETE</span>
            </div>

            <h2 className="font-serif editorial-headline text-[#F4F5EB]">
              One world. <br />
              <span className="italic text-[#B9EF78]">Infinite connections.</span>
            </h2>

            <p className="font-sans text-base sm:text-xl text-[#EDE5D5]/80 max-w-2xl mx-auto leading-relaxed">
              Nature is not a collection of separate things. It is a living relationship. Suspended in space, EDEN flourishes in perpetual biological equilibrium.
            </p>

            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => setMode('creator')}
                className="pointer-events-auto flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#B9EF78] text-[#07110C] font-semibold text-sm tracking-wider uppercase hover:bg-[#DCE8B5] transition-all shadow-xl hover:scale-105 active:scale-95"
              >
                <Sliders className="w-4 h-4" />
                <span>Create your Eden</span>
              </button>

              <button
                onClick={() => setMode('explore')}
                className="pointer-events-auto flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#101C15]/90 border border-[#DCE8B5]/30 text-[#F4F5EB] hover:border-[#B9EF78] hover:text-[#B9EF78] font-medium text-sm tracking-wider uppercase transition-all"
              >
                <Compass className="w-4 h-4" />
                <span>Explore the ecosystem</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Subtle Status Bar */}
      <div className="flex items-center justify-between text-xs font-mono text-[#92A38B]/80 border-t border-[#52734D]/20 pt-4">
        <span>PROCEED_SCROLL : {Math.round(scrollProgress * 100)}%</span>
        <span>EQUILIBRIUM : STABLE</span>
      </div>
    </div>
  );
}
