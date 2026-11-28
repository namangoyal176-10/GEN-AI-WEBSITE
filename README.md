# EDEN — Nature Reengineered
> **Life begins with balance. Everything in nature is connected.**

[![Live on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=for-the-badge&logo=vercel&logoColor=white)](https://gen-ai-website-delta.vercel.app/)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-gen--ai--website--delta.vercel.app-B9EF78?style=for-the-badge&logo=google-chrome&logoColor=07110C)](https://gen-ai-website-delta.vercel.app/)
[![Awwwards Nominee](https://img.shields.io/badge/Awwwards-Site%20of%20the%20Day%20Style-52734D?style=for-the-badge)](https://awwwards.com)
[![Next.js](https://img.shields.io/badge/Next.js-14.2-07110C?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL2-101C15?style=for-the-badge&logo=three.js)](https://threejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-B9EF78?style=for-the-badge&logo=typescript&logoColor=07110C)](https://typescriptlang.org)

---

### 🔗 Live Deployment (Vercel)
👉 **[https://gen-ai-website-delta.vercel.app/](https://gen-ai-website-delta.vercel.app/)**

Experience the live interactive 3D digital ecosystem exhibition online.

---

## 🌐 Deployment Overview

| Resource | URL | Status |
| :--- | :--- | :--- |
| **Live Web App (Vercel)** | [https://gen-ai-website-delta.vercel.app/](https://gen-ai-website-delta.vercel.app/) | ![Production](https://img.shields.io/badge/Status-Live-brightgreen) |
| **GitHub Repository** | [https://github.com/namangoyal176-10/GEN-AI-WEBSITE](https://github.com/namangoyal176-10/GEN-AI-WEBSITE) | ![Source](https://img.shields.io/badge/Branch-main-blue) |

---

An Awwwards-level interactive 3D digital art exhibition combined with a living miniature ecosystem suspended in space. 

---

## 🌿 Core Concept

EDEN is an interactive digital experience exploring the birth, evolution, and interconnectedness of a living miniature natural world. Visitors begin with a single suspended dormant seed within a dark atmospheric void. As they scroll, the seed germinates, primary roots descend into mineral strata, an island formed of basalt and fertile loam emerges, trees branch upward, a river begins flowing into a waterfall, clouds drift overhead, and butterflies dance in the canopy.

All narrative growth stages are completely reversible on backward scroll, synchronizing camera movement, procedural vegetation expansion, seasonal shaders, and diurnal lighting cycles.

---

## 🎨 Visual Direction: Organic Futurism

- **Color Palette**:
  - `Deep Forest`: `#101C15`
  - `Midnight Green`: `#07110C`
  - `Moss Green`: `#52734D`
  - `Botanical Green`: `#DCE8B5`
  - `Warm Sand`: `#EDE5D5`
  - `Earth Brown`: `#A37952`
  - `Muted Sage`: `#92A38B`
  - `Soft White`: `#F4F5EB`
  - `Bioluminescent Green`: `#B9EF78`
- **Typography**:
  - Display: **Cormorant Garamond** (high-contrast editorial serif)
  - Body: **Manrope** (clean, contemporary neutral sans-serif)
  - Scientific Labels: **Space Mono** (precision botanical classification)
- **Atmosphere**: Volumetric sun rays, moving cumulus cloud masses, depth-of-field fog, procedural dust motes, fireflies, and custom GLSL caustics.

---

## 🚀 Key Features

### 1. Reversible Scrollytelling Timeline (750vh)
- **01 / The Genesis (0–15%)**: Suspended seed rotating in darkness; seed coat splits, bioluminescent embryo pulses, primary radicle curls downward, first plumule shoot emerges.
- **02 / The Awakening (15–32%)**: Cross-sectional island emerges from beneath; basalt cone, sedimentary strata, and rich mossy topsoil materialize as roots spread through subterranean layers.
- **03 / The Balance (32–52%)**: Curving river flows across the terrain; cascading waterfall drops off the island cliff with mist spray particles; ancient trees and instanced grass beds wave in the wind.
- **04 / The Seasons (52–72%)**: Seamless GLSL shader metamorphosis through **Spring** (tender buds and rain), **Summer** (dense emerald canopy), **Autumn** (golden copper foliage), and **Winter** (frosted white ice crust and snow particles).
- **05 / The Hidden World (72–88%)**: Sunset transitions into moonlight; nocturnal fireflies wander the canopy, and bioluminescent mycelium threads glow in subterranean layers.
- **06 / EDEN (88–100%)**: Camera pulls back into a grand aerial view revealing the complete miniature floating world suspended in space.

### 2. 3D Nature Exploration Mode
- Interactive raycasted 3D hotspots positioned across the ecosystem:
  - *Radicle & Root Anchor* (Flora)
  - *Mycelial Nutrient Highway* (Mycology)
  - *Emergent Forest Canopy* (Flora)
  - *Alpine Hydrological Fall* (Hydrology)
  - *Bioluminescent Pollinators* (Fauna)
  - *Humus & Geological Core* (Geology)
- Smooth cinematic camera flyover focusing directly on selected biological elements.
- Interconnected ecosystem pills allowing one-click traversal across interdependent ecological relationships.

### 3. Real-Time Botanical Ecosystem Synthesizer (Creator Mode)
- **Biome Presets**: Temperate Forest, Tropical Biome, Alpine Meadow, Desert Plateau.
- **Season Selector**: Spring, Summer, Autumn, Winter.
- **Weather Generator**: Clear Sky, Rain Shower, Alpine Fog, Frost / Snow.
- **Solar Cycle**: Sunrise, Midday, Sunset, Night.
- **Continuous Environmental Sliders**: Tree Density, Ground Flora Density, Wind Velocity.
- **Export & Shareability**:
  - Real-time 3D WebGL Canvas screenshot download (`eden-*.png`).
  - Shareable URL serialization with automatic configuration hydration.
  - Local preset storage in `localStorage`.
  - Free 360-degree orbit and zoom controls.

### 4. Generative Web Audio Nature Synthesizer
- Built with the native **Web Audio API** (100% procedural sound synthesis, zero external MP3/WAV 404 dependencies).
- Real-time lowpass filtered pink-noise wind with LFO breeze oscillation.
- Bandpass-filtered water flow harmonics.
- Generative bird chirp oscillator using dual exponential frequency ramps.
- Dual-oscillator night cricket chirps with amplitude tremolo.
- Seamless sound toggle with smooth gain ramping.

### 5. Warm Sand Editorial Monograph
- High-contrast warm sand editorial sections detailing the science of living systems:
  - *The Intelligence of Nature*
  - *A World Beneath Our Feet*
  - *Everything Is Connected*
  - *The Beauty of Change*
- Asymmetric layout with scientific annotations and biological equilibrium coefficients.

---

## 🛠️ Architecture & Project Structure

```
├── app/
│   ├── globals.css                # Custom theme variables, scrollbar, glassmorphism
│   ├── layout.tsx                 # Root layout with Cormorant, Manrope, Space Mono fonts
│   └── page.tsx                   # Main page orchestrator
├── components/
│   ├── navigation/
│   │   ├── Navbar.tsx             # Floating header with sound toggle, modes, mobile drawer
│   │   └── ChapterProgress.tsx    # Right vertical chapter scrub indicator & top progress bar
│   ├── storytelling/
│   │   ├── ScrollytellingContainer.tsx  # Sticky WebGL container linking scroll progress to state
│   │   ├── ChapterOverlays.tsx    # Responsive masked editorial typography overlays
│   │   └── EditorialSections.tsx  # Warm sand botanical exhibition sections
│   ├── three/
│   │   ├── EdenCanvas.tsx         # R3F Canvas with shadows, fog, and OrbitControls
│   │   ├── CameraController.tsx   # Cinematic smooth camera lerp following scrollytelling path
│   │   ├── SeedCore.tsx           # Floating seed, opening shell, pulsating embryo, radicle
│   │   ├── FloatingIsland.tsx     # Sculpted terrain, strata cross-section, basalt cone
│   │   ├── RootSystem.tsx         # Procedural root splines and glowing mycelium nodes
│   │   ├── ProceduralFlora.tsx    # Ancient trees, branches, instanced grass blades
│   │   ├── WaterFlow.tsx          # Curving river ribbon, waterfall plane, splash mist
│   │   ├── Atmosphere.tsx         # Lighting, clouds, god rays, rain, snow, fireflies
│   │   ├── Wildlife.tsx           # Animated butterflies with wing flap cycles
│   │   └── HotspotMarkers.tsx     # 3D interactive pulse rings and HTML badges
│   ├── environment/
│   │   └── NatureExplorationModal.tsx  # Floating inspection panel for ecosystem systems
│   ├── ecosystem-builder/
│   │   └── EcosystemCreatorDrawer.tsx  # Botanical research instrument drawer & PNG exporter
│   ├── ui/
│   │   ├── CinematicLoader.tsx    # Initial dark green glowing seed preloader
│   │   └── CustomCursor.tsx       # Smooth desktop magnetic ring cursor
│   └── layout/
│       └── Footer.tsx             # Botanical sprout motif, navigation links, and disclosure
├── shaders/
│   ├── waterShader.ts             # Custom GLSL river & waterfall material with caustics & ice
│   └── foliageShader.ts           # Custom GLSL seasonal color interpolation & wind sway
├── stores/
│   └── useEcosystemStore.ts       # Global Zustand state for modes, chapters, and parameters
├── types/
│   └── ecosystem.ts               # TypeScript interfaces for ecosystem configurations
├── lib/
│   ├── utils.ts                   # Math interpolations, smoothstep, tailwind merge
│   └── audioSynthesis.ts          # Pure Web Audio procedural nature soundscape generator
└── public/                        # Static assets
```

---

## ⚡ Getting Started

Visit the live deployment at [https://gen-ai-website-delta.vercel.app/](https://gen-ai-website-delta.vercel.app/) or run locally:

### Prerequisites
- Node.js `v18+` or `v20+` or `v22+`
- `pnpm` (recommended), `npm`, or `yarn`

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd GEN-AI-WEBSITE

# Install dependencies
pnpm install

# Start local development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
# Verify TypeScript and build optimized static assets
pnpm run build

# Start production server
pnpm start
```

---

## 📐 Controls & Interactions

- **Scroll (Wheel / Touch)**: Drive the 6-chapter chronological growth of EDEN.
- **Cursor Parallax**: Move cursor to subtly shift the camera angle on desktop.
- **Sound Toggle (Top Right)**: Enable / disable procedural synthesized audio.
- **Explore 3D (Nav / Chapter 3 CTA)**: Enter free inspection mode; click 3D hotspot markers to trigger camera focus and view ecological roles.
- **Create Your Eden (Nav / Chapter 6 CTA)**: Open the botanical synthesizer drawer to customize biomes, seasons, weather, solar cycles, and download high-resolution PNG snapshots.

---

## 📄 License & Attribution

Designed and engineered as an independent conceptual interactive 3D digital art experience. All procedural 3D geometries, GLSL shaders, and audio synthesis algorithms are original implementations.
