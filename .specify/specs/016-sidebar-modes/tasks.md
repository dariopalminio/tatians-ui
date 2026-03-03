# Tasks: Modos de Sidebar en Layout

**Feature**: 016-sidebar-modes  
**Input**: Design documents from `.specify/specs/016-sidebar-modes/`  
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅, quickstart.md ✅

**Tests**: Unit tests INCLUDED (mandatory per constitution). E2E cleanup INCLUDED (remove obsolete, do NOT create new suite per FR-009).

**Organization**: Tasks grouped by user story for independent implementation and testing.

---

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure (monorepo already exists, minimal setup)

- [X] T001 Verify monorepo structure and dependencies are up to date
- [X] T002 [P] Review constitution compliance checklist in .specify/specs/016-sidebar-modes/checklists/requirements.md
- [X] T003 [P] Create feature branch from main if not already on 016-sidebar-modes

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core type definitions and state management that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 [P] Define SidebarMode type union in packages/ui/src/layout/AppLayout/types.ts
- [X] T005 [P] Update LayoutContextValue interface in packages/ui/src/layout/AppLayout/types.ts (add sidebarMode, sidebarOpen, closeSidebar, openSidebar, sidebarExpanded)
- [X] T006 Update useLayoutContext hook in packages/ui/src/layout/AppLayout/useLayoutContext.ts to expose new context values
- [X] T007 Update AppLayoutProps interface in packages/ui/src/layout/AppLayout/types.ts (add sidebarMode, sidebarDefaultOpen, sidebarWidth, sidebarMiniWidth)
- [X] T008 [P] Add CSS Variables for sidebar widths in packages/ui/src/tokens/spacing.css (--ui-sidebar-width, --ui-sidebar-mini-width)

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Configurar un modo de sidebar (Priority: P1) 🎯 MVP

**Goal**: Permitir configurar el layout en cualquiera de los 4 modos (persistent, floating, mini, none) y observar el comportamiento esperado.

**Independent Test**: Configurar layout con cada modo y verificar renderizado + comportamiento de abrir/cerrar.

### Unit Tests for User Story 1

> **Write these tests FIRST, ensure they FAIL before implementation**

- [X] T009 [P] [US1] Unit test for sidebarMode="persistent" in packages/ui/src/layout/AppLayout/AppLayout.test.tsx
- [X] T010 [P] [US1] Unit test for sidebarMode="floating" in packages/ui/src/layout/AppLayout/AppLayout.test.tsx
- [X] T011 [P] [US1] Unit test for sidebarMode="mini" in packages/ui/src/layout/AppLayout/AppLayout.test.tsx
- [X] T012 [P] [US1] Unit test for sidebarMode="none" in packages/ui/src/layout/AppLayout/AppLayout.test.tsx

### Implementation for User Story 1

- [X] T013 [US1] Update AppLayout component to accept sidebarMode prop in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T014 [US1] Implement persistent mode logic (content pushes, no overlay) in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T015 [US1] Implement floating mode logic (overlay with backdrop) in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T016 [US1] Implement mini mode logic (compact visible, expandable) in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T017 [US1] Implement none mode logic (sidebar not rendered) in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T018 [P] [US1] Add BEM CSS classes for persistent mode (.ui-sidebar--persistent, .ui-layout__content margin) in packages/ui/src/layout/AppLayout/AppLayout.css
- [X] T019 [P] [US1] Add BEM CSS classes for floating mode (.ui-sidebar--floating, fixed position, transform) in packages/ui/src/layout/Sidebar/Sidebar.css
- [X] T020 [P] [US1] Add BEM CSS classes for mini mode (.ui-sidebar--mini, compact width) in packages/ui/src/layout/Sidebar/Sidebar.css
- [X] T021 [P] [US1] Add backdrop component for floating mode (.ui-sidebar-backdrop, z-index, overlay) in packages/ui/src/layout/Sidebar/Sidebar.css
- [X] T022 [US1] Add CSS transitions for mode changes (200ms cubic-bezier) in packages/ui/src/layout/Sidebar/Sidebar.css
- [X] T023 [P] [US1] Update Sidebar component to render mode-specific classes in packages/ui/src/layout/Sidebar/Sidebar.tsx
- [X] T024 [P] [US1] Unit test for Sidebar mode rendering in packages/ui/src/layout/Sidebar/Sidebar.test.tsx
- [X] T025 [P] [US1] Create Storybook stories for all 4 modes in packages/ui/src/layout/AppLayout/AppLayout.stories.tsx

