# Data Model: Sticky Transparent-to-Solid Topbar

## Entity: TopbarVisualState

Derived visual state for topbar rendering.

### Fields
- `surfaceMode: "transparent" | "solid"`
- `stickyEnabled: boolean`
- `isAtTop: boolean`
- `isScrolled: boolean`
- `showSeparation: boolean`
- `heightStable: boolean`

### Derivation rules
- `isScrolled = currentScrollY >= thresholdPx`.
- `surfaceMode = isScrolled ? "solid" : "transparent"`.
- `showSeparation = surfaceMode === "solid"`.
- `heightStable` must remain `true` across transitions.

## Entity: ScrollThresholdConfig

Topbar threshold configuration consumed by layout/topbar behavior.

### Fields
- `thresholdPx: number`
  - Minimum: `0`
  - Default: `16` (subject to final implementation default).
- `hysteresisPx?: number`
  - Optional anti-flicker buffer near threshold.
- `enabled: boolean`
  - Allows disabling scroll-based mode switching.

### Validation rules
- `thresholdPx >= 0`.
- `hysteresisPx >= 0` when provided.

## Entity: StickyVisibilityConfig

Configuration controlling persistent visibility behavior.

### Fields
- `topbarSticky: boolean`
- `sidebarStickyTop: boolean`
- `layoutHasSidebar: boolean`

### Rules
- If `layoutHasSidebar = false`, `sidebarStickyTop` has no effect.
- If `topbarSticky = false`, topbar still supports visual mode changes but does not remain pinned.

## Entity: TopbarLegibilityState

Represents readability-related constraints in each visual mode.

### Fields
- `contrastPreset: "hero-overlay" | "surface-default"`
- `navReadable: boolean`
- `focusVisible: boolean`
- `reducedMotionApplied: boolean`

### Rules
- `navReadable` must remain `true` in both transparent and solid modes.
- When user preference is reduced motion, `reducedMotionApplied = true`.

## Relationships
- `ScrollThresholdConfig` + `currentScrollY` -> derives `TopbarVisualState`.
- `StickyVisibilityConfig` influences topbar/sidebar layout rendering behavior.
- `TopbarVisualState` + `TopbarLegibilityState` defines final CSS classes and tokens.
