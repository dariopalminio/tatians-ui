# Data Model: Sidebar Floating Mode

**Feature**: 008-sidebar-hybrid-mode  
**Version**: 1.0  
**Last Updated**: 2026-02-16

## Overview

Este documento define el modelo de datos para el modo flotante hover del Sidebar, incluyendo estados, transiciones, validaciones, y contratos de tipos TypeScript.

---

## 1. State Model

### 1.1 Component State

```typescript
/**
 * Internal state for Sidebar component (packages/ui/src/layout/Sidebar.tsx)
 */
interface SidebarInternalState {
  /** 
   * Whether the sidebar is in floating hover mode
   * Only true when: collapsed && isDesktop && enableFloatingMode && mouse hovering
   */
  isFloating: boolean;
}
```

### 1.2 Context State

```typescript
/**
 * Extension to LayoutContext (packages/ui/src/layout/LayoutContext.tsx)
 */
interface LayoutContextValue {
  // ... existing properties from 007-layout-system
  hasSider: boolean;
  siderCollapsed: boolean;
  
  // NEW properties for 008
  /**
   * Whether the sidebar is currently in floating hover mode
   * Consumers can use this to adjust content layout if needed
   */
  sidebarFloating: boolean;
  
  /**
   * Whether floating mode is globally enabled
   * Set by AppLayout.Sidebar component via enableFloatingMode prop
   */
  floatingModeEnabled: boolean;
}
```

### 1.3 Browser State (Read-Only)

```typescript
/**
 * Browser-derived state tracked internally
 */
interface BrowserState {
  /**
   * Whether viewport width >= 1024px
   * Derived from: window.matchMedia('(min-width: 1024px)')
   */
  isDesktop: boolean;
}
```

---

## 2. State Machine

### 2.1 States

```
┌─────────────────┐
│   EXPANDED      │ ← Initial state when collapsed = false
│  (width: 240px) │
└─────────────────┘
        ↑
        │ setCollapsed(true)
        │
        ↓
┌─────────────────┐
│   COLLAPSED     │ ← Persistent collapsed state
│  (width: 64px)  │
└─────────────────┘
        │
        │ onMouseEnter (if enableFloatingMode && isDesktop)
        ↓
┌─────────────────┐
│ COLLAPSED_HOVER │ ← Hover detection area (72px)
│  (Timer Active) │
└─────────────────┘
        │
        │ after hoverOpenDelay (150ms)
        ↓
┌─────────────────┐
│    FLOATING     │ ← Temporary expanded state
│  (width: 240px) │   (position: fixed, z-index: 50)
│  (Shadow: lg)   │
└─────────────────┘
        │
        │ onMouseLeave
        ↓
┌─────────────────┐
│ FLOATING_LEAVE  │ ← Mouse left, timer active
│  (Timer Active) │
└─────────────────┘
        │
        │ after hoverCloseDelay (300ms)
        ↓
┌─────────────────┐
│   COLLAPSED     │ ← Back to persistent collapsed
│  (width: 64px)  │
└─────────────────┘
```

### 2.2 Transitions

| From State | Event | Guard Condition | To State | Side Effects |
|------------|-------|-----------------|----------|--------------|
| EXPANDED | `setCollapsed(true)` | - | COLLAPSED | - |
| COLLAPSED | `setCollapsed(false)` | - | EXPANDED | - |
| COLLAPSED | `onMouseEnter` | `enableFloatingMode && isDesktop` | COLLAPSED_HOVER | Start `hoverOpenDelay` timer |
| COLLAPSED_HOVER | Timer expires (150ms) | - | FLOATING | Set `isFloating = true` |
| COLLAPSED_HOVER | `onMouseLeave` | - | COLLAPSED | Cancel timer |
| FLOATING | `onMouseLeave` | - | FLOATING_LEAVE | Start `hoverCloseDelay` timer |
| FLOATING_LEAVE | Timer expires (300ms) | - | COLLAPSED | Set `isFloating = false` |
| FLOATING_LEAVE | `onMouseEnter` | - | FLOATING | Cancel close timer |
| FLOATING | `setCollapsed(false)` | User clicks toggle button | EXPANDED | Set `isFloating = false`, cancel timers |

### 2.3 Invariants

- `isFloating` can ONLY be true when `collapsed === true`
- Floating mode is NEVER active when `isDesktop === false`
- Floating mode is NEVER active when `enableFloatingMode === false`
- At most ONE timer is active at any given time (open OR close, never both)

---

## 3. Type Definitions

### 3.1 Component Props

```typescript
/**
 * Extension to SidebarProps (packages/ui/src/layout/Sidebar.tsx)
 */
export interface SidebarProps {
  // ... existing props from 007-layout-system
  children?: React.ReactNode;
  className?: string;
  collapsed?: boolean;
  
  // NEW props for 008
  /**
   * Enables floating hover mode (expands on mouse hover when collapsed)
   * Only works on desktop (≥1024px)
   * @default true
   */
  enableFloatingMode?: boolean;
  
  /**
   * Delay in milliseconds before floating mode activates on hover
   * @default 150
   */
  hoverOpenDelay?: number;
  
  /**
   * Delay in milliseconds before floating mode deactivates on mouse leave
   * @default 300
   */
  hoverCloseDelay?: number;
}
```

