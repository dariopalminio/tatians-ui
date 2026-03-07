import React from 'react';
import { Hero } from '../components/Hero';
import { FeatureSection } from '../components/FeatureSection';
import { PrinciplesSection } from '../components/PrinciplesSection';
import { AISection } from '../components/AISection';
import { ComponentShowcase } from '../components/ComponentShowcase';
import { CTASection } from '../components/CTASection';

export function HomePage() {
  return (
    <>
      <Hero />
      <FeatureSection />
      <PrinciplesSection />
      <AISection />
      <ComponentShowcase />
      <CTASection />
    </>
  );
}
