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
