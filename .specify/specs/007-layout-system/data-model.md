# Data Model: Layout System

**Feature**: 007-layout-system  
**Date**: 2026-02-15  
**Phase**: Phase 1 - Design

## Overview

The Layout System is organized around five primary component entities and one context provider entity. Components are designed as stateless, controlled components following React best practices. The context provider coordinates shared state across the layout hierarchy.

## Entity Diagram

```
┌─────────────────────────────────────────────────────────┐
│                      AppLayout                          │
│  ┌─────────────────────────────────────────────────┐   │
│  │         LayoutContext Provider                  │   │
│  │  - siderCollapsed: boolean                      │   │
│  │  - setSiderCollapsed: (v: boolean) => void      │   │
│  │  - hasSider: boolean                            │   │
│  │  - breakpoint: 'mobile'|'tablet'|'desktop'      │   │
│  └─────────────────────────────────────────────────┘   │
│                                                         │
│  ┌──────────┐  ┌─────────────────────────────────┐    │
│  │ Sidebar  │  │  Nested Layout Area             │    │
│  │          │  │  ┌─────────────────────────┐    │    │
│  │  (nav)   │  │  │      Topbar             │    │    │
│  │          │  │  │  (header/actions)       │    │    │
│  │          │  │  └─────────────────────────┘    │    │
│  │          │  │  ┌─────────────────────────┐    │    │
│  │          │  │  │      Content            │    │    │
│  │          │  │  │  (main, flex-grow)      │    │    │
│  │          │  │  │                         │    │    │
│  │          │  │  └─────────────────────────┘    │    │
│  │          │  │  ┌─────────────────────────┐    │    │
│  │          │  │  │      Footer             │    │    │
│  │          │  │  └─────────────────────────┘    │    │
│  └──────────┘  └─────────────────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

---

## Core Entities

### 1. AppLayout (Root Container)

**Purpose**: Root container component that establishes layout structure and provides context

**Props Interface**:
```typescript
interface AppLayoutProps {
  /** Children components (Sidebar, Topbar, Content, Footer, or nested AppLayout) */
  children: React.ReactNode;
  
  /** Whether layout includes a sidebar (changes flex direction to row) */
  hasSider?: boolean;
  
  /** Optional CSS class name for container customization */
  className?: string;
  
  /** Test ID for E2E testing */
  testId?: string;
}
```

**State** (internal only, not exposed as props):
- `siderCollapsed: boolean` - Whether sidebar is currently collapsed
- `breakpoint: 'mobile' | 'tablet' | 'desktop'` - Current responsive breakpoint

**Behavior**:
- Renders children in flex column (default) or row (when `hasSider=true`)
- Provides `LayoutContext` to descendant components
- Manages sidebar collapse state (uncontrolled mode)
- Detects responsive breakpoint via `useBreakpoint` hook
- Applies `ui-app-layout` base class with optional modifiers

**CSS Classes**:
- `.ui-app-layout` - Base class
- `.ui-app-layout--has-sider` - When `hasSider` is true
- `.ui-app-layout--mobile` - When breakpoint is 'mobile'

**Validation Rules**:
- Must have at least one child component
- Cannot nest `AppLayout` components with conflicting `hasSider` values (each maintains independent context)

**Relationships**:
- Parent of: Sidebar, Topbar, Content, Footer, nested AppLayout
- Provides: LayoutContext

---

### 2. Sidebar (Navigation Panel)

**Purpose**: Vertical navigation sidebar with collapse/expand functionality and mobile drawer mode

**Props Interface**:
```typescript
interface SidebarProps {
  /** Children (navigation items, typically nav links or custom content) */
  children: React.ReactNode;
  
  /** Enable collapse/expand toggle button */
  collapsible?: boolean;
  
  /** Controlled: collapsed state (controlled mode) */
  collapsed?: boolean;
  
  /** Controlled: callback when collapse state changes */
  onCollapse?: (collapsed: boolean) => void;
  
  /** Override default width (desktop expanded) */
  width?: number | string;
  
  /** Override collapsed width */
  collapsedWidth?: number | string;
  
