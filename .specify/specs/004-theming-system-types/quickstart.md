# Quickstart: Using Theming Types

**Feature**: 004-theming-system-types  
**Date**: 2026-02-13  
**Audience**: Library consumers (App developers)

This guide shows how to use the new type-safe theming system in your applications.

---

## 🎨 Basic Usage: Button Color Variants

### All 6 Semantic Colors

```tsx
import { Button } from '@tatians-react-ui-lib/ui';

function App() {
  return (
    <div style={{ display: 'flex', gap: '1rem' }}>
      <Button color="default">Default</Button>
      <Button color="primary">Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="success">Success</Button>
      <Button color="warning">Warning</Button>
      <Button color="danger">Danger</Button>
    </div>
  );
}
```

### IDE Autocomplete

When you type `<Button color="`, your IDE will suggest:
- `default` — Neutral/fallback
- `primary` — Brand color  
- `secondary` — Accent color
- `success` — Positive confirmation
- `warning` — Caution indicator
- `danger` — Error/destructive action

---

## 🛠️ Creating Custom Components

### Using `ColorVariant` Type

```tsx
import { type ColorVariant } from '@tatians-react-ui-lib/ui';
import './Badge.css';

interface BadgeProps {
  color?: ColorVariant;
  children: React.ReactNode;
}

export function Badge({ color = 'default', children }: BadgeProps) {
  return (
    <span className={`badge badge--${color}`}>
      {children}
    </span>
  );
}
```

**CSS:**
```css
/* Badge.css */
.badge {
  padding: 0.25rem 0.5rem;
  border-radius: var(--ui-radius-sm);
  font-size: var(--ui-font-size-xs);
}

.badge--default {
  background: var(--ui-action-default);
  color: var(--ui-fg-on-default);
}

.badge--primary {
  background: var(--ui-action-primary);
  color: var(--ui-fg-on-primary);
}

/* Repeat for success, warning, danger, secondary */
```

**Usage:**
```tsx
<Badge color="success">Active</Badge>
<Badge color="warning">Pending</Badge>
<Badge color="danger">Failed</Badge>
```

---

## 🎨 Customizing Theme Colors

### Basic Color Override

Override specific colors while keeping others at default:

```tsx
import { ThemeProvider } from '@tatians-react-ui-lib/ui';

function App() {
  return (
    <ThemeProvider 
      customTheme={{
        colors: {
          primary: '#FF5733',    // Custom brand color
          success: '#00D26A',    // Custom success green
          // warning, danger, default, secondary use defaults
        }
      }}
    >
      <YourApp />
    </ThemeProvider>
  );
}
```

### Full Color Palette Override

```tsx
<ThemeProvider 
  customTheme={{
    colors: {
      default: '#F5F5F5',
      primary: '#3B82F6',
      secondary: '#8B5CF6',
      success: '#10B981',
      warning: '#F59E0B',
      danger: '#EF4444',
    }
  }}
>
  <YourApp />
</ThemeProvider>
```

### Spacing Customization

```tsx
<ThemeProvider 
  customTheme={{
    spacing: {
      md: '2rem',   // Override medium spacing
      lg: '3rem',   // Override large spacing
      // xs, sm, xl use defaults
    }
  }}
>
  <YourApp />
</ThemeProvider>
```

### Combined Customization

```tsx
<ThemeProvider 
  customTheme={{
    colors: {
      primary: '#FF5733',
      success: '#00D26A',
    },
    spacing: {
      md: '2rem',
    },
    radius: {
      md: '1rem',
    }
  }}
>
  <YourApp />
</ThemeProvider>
```

---

## 🔍 Type Safety Examples

### ✅ Valid Code

```tsx
// All these compile successfully
<Button color="success">Save</Button>
<Button color="danger">Delete</Button>
<Button color="warning">Warning</Button>

const myColor: ColorVariant = "primary";
<Button color={myColor}>Dynamic</Button>
```

### ❌ Invalid Code (Caught by TypeScript)

```tsx
// ❌ Error: Type '"fancy-purple"' is not assignable to type 'ColorVariant'
<Button color="fancy-purple">Invalid</Button>

// ❌ Error: Property 'blue' does not exist on type 'ThemeColors'
<ThemeProvider customTheme={{ colors: { blue: "#0000FF" } }}>
  {/* ... */}
</ThemeProvider>

// ❌ Error: Type 'number' is not assignable to type 'ColorVariant'
const color: ColorVariant = 123;
```