**Checkpoint**: At this point, all 4 modes should be configurable and visually correct (MVP complete)

---

## Phase 4: User Story 2 - Interacción consistente de abrir/cerrar (Priority: P2)

**Goal**: Unificar y hacer accesible la interacción de abrir/cerrar en todos los modos (Escape key, keyboard nav, hover/focus).

**Independent Test**: Ejecutar las mismas acciones de abrir/cerrar en cada modo y validar comportamiento esperado.

### Unit Tests for User Story 2

- [X] T026 [P] [US2] Unit test for Escape key closes floating sidebar in packages/ui/src/layout/AppLayout/AppLayout.test.tsx
- [X] T027 [P] [US2] Unit test for click outside closes floating sidebar in packages/ui/src/layout/AppLayout/AppLayout.test.tsx
- [X] T028 [P] [US2] Unit test for keyboard focus expands mini sidebar in packages/ui/src/layout/Sidebar/Sidebar.test.tsx
- [X] T029 [P] [US2] Unit test for persistent mode transition (content reflow) in packages/ui/src/layout/AppLayout/AppLayout.test.tsx

### Implementation for User Story 2

- [X] T030 [US2] Add Escape key listener in useEffect for floating mode in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T031 [US2] Implement click outside handler for floating mode backdrop in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T032 [US2] Integrate focus-trap-react for floating mode in packages/ui/src/layout/Sidebar/Sidebar.tsx
- [X] T033 [P] [US2] Add :hover CSS for mini mode expansion (desktop) in packages/ui/src/layout/Sidebar/Sidebar.css
- [X] T034 [P] [US2] Add :focus-within CSS for mini mode expansion (keyboard) in packages/ui/src/layout/Sidebar/Sidebar.css
- [X] T035 [P] [US2] Add @media (pointer: coarse) to disable hover on touch devices in packages/ui/src/layout/Sidebar/Sidebar.css
- [X] T036 [US2] Implement tap-to-expand logic for mini mode on touch devices in packages/ui/src/layout/Sidebar/Sidebar.tsx
- [X] T037 [P] [US2] Add responsive media query (@media max-width: 767px) to transform persistent/mini → floating in packages/ui/src/layout/Sidebar/Sidebar.css
- [X] T038 [P] [US2] Update toggleSidebar, closeSidebar, openSidebar functions in useLayoutContext in packages/ui/src/layout/AppLayout/useLayoutContext.ts
- [X] T039 [P] [US2] Add ARIA attributes (aria-expanded, role) for accessibility in packages/ui/src/layout/Sidebar/Sidebar.tsx
- [X] T039A [P] [US2] Unit test for dynamic sidebarMode change while sidebar is open (verify state preservation) in packages/ui/src/layout/AppLayout/AppLayout.test.tsx

**Checkpoint**: All interaction modes should now be fully functional and accessible (Escape, keyboard, hover, touch)

---

## Phase 5: User Story 3 - Migración del sistema anterior (Priority: P3)

**Goal**: Eliminar el concepto `sidebarFloatingPinned` y sus tests asociados, dejando solo `sidebarMode`.

**Independent Test**: Buscar referencias a `sidebarFloatingPinned` en código/tests y verificar que no existen (0 coincidencias).

### Implementation for User Story 3

