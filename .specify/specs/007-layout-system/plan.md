# Implementation Plan: Layout System (LayoutSystem)

**Branch**: `007-layout-system` | **Date**: 2026-02-15 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `.specify/specs/007-layout-system/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implement a comprehensive layout system for React applications consisting of five core components: `AppLayout` (root container), `Sidebar` (navigation panel with collapse/drawer modes), `Topbar` (sticky header), `Content` (main content area), and `Footer`. The system provides a context-based architecture for coordinating component state (sidebar collapse/expand, responsive breakpoints), supports desktop and mobile layouts with smooth animations (300ms transitions, 60 FPS), and integrates seamlessly with the existing theming system using CSS variables. All components must meet WCAG 2.1 AA accessibility standards, work with Next.js App Router, and maintain zero runtime CSS-in-JS constraint with a combined bundle size under 8KB gzipped.

## Technical Context

**Language/Version**: TypeScript 5.3+ with strict mode enabled, React 18.2+  
**Primary Dependencies**: React 18.2+ (peer dependency), focus-trap-react ~2.13.0 (drawer focus management exception to ZED policy, justified byWCAG compliance complexity)  
**Storage**: N/A (UI component library)  
**Testing**: Vitest 1.x (unit/component tests), React Testing Library (component interaction), Playwright 1.40+ (E2E tests), axe-core (accessibility validation)  
**Target Platform**: Web browsers (Chrome/Edge/Firefox/Safari latest 2 versions), Next.js 13.4+ App Router compatibility, SSR-compatible  
**Project Type**: Monorepo (Turborepo) - `packages/ui` (library), `apps/demo` (Vite demo), `apps/storybook` (documentation)  
**Performance Goals**: 60 FPS animations (collapse/expand, drawer transitions), <300ms breakpoint adaptation, <100ms context updates, 50+ navigation items without performance degradation  
**Constraints**: Zero runtime CSS-in-JS, WCAG 2.1 AA compliance, <8KB gzipped bundle (all layout components combined), CSS-only theming via variables, Next.js "use client" directives required  
**Scale/Scope**: 5 main components (AppLayout, Sidebar, Topbar, Content, Footer), 1 context provider (LayoutContext), 1 custom hook (useLayoutContext), 3 responsive breakpoints (mobile <768px, tablet 768-1024px, desktop ≥1024px), ~15 CSS tokens (dimensions, z-index, colors)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### ✅ Passing Gates

- **TypeScript Strict Mode**: All layout components will use strict TypeScript with explicit prop interfaces exported
- **Accessibility-First (WCAG 2.1 AA)**: Full keyboard navigation, focus management, ARIA roles, prefers-reduced-motion support, screen reader announcements
- **Test Obligatorio**: Unit tests (Vitest + RTL), E2E tests (Playwright), accessibility tests (axe-core), target 80% coverage minimum
- **CSS Plano + Zero-Runtime Styling**: All styling via plain CSS files, BEM convention (`.ui-*`), CSS variables for theming, no CSS-in-JS runtime
- **Next.js Compatibility**: All interactive components will include `"use client"` directive, SSR-compatible
- **Design Token Architecture**: Exclusively using semantic tokens (`--ui-*`), no hardcoded values or primitive tokens in components
- **Theming y Dark Mode**: Components respond to `data-theme` attribute, all colors/styles via CSS variables that switch with theme
- **Component Structure**: Each component follows standard structure (ComponentName.tsx, .css, .test.tsx, .stories.tsx, index.ts)
- **Testing IDs**: All components expose `testId` prop and generate default `data-testid` attributes

### ⚠️ Exception Required - Needs Justification

**Violation**: Zero External Dependencies (ZED) Policy  
**Exception**: `focus-trap-react` library (~2.5KB) for mobile drawer focus management

**Justification**:
- **Why needed**: Mobile drawer requires WCAG-compliant focus trapping (FR-020, User Story 8). Custom implementation would need to handle: Tab/Shift+Tab cycling, Escape key handling, initial focus placement, return focus on close, edge cases across browsers/assistive tech
- **Complexity vs. benefit**: Implementing focus trap correctly requires 200+ lines of code with extensive cross-browser testing. `focus-trap-react` is battle-tested, actively maintained, and specifically designed for accessibility compliance
- **Simpler alternative rejected**: Manual keyboard event handling insufficient because it misses edge cases (iframe focus, Shadow DOM, browser quirks) that have been solved in the library over years of production use
- **Constitution alignment**: Constitution explicitly allows exceptions like this ("se permiten excepciones muy puntuales como focus-trap-react... donde la complejidad de keyboard events supera el beneficio de implementación propia")
- **Impact**: Minimal bundle increase (2.5KB), zero performance impact, significantly improves accessibility guarantee

**Decision**: Approved as documented exception in Constitution section XI (Zero External Dependencies)

### Post-Phase 1 Re-check

**Status**: ✅ All gates still passing

**Review of Phase 1 Design**:

After completing Phase 1 (research, data model, contracts), all Constitution requirements remain satisfied:

1. **TypeScript Strict Mode**: ✅ All contracts defined with strict types, no `any` usage, explicit prop interfaces
2. **Accessibility-First**: ✅ ARIA patterns documented in research.md, focus trap strategy confirmed, semantic HTML in data model
3. **Test Obligatorio**: ✅ Testing strategy defined in research.md (unit, integration, E2E, accessibility)
4. **CSS Plano + Zero-Runtime**: ✅ BEM convention confirmed, CSS tokens architecture defined (tokens/layout.css), no CSS-in-JS
5. **Next.js Compatibility**: ✅ "use client" directive noted in component structure, SSR-safe patterns in research.md
6. **Design Token Architecture**: ✅ Two-tier token system (primitive → semantic) defined in data-model.md
7. **Theming y Dark Mode**: ✅ Components use semantic tokens (`--ui-bg-surface`, etc.) that respond to `data-theme`
8. **Component Structure**: ✅ Standard structure confirmed in project structure (Component.tsx, .css, .test.tsx, .stories.tsx, index.ts)
9. **Testing IDs**: ✅ All component interfaces include `testId` prop in contracts

**New Findings**:
- No new violations discovered during Phase 1 design
- `focus-trap-react` exception remains the only deviation from ZED, already justified
- Design aligns with all Constitution principles

**Confirmation**: Ready to proceed to Phase 2 (tasks generation and implementation)

## Project Structure

### Documentation (this feature)

```text
.specify/specs/007-layout-system/
├── spec.md              # Feature specification (input)
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
└── contracts/           # Phase 1 output (/speckit.plan command)
    └── LayoutContext.ts # TypeScript interface for context API
