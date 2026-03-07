import React from 'react';
import { Hero } from './Hero';
import { FeatureSection } from './FeatureSection';
import { PrinciplesSection } from './PrinciplesSection';
import { AISection } from './AISection';
import { ComponentShowcase } from './ComponentShowcase';
import { CTASection } from './CTASection';

export const MainLandingPage = () => {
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
};
