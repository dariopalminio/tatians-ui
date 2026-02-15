# Data Model: Componentes de Botones con Iconos

**Feature**: feat/006-icon-button-components  
**Date**: 2026-02-14  
**Purpose**: Definir interfaces TypeScript, props y tipos para Button (extensión), ButtonGroup y MenuBarIcon

## Component Interfaces

### Button (Extended)

**Description**: Componente de botón existente extendido con soporte para modo icon-only.

```typescript
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Visual style variant of the button
   * @default 'primary'
   */
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  
  /**
   * Size of the button
   * @default 'md'
   */
  size?: 'sm' | 'md' | 'lg';
  
  /**
   * Whether the button is disabled
   * @default false
   */
  isDisabled?: boolean;
  
  /**
   * When true, renders only the icon (children) without text.
   * Maintains minimum 44x44px touch target for accessibility (WCAG 2.1 AA).
   * @default false
   */
  isIconOnly?: boolean;
  
  /**
   * Custom test ID for E2E testing
   * If not provided, defaults to button variant-based ID
   */
  testId?: string;
  
  /**
   * Button content: text, icon, or both
   */
  children: React.ReactNode;
}
```

**Key Changes**:
- ✨ **NEW**: `isIconOnly` prop (optional, default false)
- ✅ **PRESERVED**: All existing props remain unchanged
- ✅ **BACKWARD COMPATIBLE**: Existing Button usage unaffected

**CSS Classes Generated**:
```typescript
// Base
'ui-button'

// Variant modifier
variant && `ui-button--${variant}`  // e.g., 'ui-button--primary'

// Icon-only modifier
isIconOnly && 'ui-button--icon-only'

// Disabled state (via :disabled pseudo-class, not class)
```

---

### ButtonGroup (New)

**Description**: Contenedor que agrupa múltiples botones con alineación horizontal y propagación de estado disabled.

```typescript
export interface ButtonGroupProps {
  /**
   * Button components to group together.
   * Buttons will be aligned horizontally without gaps.
   */
  children: React.ReactNode;
  
  /**
   * When true, disables all Button children in the group.
   * Propagated automatically via React.cloneElement.
   * Individual buttons with isDisabled={true} remain disabled.
   * @default false
   */
  isDisabled?: boolean;
  
  /**
   * Additional CSS classes for the container
   */
  className?: string;
  
  /**
   * Custom test ID for E2E testing
   * @default 'button-group'
   */
  testId?: string;
}
```

**Behavior Notes**:
- Returns `null` if `children` is empty/undefined (no DOM node rendered)
- Uses `React.Children.map` to iterate over children
- Uses `React.cloneElement` to inject `isDisabled` only into Button children
- Alignment: `display: flex`, `flex-direction: row`, `gap: 0`
- Vertical alignment: `align-items: center` (when buttons have different sizes)

**CSS Classes Generated**:
```typescript
// Base
'ui-button-group'

// User custom classes
className
```

---

### MenuBarIcon (New)

**Description**: Componente SVG standalone que renderiza el icono hamburguesa de menú con variantes filled/outline.

```typescript
export interface MenuBarIconProps extends React.SVGAttributes<SVGSVGElement> {
  /**
   * Whether to render the filled variant (thicker strokes) or outline variant (thinner strokes).
   * Visual difference: filled={true} uses stroke-width: 2px (bold), filled={false} uses stroke-width: 1.5px (subtle).
   * @default false (outline)
   */
  filled?: boolean;
  
  /**
   * Size of the icon in pixels (width and height).
   * Can be a number (converted to px) or a string with units.
   * @default 24
   */
  size?: number | string;
  
  /**
   * Color of the icon. If not provided, inherits from CSS currentColor.
   * This enables automatic theming.
   * @example 'red', '#FF0000', 'var(--ui-fg-primary)'
   */
  color?: string;
  
  /**
   * Additional CSS classes
   */
  className?: string;
  
  /**
   * Custom test ID for E2E testing
   * @default 'menu-bar-icon'
   */
  testId?: string;
  
  /**
   * Accessible label for screen readers.
   * If provided, adds role="img" and aria-label.
   * If omitted in a Button, the Button's aria-label should describe the action.
   */
  'aria-label'?: string;
}
```

**Rendering Logic**:
```typescript
// Size normalization
const sizeValue = typeof size === 'number' ? `${size}px` : size;

// Color inheritance
const strokeColor = color || 'currentColor';

// Stroke width by variant (defines visual difference)
// filled={true}: Thicker strokes (2px) for bold/prominent appearance
// filled={false}: Thinner strokes (1.5px) for subtle/outline appearance
const strokeWidth = filled ? 2 : 1.5;
```

**CSS Classes Generated**:
```typescript
// Base
'ui-menu-bar-icon'

// Filled modifier
filled && 'ui-menu-bar-icon--filled'

// User custom classes
className
```

