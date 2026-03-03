# Data Model: Modos de Sidebar en Layout

**Feature**: 016-sidebar-modes  
**Date**: 2026-03-02  
**Phase**: 1 (Design & Contracts)

## Overview

Este documento define las entidades de datos involucradas en el sistema de modos de sidebar. El sistema es **stateless** (componentes UI sin persistencia), pero requiere modelar la configuración y el estado de presentación.

---

## Entity 1: Layout Configuration

**Purpose**: Representa la configuración del Layout que controla el comportamiento del sidebar.

### Attributes

| Attribute | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `sidebarMode` | `SidebarMode` | Yes | `"persistent"` | Modo de comportamiento del sidebar: `"persistent"`, `"floating"`, `"mini"`, `"none"` |
| `sidebarDefaultOpen` | `boolean` | No | `true` | Estado inicial del sidebar (abierto/cerrado). Ignored cuando `sidebarMode="none"` |
| `sidebarWidth` | `string \| number` | No | CSS Variable | Ancho del sidebar cuando está abierto (ej: `280`, `"16rem"`). Mapped to `--ui-sidebar-width` |
| `sidebarMiniWidth` | `string \| number` | No | CSS Variable | Ancho del sidebar en modo `mini` compacto (ej: `64`, `"4rem"`). Mapped to `--ui-sidebar-mini-width` |

### Type Definition (TypeScript)

```typescript
type SidebarMode = 'persistent' | 'floating' | 'mini' | 'none';

interface LayoutConfiguration {
  sidebarMode: SidebarMode;
  sidebarDefaultOpen?: boolean;
  sidebarWidth?: string | number;
  sidebarMiniWidth?: string | number;
}
```

### Validation Rules

- `sidebarMode` MUST be one of the 4 literal values (enforced by TypeScript union type).
- `sidebarWidth` and `sidebarMiniWidth` MUST be valid CSS length values when provided as string.
- `sidebarDefaultOpen` has no effect when `sidebarMode="none"`.

### Relationships

- **LayoutConfiguration → SidebarPresentationState**: La configuración determina cómo se renderiza el estado de presentación.
- **LayoutConfiguration → ResponsiveBreakpoint**: En mobile (<768px), `persistent` y `mini` se transforman automáticamente en comportamiento `floating`.

---

## Entity 2: Sidebar Presentation State

**Purpose**: Representa el estado visual actual del sidebar en runtime (abierto/cerrado, compacto/expandido).

### Attributes

| Attribute | Type | Description |
|-----------|------|-------------|
| `isOpen` | `boolean` | Indica si el sidebar está abierto (`true`) o cerrado (`false`). Para modo `none`, siempre `false`. |
| `isExpanded` | `boolean` | Solo relevante para modo `mini`. Indica si el sidebar compacto está temporalmente expandido (hover/focus). |
| `mode` | `SidebarMode` | Modo activo (puede diferir de la configuración en mobile por transformación responsive). |

### Type Definition (TypeScript)

```typescript
interface SidebarPresentationState {
  isOpen: boolean;
  isExpanded: boolean; // solo modo mini
  mode: SidebarMode;    // modo efectivo (post-transformación responsive)
}
```

### State Transitions

#### Modo `persistent`
```
[closed] --toggle()--> [open]
[open]   --toggle()--> [closed]
```

#### Modo `floating`
```
[closed] --toggle()--> [open]
[open]   --toggle() | Escape | clickOutside--> [closed]
```

#### Modo `mini`
```
[closed]              --hover/focus--> [closed + expanded]
[closed + expanded]   --blur/leave-->  [closed]
[closed]              --toggle()-->    [open + expanded]
[open + expanded]     --toggle()-->    [closed]
```

#### Modo `none`
```
[hidden] (no transitions, sidebar no renderiza)
```

### Validation Rules

- When `mode="none"`, `isOpen` MUST always be `false`.
- When `mode="mini"`, `isExpanded` can only be `true` if sidebar is rendered.
- State transitions MUST preserve the mode unless responsive breakpoint crossed.

### Relationships

- **SidebarPresentationState → DOM Classes**: El estado se mapea a clases CSS BEM:
  - `isOpen=true` → `.ui-sidebar--open`
  - `isExpanded=true` → `.ui-sidebar--expanded` (solo mini)
  - `mode="floating"` → `.ui-sidebar--floating`

---

## Entity 3: Responsive Breakpoint (implicit)

**Purpose**: No es una entidad de datos explícita, pero define un concepto clave del sistema.

### Definition

- **Threshold**: `768px` (equivalente a "tablet portrait" en estándares responsive).
- **Behavior**: 
  - `viewport < 768px` → Modos `persistent` y `mini` se renderan como `floating` (overlay).
  - `viewport >= 768px` → Cada modo mantiene su comportamiento original.

### Implementation Note

Esto se implementa en CSS mediante media queries, no requiere estado React adicional:

```css
@media (max-width: 767px) {
  .ui-sidebar--persistent,
  .ui-sidebar--mini {
    /* apply floating behavior */
    position: fixed;
    transform: translateX(-100%);
  }
}
```

---

## Data Flow

```
User Interaction (click toggle, hover, keyboard)
  ↓
React Event Handler (toggleSidebar, onMouseEnter, onKeyDown)
  ↓
State Update (setSidebarState)
  ↓
Re-render with new SidebarPresentationState
  ↓
CSS Classes Applied (.ui-sidebar--open, .ui-sidebar--floating, etc.)
  ↓
Visual Update (transitions via CSS, <200ms)
```

---

## Storage & Persistence

**Current Scope**: NO storage/persistence.

**Future Considerations** (out of scope):
- Persistir `sidebarDefaultOpen` en `localStorage` (similar a `ThemeProvider` con `ui-theme-preference`).
- Persistir `sidebarMode` si se permite cambio dinámico por usuario (actualmente es prop estática).

---

## Constraints

1. **Stateless Components**: El estado de presentación vive en React state (context), no en localStorage ni backend.
2. **No Server-Side State**: Compatible con Next.js App Router (no hydration mismatch).
3. **CSS-Driven**: Las transiciones visuales son puramente CSS, no JS animations.

---

## Validation Against Functional Requirements

| Entity/Attribute | Covers FRs |
|------------------|------------|
| `SidebarMode` type union | FR-001 (4 valores exactos) |
| `LayoutConfiguration.sidebarMode` | FR-001, FR-008 (única fuente de verdad) |
| `SidebarPresentationState.isOpen` | FR-002, FR-003, FR-007 (control de visibilidad) |
| `SidebarPresentationState.isExpanded` | FR-005, FR-006 (expansión temporal en mini) |
| Responsive breakpoint (768px) | FR-014 (transformación automática en mobile) |
| State transitions (Escape, clickOutside) | FR-004, FR-003 (cierre en floating) |

---

## Next Steps

1. Generate TypeScript contracts in `contracts/layout-api.ts`
2. Document migration mapping in `quickstart.md`
3. Validate against constitution (re-check after design)
