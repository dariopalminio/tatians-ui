# Quickstart - 022 App Demo Landing Page Refactor

## 1. Prerequisites
- From repo root: `D:\code\tatians-ui`
- Node + pnpm installed
- Branch: `feat/022-app-demo-landing-page`

## 2. Install dependencies
```bash
pnpm install
```

## 3. Run demo app
```bash
cd apps/demo
pnpm dev
```
Open `http://localhost:5173/home`.

## 4. Refactor scope checklist
- Refactor existing landing composition in `src/pages/HomePage.tsx` and section components under `src/components/`.
- Keep AI section as mock/static visual content.
- Ensure CTA mapping:
  - Internal routes: `Get Started`, `View Components`, `Get Started Now`
  - External docs URL: `Read Documentation`
- Keep all visible copy in English.
- Ensure footer includes Product/Community/Legal columns, social links, brand info, and copyright.
- Keep styling consistent with current theme/tokens and responsive behavior.

## 5. Accessibility verification (WCAG 2.2 AA)
- Check heading order and semantic landmarks.
- Validate keyboard navigation and visible focus rings for all interactive controls.
- Validate contrast of text and CTA controls in light/dark themes.
- Run accessibility assertions in E2E with `@axe-core/playwright`.

## 6. Validation commands
From `apps/demo`:
```bash
pnpm build
pnpm test:e2e
```

Optional targeted E2E:
```bash
npx playwright test e2e/specs --project=chromium
```

## 7. Done criteria
- `/home` renders all required sections and behavior from spec.
- CTA behavior matches contract.
- No additional UI runtime dependency introduced.
- E2E + build pass.
- Styling/main.css has no dead classes related to removed landing code.

## 8. FR Traceability (FR-001..FR-017)
- FR-001: `apps/demo/src/components/Hero.tsx` includes h1, subtitle, CTAs and visual block.
- FR-002: `apps/demo/src/components/ComponentShowcase.tsx` includes Buttons/Cards/Feedback variants.
- FR-003: `apps/demo/src/components/AISection.tsx` is mock-only (no remote generation calls).
- FR-004: `apps/demo/src/components/FeatureSection.tsx` and `apps/demo/src/components/PrinciplesSection.tsx` render technical benefits and principles.
- FR-005: CTA routing centralized in `apps/demo/src/components/ctaNavigation.ts` and used by Hero/CTA sections.
- FR-006: `apps/demo/src/components/FooterContent.tsx` includes brand, Product/Community/Legal columns, social links.
- FR-007: Landing keeps branded visual style and hero emphasis in demo home.
- FR-008: Styles leverage existing UI tokens and theme variables through `apps/demo/src/main.css`.
- FR-009: Landing-specific components remain under `apps/demo/src/components`.
- FR-010: Topbar branding updated in `apps/demo/src/components/Layout.tsx`.
- FR-011: Responsive layout preserved with existing utility classes and section structure.
- FR-012: Theme-aware color mappings added in `apps/demo/src/main.css`.
- FR-013: No external UI runtime dependency was introduced.
- FR-014: Local fallback SVG icon set extended in `apps/demo/src/icons.tsx`.
- FR-015: Landing style cleanup/normalization done in `apps/demo/src/main.css`.
- FR-016: Accessibility improvements include landmarks, skip link, and focus-visible behavior.
- FR-017: Landing visible copy remains in English across sections.

## 9. Validation Summary
- `cd apps/demo && pnpm build`: PASS.
- `cd apps/demo && npx playwright test e2e/specs/components/home-*.spec.ts`: PASS (chromium/firefox/webkit).
- `cd apps/demo && pnpm test:e2e`: executed; existing non-landing failures remain in sidebar push-mode scroll tests (`apps/demo/e2e/specs/layout/sidebar-push-open.spec.ts`).