```

### Source Code (repository root)

```text
packages/ui/
├── src/
│   ├── components/
│   │   ├── AppLayout/
│   │   │   ├── AppLayout.tsx              # Root container component with context provider
│   │   │   ├── AppLayout.css              # Layout flexbox styles, responsive behavior
│   │   │   ├── AppLayout.test.tsx         # Unit tests (RTL + accessibility)
│   │   │   ├── AppLayout.stories.tsx      # Storybook documentation
│   │   │   ├── LayoutContext.tsx          # React context definition and provider
│   │   │   ├── useLayoutContext.ts        # Hook for consuming layout context
│   │   │   ├── useBreakpoint.ts           # Hook for responsive breakpoint detection
│   │   │   └── index.ts                   # Public exports with "use client"
│   │   │
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.tsx                # Sidebar component (desktop + mobile drawer)
│   │   │   ├── Sidebar.css                # Sidebar styles, collapse animation, drawer
│   │   │   ├── Sidebar.test.tsx           # Unit tests including drawer behavior
│   │   │   ├── Sidebar.stories.tsx        # Storybook stories (variants + responsive)
│   │   │   ├── types.ts                   # SidebarProps interface
│   │   │   └── index.ts                   # Public exports
│   │   │
│   │   ├── Topbar/
│   │   │   ├── Topbar.tsx                 # Topbar component (sticky support, hamburger)
│   │   │   ├── Topbar.css                 # Topbar styles, sticky positioning, z-index
│   │   │   ├── Topbar.test.tsx            # Unit tests
│   │   │   ├── Topbar.stories.tsx         # Storybook documentation
│   │   │   └── index.ts                   # Public exports
│   │   │
│   │   ├── Content/
│   │   │   ├── Content.tsx                # Content area component (flex-grow, padding)
│   │   │   ├── Content.css                # Content styles, scroll behavior
│   │   │   ├── Content.test.tsx           # Unit tests
│   │   │   ├── Content.stories.tsx        # Storybook stories
│   │   │   └── index.ts                   # Public exports
│   │   │
│   │   └── Footer/
│   │       ├── Footer.tsx                 # Footer component (fixed height)
│   │       ├── Footer.css                 # Footer styles
│   │       ├── Footer.test.tsx            # Unit tests
│   │       ├── Footer.stories.tsx         # Storybook documentation
│   │       └── index.ts                   # Public exports
│   │
│   ├── tokens/
│   │   └── layout.css                     # Layout-specific CSS tokens:
│   │                                      # --ui-sidebar-width: 240px
│   │                                      # --ui-sidebar-width-collapsed: 64px
│   │                                      # --ui-topbar-height: 64px
│   │                                      # --ui-footer-height: 48px
│   │                                      # --ui-z-index-sidebar: 90
│   │                                      # --ui-z-index-topbar: 100
│   │                                      # --ui-z-index-backdrop: 150
│   │                                      # --ui-z-index-drawer: 200
│   │                                      # + colors/shadows for layout elements
│   │
│   ├── styles.css                         # Main entry (add @import ./tokens/layout.css)
│   └── index.ts                           # Export all layout components
│
apps/demo/
├── src/
│   ├── components/
│   │   └── LayoutDemo.tsx                 # Full layout demonstration with navigation
│   └── App.tsx                            # Updated to use AppLayout structure
│
apps/demo/e2e/
└── layout.spec.ts                         # Playwright E2E tests:
                                           # - Sidebar collapse/expand
                                           # - Mobile drawer open/close
                                           # - Responsive breakpoint transitions
                                           # - Keyboard navigation
                                           # - Focus trap in drawer
```

**Structure Decision**: This is a Monorepo (Option 2 adapted) using Turborepo. The layout system lives entirely within `packages/ui` as a set of cohesive, co-located components. Each component follows the mandated structure (Component.tsx, .css, .test.tsx, .stories.tsx, index.ts). The `AppLayout` component is special as it contains the context provider and shared hooks used by other components. All components export from `packages/ui/src/index.ts` for public consumption. Layout-specific CSS tokens are isolated in `tokens/layout.css` and imported into the main `styles.css` entry point. The demo app (`apps/demo`) will be restructured to showcase the full layout system with realistic navigation and content.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Zero External Dependencies (focus-trap-react) | WCAG-compliant focus trapping for mobile drawer requires handling Tab/Shift+Tab cycling, Escape key, initial focus, return focus, and cross-browser edge cases (iframe, Shadow DOM, assistive tech quirks) | Custom implementation would require 200+ lines of complex keyboard event handling with extensive cross-browser testing. The library is battle-tested, maintained, and explicitly allowed by Constitution as documented exception for accessibility-critical functionality |
