# Research: Layout System Implementation

**Feature**: 007-layout-system  
**Date**: 2026-02-15  
**Phase**: Phase 0 - Technical Research

## Overview

This document consolidates technical research findings that inform the implementation of the Layout System. All NEEDS CLARIFICATION items from Technical Context were resolved during the clarification phase (see spec.md Clarifications section).

## Key Technical Decisions

### 1. Responsive Breakpoint Strategy

**Decision**: Use CSS media queries + React hook (`useBreakpoint`) for breakpoint detection  
**Values**: Mobile <768px, Tablet 768-1024px, Desktop ≥1024px

**Rationale**:
- CSS media queries handle visual responsiveness without JavaScript (progressive enhancement)
- React hook provides breakpoint state to components for behavioral changes (e.g., sidebar→drawer)
- Standard breakpoints align with Tailwind CSS and Bootstrap for developer familiarity
- `matchMedia` API with event listeners provides reliable cross-browser detection

**Implementation Pattern**:
```typescript
// useBreakpoint.ts
const useBreakpoint = (): 'mobile' | 'tablet' | 'desktop' => {
  const [breakpoint, setBreakpoint] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  
  useEffect(() => {
    const mobile = window.matchMedia('(max-width: 767px)');
    const tablet = window.matchMedia('(min-width: 768px) and (max-width: 1023px)');
    
    const updateBreakpoint = () => {
      if (mobile.matches) setBreakpoint('mobile');
      else if (tablet.matches) setBreakpoint('tablet');
      else setBreakpoint('desktop');
    };
    
    updateBreakpoint();
    mobile.addEventListener('change', updateBreakpoint);
    tablet.addEventListener('change', updateBreakpoint);
    
    return () => {
      mobile.removeEventListener('change', updateBreakpoint);
      tablet.removeEventListener('change', updateBreakpoint);
    };
  }, []);
  
  return breakpoint;
};
```

**Alternatives Considered**:
- Window resize events: Rejected due to performance concerns (requires debouncing, more complex)
- CSS-only solution: Rejected because mobile drawer requires JavaScript for interactivity

---

### 2. Sidebar Dimensions & Tokens

**Decision**: Expanded 240px, Collapsed 64px (8px grid multiples)  
**Tokens**: `--ui-sidebar-width: 240px`, `--ui-sidebar-width-collapsed: 64px`

**Rationale**:
- 240px is industry standard for navigation sidebars (Ant Design, Material UI use 240-256px)
- 64px collapsed width comfortably fits 24px icons with 20px padding
- Both values are multiples of 8px (design system grid), supporting consistent spacing
- CSS variables allow easy customization by consumers without component changes

**Visual Reference** (existing libraries):
- Ant Design: Sider default 200px, collapsed 80px
- Material-UI Drawer: 240px (permanent), 256px (temporary)
- GitHub: 240px navigation sidebar
- VS Code: 250px sidebar

**CSS Implementation**:
```css
/* tokens/layout.css */
:root {
  --ui-sidebar-width: 240px;
  --ui-sidebar-width-collapsed: 64px;
  --ui-sidebar-transition: width 300ms cubic-bezier(0.4, 0, 0.2, 1);
}

.ui-sidebar {
  width: var(--ui-sidebar-width);
  transition: var(--ui-sidebar-transition);
}

.ui-sidebar--collapsed {
  width: var(--ui-sidebar-width-collapsed);
}
```

---

### 3. Z-Index Layering Architecture

**Decision**: Topbar: 100, Sidebar: 90, Drawer: 200, Backdrop: 150  
**Tokens**: `--ui-z-index-sidebar`, `--ui-z-index-topbar`, `--ui-z-index-backdrop`, `--ui-z-index-drawer`

**Rationale**:
- Desktop sidebar (90) sits below topbar (100) for natural visual hierarchy
- Mobile drawer (200) is modal-like, must overlay all content including topbar
- Backdrop (150) sits between topbar and drawer for proper modal effect
- Values use 10-unit increments leaving room for intermediate layers if needed

**Layering Hierarchy** (bottom to top):
1. Content (z-index: auto/1)
2. Sidebar desktop (z-index: 90)
3. Topbar sticky (z-index: 100)
4. Backdrop mobile (z-index: 150)
5. Drawer mobile (z-index: 200)

**Industry Comparison**:
- Material-UI: Modal z-index 1300, Drawer z-index 1200, AppBar z-index 1100
- Ant Design: Layout z-index 20, Drawer z-index 1000
- Our approach: Lower values (easier to reason about, less collision risk with app-specific layers)

---

### 4. Focus Trap Implementation (Mobile Drawer)

**Decision**: Use `focus-trap-react` library (~2.5KB) for drawer focus management  
**Rationale**: Battle-tested accessibility, explicit Constitution exception allowed

