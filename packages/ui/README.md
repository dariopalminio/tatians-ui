# @tatians-react-ui-lib/ui

React UI component library with CSS tokens and theme support.

## Installation

```bash
pnpm add @tatians-react-ui-lib/ui
```

## Basic Usage

```tsx
import '@tatians-react-ui-lib/ui/styles.css';
import { ThemeProvider, Button } from '@tatians-react-ui-lib/ui';

export function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <Button variant="primary">Save</Button>
    </ThemeProvider>
  );
}
```

## Theming for Consumers

There are two common ways to consume library colors.

### 1) Use the library palette as-is

Import `@tatians-react-ui-lib/ui/styles.css` and do not override tokens.

```tsx
import '@tatians-react-ui-lib/ui/styles.css';
```

This uses the default token system:

- Primitive palette tokens: `--ui-palette-*`
- Semantic tokens: `--ui-bg-*`, `--ui-fg-*`, `--ui-border-*`, `--ui-action-*`

### 2) Override the library palette with your brand

Import library styles first, then import your override CSS.

```tsx
import '@tatians-react-ui-lib/ui/styles.css';
import './app-brand.css';
```

#### Override primitive palette tokens

```css
/* app-brand.css */
:root {
  --ui-palette-brand-50: #eef6ff;
  --ui-palette-brand-100: #d8e9ff;
  --ui-palette-brand-500: #1d4ed8;
  --ui-palette-brand-600: #1e40af;
  --ui-palette-brand-700: #1e3a8a;
}

[data-theme='dark'] {
  --ui-palette-brand-500: #60a5fa;
  --ui-palette-brand-600: #3b82f6;
}
```

#### Override semantic tokens directly (optional)

Use this when you only need targeted behavior changes.

```css
:root {
  --ui-bg-primary: #1d4ed8;
  --ui-action-primary: #1d4ed8;
  --ui-action-primary-hover: #1e40af;
  --ui-border-focus: #1d4ed8;
}
```

## Token Rules

- Prefer semantic tokens for component behavior.
- Use palette tokens for utility shades and gradients.
- Avoid creating mirror aliases like `--brand-*` in consumer apps.

## Related Docs

- `docs/architecture/css-scope.md`
- `apps/react-demo/README.md`
