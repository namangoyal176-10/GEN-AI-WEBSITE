'use client';

import React from 'react';
import { ArrowUp, Heart, Sprout } from 'lucide-react';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

export function Footer() {
  const setMode = useEcosystemStore((state) => state.setMode);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToChapter = (progress: number) => {
    setMode('story');
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: progress * scrollHeight,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="relative z-20 bg-[#07110C] text-[#F4F5EB] pt-24 pb-16 px-6 sm:px-12 border-t border-[#52734D]/30">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Animated Botanical Seed / Sprout Motif */}
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="relative w-16 h-16 rounded-full bg-[#101C15] border border-[#B9EF78]/30 flex items-center justify-center shadow-lg shadow-[#B9EF78]/10 group cursor-pointer" onClick={scrollToTop}>
            <Sprout className="w-7 h-7 text-[#B9EF78] group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 rounded-full border border-[#B9EF78]/20 animate-ping opacity-30" />
          </div>

          <div className="space-y-3 max-w-2xl">
            <h3 className="font-serif text-4xl sm:text-6xl text-[#F4F5EB] tracking-tight">
              Protect what makes <br />
              <span className="italic text-[#B9EF78]">us possible.</span>
            </h3>
            <p className="font-serif italic text-lg sm:text-xl text-[#EDE5D5]/70">
              Everything begins with balance.
            </p>
          </div>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-12 border-t border-[#52734D]/20">
          <div>
            <span className="font-serif text-2xl text-[#F4F5EB] block mb-2">
              EDEN<span className="text-[#B9EF78]">.</span>
            </span>
            <p className="text-xs font-mono text-[#92A38B] leading-relaxed">
              An interactive 3D digital art exhibition combined with a living miniature ecosystem.
            </p>
          </div>

          <div className="space-y-2">
            <span className="scientific-tag text-xs text-[#B9EF78] block mb-2">
              Narrative Chapters
            </span>
            <ul className="space-y-1.5 text-xs font-mono text-[#EDE5D5]/80">
              <li>
                <button onClick={() => scrollToChapter(0.02)} className="hover:text-[#B9EF78] transition-colors">
                  01 — The Genesis
                </button>
              </li>
              <li>
                <button onClick={() => scrollToChapter(0.22)} className="hover:text-[#B9EF78] transition-colors">
                  02 — The Awakening
                </button>
              </li>
              <li>
                <button onClick={() => scrollToChapter(0.42)} className="hover:text-[#B9EF78] transition-colors">
                  03 — The Balance
                </button>
              </li>
              <li>
                <button onClick={() => scrollToChapter(0.62)} className="hover:text-[#B9EF78] transition-colors">
                  04 — The Seasons
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <span className="scientific-tag text-xs text-[#B9EF78] block mb-2">
              Interactive Tools
            </span>
            <ul className="space-y-1.5 text-xs font-mono text-[#EDE5D5]/80">
              <li>
                <button onClick={() => setMode('creator')} className="hover:text-[#B9EF78] transition-colors">
                  Create Your Eden
                </button>
              </li>
              <li>
                <button onClick={() => setMode('explore')} className="hover:text-[#B9EF78] transition-colors">
                  Explore 3D Hotspots
                </button>
              </li>
              <li>
                <button onClick={() => scrollToChapter(0.85)} className="hover:text-[#B9EF78] transition-colors">
                  Nocturnal Bioluminescence
                </button>
              </li>
            </ul>
          </div>

          <div className="flex flex-col justify-between items-start sm:items-end">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#101C15] border border-[#DCE8B5]/20 text-xs font-mono text-[#EDE5D5] hover:text-[#B9EF78] hover:border-[#B9EF78] transition-all"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
            <span className="text-[0.62rem] font-mono text-[#92A38B] pt-4">
              VERSION 2.0.4 — WEBGL 2
            </span>
          </div>
        </div>

        {/* Bottom Legal / Independent Conceptual Disclosure */}
        <div className="pt-8 border-t border-[#52734D]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.68rem] font-mono text-[#92A38B]/80 text-center sm:text-left">
          <p>
            EDEN is an independent conceptual interactive 3D digital art experience designed for botanical and ecological appreciation.
          </p>
          <p className="flex items-center gap-1">
            <span>Nature Reengineered © {new Date().getFullYear()}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
