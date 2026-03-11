import React from 'react';
import { PRINCIPLES } from '../constants';
import { Card, CardHeader, CardBody } from '@tatians-react-ui-lib/ui';

export const PrinciplesSection = () => {
  return (
    <section id="principles" aria-labelledby="landing-principles-title" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 id="landing-principles-title" className="text-5xl font-display font-bold mb-4 tracking-tight">Core Principles</h2>
            <p className="text-xl text-neutral-600">
              Our 12 guiding principles ensure that Tatians remains the most robust and developer-friendly library in the ecosystem.
            </p>
          </div>
          <div className="hidden md:block">
            <div className="text-sm font-mono text-neutral-400 uppercase tracking-widest">Standard v1.0.0</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRINCIPLES.map((principle, idx) => (
            <Card 
              key={idx}
              className="group hover:border-brand-500 hover:shadow-xl hover:shadow-brand-500/5 animate-fade-in-up"
              style={{ animationDelay: `${idx * 50}ms` }}
            >
              <CardHeader className="flex items-center justify-between pb-2">
                <div className="w-12 h-12 rounded-2xl bg-neutral-100 flex items-center justify-center text-neutral-900 group-hover:bg-brand-500 group-hover:text-white transition-colors">
                  <principle.icon size={24} />
                </div>
                <span className="text-xs font-mono font-bold text-neutral-400 group-hover:text-brand-500 transition-colors">
                  {principle.id}
                </span>
              </CardHeader>
              <CardBody>
                <h3 className="text-xl font-bold mb-2">{principle.title}</h3>
                <p className="text-neutral-500 leading-relaxed">{principle.desc}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
