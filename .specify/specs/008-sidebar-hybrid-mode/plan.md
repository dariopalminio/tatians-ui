# Implementation Plan: Extensión Sidebar - Modo Flotante Hover

**Branch**: `feat/008-sidebar-hybrid-mode` | **Date**: 2026-02-16 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `.specify/specs/008-sidebar-hybrid-mode/spec.md`
**Extends**: [007-layout-system](../007-layout-system/spec.md) - Sidebar component

## Summary

Agregar funcionalidad de modo flotante hover al componente Sidebar existente del spec 007-layout-system. Cuando el sidebar está colapsado (completamente oculto), se muestra un botón flotante siempre visible (☰, 32×32px) en la esquina superior izquierda. Al pasar el mouse sobre este botón o sobre el botón de apertura del Topbar, el sidebar se expande temporalmente a su ancho completo (240px) flotando sobre el contenido sin desplazarlo, usando position: fixed con z-index: 50 y sombra prominente (--ui-shadow-lg). El sidebar colapsado también usa position: fixed para estar completamente fuera del flujo del layout, evitando que el contenido se reajuste al activar/desactivar el modo flotante. La expansión/colapso tiene una transición de 200ms y es activada solo en desktop (≥ 1024px) con delays configurables (150ms apertura, 300ms cierre). El área de detección es de 80×80px para facilitar la activación. Esta funcionalidad NO requiere almacenamiento persistente ya que el estado flotante es temporal por naturaleza. El sidebar inicia colapsado por defecto (collapsed=true) para activar inmediatamente la experiencia del modo flotante.

**Technical Approach**: Extender el componente Sidebar existente agregando un botón flotante visible, lógica de detección de hover con timers, estado interno para modo flotante, y estilos CSS condicionales. Los delays son configurables mediante props (hoverOpenDelay, hoverCloseDelay), y el feature completo puede deshabilitarse con enableFloatingMode={false}. La implementación usa event handlers de mouse (onMouseEnter, onMouseLeave) con cleanup de timers y detección de breakpoint mediante window.matchMedia. Los handlers de hover se exponen a través del LayoutContext para que el Topbar pueda activar el floating mode desde su botón de apertura, proporcionando dos puntos de entrada para la funcionalidad.

## Technical Context

**Language/Version**: TypeScript 5.0+ with strict mode (`strict: true` in tsconfig.json)  
**Primary Dependencies**: React 18.2+, CSS Variables (native browser support, no CSS-in-JS runtime)  
**Storage**: N/A (estado flotante es temporal; persistencia del estado colapsado/expandido ya implementada en 007)  
**Testing**: Vitest (unit tests), Playwright (E2E tests), axe-core (accessibility validation)  
**Target Platform**: Navegadores modernos (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+) con soporte de CSS Variables y position: fixed  
**Project Type**: Monorepo web (UI component library) - Turborepo + pnpm workspaces  
**Performance Goals**: 
  - Transición flotante < 200ms (FID)
  - Limpieza de timers sin memory leaks (validado en DevTools)
  - Sin re-renders innecesarios del layout durante hover (verificado con React DevTools Profiler)  
**Constraints**: 
  - PROHIBIDO CSS-in-JS con runtime (solo CSS plano + CSS Variables)
  - Modo flotante SOLO en desktop (≥ 1024px)
  - Sin afectar el comportamiento existente del sidebar en 007 (backward compatible)
  - Componente debe mantener compatibilidad con Next.js 13.4+ (directiva "use client")
  - Respeto obligatorio de prefers-reduced-motion (transiciones < 50ms cuando esté activo)  
**Scale/Scope**: 
  - Extensión de 1 componente existente (Sidebar) con ~200-300 LOC adicionales
  - 3 nuevas props opcionales (hover OpenDelay, hoverCloseDelay, enableFloatingMode)
  - 2-3 CSS tokens nuevos (--ui-sidebar-floating-z, --ui-sidebar-floating-transition-duration)
  - Sin impacto en bundle size (< 2KB adicionales post-minify)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### ✅ PASS: Core Principles Compliance

| Principle | Status | Evidence |
|-----------|--------|----------|
| **TypeScript Strict Mode** | ✅ PASS | Extensión del Sidebar existente que ya compila con strict:true. Nuevos tipos para FloatingMode state y props serán explícitos |
| **Zero-Runtime CSS** | ✅ PASS | Modo flotante usa position: fixed, z-index, y box-shadow mediante CSS Variables. Sin CSS-in-JS. Estilos condicionales vía className toggle |
| **Accessibility (WCAG 2.1 AA)** | ✅ PASS | Modo flotante NO es activable por teclado (FR-114), preservando experiencia de teclado del 007. Lectores de pantalla ignoran estado flotante temporal (FR-116) |
| **Testing Mandatory** | ✅ PASS | Cobertura mínima 60%. Unit tests para timers de hover, E2E tests para transiciones visuales, accessibility tests para no afectar navegación por teclado |
| **Next.js Compatibility** | ✅ PASS | El Sidebar ya tiene directiva "use client". Extensión no introduce APIs de servidor ni dependencias incompatibles |
| **Zero External Dependencies** | ✅ PASS | Sin deps nuevas. Solo React hooks nativos (useState, useEffect, useRef) y event handlers DOM estándar |
| **Design Token Architecture** | ✅ PASS | Usa tokens semánticos: --ui-shadow-lg (elevación), --ui-sidebar-floating-z, --ui-sidebar-floating-transition-duration. No hardcoding de valores |
| **Component Structure Standard** | ✅ PASS | Extensión del Sidebar.tsx existente. Posiblemente nuevo hook `useSidebarFloating.ts` para lógica de timers. Tests en Sidebar.test.tsx actualizado |
| **Semantic Versioning** | ✅ PASS | Cambio MINOR (0.x.0): Nuevas props opcionales (backward-compatible). Feature flag enableFloatingMode={true} por defecto mantiene comportamiento opt-out |
| **Component Patterns** | ✅ PASS | Sidebar ya es controlled component (collapsed/onCollapse). Modo flotante es estado interno no persistente. Estilos extensibles via className |

