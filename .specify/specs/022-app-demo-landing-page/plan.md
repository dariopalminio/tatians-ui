# Implementation Plan: App Demo Landing Page Refactor

**Branch**: `feat/022-app-demo-landing-page` | **Date**: 2026-03-07 | **Spec**: `d:\code\tatians-ui\.specify\specs\022-app-demo-landing-page\spec.md`
**Input**: Feature specification from `d:\code\tatians-ui\.specify\specs\022-app-demo-landing-page\spec.md`

## Summary

Refactor the existing demo home landing implementation (already present in `apps/demo/src/pages/HomePage.tsx` and `apps/demo/src/components/*`) to fully align with the approved spec clarifications and constitution constraints. The plan prioritizes incremental refactor over rewrite: normalize CTA behavior (internal routes and external docs), enforce English-only UI copy, keep AI section as static/mock, improve accessibility to WCAG 2.2 AA, and consolidate styling/theme usage with existing library tokens while preserving responsiveness and current route architecture.

## Technical Context

**Language/Version**: TypeScript 5.x + React 18.2  
**Primary Dependencies**: `react`, `react-dom`, `react-router-dom`, `@tatians-react-ui-lib/ui`, Vite 4  
**Storage**: N/A (static frontend content)  
**Testing**: Playwright E2E in `apps/demo/e2e`, build validation with `pnpm build`, accessibility checks via `@axe-core/playwright`  
**Target Platform**: Modern desktop/mobile browsers (Vite SPA)  
**Project Type**: Web frontend within monorepo (`apps/demo`)  
**Performance Goals**: Maintain smooth 60fps interactions; no noticeable regression in initial rendering versus current implementation; keep static sections lightweight (no runtime data fetching)  
**Constraints**: No extra UI runtime libs, reuse existing library/theme tokens, AI section must remain mock-only, CTA destinations must follow clarified routing contract, English-only visible copy  
**Scale/Scope**: One landing route (`/home`) with 6 sections + topbar/footer integration and related component refactors in `apps/demo/src/components`

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Gate 1 - Clean and robust refactor-first approach: **PASS**  
  Existing landing code is present; plan is incremental refactor and deduplication (no rewrite).
- Gate 2 - Respect coding standards (TypeScript, naming, structure): **PASS with refactor actions**  
  Refactor will remove `React.FC` usage in landing-local components and keep naming/structure consistent.
- Gate 3 - Accessibility-first: **PASS with explicit work items**  
  Spec now requires WCAG 2.2 AA; plan includes keyboard/focus/semantic/contrast checks and tests.
- Gate 4 - TypeScript strict mode and explicit contracts: **PASS**  
  Refactor keeps explicit interfaces for local data/config objects.
- Gate 5 - Testing required: **PASS with test extension**  
  Add/adjust Playwright checks for landing navigation and accessibility assertions.
- Gate 6 - Zero external UI dependencies: **PASS**  
  Use existing local components + `@tatians-react-ui-lib/ui`; no additional UI libraries.
- Gate 7 - Next.js compatibility boundary (library scope): **PASS/Not directly impacted**  
  Changes are in demo app; published UI package constraints remain unchanged.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/022-app-demo-landing-page/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── landing-navigation.openapi.yaml
└── tasks.md
```

### Source Code (repository root)

```text
apps/demo/
├── src/
│   ├── App.tsx
│   ├── constants.ts
│   ├── main.css
│   ├── pages/
│   │   └── HomePage.tsx
│   └── components/
│       ├── Hero.tsx
│       ├── FeatureSection.tsx
│       ├── PrinciplesSection.tsx
│       ├── AISection.tsx
│       ├── ComponentShowcase.tsx
│       ├── CTASection.tsx
│       ├── FooterContent.tsx
│       ├── MainLandingPage.tsx
│       ├── Card.tsx
│       ├── Code.tsx
│       └── Link.tsx
└── e2e/
    └── specs/
```

**Structure Decision**: Keep all landing-specific refactors inside existing demo frontend structure (`apps/demo/src/pages` + `apps/demo/src/components`) and preserve monorepo boundaries. No new root-level folders are introduced.

## Phase 0 Research Outcomes

Research findings are documented in `research.md` and resolve implementation choices for refactor strategy, CTA routing, accessibility verification, token-driven styling, and AI mock behavior.

## Phase 1 Design Outcomes

- Data model documented in `data-model.md` (landing section entities, CTA/link contracts, validation rules)
- Navigation/API-style contract documented in `contracts/landing-navigation.openapi.yaml`
- Refactor execution and validation flow documented in `quickstart.md`
- Agent context updated via `update-agent-context.ps1`

## Post-Design Constitution Re-Check

- Refactor-first implementation approach remains aligned: **PASS**
- No new UI runtime dependencies introduced: **PASS**
- Accessibility and testing obligations are explicit in design artifacts: **PASS**
- TypeScript and structure conventions are preserved in target files: **PASS**

## Complexity Tracking

No constitution violations requiring exception.
