# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased] — feat/005-input-component

### Added

- **Input Component**: Complete form input implementation with rich feature set
  - **Variants**: `outline` (default), `filled`, `flushed`, `unstyled` — 4 visual styles
  - **Sizes**: `sm` (32px), `md` (40px), `lg` (48px) — 8px grid system
  - **Border radius**: `none`, `sm`, `md`, `lg`, `full` — independent of size/variant
  - **Type support**: `text`, `email`, `password`, `search`, `tel`, `url` with native validation
  - **Icons**: `leftIcon` and `rightIcon` props for embedding custom icons/emojis
  - **Loading state**: `isLoading` prop displays animated spinner
  - **Password toggle**: Automatic visibility toggle button with ARIA support for password inputs
  - **States**: Invalid (`isInvalid`), disabled, readonly with proper ARIA attributes
  - **Accessibility**: Full ARIA support with `aria-invalid`, `aria-describedby`, `role="status"` for spinner

- **Label Component**: Semantic label with multi-placement support
  - **Placements**: `outside-top` (default), `outside`, `outside-left`, `inside` (floating Material Design style)
  - **Required indicator**: Optional asterisk with `isRequired` prop
  - **Floating animation**: Material Design-inspired floating label for `inside` placement
  - Properly associates with input via `htmlFor` prop

- **HelperText Component**: Helper text and error messages
  - **States**: Default (muted) and error with semantic color
  - **Accessibility**: Proper `id` for `aria-describedby` association
  - WCAG 2 AA compliant color contrast (ratio 4.5:1) using `error-700`

- **CSS Architecture**: 321 lines of modular, zero-runtime CSS using BEM naming
  - Complete variant system with hover, focus, and invalid state styling
  - Autofill styling fix (prevents yellow background in Chrome)
  - Password toggle button with hover/active states
  - Loading spinner animation with `@keyframes`
  - Icon positioning with proper padding adjustments
  - Responsive and touch-target optimized (44px minimum)

- **TypeScript Types**: Complete type safety with 316-line type definition file
  - `InputProps`, `InputVariant`, `InputSize`, `InputRadius`, `InputType`
  - `LabelProps`, `LabelPlacement`, `HelperTextProps`
  - BEM CSS class constants exported for component consumers
  - Full JSDoc documentation for all props

- **Storybook Stories**: Comprehensive documentation with 20+ stories
  - Individual stories for all variants, sizes, radius options, states, and types
  - Composition stories: With Label, With HelperText, With Error, Complete Form
  - Showcase stories displaying all variants/sizes/states grouped
  - Interactive controls for all props with proper argTypes configuration

- **Unit Tests**: 52 Vitest + React Testing Library tests (100% coverage)
  - Input: 34 tests covering variants, sizes, states, types, icons, password toggle, ARIA
  - Label: 9 tests for placements, required indicator, floating animation
  - HelperText: 9 tests for base rendering, error state, accessibility
  - All tests passing with complete behavior validation

- **E2E Tests**: 20 Playwright tests across 3 browsers (Chromium, Firefox, WebKit)
  - Variant rendering and visual validation
  - Size measurements (32px, 40px, 48px)
  - State testing: disabled, readonly, invalid, loading
  - Password toggle interaction
  - Icon rendering (left/right)
  - Keyboard navigation and focus management
  - Label association and click-to-focus
  - Accessibility scan with axe-core (zero violations)
  - Border radius variants

- **Demo Components**: Modular demo structure with `ButtonDemo` and `InputDemo`
  - `InputDemo.tsx`: Comprehensive showcase of all Input features with live examples
  - `ButtonDemo.tsx`: Extracted button examples for better organization
  - All inputs properly labeled with `aria-label` or associated `<Label>` for accessibility

- **Input Props Forwarding**: Full HTML5 input attribute support via rest props spread
  - Native attributes: `placeholder`, `disabled`, `readOnly`, `required`, `maxLength`, etc.
  - Event handlers: `onChange`, `onFocus`, `onBlur`, `onKeyDown`, etc.
  - React ref forwarding with `forwardRef` for imperative access

### Changed