  /** ARIA label for navigation landmark */
  'aria-label'?: string;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID */
  testId?: string;
}
```

**State** (controlled vs uncontrolled):
- **Uncontrolled**: Component manages `collapsed` state internally
- **Controlled**: Consumer provides `collapsed` and `onCollapse` props

**Behavior**:
- **Desktop mode** (breakpoint !== 'mobile'):
  - Renders as fixed-width sidebar (`aside` element)
  - Toggle button collapses width (240px → 64px)
  - Smooth CSS transition (300ms)
  - Shows tooltips on navigation items when collapsed
  
- **Mobile mode** (breakpoint === 'mobile'):
  - Hidden by default
  - Opens as sliding mobile drawer over content (slides from left: translateX(-100%) → translateX(0))
  - Includes backdrop overlay
  - Focus trap active when open (via `focus-trap-react`)
  - Closes on backdrop click, Escape key, or navigation selection

- **Responsive transition**:
  - Automatically switches between desktop/mobile modes at 768px breakpoint
  - No loss of state during transition

**CSS Classes**:
- `.ui-sidebar` - Base class
- `.ui-sidebar--collapsed` - When collapsed (desktop)
- `.ui-sidebar--drawer` - Mobile drawer variant
- `.ui-sidebar--open` - When mobile drawer is open
- `.ui-sidebar__toggle` - Toggle button element
- `.ui-sidebar__content` - Content wrapper

**Accessibility**:
- `<aside>` semantic HTML element
- `role="navigation"` on nav wrapper
- `aria-label` for screen readers
- Keyboard navigation (Tab, Escape)
- Focus trap in mobile drawer
- Tooltips for collapsed items (deferred to v1.1 - requires 008-tooltip-component; v1.0 uses aria-label)

**Validation Rules**:
- If `collapsed` prop provided without `onCollapse`, MUST emit console.warn in development (controlled component pattern enforcement)
- Width must be valid CSS value if overridden

**Relationships**:
- Child of: AppLayout
- Consumes: LayoutContext (to sync collapse state, read breakpoint)
- Affects: Topbar (via context, for hamburger button visibility)

---

### 3. Topbar (Header Bar)

**Purpose**: Horizontal header bar for logo, navigation, search, and user actions

**Props Interface**:
```typescript
interface TopbarProps {
  /** Children (logo, nav links, search, actions, etc.) */
  children: React.ReactNode;
  
  /** Make topbar sticky (position: sticky) */
  sticky?: boolean;
  
  /** Override default height (default: 64px) */
  height?: number | string;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID */
  testId?: string;
}
```

**State**: Stateless (reads context only)

**Behavior**:
- Renders as full-width header bar
- If `sticky={true}`, applies `position: sticky` with `z-index: 100`
- In mobile mode with `hasSider=true`, automatically renders hamburger menu button (left side)
- Hamburger button toggles sidebar drawer (via context)
- Uses `MenuBarIcon` component from library for hamburger

**CSS Classes**:
- `.ui-topbar` - Base class
- `.ui-topbar--sticky` - When sticky prop is true
- `.ui-topbar__hamburger` - Hamburger button (mobile only)
- `.ui-topbar__content` - Content wrapper (flexbox)

**Layout Behavior**:
- Uses flexbox for internal layout
- Children are laid out with `justify-content: space-between` by default
- Consumers have full control over internal structure

**Accessibility**:
- `<header>` semantic element
- Hamburger button has `aria-label="Open menu"` / `"Close menu"`
- Landmark role implicit from `<header>`

**Validation Rules**:
- Height must be valid CSS value if overridden

**Relationships**:
- Child of: AppLayout
- Consumes: LayoutContext (to read `hasSider`, `breakpoint`, toggle sidebar via `setSiderCollapsed`)
- Uses: MenuBarIcon component (existing in library)

---

### 4. Content (Main Content Area)

**Purpose**: Main content area that scrolls independently and grows to fill available space

**Props Interface**:
```typescript
interface ContentProps {
  /** Main content to display */
  children: React.ReactNode;
  
  /** 
   * Apply padding using semantic spacing tokens
   * - String: Token name ('none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl')
   * - Number: Scale index (0='none', 1='xs', 2='sm', 3='md', 4='lg', 5='xl')
   * Mapped to CSS variables: var(--ui-space-{token})
   */
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 0 | 1 | 2 | 3 | 4 | 5;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID */
  testId?: string;
}
```

**State**: Stateless

**Behavior**:
- Uses `flex: 1` to grow and fill available vertical space
- Scrollable when content exceeds viewport height
- Applies padding from semantic spacing tokens:
  - String: 'xs' → `var(--ui-space-xs)`, 'md' → `var(--ui-space-md)`, etc.
  - Number: 1 → 'xs', 2 → 'sm', 3 → 'md', 4 → 'lg', 5 → 'xl', 0 → 'none'

**CSS Classes**:
- `.ui-content` - Base class
- `.ui-content--padded` - When padding is applied

**Layout Behavior**:
- Serves as the scrollable region in standard layouts
- Min-height ensures footer stays at bottom even with short content

**Accessibility**:
- `<main>` semantic element
- `role="main"` landmark (implicit from `<main>`)

**Validation Rules**:
- Padding must be one of the defined token names or scale indexes (Constitution IX compliance)
- Invalid values should fall back to no padding (with console warning in development)

**Relationships**:
- Child of: AppLayout
- Sibling of: Topbar, Footer

---

### 5. Footer (Footer Bar)

**Purpose**: Fixed-height footer for copyright, legal links, social icons, etc.

**Props Interface**:
```typescript
interface FooterProps {
  /** Footer content (links, text, icons) */
  children: React.ReactNode;
  