### 🚫 No Violations Found

No complexity tracking needed - todos los principios cumplidos sin excepciones.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/008-sidebar-hybrid-mode/
├── spec.md              # Feature specification (DONE)
├── plan.md              # This file! (in progress)
├── research.md          # Phase 0: Browser compatibility, hover patterns, timer strategies
├── data-model.md        # Phase 1: Component state machine (collapsed/expanded/floating)
├── quickstart.md        # Phase 1: How to enable floating mode on existing Sidebar
├── contracts/           # Phase 1: TypeScript interface contracts
│   ├── SidebarProps.ts  # Extended props: hoverOpenDelay, hoverCloseDelay, enableFloatingMode
│   └── LayoutContext.ts # Extended context: sidebarFloating, floatingModeEnabled
└── tasks.md             # Phase 2: Implementation tasks (created by /speckit.tasks)
```

### Source Code (repository root)

```text
packages/ui/
├── src/
│   ├── layout/
│   │   ├── Sidebar.tsx                # MODIFIED: Add floating trigger button + floating mode logic
│   │   ├── Sidebar.css                # MODIFIED: Add floating trigger + .ui-sidebar--floating styles
│   │   ├── Sidebar.stories.tsx        # MODIFIED: Add floating mode stories
│   │   ├── Sidebar.test.tsx           # MODIFIED: Add floating mode tests
│   │   ├── useSidebarFloating.ts      # NEW: Custom hook for hover/timer logic
│   │   ├── AppLayout.tsx              # MODIFIED: Add sidebarHoverHandlers state
│   │   ├── LayoutContext.tsx          # MODIFIED: Add sidebarFloating + handler exposure to context
│   │   └── Topbar.tsx                 # MODIFIED: Add onMouseEnter/onMouseLeave to open button
│   ├── tokens/
│   │   └── layout.css                 # MODIFIED: Add --ui-sidebar-floating-z token
│   └── styles.css                     # NO CHANGE (imports layout.css)
└── vitest.config.ts                   # NO CHANGE

apps/demo/
└── src/
    ├── pages/
    │   └── LayoutPage.tsx              # MODIFIED: Demo floating mode with toggle
    └── components/
        ├── Layout.tsx                  # MODIFIED: Default collapsed=true
        └── LayoutInfoDemo.tsx          # MODIFIED: Show floating state in context

