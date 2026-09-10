import type { ComponentType } from 'react';
import {
  AccessibilityIcon,
  BoxIcon,
  CheckCircle2Icon,
  Code2Icon,
  CpuIcon,
  GlobeIcon,
  LayersIcon,
  PaletteIcon,
  ShieldCheckIcon,
  TerminalIcon,
  ZapIcon,
} from '@tatians-react-ui-lib/ui';

type IconComponent = ComponentType<{
  size?: number | string;
  className?: string;
  color?: string;
  'aria-label'?: string;
}>;

export interface PrincipleItem {
  id: string;
  title: string;
  desc: string;
  icon: IconComponent;
}

export interface FeatureItem {
  title: string;
  desc: string;
}

export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  title: 'Product' | 'Community' | 'Legal';
  items: FooterLinkItem[];
}

export interface SocialLinkItem {
  label: string;
  href: string;
}

export const DOCUMENTATION_URL = 'https://github.com/tatians-org/tatians-ui#readme';

export const LANDING_SECTION_ORDER = [
  'hero',
  'features',
  'principles',
  'ai',
  'components',
  'cta',
] as const;

export const PRINCIPLES: PrincipleItem[] = [
  { id: 'I', title: 'Clean & Robust', desc: 'Build predictable systems with explicit conventions and safe defaults.', icon: ShieldCheckIcon },
  { id: 'II', title: 'Strict Standards', desc: 'Use strong typing and deterministic APIs to avoid regressions.', icon: CheckCircle2Icon },
  { id: 'III', title: 'Accessibility First', desc: 'Ship inclusive interfaces aligned with WCAG 2.2 AA.', icon: AccessibilityIcon },
  { id: 'IV', title: 'Type Safety', desc: 'Keep illegal states unrepresentable with strict TypeScript.', icon: Code2Icon },
  { id: 'V', title: 'Testing Culture', desc: 'Protect user flows with unit and E2E validation.', icon: TerminalIcon },
  { id: 'VI', title: 'Automation Ready', desc: 'Stable selectors and semantic markup for automated checks.', icon: ZapIcon },
  { id: 'VII', title: 'Performance', desc: 'Prefer zero-runtime CSS and lightweight render paths.', icon: LayersIcon },
  { id: 'VIII', title: 'Interoperability', desc: 'Work seamlessly across modern frameworks and runtimes.', icon: GlobeIcon },
  { id: 'IX', title: 'Customization', desc: 'Theme deeply with semantic tokens and composable primitives.', icon: PaletteIcon },
  { id: 'X', title: 'Lean Core', desc: 'Avoid unnecessary dependencies to keep bundles small.', icon: BoxIcon },
  { id: 'XI', title: 'Reliable Releases', desc: 'Follow stable versioning and disciplined delivery processes.', icon: LayersIcon },
  { id: 'XII', title: 'AI Friendly', desc: 'Use structures that humans and AI agents can read quickly.', icon: CpuIcon },
];

export const FEATURES: FeatureItem[] = [
  { title: 'Type Safety', desc: 'Strict TypeScript contracts reduce runtime errors in large applications.' },
  { title: 'Performance', desc: 'Zero-runtime styling patterns keep rendering fast and predictable.' },
  { title: 'Customization', desc: 'Semantic tokens let teams adapt brand and density without rewrites.' },
  { title: 'Accessibility', desc: 'Components are designed for keyboard usage and assistive technologies.' },
  { title: 'Theming', desc: 'Light and dark modes stay consistent through shared design tokens.' },
  { title: 'Scalability', desc: 'Composable APIs support both quick prototypes and enterprise systems.' },
  { title: 'Developer Experience', desc: 'Clear naming and docs accelerate onboarding for new contributors.' },
  { title: 'Production Ready', desc: 'A practical baseline for stable UI delivery in real-world projects.' },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Product',
    items: [
      { label: 'Components', href: '/button' },
      { label: 'Theming', href: '/theme' },
      { label: 'Layout', href: '/layout-page' },
    ],
  },
  {
    title: 'Community',
    items: [
      { label: 'GitHub', href: 'https://github.com/tatians-org/tatians-ui', external: true },
      { label: 'Discussions', href: 'https://github.com/tatians-org/tatians-ui/discussions', external: true },
      { label: 'Discord', href: 'https://discord.gg', external: true },
    ],
  },
  {
    title: 'Legal',
    items: [
      { label: 'MIT License', href: 'https://opensource.org/license/mit', external: true },
      { label: 'Code of Conduct', href: 'https://github.com/tatians-org/tatians-ui?tab=coc-ov-file', external: true },
      { label: 'Privacy', href: 'https://github.com/tatians-org/tatians-ui/security/policy', external: true },
    ],
  },
];

export const SOCIAL_LINKS: SocialLinkItem[] = [
  { label: 'GitHub', href: 'https://github.com/tatians-org/tatians-ui' },
  { label: 'Twitter', href: 'https://x.com' },
  { label: 'Discord', href: 'https://discord.gg' },
];
