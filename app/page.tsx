import React from 'react';
import { Navbar } from '@/components/navigation/Navbar';
import { ChapterProgress } from '@/components/navigation/ChapterProgress';
import { ScrollytellingContainer } from '@/components/storytelling/ScrollytellingContainer';
import { CinematicLoader } from '@/components/ui/CinematicLoader';
import { NatureExplorationModal } from '@/components/environment/NatureExplorationModal';
import { EcosystemCreatorDrawer } from '@/components/ecosystem-builder/EcosystemCreatorDrawer';
import { EditorialSections } from '@/components/storytelling/EditorialSections';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#07110C] text-[#F4F5EB] overflow-x-hidden">
      {/* Cinematic Asset Preloader */}
      <CinematicLoader />

      {/* Floating Navigation Header */}
      <Navbar />

      {/* Right Vertical Chapter Scrub & Progress Bar */}
      <ChapterProgress />

      {/* Main Sticky 3D Scrollytelling Canvas (750vh) */}
      <ScrollytellingContainer />

      {/* Interactive 3D Nature Exploration Overlay Modal */}
      <NatureExplorationModal />

      {/* Interactive Real-Time Ecosystem Creator & Exporter Drawer */}
      <EcosystemCreatorDrawer />

      {/* Warm Sand Editorial Content Monograph Sections */}
      <EditorialSections />

      {/* Memorable Botanical Footer */}
      <Footer />

      {/* Desktop Custom Cursor */}
      <CustomCursor />
    </main>
  );
}
