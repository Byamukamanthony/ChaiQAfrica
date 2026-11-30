/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PlatformShowcase } from './components/PlatformShowcase';
import { ImpactBento } from './components/ImpactBento';
import { HarvestCollection } from './components/HarvestCollection';
import { FarmerVoices } from './components/FarmerVoices';
import { AccessSection } from './components/AccessSection';
import { Footer } from './components/Footer';

export default function App() {
  const [accessMode, setAccessMode] = useState<'farmer' | 'buyer'>('farmer');
  const [preselectedLot, setPreselectedLot] = useState<string | null>(null);

  const scrollToAccess = useCallback((mode: 'farmer' | 'buyer' = 'farmer') => {
    setAccessMode(mode);
    const el = document.getElementById('access');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleRequestSample = useCallback(
    (lotName: string) => {
      setPreselectedLot(lotName);
      scrollToAccess('buyer');
    },
    [scrollToAccess]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F9FAF8] text-[#111915]">
        <Navbar onOpenAccess={scrollToAccess} />
        <main className="flex-1">
          <HeroSection onOpenAccess={scrollToAccess} />
          <PlatformShowcase onOpenAccess={scrollToAccess} />
          <ImpactBento />
          <HarvestCollection onRequestSample={handleRequestSample} />
          <FarmerVoices />
          <AccessSection
            selectedMode={accessMode}
            onModeChange={setAccessMode}
            preselectedLot={preselectedLot}
          />
        </main>
        <Footer onOpenAccess={scrollToAccess} />
      </div>
    </MotionConfig>
  );
}
