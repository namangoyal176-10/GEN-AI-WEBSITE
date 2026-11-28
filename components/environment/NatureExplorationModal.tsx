'use client';

import React from 'react';
import { X, Network, Compass, ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';
import { useEcosystemStore, HOTSPOTS_DATA } from '@/stores/useEcosystemStore';

export function NatureExplorationModal() {
  const mode = useEcosystemStore((state) => state.mode);
  const setMode = useEcosystemStore((state) => state.setMode);
  const selectedHotspot = useEcosystemStore((state) => state.selectedHotspot);
  const selectHotspot = useEcosystemStore((state) => state.selectHotspot);

  if (mode !== 'explore') return null;

  const currentIndex = selectedHotspot
    ? HOTSPOTS_DATA.findIndex((h) => h.id === selectedHotspot.id)
    : -1;

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % HOTSPOTS_DATA.length;
    selectHotspot(HOTSPOTS_DATA[nextIdx]);
  };

  const handlePrev = () => {
    const prevIdx = (currentIndex - 1 + HOTSPOTS_DATA.length) % HOTSPOTS_DATA.length;
    selectHotspot(HOTSPOTS_DATA[prevIdx]);
  };

  const selectByName = (name: string) => {
    const found = HOTSPOTS_DATA.find((h) => h.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(h.name.toLowerCase()));
    if (found) selectHotspot(found);
  };

  return (
    <div className="fixed inset-0 z-40 pointer-events-none flex flex-col justify-between p-4 sm:p-8">
      {/* Top Banner: Exploration Mode Status */}
      <div className="pointer-events-auto flex items-center justify-between max-w-4xl mx-auto w-full mt-16 sm:mt-14 px-4 py-2.5 rounded-full bg-[#101C15]/90 backdrop-blur-md border border-[#DCE8B5]/20 shadow-2xl">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#B9EF78] animate-pulse" />
          <span className="font-serif text-sm sm:text-base text-[#F4F5EB] font-medium">
            3D Nature Exploration Mode
          </span>
          <span className="hidden sm:inline text-xs font-mono text-[#92A38B]">
            — Click markers or select below
          </span>
        </div>

        <button
          onClick={() => {
            selectHotspot(null);
            setMode('story');
          }}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#07110C] border border-[#52734D]/40 text-xs font-mono text-[#EDE5D5] hover:text-[#B9EF78] hover:border-[#B9EF78] transition-all"
        >
          <span>Return to Narrative</span>
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Selected Element Information Card */}
      {selectedHotspot ? (
        <div className="pointer-events-auto max-w-xl mx-auto w-full mb-6 bg-[#101C15]/95 backdrop-blur-xl border border-[#B9EF78]/30 rounded-3xl p-6 sm:p-8 shadow-2xl animate-fadeIn">
          {/* Header row */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-2 py-0.5 rounded text-[0.65rem] font-mono uppercase bg-[#52734D]/30 text-[#B9EF78] border border-[#52734D]/50">
                  {selectedHotspot.category}
                </span>
                <span className="text-xs font-mono italic text-[#92A38B]">
                  {selectedHotspot.scientificName}
                </span>
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F4F5EB]">
                {selectedHotspot.name}
              </h3>
            </div>

            <button
              onClick={() => selectHotspot(null)}
              className="p-1.5 rounded-full bg-[#07110C]/80 border border-[#DCE8B5]/20 text-[#92A38B] hover:text-[#F4F5EB]"
              aria-label="Close details"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Ecological Role & Description */}
          <p className="text-sm text-[#EDE5D5]/90 leading-relaxed mb-4">
            {selectedHotspot.summary}
          </p>

          <div className="p-3.5 rounded-xl bg-[#07110C]/70 border border-[#52734D]/25 mb-5">
            <span className="block scientific-tag text-[0.62rem] text-[#B9EF78] mb-1">
              Ecological Role
            </span>
            <p className="text-xs sm:text-sm text-[#EDE5D5]/80 leading-relaxed">
              {selectedHotspot.ecologicalRole}
            </p>
          </div>

          {/* Interconnected Network Links */}
          <div className="mb-6">
            <span className="flex items-center gap-1.5 scientific-tag text-[0.62rem] text-[#92A38B] mb-2">
              <Network className="w-3 h-3 text-[#B9EF78]" />
              <span>Interconnected Ecosystem Systems</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {selectedHotspot.interconnectedWith.map((conn, i) => (
                <button
                  key={i}
                  onClick={() => selectByName(conn)}
                  className="group flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#07110C]/80 border border-[#DCE8B5]/20 hover:border-[#B9EF78] text-xs font-mono text-[#DCE8B5] hover:text-[#B9EF78] transition-all"
                >
                  <span>{conn}</span>
                  <ArrowRight className="w-3 h-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                </button>
              ))}
            </div>
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center justify-between pt-4 border-t border-[#52734D]/20 text-xs font-mono text-[#92A38B]">
            <button
              onClick={handlePrev}
              className="flex items-center gap-1 hover:text-[#F4F5EB] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous System</span>
            </button>
            <span>
              {currentIndex + 1} of {HOTSPOTS_DATA.length}
            </span>
            <button
              onClick={handleNext}
              className="flex items-center gap-1 hover:text-[#F4F5EB] transition-colors"
            >
              <span>Next System</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Prompt Carousel if none selected */
        <div className="pointer-events-auto max-w-xl mx-auto w-full mb-6 bg-[#101C15]/85 backdrop-blur-md border border-[#DCE8B5]/20 rounded-2xl p-5 text-center shadow-xl">
          <p className="font-serif text-lg text-[#F4F5EB] mb-3">
            Select an ecological system to inspect its interconnected function:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {HOTSPOTS_DATA.map((spot) => (
              <button
                key={spot.id}
                onClick={() => selectHotspot(spot)}
                className="px-3.5 py-1.5 rounded-full bg-[#07110C]/80 border border-[#52734D]/40 hover:border-[#B9EF78] text-xs font-mono text-[#DCE8B5] hover:text-[#B9EF78] transition-all"
              >
                {spot.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
