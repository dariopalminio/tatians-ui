# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-02-12

### Added

- **Button component** — Stateless, controlled `<Button>` with full prop API:
  - `color`: `"primary"` | `"secondary"` | `"danger"` (default: `"primary"`)
  - `size`: `"sm"` | `"md"` | `"lg"` (default: `"md"`)
  - `radius`: `"none"` | `"sm"` | `"md"` | `"lg"` | `"full"` (default: `"md"`)
  - `isDisabled`: boolean — sets `disabled` and `aria-disabled` attributes
  - `testId`: custom `data-testid` override (default: `ui-button-{color}`)
- **CSS design tokens** — CSS custom properties for colors, typography, radius, and focus ring (`packages/ui/src/styles.css`)
- **BEM styling** — Plain CSS with `:hover`, `:active`, `:focus-visible`, and disabled states; `prefers-reduced-motion` support (`Button.css`)
- **Barrel export** with `"use client"` directive for Next.js App Router compatibility (`Button/index.ts`)
- **Storybook stories** — Autodocs with stories for all color, size, and radius variants; disabled states; composition with icons; showcase stories (`Button.stories.tsx`)
- **Unit tests** — 30 Vitest + React Testing Library tests covering rendering, all variants, disabled behavior, onClick delegation, testId generation, fallback for invalid props, accessibility, and BEM class composition (`Button.test.tsx`)
- **E2E tests** — Playwright tests for color/size variants, disabled state, `aria-disabled`, semantic HTML, and custom testId (`apps/demo/e2e/button.spec.ts`)
- **Demo app** — Full showcase of all Button variants with `onClick` alert handlers (`apps/demo/src/App.tsx`)
- **Exported types** — `ButtonProps`, `ButtonColor`, `ButtonSize`, `ButtonRadius`

### Changed

- **Migrated E2E from Cypress to Playwright** — Removed Cypress config and tests; added Playwright config with Chromium, Firefox, and WebKit projects (`apps/demo/playwright.config.ts`)
- **Vitest environment** — Switched from `jsdom` to `happy-dom` to resolve ESM compatibility issue with jsdom 28
- **Package exports** — Updated `packages/ui/package.json` with `"type": "module"` and corrected ESM/CJS export paths
- **Design tokens** — Expanded from 2 color variables to full token set (primary, secondary, danger with hover/active states; typography; radius; focus ring)
- **Vitest config** — Added `setupFiles`, `css: true`, and `happy-dom` environment

### Removed

- **Cypress** — Removed `cypress.config.ts` and `cypress/e2e/button.cy.ts` from demo app
- **Old Button API** — Replaced `variant` prop with `color`; replaced `dataTestId` prop with `testId`