  /** Override default height (default: 48px) */
  height?: number | string;
  
  /** Custom CSS class */
  className?: string;
  
  /** Test ID */
  testId?: string;
}
```

**State**: Stateless

**Behavior**:
- Renders at bottom of layout with fixed height
- Text centered by default (flexbox)
- Consumers can override layout with custom children

**CSS Classes**:
- `.ui-footer` - Base class

**Accessibility**:
- `<footer>` semantic element
- `role="contentinfo"` landmark (implicit from `<footer>`)

**Validation Rules**:
- Height must be valid CSS value if overridden

**Relationships**:
- Child of: AppLayout
- Sibling of: Content, Topbar

---

## Context Entity

### LayoutContext

**Purpose**: Share layout state across component hierarchy without prop drilling

**Interface**:
```typescript
interface LayoutContextValue {
  /** Whether sidebar is currently collapsed (desktop) or closed (mobile drawer). Null when hasSider is false. */
  siderCollapsed: boolean | null;
  
  /** Setter for sidebar collapse state */
  setSiderCollapsed: (collapsed: boolean) => void;
  
  /** Whether layout includes a sidebar */
  hasSider: boolean;
  
  /** Current responsive breakpoint */
  breakpoint: 'mobile' | 'tablet' | 'desktop';
}
```

**Provider**: `AppLayout` component

**Consumer Hook**:
```typescript
const useLayoutContext = (): LayoutContextValue
```

**Behavior**:
- Throws error if used outside `AppLayout` tree
- Context value memoized with `useMemo` (Constitution requirement)
- Setter function memoized with `useCallback` (Constitution requirement)

**State Management**:
- `siderCollapsed`: Managed by `AppLayout`, updated by `Sidebar` component (uncontrolled mode) or consumer (controlled mode)
- `hasSider`: Derived from `AppLayout` prop
- `breakpoint`: Computed by `useBreakpoint` hook, updates on window resize

**Performance Considerations**:
- Memoization prevents unnecessary re-renders
- Breakpoint updates are throttled by `matchMedia` API (native browser optimization)
- Context splits could be considered if performance issues arise (separate breakpoint context), but not premature optimization

---

## CSS Tokens (Data Model Part 2)

### Layout Dimension Tokens

```css
/* tokens/layout.css */

/* Sidebar widths */
--ui-sidebar-width: 240px;
--ui-sidebar-width-collapsed: 64px;

/* Heights */
--ui-topbar-height: 64px;
--ui-footer-height: 48px;

/* Z-index layering */
--ui-z-index-sidebar: 90;
--ui-z-index-topbar: 100;
--ui-z-index-backdrop: 150;
--ui-z-index-drawer: 200;

/* Transitions */
--ui-layout-transition-duration: 300ms;
--ui-layout-transition-easing: cubic-bezier(0.4, 0, 0.2, 1);

/* Breakpoints (for reference, used in JS) */
/* Mobile: < 768px */
/* Tablet: 768px - 1023px */
/* Desktop: >= 1024px */
```

### Semantic Color Tokens (Existing, Reused)

Layout components use existing semantic tokens from the design system:

```css
/* Background */
--ui-bg-surface       /* Sidebar, Topbar, Footer background */
--ui-bg-overlay       /* Backdrop background */

/* Foreground */
--ui-fg-default       /* Text color */
--ui-fg-muted         /* Secondary text (footer) */

/* Border */
--ui-border-default   /* Divider lines */

/* Shadows */
--ui-shadow-md        /* Sidebar/drawer shadow */
```

---

## State Transitions

### Sidebar Collapse/Expand (Desktop)

```
[Expanded: 240px] 
  ↓ (user clicks toggle)
