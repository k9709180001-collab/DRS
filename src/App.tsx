import React, { useEffect, useState } from 'react';
import { HullViewPreset, SceneConfig } from './types';
import { DEFAULT_SCENE_CONFIG } from './utils/sceneMath';
import { WebGLCanvas } from './components/WebGLCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { MissionSection } from './components/MissionSection';
import { ServicesSection } from './components/ServicesSection';
import { FeaturedReportSection } from './components/FeaturedReportSection';
import { ProcessSection } from './components/ProcessSection';
import { PortfolioSection } from './components/PortfolioSection';
import { TeamSection } from './components/TeamSection';
import { FaqSection } from './components/FaqSection';
import { ClosingCta } from './components/ClosingCta';
import { Footer } from './components/Footer';
import { QuoteModal } from './components/QuoteModal';
import { SceneControls } from './components/SceneControls';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export const App: React.FC = () => {
  const [sceneConfig, setSceneConfig] = useState<SceneConfig>(() => ({ ...DEFAULT_SCENE_CONFIG }));
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [isSceneControlsOpen, setIsSceneControlsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsQuoteOpen(false);
        setIsSceneControlsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleChangeGeometry = (geometry: SceneConfig['geometry']) => {
    setSceneConfig((prev) => ({
      ...prev,
      geometry
    }));
  };

  const handleChangeHullView = (hullView: HullViewPreset) => {
    setSceneConfig((prev) => ({
      ...prev,
      geometry: 'hull',
      hullView
    }));
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-[#0A5D96] via-[#042444] to-[#010A16] text-[#E6F4FF] font-sans">
      {/* Fullscreen Three.js 3D Marine Project Simulation Background */}
      <WebGLCanvas config={sceneConfig} />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar onOpenQuote={() => setIsQuoteOpen(true)} />

        <main className="flex-1">
          <HeroSection
            onOpenQuote={() => setIsQuoteOpen(true)}
            activeGeometry={sceneConfig.geometry}
            onChangeGeometry={handleChangeGeometry}
            hullView={sceneConfig.hullView}
            onChangeHullView={handleChangeHullView}
          />

          <MarqueeSection />
          <MissionSection />
          <ServicesSection />
          <FeaturedReportSection />
          <ProcessSection />
          <PortfolioSection />
          <TeamSection />
          <FaqSection />
          <ClosingCta />
        </main>

        <Footer />
      </div>

      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />

      <FloatingWhatsApp />

      <SceneControls
        config={sceneConfig}
        onChange={setSceneConfig}
        isOpen={isSceneControlsOpen}
        onToggle={() => setIsSceneControlsOpen((prev) => !prev)}
        onClose={() => setIsSceneControlsOpen(false)}
      />
    </div>
  );
};

export default App;
