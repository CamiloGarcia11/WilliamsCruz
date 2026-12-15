import React from 'react';
import HeroSection from '../components/landing/HeroSection';
import ServicesSection from '../components/landing/ServicesSection';
import DiagnosticSection from '../components/landing/DiagnosticSection';
import TrustAndTestimonialsSection from '../components/landing/TrustAndTestimonialsSection';
import ResourcesAndFaqSection from '../components/landing/ResourcesAndFaqSection';
import FinalCtaSection from '../components/landing/FinalCtaSection';
import { MotionProvider } from '../components/landing/MotionPrimitives';

export default function Home() {
  return (
    <MotionProvider>
      <div style={{ position: 'relative', overflowX: 'hidden', backgroundColor: 'var(--surface-canvas)' }}>
        <HeroSection />
        <ServicesSection />
        <DiagnosticSection />
        <TrustAndTestimonialsSection />
        <ResourcesAndFaqSection />
        <FinalCtaSection />
      </div>
    </MotionProvider>
  );
}
