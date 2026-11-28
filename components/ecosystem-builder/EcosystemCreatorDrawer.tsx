'use client';

import React, { useState, useEffect } from 'react';
import {
  Sliders,
  X,
  Shuffle,
  Camera,
  Share2,
  Bookmark,
  Check,
  RotateCcw,
  Sun,
  CloudRain,
  Wind,
  Trees,
  Droplets,
  Layers,
} from 'lucide-react';
import { useEcosystemStore } from '@/stores/useEcosystemStore';
import { EnvironmentType, SeasonType, WeatherType, TimeOfDayType } from '@/types/ecosystem';

const ENVIRONMENTS: { id: EnvironmentType; label: string }[] = [
  { id: 'temperate', label: 'Temperate Forest' },
  { id: 'tropical', label: 'Tropical Biome' },
  { id: 'alpine', label: 'Alpine Meadow' },
  { id: 'desert', label: 'Desert Plateau' },
];

const SEASONS: { id: SeasonType; label: string }[] = [
  { id: 'spring', label: 'Spring' },
  { id: 'summer', label: 'Summer' },
  { id: 'autumn', label: 'Autumn' },
  { id: 'winter', label: 'Winter' },
];

const WEATHERS: { id: WeatherType; label: string }[] = [
  { id: 'clear', label: 'Clear Sky' },
  { id: 'rain', label: 'Rain Shower' },
  { id: 'fog', label: 'Alpine Fog' },
  { id: 'snow', label: 'Frost / Snow' },
];

const TIMES_OF_DAY: { id: TimeOfDayType; label: string }[] = [
  { id: 'sunrise', label: 'Sunrise' },
  { id: 'daylight', label: 'Midday' },
  { id: 'sunset', label: 'Sunset' },
  { id: 'night', label: 'Night' },
];

