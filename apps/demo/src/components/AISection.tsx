import React from 'react';
import { CpuIcon, CheckCircle2Icon } from '@tatians-react-ui-lib/ui';
import { Card } from './Card';

export const AISection = () => {
  return (
    <section id="ai" aria-labelledby="landing-ai-title" className="py-24 bg-neutral-950 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 text-xs font-bold uppercase tracking-wider mb-8">
              <CpuIcon size={14} />
              IA-Powered Generation
            </div>
            <h2 id="landing-ai-title" className="text-5xl md:text-6xl font-display font-bold mb-8 tracking-tight">
              AI-Friendly by Design
            </h2>
            <p className="text-xl text-neutral-400 mb-10 leading-relaxed">
              This section is a static preview that demonstrates how an AI-assisted workflow could look using Tatians UI patterns.
            </p>
            
            <ul className="space-y-6">
              {[
                { title: 'Semantic Token Names', desc: 'Predictable naming conventions that LLMs can easily infer.' },
                { title: 'Zero-Runtime Styling', desc: 'Flat CSS structure that reduces context window bloat.' },
                { title: 'Testing IDs as API', desc: 'Stable selectors for AI-driven E2E testing.' }
              ].map((item, idx) => (
                <li key={idx} className="flex gap-4">
                  <div className="mt-1 text-brand-400">
                    <CheckCircle2Icon size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{item.title}</h4>
                    <p className="text-neutral-500">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative">
            <Card variant="dark" className="p-8 shadow-2xl border-neutral-800">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center">
                  <CpuIcon size={16} className="text-white" />
                </div>
                <div className="text-sm font-medium">AI Assistant</div>
              </div>
              <div className="space-y-4">
                <div className="bg-neutral-800 p-4 rounded-2xl text-sm text-neutral-300" aria-label="Prompt mock">
                  "I need a responsive dashboard layout with a sidebar and a data table using Tatians."
                </div>
                <div className="bg-brand-950/30 border border-brand-900/50 p-4 rounded-2xl text-sm text-brand-300 font-mono" aria-label="Generated code mock">
                  {`// Tatians AI-Optimized Output
import { Shell, Table, Sidebar } from '@tatians/ui';

export const Dashboard = () => (
  <Shell>
    <Sidebar items={navItems} />
    <Table data={userData} columns={cols} />
  </Shell>
);`}
                </div>
                <p className="text-xs text-neutral-400">Mock-only visualization. No remote model calls are executed.</p>
                <div className="flex gap-2">
                  <div className="h-2 w-2 rounded-full bg-brand-500 animate-bounce" />
                  <div className="h-2 w-2 rounded-full bg-brand-500 animate-bounce delay-75" />
                  <div className="h-2 w-2 rounded-full bg-brand-500 animate-bounce delay-150" />
                </div>
              </div>
            </Card>
            
            {/* Glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand-500/10 blur-[120px] -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};
