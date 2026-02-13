# Data Model: Theming Type System

**Feature**: 004-theming-system-types  
**Date**: 2026-02-13  
**Status**: Design Phase

## Overview

This document defines the TypeScript type system for the theming layer. All types are compile-time only (zero runtime overhead) and follow TypeScript strict mode requirements.

---

## Type Entities

### ThemeColors

**Purpose**: Contract for all semantic color variants available in the design system.

**Type**: `interface`

**Fields**:
| Field | Type | Description | Example Value |
|-------|------|-------------|---------------|
| `default` | `string` | Neutral/fallback color for default states | `"var(--ui-action-default)"` |
| `primary` | `string` | Primary brand color | `"var(--ui-action-primary)"` |
| `secondary` | `string` | Secondary/accent color | `"var(--ui-action-secondary)"` |
| `success` | `string` | Success/confirmation indicator (green) | `"var(--ui-action-success)"` |
| `warning` | `string` | Warning/caution indicator (amber) | `"var(--ui-action-warning)"` |
| `danger` | `string` | Danger/error indicator (red) | `"var(--ui-action-danger)"` |

**Constraints**:
- All fields are **required** (non-optional)
- Values should reference CSS custom properties for runtime theming
- No `any` or `unknown` types allowed

**Relationships**:
- Referenced by `ColorVariant` type (keyof extraction)
- Used in `ThemeConfig.colors` for partial overrides
- Consumed by `DEFAULT_COLORS` constant in ThemeProvider

**Usage Example**:
```typescript
const colors: ThemeColors = {
  default: "var(--ui-action-default)",
  primary: "var(--ui-action-primary)",
  secondary: "var(--ui-action-secondary)",
  success: "var(--ui-action-success)",
  warning: "var(--ui-action-warning)",
  danger: "var(--ui-action-danger)",
};
```

---

### ColorVariant

**Purpose**: Union type representing all valid color variant keys. Used for component props that accept semantic colors.

**Type**: `type` (utility type)

**Definition**: `type ColorVariant = keyof ThemeColors`

**Resolved Values**: 
```typescript
"default" | "primary" | "secondary" | "success" | "warning" | "danger"
```

**Constraints**:
- Must stay in sync with `ThemeColors` interface (automatic via keyof)
- String literal type for IDE autocomplete
- Exhaustive pattern matching required in switch statements

**Usage Example**:
```typescript
interface ButtonProps {
  color?: ColorVariant;
}

// ✅ Valid
<Button color="success" />

// ❌ TypeScript Error
<Button color="custom-blue" />
```

---

### LayoutTheme

**Purpose**: Configuration for spacing, sizing, and structural design tokens.

**Type**: `interface`

**Fields**:
| Field | Type | Description | Default Value |
|-------|------|-------------|---------------|
| `spacingUnit` | `number` | Base spacing unit in rem (4px baseline grid) | `0.25` |
| `spacing` | `object` | Spacing scale tokens (xs to xl) | See below |
| `spacing.xs` | `string` | Extra small spacing (4px) | `"var(--ui-space-xs)"` |
| `spacing.sm` | `string` | Small spacing (8px) | `"var(--ui-space-sm)"` |
| `spacing.md` | `string` | Medium spacing (16px) | `"var(--ui-space-md)"` |
| `spacing.lg` | `string` | Large spacing (24px) | `"var(--ui-space-lg)"` |
| `spacing.xl` | `string` | Extra large spacing (32px) | `"var(--ui-space-xl)"` |
| `radius` | `object` | Border radius scale | See below |
| `radius.none` | `string` | No radius | `"0"` |
| `radius.sm` | `string` | Small radius (4px) | `"var(--ui-radius-sm)"` |
| `radius.md` | `string` | Medium radius (8px) | `"var(--ui-radius-md)"` |
| `radius.lg` | `string` | Large radius (16px) | `"var(--ui-radius-lg)"` |
| `radius.full` | `string` | Full radius (pill shape) | `"var(--ui-radius-full)"` |

**Constraints**:
- All fields are **required**
- Spacing and radius values should reference CSS custom properties
- `spacingUnit` is numeric for potential runtime calculations

**Relationships**:
- Used in `ThemeConfig` for partial overrides
- Consumed by `DEFAULT_LAYOUT` constant in ThemeProvider
- Exposed via `useTheme().config.layout`

**Usage Example**:
```typescript
const layout: LayoutTheme = {
  spacingUnit: 0.25,
  spacing: {
    xs: "var(--ui-space-xs)",
    sm: "var(--ui-space-sm)",
    md: "var(--ui-space-md)",
    lg: "var(--ui-space-lg)",
    xl: "var(--ui-space-xl)",
  },
  radius: {
    none: "0",
    sm: "var(--ui-radius-sm)",
    md: "var(--ui-radius-md)",
    lg: "var(--ui-radius-lg)",
    full: "var(--ui-radius-full)",
  },
};
```