[Collapsing transition: 300ms]
  ↓
[Collapsed: 64px]
  ↓ (user clicks toggle)
[Expanding transition: 300ms]
  ↓
[Expanded: 240px]
```

**Affected Entities**:
- Sidebar: Width changes via CSS class
- LayoutContext: `siderCollapsed` boolean flips
- Topbar: Can react to state (optional, via context)

### Mobile Drawer Open/Close

```
[Drawer Hidden: transform: translateX(-100%)]
  ↓ (user clicks hamburger)
[Opening: 300ms slide-in + backdrop fade-in]
  ↓
[Drawer Open: transform: translateX(0), focus trapped]
  ↓ (user clicks backdrop / presses Escape / selects nav item)
[Closing: 300ms slide-out + backdrop fade-out]
  ↓
[Drawer Hidden + focus returned to hamburger]
```

**Affected Entities**:
- Sidebar: CSS classes change (`.ui-sidebar--open`)
- Backdrop: Mounted/unmounted
- FocusTrap: Activated/deactivated
- Topbar: Hamburger icon changes (menu → close)

### Responsive Breakpoint Change

```
[Desktop: breakpoint='desktop', sidebar=aside]
  ↓ (window resizes to < 768px)
[Breakpoint Change Event]
  ↓
[Mobile: breakpoint='mobile', sidebar=drawer (hidden by default)]
```

**Affected Entities**:
- LayoutContext: `breakpoint` value updates
- Sidebar: Mode switches (aside → drawer)
- Topbar: Hamburger button appears

---

## Validation Rules Summary

| Entity | Rule | Error Handling |
|--------|------|----------------|
| AppLayout | Must have children | Runtime warning (dev mode) |
| Sidebar | If `collapsed` prop, must have `onCollapse` | TypeScript error + runtime warning |
| Sidebar | Width must be valid CSS | TypeScript string validation, fallback to default |
| Topbar | Height must be valid CSS | TypeScript string validation, fallback to default |
| Content | Padding must be valid CSS or 0-10 number | TypeScript validation, fallback to no padding |
| Footer | Height must be valid CSS | TypeScript string validation, fallback to default |
| useLayoutContext | Must be inside AppLayout | Throw error with clear message |

---

## Data Flow Diagram

```
User Action (click toggle)
  ↓
Sidebar component (event handler)
  ↓
setSiderCollapsed(true) [context]
  ↓
AppLayout state update
  ↓
Context value changes
  ↓
Consuming components re-render
  ├─→ Sidebar (adds .ui-sidebar--collapsed class)
  ├─→ Topbar (optional: adjusts layout)
  └─→ Custom components (can react via useLayoutContext)
```

---

## Extensibility Points

### 1. Custom Sidebar Content
Consumers pass arbitrary children (nav items, user profile, footer)

### 2. Custom Topbar Layout
Consumers control internal structure (logo left, actions right, search center, etc.)

### 3. Token Overrides
Consumers can override any `--ui-*` token in their CSS to customize dimensions, colors, transitions

### 4. Nested Layouts
`AppLayout` can be nested for complex multi-level layouts (each maintains independent context)

### 5. Context Consumption
Custom components can read layout state via `useLayoutContext` to respond to layout changes

---

## Relationships Matrix

| Entity | Consumes | Provides | Affects |
|--------|----------|----------|---------|
| AppLayout | - | LayoutContext | All children |
| Sidebar | LayoutContext | Navigation structure | LayoutContext (via setSiderCollapsed) |
| Topbar | LayoutContext | Header UI | Sidebar (via hamburger button) |
| Content | - | Main content area | - |
| Footer | - | Footer UI | - |
| LayoutContext | - | Shared state | Sidebar, Topbar, custom consumers |

---

## Summary

The Layout System data model consists of:
- **5 presentational components**: AppLayout, Sidebar, Topbar, Content, Footer
- **1 context provider**: LayoutContext (provided by AppLayout)
- **1 custom hook**: useLayoutContext (for consuming context)
- **1 utility hook**: useBreakpoint (for responsive detection)
- **~15 CSS tokens**: Dimensions, z-index, transitions, colors

Components follow:
- Stateless design (where possible)
- Controlled component pattern (Sidebar)
- Composition over configuration
- Extensible via children and className props
- Type-safe with explicit TypeScript interfaces
- Accessible with semantic HTML and ARIA

**Ready for Phase 1 Contracts**: TypeScript interfaces defined above will be formalized in `/contracts/*.ts` files.
