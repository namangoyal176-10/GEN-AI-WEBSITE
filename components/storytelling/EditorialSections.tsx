'use client';

import React from 'react';
import { ArrowUpRight, Compass, Sparkles, Sprout, Wind, Droplet, TreePine } from 'lucide-react';

const EDITORIAL_CHAPTERS = [
  {
    num: '01',
    title: 'The Intelligence of Nature',
    subtitle: 'Decentralized ecological computation without central processors',
    lead: 'Trees in an old-growth forest communicate through fungal underground networks, directing nutrients to injured saplings, recognizing kin, and warning neighboring stands of invasive aphids via airborne volatile compounds.',
    points: [
      { label: 'Chemical Synapses', desc: 'Phytohormones transmitted through phloem vessels trigger rapid systemic defense.' },
      { label: 'Resource Redistribution', desc: 'Mother trees supply dying neighbors with photosynthetic carbon during drought.' },
    ],
    icon: TreePine,
  },
  {
    num: '02',
    title: 'A World Beneath Our Feet',
    subtitle: 'The dark subterranean engine supporting all aerial vitality',
    lead: 'A single teaspoon of healthy forest soil contains more microbial organisms than there are humans on Earth. Beneath our steps lies an ancient biological architecture of minerals, decomposed bedrock, and mycelial hyphae.',
    points: [
      { label: 'Carbon Storage', desc: 'The pedosphere sequesters over three times more organic carbon than the entire atmosphere.' },
      { label: 'Hydraulic Lift', desc: 'Deep taproots pull moisture from subterranean aquifers to humidify upper topsoil overnight.' },
    ],
    icon: Sprout,
  },
  {
    num: '03',
    title: 'Everything Is Connected',
    subtitle: 'The perpetual hydrological and nutrient circulation',
    lead: 'Ocean evaporation rises as cumulus clouds, condenses over mountain summits, falls as alpine snowmelt, cascades through forest rivers, and carries volcanic minerals into riparian floodplains. No drop exists in isolation.',
    points: [
      { label: 'Transpiration Cycle', desc: 'A mature canopy oak transpires upwards of 400 liters of purified vapor daily.' },
      { label: 'Riparian Buffers', desc: 'Riverbanks filter silt and chemical runoff, maintaining crystal-clear water purity downstream.' },
    ],
    icon: Droplet,
  },
  {
    num: '04',
    title: 'The Beauty of Change',
    subtitle: 'Seasonal metamorphosis and resilience through impermanence',
    lead: 'Nature never resists transition. Autumn leaves drop to conserve cellular fluids; winter frost stratifies dormant seeds so that spring warmth triggers germination. Every cycle of decay is an act of creation.',
    points: [
      { label: 'Vernalization', desc: 'Seeds require sustained winter cold exposure to unlock their genetic blooming clock.' },
      { label: 'Adaptive Plasticity', desc: 'Leaves adjust chlorophyll density within hours of shifting seasonal light angles.' },
    ],
    icon: Wind,
  },
];

export function EditorialSections() {
  return (
    <section className="relative z-20 bg-[#EDE5D5] text-[#101C15] py-24 sm:py-36 px-6 sm:px-12 lg:px-20 border-t border-[#A37952]/30">
      <div className="max-w-7xl mx-auto space-y-24 sm:space-y-36">
        {/* Exhibition Header */}
        <div className="border-b border-[#101C15]/20 pb-12">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#52734D]" />
            <span className="scientific-tag text-[#52734D] font-mono">
              Botanical Exhibition Monograph
            </span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <h2 className="lg:col-span-8 font-serif text-5xl sm:text-7xl lg:text-8xl tracking-tight leading-[0.95]">
              The Anatomy <br />
              <span className="italic text-[#52734D]">of Living Systems.</span>
            </h2>
            <p className="lg:col-span-4 font-sans text-base sm:text-lg text-[#101C15]/80 leading-relaxed">
              Beyond the digital simulation, nature operates as an interconnected superorganism. Here we examine four core principles governing terrestrial equilibrium.
            </p>
          </div>
        </div>

        {/* 4 Editorial Deep-Dive Articles */}
        <div className="space-y-24 sm:space-y-32">
          {EDITORIAL_CHAPTERS.map((ch, idx) => {
            const Icon = ch.icon;
            const isEven = idx % 2 === 1;

            return (
              <article
                key={ch.num}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
                  isEven ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Text column */}
                <div
                  className={`lg:col-span-7 space-y-6 ${
                    isEven ? 'lg:order-2 lg:col-start-6' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm tracking-widest text-[#52734D] font-bold">
                      CHAPTER {ch.num}
                    </span>
                    <span className="w-8 h-[1px] bg-[#52734D]/40" />
                    <span className="font-mono text-xs uppercase text-[#A37952]">
                      Scientific Monograph
                    </span>
                  </div>

                  <h3 className="font-serif text-4xl sm:text-6xl text-[#101C15] tracking-tight leading-tight">
                    {ch.title}
                  </h3>

                  <p className="font-serif italic text-xl sm:text-2xl text-[#52734D] leading-snug">
                    {ch.subtitle}
                  </p>

                  <p className="font-sans text-base sm:text-lg text-[#101C15]/80 leading-relaxed">
                    {ch.lead}
                  </p>

                  {/* Scientific annotations */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#101C15]/15">
                    {ch.points.map((pt, pIdx) => (
                      <div key={pIdx} className="space-y-1">
                        <span className="font-mono text-xs uppercase tracking-wider text-[#101C15] font-semibold flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#52734D]" />
                          {pt.label}
                        </span>
                        <p className="text-xs sm:text-sm text-[#101C15]/70 leading-relaxed">
                          {pt.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Botanical graphic card */}
                <div
                  className={`lg:col-span-5 ${
                    isEven ? 'lg:order-1 lg:col-start-1' : 'lg:order-2'
                  }`}
                >
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[#101C15] p-8 text-[#F4F5EB] flex flex-col justify-between shadow-2xl border border-[#A37952]/20 group">
                    <div className="flex items-center justify-between">
                      <div className="p-3 rounded-2xl bg-[#52734D]/30 border border-[#B9EF78]/30">
                        <Icon className="w-6 h-6 text-[#B9EF78]" />
                      </div>
                      <span className="font-mono text-xs text-[#92A38B]">
                        SYS_REF : //0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="w-12 h-0.5 bg-[#B9EF78]" />
                      <h4 className="font-serif text-2xl text-[#EDE5D5]">
                        Equilibrium Ratio
                      </h4>
                      <p className="font-mono text-xs text-[#92A38B] leading-relaxed">
                        Dynamic self-regulating loop without external intervention. Entropy continuously counterbalanced by solar influx.
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-mono text-[#DCE8B5]">
                      <span>EQUILIBRIUM COEFF</span>
                      <span>0.984 Φ</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
