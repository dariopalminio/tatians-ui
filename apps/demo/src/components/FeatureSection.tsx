import React from 'react';
import { CheckCircle2 } from '../icons';
import { FEATURES } from '../constants';

export const FeatureSection = () => {
  return (
    <section id="features" className="py-24 bg-neutral-100/50 border-y border-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-display font-bold mb-4">Built for the Modern Web</h2>
          <p className="text-neutral-600 max-w-2xl mx-auto">
            Everything you need to build high-quality, accessible, and performant user interfaces without the overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, idx) => (
            <div 
              key={idx}
              className="p-6 bg-white rounded-2xl border border-neutral-200 shadow-sm flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="mt-1 text-success-500">
                <CheckCircle2 size={20} />
              </div>
              <span className="font-medium text-neutral-800">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