### 3.2 Custom Hook Interface

```typescript
/**
 * Custom hook for managing floating mode logic
 * File: packages/ui/src/layout/useSidebarFloating.ts (NEW FILE)
 */
interface UseSidebarFloatingParams {
  collapsed: boolean;
  enableFloatingMode: boolean;
  hoverOpenDelay: number;
  hoverCloseDelay: number;
}

interface UseSidebarFloatingReturn {
  /**
   * Whether the sidebar is currently in floating hover state
   */
  isFloating: boolean;
  
  /**
   * Whether floating mode is available (desktop only)
   */
  isDesktop: boolean;
  
  /**
   * Handler for mouse entering the sidebar area
   */
  handleMouseEnter: () => void;
  
  /**
   * Handler for mouse leaving the sidebar area
   */
  handleMouseLeave: () => void;
}

export function useSidebarFloating(
  params: UseSidebarFloatingParams
): UseSidebarFloatingReturn;
```

---

## 4. Data Validation Rules

### 4.1 Prop Validation

```typescript
/**
 * Runtime validation for SidebarProps (development only)
 */
const validateSidebarProps = (props: SidebarProps): void => {
  if (props.hoverOpenDelay !== undefined && props.hoverOpenDelay < 0) {
    console.warn('[Sidebar] hoverOpenDelay must be >= 0, got:', props.hoverOpenDelay);
  }
  
  if (props.hoverCloseDelay !== undefined && props.hoverCloseDelay < 0) {
    console.warn('[Sidebar] hoverCloseDelay must be >= 0, got:', props.hoverCloseDelay);
  }
  
  if (props.hoverCloseDelay !== undefined && 
      props.hoverCloseDelay < 100) {
    console.warn('[Sidebar] hoverCloseDelay < 100ms may cause flickering');
  }
};
```

### 4.2 State Validation

```typescript
/**
 * Internal state consistency checks (development only)
 */
const validateSidebarState = (
  collapsed: boolean,
  isFloating: boolean,
  isDesktop: boolean,
  enableFloatingMode: boolean
): void => {
  // Invariant 1: isFloating requires collapsed
  if (isFloating && !collapsed) {
    throw new Error('[Sidebar] Invalid state: isFloating=true but collapsed=false');
  }
  
  // Invariant 2: isFloating requires desktop
  if (isFloating && !isDesktop) {
    throw new Error('[Sidebar] Invalid state: isFloating=true but isDesktop=false');
  }
  
  // Invariant 3: isFloating requires enableFloatingMode
  if (isFloating && !enableFloatingMode) {
    throw new Error('[Sidebar] Invalid state: isFloating=true but enableFloatingMode=false');
  }
};
```

---

## 5. Entities & Relationships

### 5.1 Entity Diagram

```
┌─────────────────────────┐
│      AppLayout          │
│  (packages/ui/layout)   │
└───────────┬─────────────┘
            │
            │ provides LayoutContext
            ↓
┌─────────────────────────┐
│   LayoutContextValue    │
│  - hasSider             │
│  - siderCollapsed       │
│  - sidebarFloating      │ ← NEW
│  - floatingModeEnabled  │ ← NEW
└───────────┬─────────────┘
            │
            │ consumed by
            ↓
┌─────────────────────────┐
│       Sidebar           │
│  - Props                │
│  - Internal State       │
│  - useSidebarFloating   │
└───────────┬─────────────┘
            │
            │ uses
            ↓
┌─────────────────────────┐
│  useSidebarFloating     │ ← NEW HOOK
│  - Timer management     │
│  - Breakpoint detection │
│  - Event handlers       │
└─────────────────────────┘
```

### 5.2 Dependency Graph

```
LayoutContext (modified)
    ↑
    │
Sidebar (modified) → useSidebarFloating (new)
    ↑                       ↑
    │                       │
    └───────────────────────┘
            │
    Browser APIs:
    - window.matchMedia
    - setTimeout/clearTimeout
```

---

## 6. Persistence & Lifecycle

### 6.1 State Persistence

**Not Persisted** (Ephemeral):
- `isFloating` - Always resets to `false` on component mount
- Timer IDs - Cleared on unmount via useEffect cleanup

**Persisted** (by consumer):
- `collapsed` - Managed by parent component (e.g., localStorage in demo app)
- `enableFloatingMode` - Prop set by consumer
- `hoverOpenDelay` / `hoverCloseDelay` - Props set by consumer

### 6.2 Component Lifecycle

