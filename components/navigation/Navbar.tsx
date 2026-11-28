'use client';

import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Compass, Sliders, Menu, X, ArrowUpRight } from 'lucide-react';
import { useEcosystemStore } from '@/stores/useEcosystemStore';
import { natureAudio } from '@/lib/audioSynthesis';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);

  const mode = useEcosystemStore((state) => state.mode);
  const setMode = useEcosystemStore((state) => state.setMode);
  const soundEnabled = useEcosystemStore((state) => state.soundEnabled);
  const toggleSound = useEcosystemStore((state) => state.toggleSound);
  const scrollProgress = useEcosystemStore((state) => state.scrollProgress);

  // Sync Web Audio synthesis when sound toggle changes
  useEffect(() => {
    if (natureAudio) {
      if (soundEnabled) {
        natureAudio.start();
      } else {
        natureAudio.stop();
      }
    }
  }, [soundEnabled]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolledPastHero(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToChapter = (targetProgress: number) => {
    setMode('story');
    setMobileMenuOpen(false);
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: targetProgress * scrollHeight,
      behavior: 'smooth',
    });
  };

  return (
    <>
      {/* Top Floating Navigation Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 transition-all duration-300 ${
          isScrolledPastHero
            ? 'py-3 bg-[#07110C]/90 backdrop-blur-xl border-b border-[#52734D]/25 shadow-2xl'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Left Brand Identifier with Glass Badge */}
          <div
            onClick={() => scrollToChapter(0)}
            className="cursor-pointer group flex flex-col px-3.5 py-1.5 rounded-2xl bg-[#101C15]/85 backdrop-blur-md border border-[#DCE8B5]/15 shadow-xl hover:border-[#B9EF78]/40 transition-all"
          >
            <span className="font-serif text-2xl sm:text-3xl tracking-wider text-[#F4F5EB] group-hover:text-[#B9EF78] transition-colors leading-none">
              EDEN<span className="text-[#B9EF78]">.</span>
            </span>
            <span className="scientific-tag text-[0.62rem] text-[#92A38B] tracking-widest mt-0.5">
              A living experience
            </span>
          </div>

          {/* Center Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-1 bg-[#101C15]/85 backdrop-blur-md px-5 py-2 rounded-full border border-[#DCE8B5]/15 shadow-xl">
            <button
              onClick={() => scrollToChapter(0.02)}
              className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full transition-colors ${
                mode === 'story' && scrollProgress < 0.25
                  ? 'text-[#B9EF78] bg-[#52734D]/25 font-semibold'
                  : 'text-[#EDE5D5]/80 hover:text-[#F4F5EB]'
              }`}
            >
              Genesis
            </button>
            <button
              onClick={() => scrollToChapter(0.4)}
              className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full transition-colors ${
                mode === 'story' && scrollProgress >= 0.25 && scrollProgress < 0.55
                  ? 'text-[#B9EF78] bg-[#52734D]/25 font-semibold'
                  : 'text-[#EDE5D5]/80 hover:text-[#F4F5EB]'
              }`}
            >
              Ecosystem
            </button>
            <button
              onClick={() => scrollToChapter(0.62)}
              className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full transition-colors ${
                mode === 'story' && scrollProgress >= 0.55 && scrollProgress < 0.8
                  ? 'text-[#B9EF78] bg-[#52734D]/25 font-semibold'
                  : 'text-[#EDE5D5]/80 hover:text-[#F4F5EB]'
              }`}
            >
              Seasons
            </button>
            <button
              onClick={() => {
                if (mode !== 'creator') {
                  setMode('creator');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setMode('story');
                }
              }}
              className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full transition-colors flex items-center gap-1.5 ${
                mode === 'creator'
                  ? 'text-[#07110C] bg-[#B9EF78] font-bold shadow-md'
                  : 'text-[#EDE5D5]/80 hover:text-[#B9EF78]'
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>Create</span>
            </button>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Audio Toggle */}
            <button
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Mute environmental sound' : 'Unmute environmental sound'}
              className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs tracking-wider transition-all duration-300 ${
                soundEnabled
                  ? 'bg-[#52734D]/30 border-[#B9EF78] text-[#B9EF78] shadow-sm'
                  : 'bg-[#101C15]/85 border-[#DCE8B5]/15 text-[#92A38B] hover:text-[#F4F5EB]'
              }`}
            >
              {soundEnabled ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                  <span className="hidden sm:inline font-mono">Sound ON</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline font-mono">Sound OFF</span>
                </>
              )}
            </button>

            {/* Explore Mode Switcher */}
            <button
              onClick={() => {
                if (mode !== 'explore') {
                  setMode('explore');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                } else {
                  setMode('story');
                }
              }}
              className={`hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs tracking-wider font-semibold transition-all ${
                mode === 'explore'
                  ? 'bg-[#B9EF78] text-[#07110C] border-[#B9EF78] shadow-lg shadow-[#B9EF78]/20'
                  : 'bg-[#101C15]/85 text-[#EDE5D5] border-[#DCE8B5]/20 hover:border-[#B9EF78] hover:text-[#B9EF78]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span>{mode === 'explore' ? 'Exit Explore' : 'Explore 3D'}</span>
            </button>

            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-full bg-[#101C15]/80 border border-[#DCE8B5]/20 text-[#EDE5D5]"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#07110C]/98 backdrop-blur-2xl flex flex-col justify-center px-8 py-12 md:hidden">
          <div className="space-y-6">
            <span className="scientific-tag text-[#92A38B]">Index Navigation</span>
            <div className="flex flex-col gap-5">
              <button
                onClick={() => scrollToChapter(0.02)}
                className="text-left font-serif text-3xl text-[#EDE5D5] hover:text-[#B9EF78] flex items-center justify-between"
              >
                <span>01 — Genesis</span>
                <ArrowUpRight className="w-5 h-5 opacity-60" />
              </button>
              <button
                onClick={() => scrollToChapter(0.4)}
                className="text-left font-serif text-3xl text-[#EDE5D5] hover:text-[#B9EF78] flex items-center justify-between"
              >
                <span>02 — Ecosystem</span>
                <ArrowUpRight className="w-5 h-5 opacity-60" />
              </button>
              <button
                onClick={() => scrollToChapter(0.62)}
                className="text-left font-serif text-3xl text-[#EDE5D5] hover:text-[#B9EF78] flex items-center justify-between"
              >
                <span>03 — Seasons</span>
                <ArrowUpRight className="w-5 h-5 opacity-60" />
              </button>
              <button
                onClick={() => {
                  setMode('creator');
                  setMobileMenuOpen(false);
                }}
                className="text-left font-serif text-3xl text-[#B9EF78] flex items-center justify-between"
              >
                <span>04 — Create Your Eden</span>
                <Sliders className="w-5 h-5" />
              </button>
              <button
                onClick={() => {
                  setMode(mode === 'explore' ? 'story' : 'explore');
                  setMobileMenuOpen(false);
                }}
                className="text-left font-serif text-3xl text-[#EDE5D5] flex items-center justify-between"
              >
                <span>05 — 3D Nature Exploration</span>
                <Compass className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
