import React, { useState, useEffect } from 'react';
import { Button, SparklesIcon, ArrowRightIcon, Skeleton, Code } from "@tatians-react-ui-lib/ui";
import { useNavigate } from 'react-router-dom';
import { executeCtaNavigation } from './ctaNavigation';
import logo from '../assets/tatians-ui-image-logo-v1-transparent.png';

export const Hero = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const exampleCode = `import { Button, Card, Input } from '@tatians/ui';

export default function App() {
  return (
    <Card variant="glass" padding="xl">
      <h2 className="text-2xl font-bold">Welcome</h2>
      <Input placeholder="Enter your email" />
      <Button 
        color="brand" 
        onClick={() => alert('Hello!')}
      >
        Get Started
      </Button>
    </Card>
  );
}`;

  return (
    <section id="hero" aria-labelledby="home-hero-title" className="relative py-16 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider mb-6">
              <SparklesIcon size={14} />
              AI-Friendly Bimodal Library
            </div>
            
              <img
                src={logo}
                alt="Tatians Logo" height={124}
              />
            <h1 id="home-hero-title" className="text-6xl md:text-8xl font-display font-bold tracking-tighter leading-[0.9] mb-8 gradient-text">
              The UI Foundation <br /> for Modern <br /> Enterprise.
            </h1>
            <p className="text-xl text-neutral-600 max-w-lg mb-10 leading-relaxed">
              Tatians is a bimodal, accessible, and customizable React UI library designed for high-performance web applications and seamless AI-assisted development.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                color="primary"
                size="lg"
                testId="landing-hero-get-started"
                onClick={() => executeCtaNavigation('get-started', navigate)}
              >
                Get Started
                <ArrowRightIcon size={20} className="group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                color="secondary"
                size="lg"
                testId="landing-hero-view-components"
                onClick={() => executeCtaNavigation('view-components', navigate)}
              >
                View Components
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-8 grayscale opacity-50">
              It's an alternative to:
              <div className="font-display font-bold text-lg">HeroUI</div>
              <div className="font-display font-bold text-lg">Chakra</div>
              <div className="font-display font-bold text-lg">MUI</div>
              <div className="font-display font-bold text-lg">AntD</div>
            </div>
          </div>

          <div className="relative animate-scale-in delay-200">
            <Code filename="TatiansComponent.tsx" code={exampleCode}>
              <div className="mt-8 space-y-4">
                <div className="p-6 bg-neutral-50 rounded-2xl border border-neutral-200">
                  <div className="flex items-center justify-between mb-4">
                    <Skeleton className="h-6 w-32 rounded" isLoaded={isLoaded}>
                      <div className="h-6 w-32 bg-neutral-100 rounded" />
                    </Skeleton>
                    <Skeleton className="h-8 w-8 rounded-full" isLoaded={isLoaded}>
                      <div className="h-8 w-8 bg-neutral-100 rounded-full" />
                    </Skeleton>
                  </div>
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-full rounded" isLoaded={isLoaded}>
                      <div className="h-4 w-full bg-neutral-100 rounded" />
                    </Skeleton>
                    <Skeleton className="h-4 w-2/3 rounded" isLoaded={isLoaded}>
                      <div className="h-4 w-2/3 bg-neutral-100 rounded" />
                    </Skeleton>
                  </div>
                  <div className="mt-6 flex gap-2">
                    <Skeleton className="h-10 flex-1 rounded-xl" isLoaded={isLoaded}>
                      <div className="h-10 flex-1 bg-brand-500 rounded-xl" />
                    </Skeleton>
                    <Skeleton className="h-10 w-10 rounded-xl" isLoaded={isLoaded}>
                      <div className="h-10 w-10 bg-neutral-100 rounded-xl" />
                    </Skeleton>
                  </div>
                </div>
              </div>
            </Code>

            {/* Decorative glow elements (static, not loading placeholders) */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-100 rounded-full blur-3xl opacity-50 -z-10" />
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-neutral-200 rounded-full blur-3xl opacity-50 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};
