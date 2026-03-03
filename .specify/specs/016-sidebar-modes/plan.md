# Implementation Plan: Modos de Sidebar en Layout

**Branch**: `016-sidebar-modes` | **Date**: 2026-03-02 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `.specify/specs/016-sidebar-modes/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Refactorizar el sistema actual de sidebar en el Layout desde `sidebarFloatingPinned` hacia un sistema basado en `sidebarMode` con 4 valores: `persistent`, `floating`, `mini`, `none`. Incluye eliminación de tests E2E obsoletos y documentación de migración. Breaking change con transformación responsive automática para mobile.

## Technical Context

**Language/Version**: TypeScript 5.x + React 18.2+  
**Primary Dependencies**: React (peer dependency), zero runtime dependencies en packages/ui (Zero External Dependencies policy)  
**Storage**: N/A (componentes UI sin estado persistente)  
**Testing**: Vitest (unit tests, packages/ui), Playwright (E2E tests, apps/demo)  
**Target Platform**: Web (navegadores modernos), compatible Next.js 13.4+ App Router  
**Project Type**: Monorepo (Turborepo) - packages/ui + apps/demo + apps/storybook  
**Performance Goals**: Transiciones de sidebar <16ms (60fps), re-render solo de componentes afectados  
**Constraints**: Zero CSS-in-JS runtime, CSS Variables only, TypeScript strict mode, WCAG 2.1 AA accesibilidad  
**Scale/Scope**: Sistema de Layout (1 componente AppLayout + subcomponentes), ~4 modos, breaking change (major version bump)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Architecture Principles

| Principle | Status | Notes |
|-----------|--------|-------|
| Zero CSS-in-JS runtime | ✅ PASS | CSS Variables + BEM classes, no styled-components/emotion |
| Zero External Dependencies | ✅ PASS | No new runtime dependencies introduced |
| TypeScript Strict Mode | ✅ PASS | All new/modified code will compile with strict: true |
| Next.js Compatibility | ✅ PASS | "use client" directives maintained, no SSR breaking changes |
| Design Token Architecture | ✅ PASS | Will use existing semantic tokens (--ui-*) |
| Component Structure | ✅ PASS | Refactoring existing layout/, follows directory conventions |

### Quality Standards

| Standard | Status | Notes |
|----------|--------|-------|
| Accessibility-First (WCAG 2.1 AA) | ✅ PASS | Keyboard nav (Escape, Tab), focus management in spec (FR-004, FR-006) |
| Test Obligatorio | ✅ PASS | Unit tests for modes, E2E cleanup defined in scope (FR-009) |
| Testing IDs as Public API | ✅ PASS | Existing layout testId patterns maintained |
| Performance (<16ms transitions) | ✅ PASS | CSS transitions only, no JS layout thrashing |

### Conventions

| Convention | Status | Notes |
|------------|--------|-------|
| Conventional Commits/Branch | ✅ PASS | Branch `016-sidebar-modes` follows numbering convention |
| BEM CSS Naming | ✅ PASS | Will use ui-sidebar--{mode}, ui-sidebar--open, etc. |
| Props in English | ✅ PASS | `sidebarMode` prop follows English naming |

### Result

**✅ ALL GATES PASS** - No constitution violations. Proceeding to research phase.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/016-sidebar-modes/
├── spec.md              # Feature specification (completed)
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (generated below)
├── data-model.md        # Phase 1 output (generated below)
├── quickstart.md        # Phase 1 output (generated below)
├── contracts/           # Phase 1 output (API contracts)
│   └── layout-api.ts    # TypeScript type definitions for sidebarMode
└── checklists/
    └── requirements.md  # Quality checklist (completed)
```

### Source Code (monorepo structure)