---

## Component State Management

### Button (Extended)

**State**: Stateless (controlled component pattern)

**Props Flow**:
```
Parent → Button
  │
  ├─ isIconOnly → CSS class modifier
  ├─ isDisabled → HTML disabled attribute
  ├─ onClick → Event handler
  └─ children → Rendered content (icon when isIconOnly)
```

**Derived State**:
- CSS classes computed from props in render
- No React state needed (fully controlled by parent)

---

### ButtonGroup

**State**: Stateless (container only)

**Props Flow**:
```
Parent → ButtonGroup → Button children
  │                      │
  isDisabled ─ ─ ─ ─ ─ ─┘  (injected via cloneElement)
```

**Logic**:
1. Check if `children` is empty → return `null`
2. Map over children with `React.Children.map`
3. For each child:
   - If `React.isValidElement(child)` and `child.type === Button`:
     - Clone with `{ isDisabled: child.props.isDisabled || isDisabled }`
   - Else: return child unchanged
4. Wrap enhanced children in `<div className="ui-button-group">`

**No Internal State**: ButtonGroup does not manage state; it only transforms props.

---

### MenuBarIcon

**State**: Stateless (presentational component)

**Props Flow**:
```
Parent → MenuBarIcon
  │
  ├─ filled → Path selection (conditional render)
  ├─ size → width/height attributes
  ├─ color → stroke attribute (or currentColor)
  └─ aria-label → Accessibility
```

**SVG Structure**:
```xml
<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color}>
  {filled ? (
    <> {/* 3 horizontal lines, stroke-width: 2 */} </>
  ) : (
    <> {/* 3 horizontal lines, stroke-width: 1.5 */} </>
  )}
</svg>
```

**No Internal State**: Icon is purely presentational.

---

## Type Exports

**Public API** (exported from `packages/ui/src/index.ts`):

```typescript
// Components
export { Button } from './components/Button';
export { ButtonGroup } from './components/ButtonGroup';
export { MenuBarIcon } from './components/MenuBarIcon';

// Types (for consumers)
export type { ButtonProps } from './components/Button';
export type { ButtonGroupProps } from './components/ButtonGroup';
export type { MenuBarIconProps } from './components/MenuBarIcon';
```

**Internal Types** (not exported):

```typescript
// In Button component file
type ButtonElement = HTMLButtonElement;
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';
```

---

## Validation Rules

### Button (isIconOnly)

| Validation | Rule | Error Handling |
|-----------|------|----------------|
| Empty children | If `isIconOnly={true}` and `!children` | `console.warn` in dev + render 44x44px placeholder |
| Accessibility | Min size 44x44px | Enforced via CSS `min-width`/`min-height` |
| aria-label | Recommended when `isIconOnly={true}` | No enforcement, but documented in Props JSDoc |

### ButtonGroup

| Validation | Rule | Error Handling |
|-----------|------|----------------|
| Empty children | If `!children` or `children.length === 0` | Return `null` (no render) |
| Non-Button children | Mixed children (Button + other) | Allowed; only Buttons get `isDisabled` injected |

### MenuBarIcon

| Validation | Rule | Error Handling |
|-----------|------|----------------|
| Invalid size | Size < 0 or non-numeric string | No validation; CSS will handle gracefully |
| aria-label | Recommended for standalone usage | No enforcement; developer responsibility |

---

## Relationships

```
Button (existing, extended)
  ↑
  │ can contain
  │
MenuBarIcon (new, optional child)

ButtonGroup (new)
  ↑
  │ contains multiple
  │
Button (with isIconOnly or regular)
  ↑
  │ can contain
  │
MenuBarIcon (or any other icon)
```

**Composition Examples**:

```tsx
// Example 1: Button with MenuBarIcon
<Button isIconOnly aria-label="Open menu">
  <MenuBarIcon />
</Button>

// Example 2: ButtonGroup with icon buttons
<ButtonGroup>
  <Button isIconOnly><MenuBarIcon /></Button>
  <Button isIconOnly><SomeOtherIcon /></Button>
  <Button isIconOnly><AnotherIcon /></Button>
</ButtonGroup>

// Example 3: ButtonGroup with disabled state
<ButtonGroup isDisabled>
  <Button isIconOnly><Icon1 /></Button>
  <Button isIconOnly><Icon2 /></Button>
</ButtonGroup>
```

---

## TypeScript Strictness Compliance

✅ All interfaces explicitly typed  
✅ No `any` types used  
✅ Props extend native HTML interfaces where applicable  
✅ Return types inferrable from component signatures  
✅ JSDoc comments for all public props  
✅ Exported types for consumer usage  

This data model satisfies the **TypeScript Strict Mode** principle from the constitution.