**Why Not Custom Implementation**:
Custom focus trap requires handling:
- Tab/Shift+Tab key events with circular navigation
- Initial focus placement (first focusable element)
- Return focus to trigger element on close
- Escape key handling
- Edge cases: iframes, Shadow DOM, nested focus traps, browser quirks
- Screen reader announcements

`focus-trap-react` solves these with 6+ years of production testing and active maintenance.

**Implementation Pattern**:
```tsx
import FocusTrap from 'focus-trap-react';

<FocusTrap active={isMobileDrawerOpen}>
  <div className="ui-sidebar--drawer" role="dialog" aria-modal="true">
    {/* Sidebar content */}
  </div>
</FocusTrap>
```

**Accessibility Compliance**:
- WCAG 2.1 SC 2.1.2 (No Keyboard Trap): Focus trap allows Escape key exit
- WCAG 2.4.3 (Focus Order): Tab order remains logical within drawer
- WCAG 2.4.7 (Focus Visible): Focus indicators preserved

---

### 5. Animation Performance Strategy

**Decision**: CSS transitions with `cubic-bezier(0.4, 0, 0.2, 1)` easing, 300ms duration  
**Target**: 60 FPS (16.67ms per frame)

**Performance Techniques**:
1. **GPU-accelerated properties only**: Use `transform` and `opacity`, avoid layout-triggering properties (width, height, margin)
2. **Will-change hint**: Apply `will-change: transform` to animated elements
3. **Reduced motion support**: Respect `prefers-reduced-motion` media query

**CSS Implementation**:
```css
.ui-sidebar {
  transition: transform 300ms cubic-bezier(0.4, 0, 0.2, 1);
  will-change: transform;
}

@media (prefers-reduced-motion: reduce) {
  .ui-sidebar {
    transition-duration: 0ms;
  }
}
```

**Why 300ms**:
- Material Design standard duration for "large expansions"
- Perceptually smooth but not sluggish
- Matches industry standard (Ant Design, GitHub UI use 250-300ms)

**Easing Function** (`cubic-bezier(0.4, 0, 0.2, 1)`):
- "Ease-out" variant: Fast start, gentle ending
- Natural feel for expansion/collapse motions
- Material Design standard easing

---

### 6. Layout Context Architecture

**Decision**: Single context provider in `AppLayout` exposing state via `useLayoutContext` hook

**Context Interface**:
```typescript
interface LayoutContextValue {
  siderCollapsed: boolean;
  setSiderCollapsed: (collapsed: boolean) => void;
  hasSider: boolean;
  breakpoint: 'mobile' | 'tablet' | 'desktop';
}
```

**Rationale**:
- Centralized state prevents prop drilling through layout hierarchy
- Topbar can react to sidebar state for responsive adjustments
- Components outside layout tree can access breakpoint info
- Follows React context best practices (single provider, typed hook)

**Performance Consideration**:
- Use `useMemo` on context value to prevent unnecessary re-renders (Constitution requirement for context providers)
- Use `useCallback` for setter functions (Constitution requirement)

**Error Handling**:
```typescript
export const useLayoutContext = (): LayoutContextValue => {
  const context = useContext(LayoutContext);
  if (!context) {
    throw new Error('useLayoutContext must be used within an AppLayout component');
  }
  return context;
};
```

---

### 7. BEM CSS Naming Convention

**Decision**: Simplified BEM with `ui-` prefix for all classes

**Pattern**:
- Block: `.ui-{component}` (e.g., `.ui-sidebar`, `.ui-topbar`)
- Element: `.ui-{component}__{element}` (e.g., `.ui-sidebar__toggle`)
- Modifier: `.ui-{component}--{modifier}` (e.g., `.ui-sidebar--collapsed`)

**Examples**:
```css
/* Block */
.ui-sidebar { }

/* Element */
.ui-sidebar__toggle { }
.ui-sidebar__content { }

/* Modifier */
.ui-sidebar--collapsed { }
.ui-sidebar--drawer { }

/* Combined */
.ui-sidebar--collapsed .ui-sidebar__toggle { }
```

**Rationale**:
- `ui-` prefix prevents naming collisions with consumer applications
- BEM ensures predictable specificity (no cascade nightmares)
- Modifier pattern maps cleanly to component props/state
- Aligns with Constitution CSS standards (Section II)

---

### 8. ARIA Roles & Accessibility Patterns

**Decision**: Follow WAI-ARIA Authoring Practices for navigation and dialog patterns

**Desktop Sidebar**:
```html
<aside class="ui-sidebar" aria-label="Main navigation">
  <nav role="navigation">
    <!-- Navigation items -->
  </nav>
</aside>
```

