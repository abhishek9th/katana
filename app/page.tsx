'use client';

import { useState } from 'react';
import HeroSection from '@/components/inferno-blade/hero-section';
import LegendSection from '@/components/inferno-blade/legend-section';
import ForgedSection from '@/components/inferno-blade/forged-section';
import FeaturesSection from '@/components/inferno-blade/features-section';
import WeaponShowcase from '@/components/inferno-blade/weapon-showcase';
import TimelineSection from '@/components/inferno-blade/timeline-section';
import GallerySection from '@/components/inferno-blade/gallery-section';
import CTASection from '@/components/inferno-blade/cta-section';
import Footer from '@/components/inferno-blade/footer';
import ThemeMusic from '@/components/inferno-blade/theme-music';
import IntroPage from '@/components/inferno-blade/intro-page';

function Navigation() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="font-display text-xl text-white tracking-widest">
          INFERNO<span className="text-orange-500"> BLADE</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {['Legend', 'Forge', 'Features', 'Gallery'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-gray-400 hover:text-orange-500 transition-colors text-sm uppercase tracking-wider"
            >
              {item}
            </a>
          ))}
        </div>
        <button className="px-4 py-2 bg-gradient-to-r from-red-700 via-orange-500 to-yellow-500 text-white text-sm uppercase tracking-wider rounded">
          Awaken
        </button>
      </div>
    </nav>
  );
}

function MainSite({ isActive }: { isActive: boolean }) {
  return (
    <div className={isActive ? undefined : 'pointer-events-none'}>
      <ThemeMusic isActive={isActive} />
      {isActive && <Navigation />}
      <HeroSection isActive={isActive} />
      <LegendSection />
      <ForgedSection />
      <FeaturesSection />
      <WeaponShowcase />
      <TimelineSection />
      <GallerySection />
      <CTASection />
      <Footer />
    </div>
  );
}

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = () => {
    setShowIntro(false);
    window.scrollTo(0, 0);
  };

  return (
    <main className="relative min-h-screen bg-black text-white">
      {showIntro && <IntroPage onComplete={handleIntroComplete} />}
      <MainSite isActive={!showIntro} />
    </main>
  );
}