- **Demo App Structure**: Reorganized into modular components
  - Split monolithic `App.tsx` (260 lines) into focused demo components
  - `<ButtonDemo>` component: All button examples (110 lines)
  - `<InputDemo>` component: All input examples (176 lines)
  - `App.tsx` reduced to layout shell (34 lines)
  - Improved maintainability and better separation of concerns

- **Error Message Colors**: Enhanced WCAG 2 AA compliance
  - `HelperText` error color: Changed from `#e53e3e` (3.92:1) to `#a82424` (4.5:1+)
  - `Label` required asterisk: Updated to `#a82424` for consistency
  - Both now use `--ui-palette-error-700` token for better contrast

- **Input Spinner Accessibility**: Added proper ARIA attributes
  - `role="status"` for semantic loading indicator
  - `aria-live="polite"` for screen reader announcements
  - Fixes axe-core violation: "aria-label attribute cannot be used on span with no valid role"

### Fixed

- **Input BEM Class Structure**: Corrected testId placement
  - Moved `data-testid` from `<input>` element to container `<div>`
  - Container now has all BEM modifier classes (variants, sizes, states)
  - Resolves E2E test failures expecting classes on testId element

- **Password Toggle Focus**: Proper keyboard navigation
  - Password toggle button has `tabIndex={-1}` to avoid double tab stop
  - Only the input receives focus in tab order
  - Toggle accessible via click and keyboard when input is focused

- **Input Sizes**: Corrected height values to match design system
  - Small: 32px (was incorrectly documented as 36px)
  - Medium: 40px (was incorrectly documented as 44px)
  - Large: 48px (was incorrectly documented as 52px)
  - All sizes now align with 8px grid system

- **E2E Test Robustness**: Multiple cross-browser fixes
  - Readonly attribute check: Use DOM property instead of HTML attribute
  - Label click focus: Added timeout for Firefox focus application
  - Password toggle selector: More specific selector for reliability
  - Accessibility scan: Scoped to Input section to avoid unrelated violations

- **Label Focus Behavior**: Fixed click-to-focus across all browsers
  - Added explicit visibility checks before interaction
  - Proper `htmlFor`/`id` association verified in tests
  - Works reliably in Chromium, Firefox, and WebKit

---

## [Unreleased] — feat/004-theming-system-types

### Added

- **Type System for Theme Customization**: Complete TypeScript interface system for type-safe theming
  - `ThemeColors` interface: Defines 6 color variants (`default`, `primary`, `secondary`, `success`, `warning`, `danger`)
  - `ColorVariant` utility type: `keyof ThemeColors` for compile-time validation of color props
  - `LayoutTheme` interface: Configuration for spacing and border radius values
  - `ThemeConfig` interface: Partial wrapper for user customization (customize only what you need)

- **ThemeProvider Customization**: Extended `<ThemeProvider>` with runtime theme configuration
  - New `customTheme` prop accepts partial configuration (colors and/or layout)
  - `mergeThemeConfig()` function: Shallow merge strategy preserving all defaults
  - `useTheme()` now returns `config` object with resolved `colors` and `layout` values
  - Full TypeScript IntelliSense for custom color overrides

- **Button Color Variants Extended**: From 3 to 6 semantic variants
  - **New variants**: `default` (neutral), `success` (green), `warning` (amber/yellow)
  - **Existing variants**: `primary` (brand violet), `secondary` (darker neutral), `danger` (red/error)
  - Type-safe `color` prop now uses `ColorVariant` type
  - All 6 variants have distinct visual styles validated by E2E tests

- **Enhanced Semantic Color Tokens**: 18 new CSS variables for expanded palette
  - **Light theme**: `--ui-action-default` (neutral-500), `--ui-action-success` (green-500), `--ui-action-warning` (yellow-500) + hover/active states
  - **Dark theme**: Adaptive tokens using lighter shades (neutral-400, green-400, yellow-400)
  - All tokens follow existing BEM pattern: `--ui-action-{variant}-{state}`