**Mobile Drawer** (dialog pattern):
```html
<div class="ui-sidebar--drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
  <!-- Drawer content -->
</div>
<div class="ui-sidebar-backdrop" aria-hidden="true"></div>
```

**Navigation Items** (with tooltips for collapsed state):
```html
<button
  className="ui-sidebar__item"
  aria-label="Dashboard"
  aria-describedby={collapsed ? 'tooltip-dashboard' : undefined}
>
  <Icon />
  {!collapsed && <span>Dashboard</span>}
</button>
```

**Keyboard Navigation**:
- Tab/Shift+Tab: Navigate through focusable elements
- Escape: Close mobile drawer
- Enter/Space: Activate navigation items

**Screen Reader Announcements**:
- Sidebar collapse/expand: Announce state change via `aria-live="polite"` region
- Drawer open: Focus moves to drawer (FocusTrap handles this)
- Drawer close: Focus returns to trigger button

---

### 9. Testing Strategy

**Unit Tests** (Vitest + React Testing Library):
- Component rendering with various props
- State management (collapse/expand)
- Context provider/consumer integration
- Keyboard interactions
- Accessibility attributes (ARIA roles, labels)

**Integration Tests**:
- Context updates propagate to consuming components
- Topbar responds to sidebar collapse state
- Responsive behavior at breakpoint boundaries

**E2E Tests** (Playwright):
- Full layout workflow: sidebar collapse → drawer open → navigation
- Responsive transitions (desktop ↔ mobile)
- Focus trap in mobile drawer
- Keyboard navigation end-to-end

**Accessibility Tests** (axe-core):
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader compatibility
- Color contrast ratios

**Test Coverage Target**: 80% minimum (per Constitution Section V)

**Example Test Pattern** (RTL):
```typescript
describe('Sidebar', () => {
  it('should collapse when toggle button is clicked', async () => {
    const { getByRole } = render(
      <AppLayout hasSider>
        <Sidebar collapsible testId="sidebar" />
      </AppLayout>
    );
    
    const toggle = getByRole('button', { name: /toggle sidebar/i });
    await userEvent.click(toggle);
    
    const sidebar = getByTestId('sidebar');
    expect(sidebar).toHaveClass('ui-sidebar--collapsed');
  });
  
  it('should be accessible', async () => {
    const { container } = render(<Sidebar />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

---

### 10. SSR & Next.js Compatibility

**Challenge**: Layout components use browser APIs (`window.matchMedia`, `localStorage` for theme)

**Solution**: 
1. **"use client" directive**: All layout components require client-side rendering
2. **Safe initialization**: Check for `typeof window !== 'undefined'` before accessing browser APIs
3. **Hydration safety**: Avoid mismatches between server/client initial render

**Pattern**:
```typescript
// useBreakpoint.ts
export const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = useState<Breakpoint>(() => {
    // SSR-safe initialization
    if (typeof window === 'undefined') return 'desktop';
    return getBreakpointFromWindow();
  });
  
  useEffect(() => {
    // Browser-only logic
  }, []);
};
```

**Next.js App Router Compatibility**:
- All layout components include `"use client"` directive in `index.ts`
- No server-only APIs used
- CSS imports work in both server/client components

---

## Research Summary

All technical unknowns have been resolved. Key decisions:

1. **Responsive breakpoints**: 768px (mobile), 1024px (tablet/desktop) with `matchMedia` API
2. **Sidebar dimensions**: 240px/64px (industry standard, 8px grid aligned)
3. **Z-index strategy**: 90/100/150/200 for predictable layering
4. **Focus trap**: `focus-trap-react` library (approved Constitution exception)
5. **Animations**: CSS transitions, 300ms, GPU-accelerated, 60 FPS target
6. **Context architecture**: Single provider with memoized value
7. **CSS convention**: BEM with `ui-` prefix
8. **ARIA patterns**: WAI-ARIA navigation + dialog patterns
9. **Testing**: Unit (RTL), E2E (Playwright), a11y (axe-core), 80% coverage
10. **SSR compatibility**: "use client" + safe initialization

**Ready for Phase 1**: Data model and contracts design can proceed.

---

**Alternatives Considered & Rejected**:

| Decision | Alternative Rejected | Reason for Rejection |
|----------|----------------------|----------------------|
| matchMedia API | Window resize events | Resize requires debouncing, more complex, less reliable |
| focus-trap-react | Custom implementation | 200+ lines of complex code, cross-browser edge cases |
| CSS transitions | JavaScript animations (GSAP, Framer Motion) | Violates zero-runtime constraint, unnecessary complexity |
| Context architecture | Prop drilling | Poor DX, tight coupling, difficult maintenance |
| BEM naming | CSS Modules | Requires build config, BEM is simpler and explicit |
| 240px/64px dimensions | 200px/80px (Ant Design) | Not 8px grid aligned (240/64 are multiples of 8) |