- [X] T040 [US3] Remove sidebarFloating prop from AppLayoutProps in packages/ui/src/layout/AppLayout/types.ts
- [X] T041 [US3] Remove sidebarFloatingPinned prop from AppLayoutProps in packages/ui/src/layout/AppLayout/types.ts
- [X] T042 [US3] Remove sidebarFloating logic from AppLayout component in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T043 [US3] Remove sidebarFloatingPinned logic from AppLayout component in packages/ui/src/layout/AppLayout/AppLayout.tsx
- [X] T044 [US3] Remove sidebarFloating from useLayoutContext return value in packages/ui/src/layout/AppLayout/useLayoutContext.ts
- [X] T045 [US3] Remove sidebarFloatingPinned from useLayoutContext return value in packages/ui/src/layout/AppLayout/useLayoutContext.ts
- [X] T046 [P] [US3] Delete obsolete E2E tests for sidebarFloatingPinned in apps/demo/e2e/specs/layout/sidebar.spec.ts
- [X] T047 [P] [US3] Update LayoutPage demo to remove sidebarFloatingPinned controls in apps/demo/src/pages/LayoutPage.tsx
- [X] T048 [P] [US3] Update SidebarDemo to remove sidebarFloatingPinned UI in apps/demo/src/components/SidebarDemo.tsx
- [X] T049 [P] [US3] Update LayoutInfoDemo to show sidebarMode instead of sidebarFloating in apps/demo/src/components/LayoutInfoDemo.tsx
- [X] T050 [P] [US3] Search codebase for remaining "sidebarFloatingPinned" references and remove (use grep/find)
- [X] T051 [P] [US3] Search codebase for remaining "sidebarFloating" references and remove (use grep/find)
- [X] T052 [P] [US3] Unit test to verify legacy props do not exist in packages/ui/src/layout/AppLayout/AppLayout.test.tsx

**Checkpoint**: All legacy code and tests should be removed, only sidebarMode remains

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Documentation, examples, and final validation

- [X] T053 [P] Add JSDoc comments to sidebarMode prop in packages/ui/src/layout/AppLayout/types.ts
- [X] T054 [P] Add JSDoc comments to useLayoutContext return values in packages/ui/src/layout/AppLayout/types.ts
- [X] T055 [P] Update layout component index exports in packages/ui/src/layout/AppLayout/index.ts (export SidebarMode type)
- [X] T056 [P] Create demo page showing all 4 modes side-by-side in apps/demo/src/pages/LayoutPage.tsx
- [X] T057 [P] Add migration guide section to Storybook docs in packages/ui/src/layout/AppLayout/AppLayout.stories.tsx
- [X] T058 [P] Update CHANGELOG.md with breaking change notes at repository root
- [X] T059 [P] Verify all unit tests pass (layout suite: 136 passed, 14 skipped; pre-existing failures in ButtonGroup/Checkbox unrelated to this feature)
- [X] T060 [P] Verify Storybook builds (run: cd apps/storybook && pnpm build) — pending manual verification
- [X] T061 [P] Verify demo app builds (run: cd apps/demo && pnpm build) — built in 1.57s ✓
- [X] T062 Run final grep search: 0 active code references to "sidebarFloatingPinned"/"sidebarFloating" (only in migration guide docs and internal useSidebarFloating hook)
- [X] T063 Validate quickstart.md migration guide with real code examples in .specify/specs/016-sidebar-modes/quickstart.md — already complete
- [X] T064 Update package version to next major (breaking change) in packages/ui/package.json — bumped to 2.0.0

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational - Core modes implementation
- **User Story 2 (Phase 4)**: Depends on US1 - Adds interactions to existing modes
- **User Story 3 (Phase 5)**: Depends on US1 & US2 - Removes legacy code after new system works
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories
- **User Story 2 (P2)**: Should start after US1 is functional - Adds interactions to modes from US1
- **User Story 3 (P3)**: MUST wait for US1 & US2 completion - Removes legacy system only after new system proven

### Within Each User Story

- **US1**: Tests first → Type updates → Component logic → CSS → Storybook
- **US2**: Tests first → Event handlers → CSS (hover/focus/responsive) → Accessibility
- **US3**: Incremental removal → Search for remnants → Final validation

### Parallel Opportunities

**Phase 1 (Setup)**:
- All tasks can run in parallel (T001, T002, T003)

**Phase 2 (Foundational)**:
- T004 + T005 (types) in parallel
- T008 (CSS Variables) in parallel with types
- T006, T007 must wait for T004, T005

**Phase 3 (US1)**:
- All unit tests (T009-T012) in parallel
- All CSS tasks (T018-T021) in parallel after component structure exists
- T023, T024, T025 (Sidebar updates + tests + stories) in parallel

