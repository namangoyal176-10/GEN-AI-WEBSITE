'use client';

import React from 'react';
import { useEcosystemStore } from '@/stores/useEcosystemStore';

const CHAPTERS = [
  { id: 1, label: '01 / GENESIS', range: [0, 0.15] },
  { id: 2, label: '02 / AWAKENING', range: [0.15, 0.32] },
  { id: 3, label: '03 / BALANCE', range: [0.32, 0.52] },
  { id: 4, label: '04 / SEASONS', range: [0.52, 0.72] },
  { id: 5, label: '05 / HIDDEN WORLD', range: [0.72, 0.88] },
  { id: 6, label: '06 / EDEN', range: [0.88, 1.0] },
];

export function ChapterProgress() {
  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);
  const activeChapterIndex = useEcosystemStore((state) => state.activeChapterIndex);
  const mode = useEcosystemStore((state) => state.mode);

  if (mode !== 'story') return null;

  const scrollToChapterIndex = (idx: number) => {
    const targetProgress = CHAPTERS[idx].range[0] + 0.02;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: targetProgress * scrollHeight,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Top Thin Horizontal Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-[#101C15]/40 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#52734D] via-[#B9EF78] to-[#DCE8B5] transition-all duration-100 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      {/* Right Vertical Chapter Navigation Widget (Desktop) */}
      <aside className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-end gap-5 pointer-events-auto">
        <div className="flex flex-col items-end gap-3 bg-[#101C15]/75 backdrop-blur-md px-3.5 py-4 rounded-2xl border border-[#DCE8B5]/10 shadow-2xl">
          <span className="font-mono text-[0.62rem] text-[#92A38B] tracking-wider mb-1">
            {Math.round(scrollProgress * 100).toString().padStart(2, '0')}%
          </span>

          {CHAPTERS.map((ch, idx) => {
            const isActive = activeChapterIndex === idx;
            return (
              <button
                key={ch.id}
                onClick={() => scrollToChapterIndex(idx)}
                className="group flex items-center gap-3 text-right transition-all"
                aria-label={`Jump to ${ch.label}`}
              >
                {/* Expandable Label on Hover */}
                <span
                  className={`text-[0.68rem] font-mono tracking-widest transition-all duration-300 ${
                    isActive
                      ? 'text-[#B9EF78] opacity-100 font-semibold'
                      : 'text-[#EDE5D5]/50 opacity-0 group-hover:opacity-100'
                  }`}
                >
                  {ch.label}
                </span>

                {/* Indicator Dot / Pill */}
                <div
                  className={`transition-all duration-300 rounded-full ${
                    isActive
                      ? 'w-2 h-6 bg-[#B9EF78] shadow-sm shadow-[#B9EF78]/50'
                      : 'w-2 h-2 bg-[#52734D]/50 group-hover:bg-[#EDE5D5]'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