---

### ThemeConfig

**Purpose**: Partial customization interface for ThemeProvider. Allows consumers to override specific theme values without redefining everything.

**Type**: `interface`

**Fields**:
| Field | Type | Description | Optional |
|-------|------|-------------|----------|
| `colors` | `Partial<ThemeColors>` | Color token overrides | Yes |
| `spacing` | `Partial<LayoutTheme['spacing']>` | Spacing token overrides | Yes |
| `radius` | `Partial<LayoutTheme['radius']>` | Radius token overrides | Yes |

**Constraints**:
- All fields are optional
- Partial types allow selective overrides
- Non-specified values fall back to defaults

**Relationships**:
- Used in `ThemeProviderProps.customTheme`
- Merged with defaults in `mergeThemeConfig()` function

**Usage Example**:
```typescript
const customTheme: ThemeConfig = {
  colors: {
    primary: "#FF5733",   // Only override primary
    success: "#00FF00",   // Only override success
    // Other colors (default, secondary, warning, danger) use defaults
  },
  spacing: {
    md: "2rem",           // Only override medium spacing
  },
};
```

---

## CSS Token Specifications

### Overview

This section defines the exact CSS custom property names and values for the semantic action tokens. These tokens map primitive color values to semantic use cases.

### Token Structure Pattern

Each color variant requires **3 tokens** (base, hover, active) following the pattern:
```css
--ui-action-{variant}-base: var(--ui-{color}-{shade});
--ui-action-{variant}-hover: var(--ui-{color}-{shade});
--ui-action-{variant}-active: var(--ui-{color}-{shade});
```

### Required Token Definitions

**Total new tokens**: 18 (3 variants × 3 states × 2 theme modes)

#### Default Variant (Neutral)
```css
/* Light theme (semantic-light.css) */
--ui-action-default-base: var(--ui-gray-500);
--ui-action-default-hover: var(--ui-gray-600);
--ui-action-default-active: var(--ui-gray-700);

/* Dark theme (semantic-dark.css) */
--ui-action-default-base: var(--ui-gray-400);
--ui-action-default-hover: var(--ui-gray-300);
--ui-action-default-active: var(--ui-gray-200);
```

#### Success Variant (Green)
```css
/* Light theme (semantic-light.css) */
--ui-action-success-base: var(--ui-green-500);
--ui-action-success-hover: var(--ui-green-600);
--ui-action-success-active: var(--ui-green-700);

/* Dark theme (semantic-dark.css) */
--ui-action-success-base: var(--ui-green-400);
--ui-action-success-hover: var(--ui-green-300);
--ui-action-success-active: var(--ui-green-200);
```

#### Warning Variant (Amber/Yellow)
```css
/* Light theme (semantic-light.css) */
--ui-action-warning-base: var(--ui-yellow-500);
--ui-action-warning-hover: var(--ui-yellow-600);
--ui-action-warning-active: var(--ui-yellow-700);

/* Dark theme (semantic-dark.css) */
--ui-action-warning-base: var(--ui-yellow-400);
--ui-action-warning-hover: var(--ui-yellow-300);
--ui-action-warning-active: var(--ui-yellow-200);
```

### Existing Tokens (Reference)

These tokens already exist from spec 003:
```css
/* Primary (brand blue) */
--ui-action-primary-base: var(--ui-blue-500);
--ui-action-primary-hover: var(--ui-blue-600);
--ui-action-primary-active: var(--ui-blue-700);

/* Secondary (accent purple) */
--ui-action-secondary-base: var(--ui-purple-500);
--ui-action-secondary-hover: var(--ui-purple-600);
--ui-action-secondary-active: var(--ui-purple-700);

/* Danger (red) */
--ui-action-danger-base: var(--ui-red-500);
--ui-action-danger-hover: var(--ui-red-600);
--ui-action-danger-active: var(--ui-red-700);
```

### Fallback Behavior

For browsers without `:has()` selector support, include fallback tokens in `@media` block:
```css
@media (prefers-color-scheme: dark) {
  :root {
    --ui-action-default-base: var(--ui-gray-400);
    --ui-action-default-hover: var(--ui-gray-300);
    --ui-action-default-active: var(--ui-gray-200);
    /* Repeat for success and warning */
  }
}
```

### Validation Rules

