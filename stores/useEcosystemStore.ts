import { create } from 'zustand';
import { EcosystemParams, HotspotInfo, InteractionMode, SeasonType, TimeOfDayType, WeatherType, EnvironmentType } from '@/types/ecosystem';

export const HOTSPOTS_DATA: HotspotInfo[] = [
  {
    id: 'seed-roots',
    name: 'Radicle & Root Anchor',
    scientificName: 'Radicula Primordium',
    category: 'Flora',
    summary: 'The primary anchoring system penetrating mineral strata to establish hydraulic equilibrium.',
    ecologicalRole: 'Extracts subterranean moisture, stabilizes the soil against erosion, and channels sugars down to fungal partners.',
    interconnectedWith: ['Mycelium Network', 'Soil Strata', 'Hydrological Basin'],
    worldPosition: [0, -1.2, 0],
    cameraTarget: [0, -1.2, 0],
    cameraPosition: [1.8, -0.6, 2.4],
  },
  {
    id: 'mycelium',
    name: 'Mycelial Nutrient Highway',
    scientificName: 'Hyphae Symbiotica',
    category: 'Mycology',
    summary: 'An underground organic neural grid transferring nitrogen, phosphorus, and biochemical alarm signals across tree species.',
    ecologicalRole: 'Connects diverse plant species in mutualistic trade, exchanging rock-derived minerals for photosynthetic carbohydrates.',
    interconnectedWith: ['Canopy Biomass', 'Soil Strata', 'Radicle & Root Anchor'],
    worldPosition: [-1.4, -0.8, 0.9],
    cameraTarget: [-1.2, -0.7, 0.8],
    cameraPosition: [-0.5, -0.2, 2.5],
  },
  {
    id: 'canopy',
    name: 'Emergent Forest Canopy',
    scientificName: 'Stratum Superius',
    category: 'Flora',
    summary: 'The upper chlorophyll layer converting solar photons into chemical energy via photosynthesis.',
    ecologicalRole: 'Generates atmospheric oxygen, buffers torrential rainfall impact, and creates microclimates for epiphyte diversity.',
    interconnectedWith: ['Atmospheric Vapor', 'Pollinators & Wildlife', 'Hydrological Basin'],
    worldPosition: [0.8, 2.2, -0.3],
    cameraTarget: [0.6, 2.0, -0.2],
    cameraPosition: [2.5, 3.0, 2.2],
  },
  {
    id: 'river-waterfall',
    name: 'Alpine Hydrological Fall',
    scientificName: 'Hydrogenesis Perennis',
    category: 'Hydrology',
    summary: 'A perpetual gravity-driven freshwater cycle nourishing lower moss shelves and oxygenating the riparian corridor.',
    ecologicalRole: 'Distributes dissolved oxygen and minerals down the slopes, fostering humid micro-niches for ferns and bryophytes.',
    interconnectedWith: ['Atmospheric Vapor', 'Mycelial Nutrient Highway', 'Canopy Biomass'],
    worldPosition: [-0.4, 0.4, 1.8],
    cameraTarget: [-0.3, 0.3, 1.4],
    cameraPosition: [-1.2, 1.2, 3.8],
  },
  {
    id: 'wildlife-butterflies',
    name: 'Bioluminescent Pollinators',
    scientificName: 'Lepidoptera Aetheria',
    category: 'Fauna',
    summary: 'Winged biocatalysts navigating pheromone and electromagnetic gradients to cross-pollinate flowering angiosperms.',
    ecologicalRole: 'Enables genetic diversity across isolated micro-biomes and indicates environmental purity.',
    interconnectedWith: ['Canopy Biomass', 'Radicle & Root Anchor'],
    worldPosition: [1.2, 1.3, 1.0],
    cameraTarget: [1.0, 1.2, 0.8],
    cameraPosition: [2.0, 1.8, 2.5],
  },
  {
    id: 'soil-strata',
    name: 'Humus & Geological Core',
    scientificName: 'Pedosphere Substratum',
    category: 'Geology',
    summary: 'Decomposed organic matter merged with ancient volcanic basalt, forming the foundation of all terrestrial vitality.',
    ecologicalRole: 'Sequestering carbon, buffering pH, and acting as a slow-release chemical reservoir.',
    interconnectedWith: ['Radicle & Root Anchor', 'Mycelial Nutrient Highway', 'Alpine Hydrological Fall'],
    worldPosition: [0.3, -1.8, -0.5],
    cameraTarget: [0.2, -1.6, -0.4],
    cameraPosition: [1.6, -1.0, 2.2],
  },
];