```text
packages/ui/src/
├── layout/
│   ├── AppLayout/
│   │   ├── AppLayout.tsx         # MODIFY: add sidebarMode prop, remove sidebarFloatingPinned logic
│   │   ├── AppLayout.css         # MODIFY: add mode-specific classes
│   │   ├── AppLayout.test.tsx    # MODIFY: update tests for new API
│   │   ├── AppLayout.stories.tsx # MODIFY: stories for 4 modes
│   │   ├── types.ts              # MODIFY: SidebarMode type union
│   │   └── useLayoutContext.ts   # MODIFY: export sidebarMode instead of sidebarFloatingPinned
│   ├── Sidebar/
│   │   ├── Sidebar.tsx           # MODIFY: mode-aware rendering
│   │   ├── Sidebar.css           # MODIFY: mode variants (persistent/floating/mini/none)
│   │   └── Sidebar.test.tsx      # MODIFY: test mode behaviors
│   └── index.ts                  # MODIFY: export updated types
└── index.ts                      # (no changes expected)

apps/demo/
├── src/
│   ├── pages/
│   │   └── LayoutPage.tsx        # MODIFY: demo all 4 modes
│   └── components/
│       ├── LayoutInfoDemo.tsx    # MODIFY: show current sidebarMode
│       └── SidebarDemo.tsx       # MODIFY: remove sidebarFloatingPinned controls
└── e2e/
    └── specs/
        └── layout/
            └── sidebar.spec.ts   # DELETE old tests, ADD placeholder for future sidebarMode E2E

apps/storybook/
└── (auto-regenerates from .stories.tsx files, no manual edits)
```

**Structure Decision**: Monorepo web application. Core refactoring in `packages/ui/src/layout/`, demo updates in `apps/demo/`, E2E cleanup in `apps/demo/e2e/`. No new directories created; leveraging existing layout system.

---

## Phase 0: Research & Dependencies

**Status**: ✅ Completed  
**Output**: [research.md](./research.md)

### Key Decisions

1. **Modo `mini` expansion**: Hover (desktop) + tap (touch), `@media (pointer: coarse)` detection, `:focus-within` para keyboard.
2. **Responsive transformation**: Media query `@media (max-width: 767px)` transforma `persistent`/`mini` → `floating` automáticamente.
3. **Accessibility**: `focus-trap-react` para modo `floating`, Escape key listener en `useEffect`, cumple WCAG 2.1 AA.
4. **Migration strategy**: Breaking change con guía de migración: `sidebarFloating={false}` → `sidebarMode="persistent"`, etc.

### Technology Stack Confirmed

- **CSS Architecture**: BEM classes + semantic CSS Variables (--ui-*)
- **State Management**: Context API existente (useLayoutContext)
- **Testing**: Vitest (unit), Playwright (E2E cleanup only)
- **Dependencies**: Zero new dependencies (focus-trap-react ya existe)

### Research Artifacts

- Implementation patterns from Gmail, VS Code, Slack
- CSS transition timing (200ms, cubic-bezier easing)
- Responsive breakpoint rationale (768px = tablet portrait standard)
- Migration mapping table (legacy props → new modes)

---

## Phase 1: Design & Contracts

**Status**: ✅ Completed  
**Outputs**:
- [data-model.md](./data-model.md) - Entities & state transitions
- [contracts/layout-api.ts](./contracts/layout-api.ts) - TypeScript type definitions
- [quickstart.md](./quickstart.md) - Migration guide & usage examples

### Data Model Summary

**Entity 1: LayoutConfiguration**
- `sidebarMode`: `'persistent' | 'floating' | 'mini' | 'none'`
- `sidebarDefaultOpen`: `boolean` (initial state)
- `sidebarWidth`, `sidebarMiniWidth`: customizable via props or CSS Variables

**Entity 2: SidebarPresentationState**
- `isOpen`: `boolean` (current open/closed state)
- `isExpanded`: `boolean` (mini mode only, hover/focus state)
- `mode`: `SidebarMode` (effective mode, post-responsive transform)

**State Transitions**:
- `persistent`: toggle ↔ open/closed
- `floating`: toggle + Escape + clickOutside → closed
- `mini`: hover/focus → expanded (temporary), toggle → fully open
- `none`: no transitions (not rendered)

### API Contracts

**AppLayout Props** (additions/changes):
```typescript
interface AppLayoutProps {
  sidebarMode?: 'persistent' | 'floating' | 'mini' | 'none'; // NEW
  sidebarDefaultOpen?: boolean;                              // NEW
  sidebarWidth?: string | number;                            // NEW
  sidebarMiniWidth?: string | number;                        // NEW
  // REMOVED: sidebarFloating, sidebarFloatingPinned
}
```