apps/storybook/
└── [automatic rebuild from Sidebar.stories.tsx]
```

**Structure Decision**: 
- **Opción elegida**: Extensión in-place del sidebar existente + botón flotante visible
- **Rationale**: Modo flotante es variación de comportamiento, no entidad nueva. Botón flotante proporciona affordance visual clara. Evita fragmentación API y mantiene backward compatibility
- **Archivos modificados**: 9 archivos existentes (Sidebar.tsx/css, Topbar.tsx, AppLayout.tsx, LayoutContext.tsx, test, stories, tokens, demo)
- **Archivos nuevos**: 1 hook personalizado (useSidebarFloating.ts) para aislar lógica de timers y breakpoint detection, mejorando testabilidad

## Complexity Tracking

> **No complexity violations detected** - All constitution principles satisfied without exceptions. No justification needed.

---

# Phase 0: Outline &Research

**Objective**: Resolve unknowns from Technical Context and research best practices for implementing hover-based floating UI patterns.

## Research Tasks

1. **Timer Management Patterns in React**
   - **Unknown**: Best approach for managing multiple timers (open delay, close delay) with proper cleanup
   - **Research Focus**: useEffect cleanup patterns, useRef for timer IDs, debounce/throttle strategies

2. **CSS position: fixed Behavior with Sidebar**
   - **Unknown**: How position: fixed interacts with containing block when sidebar is inside AppLayout flex container
   - **Research Focus**: Will position: fixed correctly float over content? Does it need portal/React.createPortal?

3. **Mouse Event Coordination**
   - **Unknown**: Handling edge case where mouse moves between collapsed sidebar area (64px) and expanded floating sidebar (240px) without triggering close
   - **Research Focus**: Event bubbling, mouseenter/mouseleave vs mouseover/mouseout, pointer-events property

4. **Breakpoint Detection Strategy**
   - **Unknown**: Best pattern for ≥ 1024px detection without causing hydration mismatches in Next.js SSR
   - **Research Focus**: CSS media query approach vs useMediaQuery hook, SSR-safe patterns

5. **Accessibility Best Practices for Hover-Only Features**
   - **Unknown**: Industry standards for hover-only UI that deliberately excludes keyboard activation
   - **Research Focus**: WCAG guidelines, aria attributes (or explicit omission), screen reader behavior

## Research Outputs

✅ **COMPLETED** - See [research.md](./research.md) for detailed findings:

1. **Timer Management**: Use `useRef` for timer IDs with `useEffect` cleanup, no external debounce libraries
2. **CSS position: fixed**: Works perfectly without portal, position: fixed is relative to viewport
3. **Mouse Event Coordination**: Use `onMouseEnter`/`onMouseLeave` with 72px detection area via `::before` pseudo-element
4. **Breakpoint Detection**: `window.matchMedia('(min-width: 1024px)')` with SSR-safe initialization (`isDesktop = false` default)
5. **Accessibility**: Floating mode deliberately NOT keyboard-accessible per WCAG 2.1 exception (enhancement, not core functionality)

---

# Phase 1: Design & Contracts

**Objective**: Generate data model, API contracts, and quickstart guide for implementation.

## Outputs

✅ **COMPLETED** - Following artifacts generated:

1. **[data-model.md](./data-model.md)**: State machine, type definitions, validation rules
   - State transitions: COLLAPSED → COLLAPSED_HOVER → FLOATING → FLOATING_LEAVE → COLLAPSED
   - Invariants: `isFloating` only when `collapsed && isDesktop && enableFloatingMode`
   - Lifecycle: Timer cleanup on unmount, breakpoint listener cleanup, prop change handling

2. **[contracts/](./contracts/)**: TypeScript interface contracts
   - [SidebarProps.ts](./contracts/SidebarProps.ts): Extended props with `enableFloatingMode`, `hoverOpenDelay`, `hoverCloseDelay`
   - [LayoutContext.ts](./contracts/LayoutContext.ts): Extended context with `sidebarFloating`, `floatingModeEnabled`
   - [useSidebarFloating.ts](./contracts/useSidebarFloating.ts): Custom hook interface for floating mode logic

3. **[quickstart.md](./quickstart.md)**: Developer onboarding guide
   - Basic usage (default floating mode enabled)
   - Customization (delays, disable mode)
   - Advanced usage (context state, persistence, testing)
   - Troubleshooting guide

## Agent Context Update

✅ **COMPLETED** - Updated GitHub Copilot context file with:
- Language: TypeScript 5.0+ with strict mode
- Framework: React 18.2+, CSS Variables
- Database: N/A (ephemeral state)
- Project Type: Monorepo web (UI component library)

---

# Phase 2: Task Generation

**Status**: ⏸️ STOPPED per /speckit.plan instructions

The `/speckit.plan` command ends after Phase 1 planning. To generate implementation tasks, run:

```bash
/speckit.tasks
```

This will create `tasks.md` with step-by-step implementation tasks derived from the contracts and data model generated in Phase 1.

---

# Plan Status Summary

| Phase | Status | Artifacts | Next Step |
|-------|--------|-----------|-----------|
| **Setup** | ✅ Complete | plan.md template copied | - |
| **Phase 0: Research** | ✅ Complete | research.md | - |
| **Phase 1: Design & Contracts** | ✅ Complete | data-model.md, contracts/, quickstart.md | - |
| **Phase 1: Agent Context** | ✅ Complete | .github/agents/copilot-instructions.md updated | - |
| **Phase 2: Tasks** | ⏸️ Pending | - | Run `/speckit.tasks` |

---

# Next Steps

1. **Review Artifacts**: Inspect [research.md](./research.md), [data-model.md](./data-model.md), [contracts/](./contracts/), and [quickstart.md](./quickstart.md)
2. **Validate Constitution**: Re-check if any design decisions in Phase 1 conflicted with Constitution principles (None detected)
3. **Generate Tasks**: Run `/speckit.tasks` to create implementation task list
4. **Begin Implementation**: Start with Phase 1A (custom hook `useSidebarFloating.ts`), then 1B (CSS), 1C (Sidebar integration), 1D (context update)

---

**Branch**: `feat/008-sidebar-hybrid-mode`  
**Implementation Plan Location**: `.specify/specs/008-sidebar-hybrid-mode/plan.md`  
**Generated Artifacts**:
- [research.md](./research.md) - Technical decisions and rationale
- [data-model.md](./data-model.md) - State machine and type system
- [contracts/SidebarProps.ts](./contracts/SidebarProps.ts) - Component API contract
- [contracts/LayoutContext.ts](./contracts/LayoutContext.ts) - Context API contract
- [contracts/useSidebarFloating.ts](./contracts/useSidebarFloating.ts) - Hook API contract
- [quickstart.md](./quickstart.md) - Developer onboarding guide