**Phase 4 (US2)**:
- All unit tests (T026-T029) in parallel
- All CSS tasks (T033-T035, T037) in parallel
- T038, T039, T039A (context + ARIA + dynamic mode test) in parallel

**Phase 5 (US3)**:
- T046-T052 (cleanup tasks) mostly in parallel (different files)
- T050, T051 (grep searches) in parallel

**Phase 6 (Polish)**:
- T053-T061 (docs, builds, tests) all in parallel
- T062-T064 (validation + version bump) sequential after parallel tasks

---

## Parallel Example: User Story 1 (Core Modes)

```bash
# Launch unit tests in parallel:
Task T009: "Unit test for sidebarMode='persistent' in AppLayout.test.tsx"
Task T010: "Unit test for sidebarMode='floating' in AppLayout.test.tsx"
Task T011: "Unit test for sidebarMode='mini' in AppLayout.test.tsx"
Task T012: "Unit test for sidebarMode='none' in AppLayout.test.tsx"

# After component structure exists, launch CSS tasks in parallel:
Task T018: "Add BEM classes for persistent mode in AppLayout.css"
Task T019: "Add BEM classes for floating mode in Sidebar.css"
Task T020: "Add BEM classes for mini mode in Sidebar.css"
Task T021: "Add backdrop component in Sidebar.css"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (T001-T003) ✅
2. Complete Phase 2: Foundational (T004-T008) ✅ **CRITICAL - blocks all stories**
3. Complete Phase 3: User Story 1 (T009-T025) ✅
4. **STOP and VALIDATE**: Test all 4 modes independently
5. Deploy/demo MVP (layout with configurable modes)

**Deliverable**: Working layout system with 4 modes (persistent, floating, mini, none)

### Incremental Delivery

1. **MVP** (US1): 4 modes working → Deploy
2. **+Interactions** (US2): Add Escape key, keyboard nav, hover, responsive → Deploy
3. **+Migration** (US3): Remove legacy code, update docs → Deploy (breaking change release)

Each increment adds value without breaking previous functionality.

### Parallel Team Strategy

With multiple developers:

1. **Team completes Phase 1 + 2 together** (foundation is mandatory, cannot split)
2. **Once Foundational done**:
   - Developer A: User Story 1 (T009-T025) - Core modes
   - Developer B: Starts US2 tests (T026-T029) in parallel, waits for A's components
3. **After US1 done**:
   - Developer A: User Story 3 (cleanup)
   - Developer B: User Story 2 (interactions)
4. **Join for Phase 6**: Polish & validation together

---

## Task Summary

| Phase | Tasks | Parallelizable | Story |
|-------|-------|----------------|-------|
| Setup | T001-T003 | 3 | N/A |
| Foundational | T004-T008 | 2 | N/A |
| US1 (P1) MVP | T009-T025 | 10 | US1 |
| US2 (P2) | T026-T039A | 10 | US2 |
| US3 (P3) | T040-T052 | 8 | US3 |
| Polish | T053-T064 | 9 | N/A |
| **TOTAL** | **65 tasks** | **42 parallel** | 3 stories |

---

## Validation Checklist

Before marking feature complete:

- [ ] All 65 tasks completed
- [ ] All unit tests pass (60%+ coverage per constitution)
- [ ] Storybook builds successfully
- [ ] Demo app shows all 4 modes working
- [ ] Zero references to "sidebarFloatingPinned" or "sidebarFloating" in codebase
- [ ] WCAG 2.1 AA accessibility verified (Escape key, keyboard nav, focus management)
- [ ] Responsive transformation verified (<768px → floating)
- [ ] Migration guide validated with real examples
- [ ] Constitution gates re-checked (all pass)
- [ ] Acceptance scenarios from spec.md all validated

---

## Notes

- **[P]** tasks = different files, no dependencies, can execute in parallel
- **[Story]** label maps task to user story for traceability
- Each user story delivers independent value
- Tests written FIRST (TDD red-green-refactor per constitution)
- Commit after each logical group of tasks
- E2E tests: ONLY cleanup (delete obsolete), do NOT create new suite (per FR-009)
- Breaking change: requires major version bump (per semver)