- **Comprehensive Test Coverage**: 9 new tests validating type system behavior
  - 5 ThemeProvider tests: Custom color overrides, merge behavior, partial spacing, config exposure, hook integration
  - 4 Button tests: New color variants (default, success, warning), testId generation for success variant
  - 2 E2E tests: Visual rendering of all 6 variants, computed style validation ensuring distinctness

- **Storybook Documentation**: 4 new stories showcasing extended API
  - Individual stories for `Default`, `Success`, and `Warning` button variants
  - `AllColorVariants` showcase story displaying all 6 buttons side by side
  - Updated argTypes control with complete 6-variant dropdown

### Changed

- **Button type alias**: `ButtonColor` now uses `ColorVariant` (previously string literal union)
- **Secondary button colors**: Updated to darker neutral shades for visual distinction
  - Light mode: `neutral-600/700/800` (was `neutral-500/600/700`)
  - Dark mode: `neutral-500/600/700` (was `neutral-400/300/200`)
  - **Fix**: Resolved bug where secondary and default buttons had identical colors

- **Demo app Color Variants section**: Updated to showcase all 6 button variants with proper `data-testid` attributes

### Fixed

- **Visual Distinctness Bug**: Secondary and default buttons now have visually distinct colors
  - **Issue**: Both used identical `neutral-500` tokens causing E2E test failure (5 unique colors instead of 6)
  - **Resolution**: Secondary variant now uses darker neutral shades in both theme modes
  - Validated by E2E test extracting computed `backgroundColor` for all 6 variants

---

## [Unreleased] — feat/003-theming-system

### Added

- **Design Tokens System**: Complete two-tier token architecture (primitive + semantic) covering 5 categories:
  - **Color tokens**: Violet brand palette (50–950), neutral, error, success, and warning scales
  - **Spacing tokens**: 4-point grid system (`--ui-space-xs` through `--ui-space-xl`)
  - **Typography tokens**: Font families, 5 size levels, 3 weights, 3 line-heights
  - **Border radius tokens**: `none`, `sm`, `md`, `lg`, `full`
  - **Shadow/elevation tokens**: 3 levels (`sm`, `md`, `lg`) adaptive to light/dark themes

- **Dark Mode Support**: Automatic detection of OS color preference via `prefers-color-scheme`, with CSS-only fallback when JavaScript is disabled

- **`<ThemeProvider>` component**: React context provider for theme management
  - Supports uncontrolled (`defaultTheme="system"`) and controlled (`theme={value}`) modes
  - Persists user preference to `localStorage` with cross-tab synchronization
  - Includes anti-FOUC inline script (`themeScript`) to prevent white flash on dark-preference loads

- **`useTheme()` hook**: Returns `{ theme, setTheme, toggleTheme }` with full TypeScript types

- **`<ThemeToggle>` component**: Ready-to-use theme switcher with sun/moon SVG icons
  - Accessible: `role="switch"`, `aria-checked`, `aria-label`, keyboard navigable (Tab, Enter, Space)
  - Supports `prefers-reduced-motion`
  - Default `data-testid="theme-toggle"`, overridable via `testId` prop

- **Exported TypeScript types**: `Theme`, `ThemeMode`, `ThemeProviderProps`, `ThemeToggleProps`, `UseThemeReturn`

- **Storybook stories** for ThemeProvider (3 stories) and ThemeToggle (3 stories)

- **Unit tests**: 30 new tests across ThemeProvider (15) and ThemeToggle (15) — total suite now at 60 tests

- **Anti-FOUC script** in demo app `index.html` for zero-flash dark mode loading

### Changed

- **Button component migrated to semantic tokens**: All hardcoded CSS values replaced with semantic token references (`--ui-action-primary`, `--ui-fg-on-primary`, `--ui-border-focus`, `--ui-space-*`, etc.) — zero visual regression, all 30 existing tests pass unchanged

- **`styles.css` refactored** from flat variable declarations to `@import` aggregator of modular token files

- **Demo app updated**: Wrapped in `<ThemeProvider>`, uses semantic tokens for body styles, includes `<ThemeToggle>` in header and live theme indicator

---

## [1.0.0] - 2026-02-12— feat/002-button-component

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