1. **Naming Convention**: Must follow `--ui-action-{variant}-{state}` pattern
2. **No Hardcoded Values**: All tokens must reference primitive tokens via `var(--ui-*)`
3. **Contrast Compliance**: Light theme tokens must meet WCAG AA contrast (4.5:1) on white backgrounds
4. **Consistency**: Hover state must be +100 shade darker, active +200 darker (light theme)

---

## CSS Class Structure

### Button Component BEM Pattern

All button color variants follow BEM (Block Element Modifier) convention:

**Base Block**: `.ui-button`

**Color Modifiers** (6 variants):
```css
.ui-button--default   /* Neutral/fallback */
.ui-button--primary   /* Brand color (existing) */
.ui-button--secondary /* Accent color (existing) */
.ui-button--success   /* Green (new) */
.ui-button--warning   /* Amber/yellow (new) */
.ui-button--danger    /* Red (existing) */
```

### Required CSS Class Implementation

Each new variant class must define:
```css
/* Button.css */
.ui-button--success {
  background-color: var(--ui-action-success-base);
  color: var(--ui-text-on-action);
}

.ui-button--success:hover:not(:disabled) {
  background-color: var(--ui-action-success-hover);
}

.ui-button--success:active:not(:disabled) {
  background-color: var(--ui-action-success-active);
}

.ui-button--success:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

### Pseudo-State Requirements

**Mandatory pseudo-classes**:
- `:hover` — Uses `-hover` token
- `:active` — Uses `-active` token
- `:disabled` — Reduced opacity, blocked cursor
- `:focus-visible` — Inherits from `.ui-button` base (outline ring)

**Selector Specificity**:
- Use `:not(:disabled)` to prevent hover/active on disabled buttons
- Maintain same specificity as existing variants for consistency

### Class Application Pattern

```typescript
// Button.tsx
const colorClass = `ui-button--${color}`;
const className = `ui-button ${colorClass}`;
```

---

## Function Definitions

### mergeThemeConfig

**Purpose**: Merges partial theme customization with default values, ensuring all required fields are present.

**Type Signature**:
```typescript
function mergeThemeConfig(
  customTheme?: Partial<ThemeConfig>
): { colors: ThemeColors; layout: LayoutTheme } {
  // Implementation
}
```

**Parameters**:
- `customTheme` (optional): Partial theme configuration with color/spacing/radius overrides

**Returns**: Fully populated theme configuration with:
- `colors`: Complete `ThemeColors` object (6 required fields)
- `layout`: Complete `LayoutTheme` object (spacingUnit + spacing + radius)

**Merge Strategy**: **Shallow merge per category**

Each top-level property (colors, spacing, radius) is merged independently:
```typescript
const mergedColors = { ...DEFAULT_COLORS, ...customTheme?.colors };
const mergedSpacing = { ...DEFAULT_LAYOUT.spacing, ...customTheme?.spacing };
const mergedRadius = { ...DEFAULT_LAYOUT.radius, ...customTheme?.radius };
```

**Implementation Example**:
```typescript
const DEFAULT_COLORS: ThemeColors = {
  default: "var(--ui-action-default-base)",
  primary: "var(--ui-action-primary-base)",
  secondary: "var(--ui-action-secondary-base)",
  success: "var(--ui-action-success-base)",
  warning: "var(--ui-action-warning-base)",
  danger: "var(--ui-action-danger-base)",
};

const DEFAULT_LAYOUT: LayoutTheme = {
  spacingUnit: 0.25,
  spacing: {
    xs: "var(--ui-space-xs)",
    sm: "var(--ui-space-sm)",
    md: "var(--ui-space-md)",
    lg: "var(--ui-space-lg)",
    xl: "var(--ui-space-xl)",
  },
  radius: {
    none: "0",
    sm: "var(--ui-radius-sm)",
    md: "var(--ui-radius-md)",
    lg: "var(--ui-radius-lg)",
    full: "var(--ui-radius-full)",
  },
};

