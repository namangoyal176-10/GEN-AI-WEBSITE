export type EnvironmentType = 'tropical' | 'temperate' | 'alpine' | 'desert';
export type SeasonType = 'spring' | 'summer' | 'autumn' | 'winter';
export type WeatherType = 'clear' | 'rain' | 'fog' | 'snow';
export type TimeOfDayType = 'sunrise' | 'daylight' | 'sunset' | 'night';
export type InteractionMode = 'story' | 'explore' | 'creator';

export interface EcosystemParams {
  environment: EnvironmentType;
  season: SeasonType;
  weather: WeatherType;
  timeOfDay: TimeOfDayType;
  treeDensity: number; // 0.0 - 1.0
  vegetationDensity: number; // 0.0 - 1.0
  waterVisibility: number; // 0.0 - 1.0
  windIntensity: number; // 0.0 - 1.0
  cloudDensity: number; // 0.0 - 1.0
}

export interface HotspotInfo {
  id: string;
  name: string;
  scientificName: string;
  category: 'Flora' | 'Hydrology' | 'Mycology' | 'Fauna' | 'Geology' | 'Atmosphere';
  summary: string;
  ecologicalRole: string;
  interconnectedWith: string[];
  worldPosition: [number, number, number];
  cameraTarget: [number, number, number];
  cameraPosition: [number, number, number];
}

export interface StoryChapter {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  range: [number, number]; // [startScroll, endScroll] e.g. [0, 0.15]
  headline: string;
  supportingCopy: string;
  scientificBadge: string;
  season: SeasonType;
  timeOfDay: TimeOfDayType;
}