export const DEFAULT_PARAMS: EcosystemParams = {
  environment: 'temperate',
  season: 'spring',
  weather: 'clear',
  timeOfDay: 'daylight',
  treeDensity: 0.65,
  vegetationDensity: 0.75,
  waterVisibility: 0.9,
  windIntensity: 0.5,
  cloudDensity: 0.4,
};

interface EcosystemStoreState {
  // Modes & Scrollytelling
  mode: InteractionMode;
  scrollProgress: number; // 0.0 - 1.0
  activeChapterIndex: number;
  
  // Customization Params
  params: EcosystemParams;
  
  // Exploration
  selectedHotspot: HotspotInfo | null;
  hoveredHotspot: string | null;
  
  // Audio
  soundEnabled: boolean;
  masterVolume: number;
  
  // Performance & System
  isLoaded: boolean;
  loadProgress: number;
  quality: 'high' | 'medium' | 'low';
  reducedMotion: boolean;
  
  // Actions
  setMode: (mode: InteractionMode) => void;
  setScrollProgress: (progress: number) => void;
  setActiveChapterIndex: (index: number) => void;
  setParams: (partial: Partial<EcosystemParams>) => void;
  resetParams: () => void;
  randomizeParams: () => void;
  selectHotspot: (hotspot: HotspotInfo | null) => void;
  setHoveredHotspot: (id: string | null) => void;
  toggleSound: () => void;
  setSoundEnabled: (enabled: boolean) => void;
  setMasterVolume: (volume: number) => void;
  setLoadProgress: (progress: number) => void;
  setIsLoaded: (loaded: boolean) => void;
  setQuality: (quality: 'high' | 'medium' | 'low') => void;
}

export const useEcosystemStore = create<EcosystemStoreState>((set, get) => ({
  mode: 'story',
  scrollProgress: 0,
  activeChapterIndex: 0,
  
  params: { ...DEFAULT_PARAMS },
  
  selectedHotspot: null,
  hoveredHotspot: null,
  
  soundEnabled: false,
  masterVolume: 0.7,
  
  isLoaded: false,
  loadProgress: 0,
  quality: 'high',
  reducedMotion: false,
  
  setMode: (mode) => set({ mode }),
  setScrollProgress: (scrollProgress) => {
    // Determine active chapter (0 to 5)
    let activeChapterIndex = 0;
    if (scrollProgress >= 0.88) activeChapterIndex = 5;
    else if (scrollProgress >= 0.72) activeChapterIndex = 4;
    else if (scrollProgress >= 0.52) activeChapterIndex = 3;
    else if (scrollProgress >= 0.32) activeChapterIndex = 2;
    else if (scrollProgress >= 0.15) activeChapterIndex = 1;
    else activeChapterIndex = 0;
    
    set({ scrollProgress, activeChapterIndex });
  },
  setActiveChapterIndex: (activeChapterIndex) => set({ activeChapterIndex }),
  
  setParams: (partial) =>
    set((state) => ({ params: { ...state.params, ...partial } })),
    
  resetParams: () => set({ params: { ...DEFAULT_PARAMS } }),
  
  randomizeParams: () => {
    const envs: EnvironmentType[] = ['tropical', 'temperate', 'alpine', 'desert'];
    const seasons: SeasonType[] = ['spring', 'summer', 'autumn', 'winter'];
    const weathers: WeatherType[] = ['clear', 'rain', 'fog', 'snow'];
    const times: TimeOfDayType[] = ['sunrise', 'daylight', 'sunset', 'night'];
    
    const randomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];
    
    set({
      params: {
        environment: randomItem(envs),
        season: randomItem(seasons),
        weather: randomItem(weathers),
        timeOfDay: randomItem(times),
        treeDensity: Math.round((0.3 + Math.random() * 0.7) * 100) / 100,
        vegetationDensity: Math.round((0.3 + Math.random() * 0.7) * 100) / 100,
        waterVisibility: Math.round((0.5 + Math.random() * 0.5) * 100) / 100,
        windIntensity: Math.round((0.2 + Math.random() * 0.8) * 100) / 100,
        cloudDensity: Math.round((0.1 + Math.random() * 0.9) * 100) / 100,
      },
    });
  },
  
  selectHotspot: (hotspot) => set({ selectedHotspot: hotspot }),
  setHoveredHotspot: (id) => set({ hoveredHotspot: id }),
  
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
  setMasterVolume: (volume) => set({ masterVolume: volume }),
  
  setLoadProgress: (loadProgress) => set({ loadProgress }),
  setIsLoaded: (isLoaded) => set({ isLoaded }),
  setQuality: (quality) => set({ quality }),
}));
