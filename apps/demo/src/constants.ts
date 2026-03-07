import { 
  ShieldCheck, 
  CheckCircle2, 
  Accessibility, 
  Code2, 
  Terminal, 
  Zap, 
  Layers, 
  Globe, 
  Palette, 
  Box, 
  Cpu 
} from './icons';

export const PRINCIPLES = [
  { id: 'I', title: 'Clean & Robust', desc: 'General principles of clean and robust code.', icon: ShieldCheck },
  { id: 'II', title: 'Coding Standards', desc: 'Strict adherence to industry standards.', icon: CheckCircle2 },
  { id: 'III', title: 'Accessibility-First', desc: 'WCAG 2.1 AA compliance by default.', icon: Accessibility },
  { id: 'IV', title: 'Strict TypeScript', desc: 'Non-negotiable type safety throughout.', icon: Code2 },
  { id: 'V', title: 'Mandatory Testing', desc: 'Comprehensive test suite for every component.', icon: Terminal },
  { id: 'VI', title: 'E2E Ready', desc: 'Testing IDs as a public API for automation.', icon: Zap },
  { id: 'VII', title: 'Zero-Runtime CSS', desc: 'Flat CSS with zero performance overhead.', icon: Layers },
  { id: 'VIII', title: 'Next.js Native', desc: 'Full compatibility with App Router & SSR.', icon: Globe },
  { id: 'IX', title: 'Design Tokens', desc: 'Token-based architecture for deep customization.', icon: Palette },
  { id: 'X', title: 'Zero Dependencies', desc: 'ZED philosophy for minimal bundle size.', icon: Box },
  { id: 'XI', title: 'Release Managed', desc: 'Professional versioning and release cycles.', icon: Layers },
  { id: 'XII', title: 'AI-Friendly', desc: 'Bimodal design for humans and AI agents.', icon: Cpu },
];

export const FEATURES = [
  "Enterprise-grade UI for web apps",
  "High-quality React components",
  "Predictable static types",
  "Full design resources package",
  "Deep theme customization",
  "Native Dark/Light support",
  "Modern browser compatibility",
  "SSR Support out of the box"
];