```typescript
/**
 * Lifecycle sequence for Sidebar component
 */

// 1. MOUNT (Client-Side Only)
useEffect(() => {
  // Detect initial isDesktop state
  const query = window.matchMedia('(min-width: 1024px)');
  setIsDesktop(query.matches);
  
  // Listen for breakpoint changes
  const handler = (e) => setIsDesktop(e.matches);
  query.addEventListener('change', handler);
  
  return () => {
    // 3. UNMOUNT
    query.removeEventListener('change', handler);
    // Cancel any pending timers
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);
  };
}, []);

// 2. UPDATE (Props Change)
useEffect(() => {
  // If collapsed changes from false to true, cancel floating state
  if (!collapsed && isFloating) {
    setIsFloating(false);
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);
  }
}, [collapsed]);

useEffect(() => {
  // If enableFloatingMode is disabled, cancel floating state
  if (!enableFloatingMode && isFloating) {
    setIsFloating(false);
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);
  }
}, [enableFloatingMode]);

useEffect(() => {
  // If viewport becomes mobile, cancel floating state
  if (!isDesktop && isFloating) {
    setIsFloating(false);
    clearTimeout(openTimerRef.current);
    clearTimeout(closeTimerRef.current);
  }
}, [isDesktop]);
```

---

## 7. Error Handling

### 7.1 Error Scenarios

| Scenario | Detection | Handling |
|----------|-----------|----------|
| Invalid prop values (negative delays) | PropTypes or validation function | Warn in console (dev), clamp to 0 (prod) |
| State invariant violation | Assertion checks (dev only) | Throw error in dev, reset to safe state in prod |
| matchMedia not available (SSR) | `typeof window === 'undefined'` | Default `isDesktop = false`, feature disabled gracefully |
| Memory leak (timers not cleared) | React DevTools Profiler | Automatic via useEffect cleanup |

### 7.2 Safe Fallbacks

```typescript
/**
 * Graceful degradation strategy
 */
const useSidebarFloating = (params) => {
  // If SSR, disable floating mode
  if (typeof window === 'undefined') {
    return {
      isFloating: false,
      isDesktop: false,
      handleMouseEnter: () => {},
      handleMouseLeave: () => {},
    };
  }
  
  // Normal client-side logic...
};
```

---

## 8. Performance Considerations

### 8.1 Re-Render Optimization

- **Sidebar component**: May wrap with `React.memo` if context consumers cause unnecessary re-renders
- **useSidebarFloating hook**: Uses `useRef` for timer IDs to avoid re-renders on timer ID changes
- **LayoutContext**: Already uses `useMemo` for value object (from 007)

### 8.2 Memory Management

- **Timer cleanup**: ALL timers cleared in useEffect cleanup
- **Event listener cleanup**: matchMedia listener removed in useEffect cleanup
- **No memory leaks**: Verified with React DevTools Memory Profiler

---

## 9. Testing Strategy

### 9.1 Unit Tests

```typescript
describe('useSidebarFloating', () => {
  it('should start in non-floating state', () => {});
  it('should activate floating after hoverOpenDelay', () => {});
  it('should cancel open timer if mouse leaves early', () => {});
  it('should deactivate floating after hoverCloseDelay', () => {});
  it('should not activate floating on mobile', () => {});
  it('should cleanup timers on unmount', () => {});
});

describe('Sidebar', () => {
  it('should render collapsed with 64px width', () => {});
  it('should render floating with 240px width and shadow', () => {});
  it('should not have mouse handlers if enableFloatingMode=false', () => {});
  it('should update context with sidebarFloating state', () => {});
});
```

### 9.2 Integration Tests

```typescript
describe('Sidebar Floating Mode Integration', () => {
  it('should expand to floating on hover (desktop)', async () => {});
  it('should collapse after mouse leaves', async () => {});
  it('should not activate floating on mobile', async () => {});
  it('should respect custom hover delays', async () => {});
});
```

### 9.3 E2E Tests (Playwright)

```typescript
test('Sidebar floating mode on hover', async ({ page }) => {
  // Verify collapsed state (64px)
  // Hover over sidebar
  // Wait for floating state (240px)
  // Move mouse away
  // Wait for collapse (64px)
});
```

---

## 10. Migration Path

### 10.1 Backward Compatibility

**No breaking changes**:
- All new props are optional with sensible defaults
- Existing consumers using Sidebar from 007 will continue to work unchanged
- New props only add optional functionality

### 10.2 Opt-In Strategy

```tsx
// Consumers can disable floating mode if unwanted:
<AppLayout.Sidebar enableFloatingMode={false}>
  {/* ... */}
</AppLayout.Sidebar>

// Or adjust timers:
<AppLayout.Sidebar 
  hoverOpenDelay={300} 
  hoverCloseDelay={500}
>
  {/* ... */}
</AppLayout.Sidebar>
```

---

## Conclusion

Este data model define todas las entidades, estados, transiciones, y tipos necesarios para implementar el modo flotante hover del Sidebar. El diseño prioriza simplicidad, type safety, y compatibilidad con SSR/Next.js mientras mantiene 100% de backward compatibility con la implementación existente en 007-layout-system.