---

## 🧪 Testing with Type-Safe Colors

### Unit Tests

```tsx
import { render, screen } from '@testing-library/react';
import { Button } from '@tatians-react-ui-lib/ui';

test('renders success button', () => {
  render(<Button color="success">Save</Button>);
  expect(screen.getByRole('button')).toHaveClass('ui-button--success');
});
```

### E2E Tests (Playwright)

```typescript
test('all color variants render', async ({ page }) => {
  await page.goto('/');
  
  const variants: ColorVariant[] = [
    'default', 'primary', 'secondary', 
    'success', 'warning', 'danger'
  ];
  
  for (const variant of variants) {
    const button = page.getByTestId(`ui-button-${variant}`);
    await expect(button).toBeVisible();
  }
});
```

---

## 📦 Accessing Theme Config

### Using `useTheme()` Hook

```tsx
import { useTheme } from '@tatians-react-ui-lib/ui';

function ThemeInfo() {
  const { theme, config } = useTheme();
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <p>Primary color: {config.colors.primary}</p>
      <p>Medium spacing: {config.layout.spacing.md}</p>
      <p>Medium radius: {config.layout.radius.md}</p>
    </div>
  );
}
```

### Type-Safe Config Access

```tsx
import { useTheme, type ThemeColors } from '@tatians-react-ui-lib/ui';

function ColorPalette() {
  const { config } = useTheme();
  const colors: ThemeColors = config.colors;
  
  return (
    <div>
      {Object.entries(colors).map(([name, value]) => (
        <div key={name}>
          <strong>{name}:</strong> {value}
        </div>
      ))}
    </div>
  );
}
```

---

## 🚀 Migration Guide

### From Old Types (3 colors) to New Types (6 colors)

#### Before (Old Code)

```tsx
// Old: Only 3 colors
type ButtonColor = "primary" | "secondary" | "danger";
```

#### After (New Code)

```tsx
// New: 6 colors via ColorVariant
import { type ColorVariant } from '@tatians-react-ui-lib/ui';

type ButtonColor = ColorVariant;
// Now includes: default, primary, secondary, success, warning, danger
```

### Adding New Color Variants to Existing Buttons

```tsx
// ✅ No code changes needed for existing buttons
<Button color="primary">Primary</Button>   // Still works
<Button color="secondary">Secondary</Button> // Still works
<Button color="danger">Danger</Button>      // Still works

// ✅ New colors now available
<Button color="default">Default</Button>    // NEW
<Button color="success">Success</Button>    // NEW
<Button color="warning">Warning</Button>    // NEW
```

---

## 📚 Related Documentation

- [Data Model](./data-model.md) — Detailed type definitions
- [Implementation Plan](./plan.md) — Technical architecture
- [Feature Spec](../.specify/specs/004-theming-system-types/spec.md) — Requirements

---

## 💡 Tips & Best Practices

### 1. Use `ColorVariant` for Consistency

Always import and use `ColorVariant` instead of hardcoding unions:

```tsx
// ✅ Good: Stays in sync with library
import { type ColorVariant } from '@tatians-react-ui-lib/ui';
interface Props {
  color?: ColorVariant;
}

// ❌ Bad: Falls out of sync when library updates
interface Props {
  color?: "primary" | "secondary" | "danger";
}
```

### 2. Provide Default Values

Always provide sensible defaults for color props:

```tsx
// ✅ Good: Predictable behavior
function Badge({ color = 'default' }: { color?: ColorVariant }) {
  // ...
}

// ⚠️ Okay but less predictable
function Badge({ color }: { color?: ColorVariant }) {
  // Caller must always specify color
}
```

### 3. Leverage TypeScript Autocomplete

Use Ctrl+Space (or Cmd+Space on Mac) when typing color prop values to see all available options with descriptions.

### 4. Test All Variants

When creating custom components, test all 6 color variants:

```tsx
describe('Badge color variants', () => {
  const variants: ColorVariant[] = [
    'default', 'primary', 'secondary',
    'success', 'warning', 'danger'
  ];
  
  variants.forEach(variant => {
    test(`renders ${variant} variant`, () => {
      render(<Badge color={variant}>Test</Badge>);
      expect(screen.getByText('Test')).toHaveClass(`badge--${variant}`);
    });
  });
});
```

---

**Version**: 1.0  
**Last Updated**: 2026-02-13  
**Status**: Ready for Use ✅