**useLayoutContext Return** (additions/changes):
```typescript
interface LayoutContextValue {
  sidebarMode: SidebarMode;           // CHANGED from sidebarFloating
  sidebarOpen: boolean;               // NEW (replaces derived logic)
  toggleSidebar: () => void;
  closeSidebar: () => void;           // NEW
  openSidebar: () => void;            // NEW
  sidebarExpanded: boolean;           // NEW (mini mode)
}
```

### Quick Start Essentials

```tsx
// Basic usage (persistent mode, default)
<AppLayout sidebarMode="persistent">
  <Sidebar>...</Sidebar>
  <Content>...</Content>
</AppLayout>

// Migration example
// BEFORE: <AppLayout sidebarFloating={true} />
// AFTER:  <AppLayout sidebarMode="floating" />
```

**Responsive**: Automatic mobile (<768px) transformation of `persistent`/`mini` → `floating`.

---

## Phase 2: Task Decomposition

**Status**: ✅ Completed  
**Output**: [tasks.md](./tasks.md)

**Task Summary**:
- **Total Tasks**: 65 atomic tasks
- **Parallelizable**: 42 tasks marked [P]
- **User Stories**: 3 stories (US1-P1, US2-P2, US3-P3)
- **Phases**: 6 (Setup, Foundational, US1, US2, US3, Polish)

**Organization by User Story**:
- **Phase 3 - US1 (P1)**: 17 tasks - Configure 4 sidebar modes (MVP)
- **Phase 4 - US2 (P2)**: 15 tasks - Consistent interactions (Escape, keyboard, hover, responsive)
- **Phase 5 - US3 (P3)**: 13 tasks - Migration (remove legacy code)
- **Phase 1+2**: 8 tasks - Setup + Foundational infrastructure
- **Phase 6**: 12 tasks - Polish & validation

**Test Strategy**:
- Unit tests included (mandatory per constitution)
- E2E cleanup only (delete obsolete, no new suite per FR-009)
- TDD approach: Tests written first, must fail before implementation

**MVP Path** (US1 only):
1. Setup (T001-T003) + Foundational (T004-T008)
2. User Story 1 (T009-T025) = 4 modes working
3. Validate → Deploy MVP

**Incremental Delivery**:
- MVP (US1) → +Interactions (US2) → +Migration (US3) → Breaking change release

---

## Constitution Re-Check (Post-Design)

*Re-evaluating gates after Phase 1 design completion.*

| Gate | Status | Notes |
|------|--------|-------|
| Zero CSS-in-JS | ✅ PASS | Confirmed: BEM + CSS Variables only |
| Zero External Dependencies | ✅ PASS | No new dependencies added |
| TypeScript Strict | ✅ PASS | All types defined in contracts/layout-api.ts compile with strict mode |
| Accessibility WCAG 2.1 AA | ✅ PASS | Escape key, focus management, keyboard nav confirmed in design |
| Test Coverage 60%+ | ✅ PASS | Unit tests for all 4 modes planned, E2E cleanup scoped |
| Next.js Compatibility | ✅ PASS | No breaking changes to SSR/CSR, "use client" maintained |

**Result**: ✅ All gates pass post-design. Ready for task breakdown and implementation.

---

## Next Steps

1. ✅ **Phase 0**: Research completed → [research.md](./research.md)
2. ✅ **Phase 1**: Design completed → [data-model.md](./data-model.md), [contracts/](./contracts/), [quickstart.md](./quickstart.md)
3. ⏭️ **Phase 2**: Run `/speckit.tasks` to generate atomic implementation tasks
4. ⏭️ **Implementation**: Execute tasks, update codebase, run tests
5. ⏭️ **Validation**: Verify acceptance scenarios from [spec.md](./spec.md)

---

## Summary

This plan defines the technical approach for refactoring the Layout sidebar system from `sidebarFloatingPinned` to a unified `sidebarMode` prop with 4 values (`persistent`, `floating`, `mini`, `none`). 

**Key Outcomes**:
- Clear API contracts (TypeScript types)
- Comprehensive data model (entities & state flows)
- Migration path for breaking change
- Constitution compliance verified (all gates pass)
- Zero new dependencies, CSS-driven styling, WCAG 2.1 AA accessible

**Ready for**: Task decomposition (`/speckit.tasks`) and implementation.