export function EcosystemCreatorDrawer() {
  const mode = useEcosystemStore((state) => state.mode);
  const setMode = useEcosystemStore((state) => state.setMode);
  const params = useEcosystemStore((state) => state.params);
  const setParams = useEcosystemStore((state) => state.setParams);
  const resetParams = useEcosystemStore((state) => state.resetParams);
  const randomizeParams = useEcosystemStore((state) => state.randomizeParams);

  const [savedSuccess, setSavedSuccess] = useState(false);
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  // Load configuration from URL on mount if present
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urlParams = new URLSearchParams(window.location.search);
    const env = urlParams.get('env') as EnvironmentType | null;
    const season = urlParams.get('season') as SeasonType | null;
    const weather = urlParams.get('weather') as WeatherType | null;
    const time = urlParams.get('time') as TimeOfDayType | null;
    const tree = urlParams.get('tree');
    const veg = urlParams.get('veg');

    if (env || season || weather || time) {
      setParams({
        ...(env && { environment: env }),
        ...(season && { season }),
        ...(weather && { weather }),
        ...(time && { timeOfDay: time }),
        ...(tree && { treeDensity: parseFloat(tree) }),
        ...(veg && { vegetationDensity: parseFloat(veg) }),
      });
    }
  }, [setParams]);

  if (mode !== 'creator') return null;

  // Save to LocalStorage
  const handleSaveLocal = () => {
    try {
      localStorage.setItem('eden_custom_ecosystem', JSON.stringify(params));
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch {
      // Ignored
    }
  };

  // Generate shareable URL
  const handleShareURL = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('env', params.environment);
    url.searchParams.set('season', params.season);
    url.searchParams.set('weather', params.weather);
    url.searchParams.set('time', params.timeOfDay);
    url.searchParams.set('tree', params.treeDensity.toString());
    url.searchParams.set('veg', params.vegetationDensity.toString());

    navigator.clipboard.writeText(url.toString());
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  // Export 3D WebGL Canvas to PNG
  const handleDownloadScreenshot = () => {
    const canvas = document.querySelector('canvas');
    if (!canvas) return;

    const dataURL = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = `eden-${params.environment}-${params.season}-${Date.now()}.png`;
    link.href = dataURL;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-40 pointer-events-none flex justify-end p-4 sm:p-6 lg:p-8 pt-20 sm:pt-24">
      {/* Main Botanical Control Drawer */}
      <aside
        className={`pointer-events-auto w-full sm:w-[420px] max-h-[92vh] overflow-y-auto bg-[#101C15]/95 backdrop-blur-2xl border border-[#DCE8B5]/20 rounded-3xl p-6 sm:p-7 shadow-2xl transition-all duration-300 flex flex-col justify-between ${
          collapsed ? 'translate-x-[110%]' : 'translate-x-0'
        }`}
      >
        <div className="space-y-6">
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-[#52734D]/25">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sliders className="w-4 h-4 text-[#B9EF78]" />
                <span className="scientific-tag text-[#B9EF78]">Instrument Model v4</span>
              </div>
              <h2 className="font-serif text-2xl text-[#F4F5EB]">
                Create Your Eden
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={randomizeParams}
                title="Randomize Ecosystem"
                className="p-2 rounded-full bg-[#07110C] border border-[#52734D]/40 text-[#EDE5D5] hover:text-[#B9EF78] hover:border-[#B9EF78] transition-all"
                aria-label="Randomize settings"
              >
                <Shuffle className="w-4 h-4" />
              </button>
              <button
                onClick={() => setMode('story')}
                title="Exit to Narrative"
                className="p-2 rounded-full bg-[#07110C] border border-[#52734D]/40 text-[#EDE5D5] hover:text-[#B9EF78] hover:border-[#B9EF78] transition-all"
                aria-label="Exit creator"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Biome Selection */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-mono uppercase text-[#92A38B] tracking-wider">
              <Layers className="w-3.5 h-3.5 text-[#B9EF78]" />
              <span>Biome Geography</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {ENVIRONMENTS.map((env) => (
                <button
                  key={env.id}
                  onClick={() => setParams({ environment: env.id })}
                  className={`px-3 py-2 rounded-xl text-xs font-mono tracking-wider transition-all border ${
                    params.environment === env.id
                      ? 'bg-[#B9EF78] text-[#07110C] border-[#B9EF78] font-semibold'
                      : 'bg-[#07110C]/60 text-[#EDE5D5]/80 border-[#52734D]/30 hover:border-[#DCE8B5]'
                  }`}
                >
                  {env.label}
                </button>
              ))}
            </div>
          </div>

          {/* Season Selection */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-mono uppercase text-[#92A38B] tracking-wider">
              <Sun className="w-3.5 h-3.5 text-[#E2A44F]" />
              <span>Season Metamorphosis</span>
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {SEASONS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setParams({ season: s.id })}
                  className={`px-2 py-2 rounded-xl text-xs font-mono text-center tracking-wider transition-all border ${
                    params.season === s.id
                      ? 'bg-[#E2A44F] text-[#07110C] border-[#E2A44F] font-semibold'
                      : 'bg-[#07110C]/60 text-[#EDE5D5]/80 border-[#52734D]/30 hover:border-[#EDE5D5]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Weather & Atmosphere */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-mono uppercase text-[#92A38B] tracking-wider">
              <CloudRain className="w-3.5 h-3.5 text-[#A7C7E7]" />
              <span>Weather Atmosphere</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {WEATHERS.map((w) => (
                <button
                  key={w.id}
                  onClick={() => setParams({ weather: w.id })}
                  className={`px-3 py-2 rounded-xl text-xs font-mono tracking-wider transition-all border ${
                    params.weather === w.id
                      ? 'bg-[#A7C7E7] text-[#07110C] border-[#A7C7E7] font-semibold'
                      : 'bg-[#07110C]/60 text-[#EDE5D5]/80 border-[#52734D]/30 hover:border-[#EDE5D5]'
                  }`}
                >
                  {w.label}
                </button>
              ))}
            </div>
          </div>

          {/* Time of Day */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-mono uppercase text-[#92A38B] tracking-wider">
              <Sun className="w-3.5 h-3.5 text-[#B9EF78]" />
              <span>Solar Cycle</span>
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {TIMES_OF_DAY.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setParams({ timeOfDay: t.id })}
                  className={`px-2 py-2 rounded-xl text-xs font-mono text-center tracking-wider transition-all border ${
                    params.timeOfDay === t.id
                      ? 'bg-[#B9EF78] text-[#07110C] border-[#B9EF78] font-semibold'
                      : 'bg-[#07110C]/60 text-[#EDE5D5]/80 border-[#52734D]/30 hover:border-[#EDE5D5]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Continuous Sliders */}
          <div className="space-y-4 pt-2 border-t border-[#52734D]/25">
            {/* Tree Density */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-[#EDE5D5]">
                <span className="flex items-center gap-1.5 text-[#92A38B]">
                  <Trees className="w-3.5 h-3.5 text-[#B9EF78]" /> Tree Density
                </span>
                <span>{Math.round(params.treeDensity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={params.treeDensity}
                onChange={(e) => setParams({ treeDensity: parseFloat(e.target.value) })}
                className="w-full accent-[#B9EF78] bg-[#07110C] rounded-lg h-1.5 cursor-pointer"
              />
            </div>

            {/* Vegetation Density */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-[#EDE5D5]">
                <span className="flex items-center gap-1.5 text-[#92A38B]">
                  <Droplets className="w-3.5 h-3.5 text-[#B9EF78]" /> Ground Flora
                </span>
                <span>{Math.round(params.vegetationDensity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={params.vegetationDensity}
                onChange={(e) => setParams({ vegetationDensity: parseFloat(e.target.value) })}
                className="w-full accent-[#B9EF78] bg-[#07110C] rounded-lg h-1.5 cursor-pointer"
              />
            </div>

            {/* Wind Intensity */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono text-[#EDE5D5]">
                <span className="flex items-center gap-1.5 text-[#92A38B]">
                  <Wind className="w-3.5 h-3.5 text-[#B9EF78]" /> Wind Velocity
                </span>
                <span>{Math.round(params.windIntensity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={params.windIntensity}
                onChange={(e) => setParams({ windIntensity: parseFloat(e.target.value) })}
                className="w-full accent-[#B9EF78] bg-[#07110C] rounded-lg h-1.5 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons: Export Screenshot, Share Link, Save Local, Reset */}
        <div className="pt-6 border-t border-[#52734D]/25 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleDownloadScreenshot}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#07110C] border border-[#B9EF78]/40 text-[#B9EF78] hover:bg-[#B9EF78] hover:text-[#07110C] text-xs font-mono tracking-wider transition-all"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Capture PNG</span>
            </button>

            <button
              onClick={handleShareURL}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#07110C] border border-[#DCE8B5]/30 text-[#EDE5D5] hover:border-[#B9EF78] hover:text-[#B9EF78] text-xs font-mono tracking-wider transition-all"
            >
              {copiedSuccess ? <Check className="w-3.5 h-3.5 text-[#B9EF78]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedSuccess ? 'Link Copied!' : 'Share Link'}</span>
            </button>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-[#92A38B] pt-1">
            <button
              onClick={handleSaveLocal}
              className="flex items-center gap-1 hover:text-[#B9EF78] transition-colors"
            >
              <Bookmark className="w-3 h-3" />
              <span>{savedSuccess ? 'Preset Saved Locally!' : 'Save Preset'}</span>
            </button>
            <button
              onClick={resetParams}
              className="flex items-center gap-1 hover:text-[#F4F5EB] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Defaults</span>
            </button>
          </div>

          <p className="text-[0.62rem] font-mono text-[#92A38B]/60 text-center pt-2">
            Creative ecosystem synthesizer — not a predictive climate model.
          </p>
        </div>
      </aside>
    </div>
  );
}