function mergeThemeConfig(
  customTheme?: Partial<ThemeConfig>
): { colors: ThemeColors; layout: LayoutTheme } {
  return {
    colors: { 
      ...DEFAULT_COLORS, 
      ...customTheme?.colors 
    },
    layout: {
      spacingUnit: DEFAULT_LAYOUT.spacingUnit,
      spacing: { 
        ...DEFAULT_LAYOUT.spacing, 
        ...customTheme?.spacing 
      },
      radius: { 
        ...DEFAULT_LAYOUT.radius, 
        ...customTheme?.radius 
      },
    },
  };
}
```

**Behavior Examples**:

1. **No customization** (undefined):
```typescript
mergeThemeConfig(); 
// Returns: Full defaults
```

2. **Partial color override**:
```typescript
mergeThemeConfig({ colors: { primary: "#FF5733" } });
// Returns: { 
//   colors: { default: "...", primary: "#FF5733", secondary: "...", ... },
//   layout: { ...DEFAULT_LAYOUT }
// }
```

3. **Multiple category overrides**:
```typescript
mergeThemeConfig({ 
  colors: { primary: "#custom" },
  spacing: { md: "2rem" },
});
// Returns: Merged colors (5 defaults + 1 custom), merged spacing (4 defaults + 1 custom)
```

**Constraints**:
- Does **not** perform deep merge on nested objects (only 1-level merge)
- Invalid keys in `customTheme` are ignored (TypeScript prevents at compile time)
- `spacingUnit` cannot be customized in current implementation (could be future enhancement)

**Testing Requirements**:
- Test undefined input → returns full defaults
- Test partial colors → preserves non-overridden colors
- Test partial spacing → preserves non-overridden spacing
- Test empty object `{}` → returns full defaults
- Test multiple categories → each category merges independently

---

## State Transitions

N/A - This is a pure type system without runtime state management.

**Note**: While types themselves have no state, the `ThemeProvider` component manages theme state (`"light" | "dark"`). The type system documented here defines the **shape** of theme configuration, not its lifecycle.

---

## Validation Rules

### Compile-Time Validation (TypeScript)

1. **Required Fields**: All fields in `ThemeColors` and `LayoutTheme` must be present
   ```typescript
   // ❌ Error: Property 'danger' is missing
   const colors: ThemeColors = {
     default: "...",
     primary: "...",
     secondary: "...",
     success: "...",
     warning: "...",
     // danger missing!
   };
   ```

2. **Type Safety**: `ColorVariant` must be a valid key from `ThemeColors`
   ```typescript
   // ❌ Error: Type '"invalid"' is not assignable to type 'ColorVariant'
   const color: ColorVariant = "invalid";
   ```

3. **Partial Override**: `ThemeConfig` fields are optional but must match types when provided
   ```typescript
   // ✅ Valid (partial override)
   const config: ThemeConfig = { colors: { primary: "#000" } };
   
   // ❌ Error: Type 'number' is not assignable to type 'string'
   const config: ThemeConfig = { colors: { primary: 123 } };
   ```

### Runtime Validation

- **None required**: Types are erased at runtime
- **CSS validation**: Browser validates CSS custom property values
- **Merge logic**: `mergeThemeConfig()` ensures defaults fill gaps

---

## Integration Points

### Component Integration

Components consume `ColorVariant` for type-safe color props:

```typescript
// Button.tsx
import type { ColorVariant } from "../ThemeProvider/types";

export type ButtonColor = ColorVariant;

interface ButtonProps {
  color?: ButtonColor;
}
```

### Provider Integration

ThemeProvider exposes merged config via context:

```typescript
// ThemeProvider.tsx
const themeConfig = useMemo(
  () => mergeThemeConfig(customTheme),
  [customTheme]
);

const value = useMemo<UseThemeReturn>(
  () => ({ 
    theme, 
    setTheme, 
    toggleTheme,
    config: themeConfig,  // ← Exposed here
  }),
  [theme, setTheme, toggleTheme, themeConfig]
);
```

### Consumer Integration

Consumers access types and config via exports:

```typescript
// Consumer app
import { ColorVariant, ThemeConfig } from '@tatians-react-ui-lib/ui';

const customTheme: ThemeConfig = {
  colors: { primary: "#custom" }
};
```

---

## Future Extensions

**Potential additions** (out of scope for this spec):

1. **Dark/Light Mode Variants**: Separate color values per theme
   ```typescript
   interface ThemeColors {
     primary: { light: string; dark: string };
   }
   ```

2. **Typography Tokens**: Font families, sizes, weights
   ```typescript
   interface LayoutTheme {
     typography: {
       fontFamily: string;
       fontSize: { xs: string; sm: string; /* ... */ };
     };
   }
   ```

3. **Animation Tokens**: Duration and easing curves
   ```typescript
   interface LayoutTheme {
     animation: {
       duration: { fast: string; normal: string; slow: string };
     };
   }
   ```

---

**Version**: 1.1  
**Last Updated**: 2026-02-13  
**Status**: Design Complete ✅

---

## Changelog

### v1.1 (2026-02-13)
- Added **CSS Token Specifications** section with exact variable names and values
- Added **CSS Class Structure** section with BEM pattern details
- Added **Function Definitions** section with `mergeThemeConfig` implementation
- Resolved analysis findings: U1 (HIGH), U2 (MEDIUM), U3 (MEDIUM)

### v1.0 (2026-02-13)
- Initial type entity definitions (ThemeColors, ColorVariant, LayoutTheme, ThemeConfig)
- Basic validation rules and integration points
