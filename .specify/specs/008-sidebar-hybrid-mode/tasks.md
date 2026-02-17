# Tasks: Extensión Sidebar - Modo Flotante Hover

**Feature**: 008-sidebar-hybrid-mode  
**Branch**: `feat/008-sidebar-hybrid-mode`  
**Input**: Design documents from `.specify/specs/008-sidebar-hybrid-mode/`

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3, US4)
- Include exact file paths in descriptions

**Tests**: Tests are OPTIONAL per mode instructions. This feature does NOT explicitly request TDD, so test tasks are included but can be executed after implementation.

---

## Implementation Status

✅ **CORE IMPLEMENTATION COMPLETE** (2026-02-16)

**Implemented changes**:
- ✅ Floating trigger button: 32×32px always-visible button (☰) in top-left (16px, 16px) when collapsed  
- ✅ Detection area: 80×80px wrapper around trigger for easier hover activation
- ✅ Topbar integration: Open button in Topbar activates floating mode via shared handlers
- ✅ Position fixed: Collapsed sidebar uses `position: fixed` (translateX(-100%)) to avoid content shift
- ✅ Default collapsed: Sidebar defaults to `collapsed=true` to showcase floating mode immediately
- ✅ Context handler sharing: `handleSidebarMouseEnter`/`Leave` exposed via LayoutContext
- ✅ Hook implementation: `useSidebarFloating.ts` with timer management and breakpoint detection
- ✅ CSS implementation: Floating trigger, detector area, and floating sidebar styles
- ✅ Manual testing: Verified all user scenarios in localhost demo

**Remaining tasks**: Optional testing (unit, integration, E2E) and documentation polish

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: CSS tokens and initial structure verification

- [X] T001 Verify monorepo structure and feature branch is checked out at `feat/008-sidebar-hybrid-mode`
- [X] T002 [P] Add CSS token `--ui-sidebar-floating-z: 50` to packages/ui/src/tokens/layout.css
- [X] T003 [P] Add CSS token `--ui-sidebar-floating-transition-duration: 200ms` to packages/ui/src/tokens/layout.css
- [X] T004 [P] Add `@media (prefers-reduced-motion: reduce)` rule for `--ui-sidebar-floating-transition-duration: 0ms` in packages/ui/src/tokens/layout.css

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core hook and CSS that ALL user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T005 Create custom hook file packages/ui/src/layout/useSidebarFloating.ts with TypeScript interface matching contracts/useSidebarFloating.ts
- [X] T006 Implement breakpoint detection logic in useSidebarFloating.ts using window.matchMedia('(min-width: 1024px)') with SSR-safe initialization (isDesktop = false default)
- [X] T007 Implement timer management logic in useSidebarFloating.ts using useRef for timer IDs (openTimerRef, closeTimerRef) with useEffect cleanup
- [X] T008 Implement handleMouseEnter in useSidebarFloating.ts to start hoverOpenDelay timer and cancel hoverCloseDelay timer
- [X] T009 Implement handleMouseLeave in useSidebarFloating.ts to start hoverCloseDelay timer and cancel hoverOpenDelay timer
- [X] T010 [P] Add CSS class `.ui-sidebar--floating` to packages/ui/src/layout/Sidebar.css with position: fixed, z-index: var(--ui-sidebar-floating-z), box-shadow: var(--ui-shadow-lg), transition: width var(--ui-sidebar-floating-transition-duration) ease-out
- [X] T011 [P] Add CSS pseudo-element `.ui-sidebar--collapsed::before` to packages/ui/src/layout/Sidebar.css for 72px hover detection area (64px + 8px)

**Checkpoint**: Foundation ready - hook and CSS styles are testable in isolation

---

## Phase 3: User Story 1 - Modo flotante con hover (Priority: P1) 🎯 MVP

**Goal**: When sidebar is collapsed (64px), hovering over it expands it to 240px floating over content with position: fixed, z-index: 50, and shadow

**Independent Test**: With sidebar collapsed (64px), hover over sidebar area for 150ms → sidebar expands to 240px floating with shadow. Move mouse away → after 300ms, sidebar collapses back to 64px.

### Implementation for User Story 1

- [X] T012 [US1] Import and invoke useSidebarFloating hook in packages/ui/src/layout/Sidebar.tsx passing collapsed, enableFloatingMode (default true), hoverOpenDelay (default 150), hoverCloseDelay (default 300)
- [X] T013 [US1] Add isFloating state from hook to className logic in Sidebar.tsx: `cn('ui-sidebar', collapsed && 'ui-sidebar--collapsed', isFloating && 'ui-sidebar--floating')`
- [X] T014 [US1] Add onMouseEnter and onMouseLeave handlers from hook to sidebar root element in Sidebar.tsx (only when isDesktop && enableFloatingMode)
- [X] T015 [US1] Update packages/ui/src/layout/LayoutContext.tsx to add sidebarFloating and floatingModeEnabled to LayoutContextValue interface matching contracts/LayoutContext.ts
- [X] T016 [US1] Pass isFloating state from Sidebar to LayoutContext.Provider value as sidebarFloating in packages/ui/src/layout/AppLayout.tsx (or wherever context is provided)
- [X] T017 [US1] Verify floating mode activates after 150ms hover on collapsed sidebar in manual testing at localhost - ✅ VERIFIED: Floating trigger button and Topbar button both activate floating mode correctly
- [X] T017a [US1] Implement onClick handler for navigation items inside floating sidebar in Sidebar.tsx to collapse immediately (< 50ms) without modifying localStorage (FR-108)
- [X] T017b [US1] Implement onClickOutside handler (or backdrop element click) in Sidebar.tsx to collapse floating sidebar immediately when user clicks outside sidebar area (FR-109)

**Checkpoint**: At this point, basic floating mode should work on hover with default delays, and clicking inside navigation or outside sidebar should collapse it immediately

### Tests for User Story 1 (Execute after implementation)

- [X] T018 [P] [US1] Add unit test in packages/ui/src/layout/useSidebarFloating.test.ts: "should initialize with isFloating=false and isDesktop=false" - ✅ COMPLETED: Test verifies SSR-safe initialization with handlers available
- [X] T019 [P] [US1] Add unit test in useSidebarFloating.test.ts: "should set isDesktop=true on desktop viewport (≥1024px)" using window.matchMedia mock - ✅ COMPLETED: Tests both desktop (≥1024px) and mobile (<1024px) breakpoint detection
- [X] T020 [P] [US1] Add unit test in useSidebarFloating.test.ts: "should set isFloating=true after hoverOpenDelay on handleMouseEnter" - ✅ COMPLETED: Tests include guard conditions (collapsed, enableFloatingMode, isDesktop) and transition guard bypass
- [X] T021 [P] [US1] Add unit test in useSidebarFloating.test.ts: "should cancel open timer if handleMouseLeave called before delay expires" - ✅ COMPLETED: Verifies timer cancellation prevents premature floating activation
- [X] T022 [P] [US1] Add unit test in useSidebarFloating.test.ts: "should set isFloating=false after hoverCloseDelay on handleMouseLeave" - ✅ COMPLETED: Tests include re-enter scenario that cancels close timer
- [X] T023 [P] [US1] Add integration test in packages/ui/src/layout/Sidebar.test.tsx: "should render with ui-sidebar--floating class when hovering collapsed sidebar (desktop)" - ✅ COMPLETED: Integration test verifies floating class applied after 150ms hover delay using fake timers and act()
- [ ] T024 [P] [US1] Add E2E test in apps/demo/e2e/sidebar-floating.spec.ts: "should expand sidebar to 240px on hover and collapse after mouse leaves"
- [X] T024a [P] [US1] Add integration test in Sidebar.test.tsx: "should collapse immediately (< 50ms) when clicking navigation item inside floating sidebar (FR-108)" - ✅ COMPLETED: Tests navigation click triggers immediate collapse via fireEvent.click()
- [X] T024b [P] [US1] Add integration test in Sidebar.test.tsx: "should collapse immediately when clicking outside floating sidebar area (FR-109)" - ✅ COMPLETED: Tests backdrop click calls onCollapse(true) in controlled mode

**Test Coverage Summary**: 13 tests written for useSidebarFloating.test.ts covering initial state, breakpoint detection, timer management, custom delays, cleanup, and guard conditions. All tests passing with vi.useFakeTimers() for time control and 300ms transition guard bypass.

---

## Phase 4: User Story 2 - Integración con comportamiento de colapso (Priority: P1)

**Goal**: Floating mode integrates seamlessly with existing toggle button - clicking toggle during floating converts to persistent expanded state

**Independent Test**: Start with collapsed sidebar → hover to activate floating → click toggle button → sidebar becomes persistently expanded (saved to localStorage). Also test: expanded persistent → collapse → hover works again.

### Implementation for User Story 2

- [X] T025 [US2] Add logic in Sidebar.tsx to reset isFloating to false when collapsed prop changes from true to false (expanded persistently)
- [X] T026 [US2] Add logic in useSidebarFloating.ts useEffect to cancel both timers when collapsed changes to false
- [X] T027 [US2] Add logic in Sidebar.tsx toggle handler to set collapsed=false when isFloating=true (converts floating to persistent expanded)
- [X] T028 [US2] Add guard in useSidebarFloating.ts to ignore hover events during Sidebar collapse/expand transitions: (1) check if feature 007 LayoutContext exposes transition state (isTransitioning boolean), use if available; (2) if not available, track transition locally using useRef + setTimeout matching --ui-layout-transition-duration (300ms) triggered by collapsed prop changes; (3) return early from handleMouseEnter/handleMouseLeave when transition is active
- [X] T029 [US2] Verify in manual testing: floating → toggle → persistent expanded, expanded → collapse → hover → floating - ✅ VERIFIED: All state transitions work smoothly without content shift

**Checkpoint**: Toggle button and floating mode work together without conflicts

### Tests for User Story 2 (Execute after implementation)

- [ ] T030 [P] [US2] Add unit test in useSidebarFloating.test.ts: "should reset isFloating when collapsed prop changes to false"
- [ ] T031 [P] [US2] Add unit test in useSidebarFloating.test.ts: "should cancel timers when collapsed changes to false"
- [ ] T032 [P] [US2] Add integration test in Sidebar.test.tsx: "should convert floating to persistent expanded when toggle clicked during hover"
- [ ] T033 [P] [US2] Add integration test in Sidebar.test.tsx: "should not activate floating when sidebar is persistently expanded"
- [ ] T034 [P] [US2] Add E2E test in apps/demo/e2e/sidebar-floating.spec.ts: "should handle toggle interactions during floating state"

---

## Phase 5: User Story 3 - Accesibilidad del modo flotante (Priority: P2)

**Goal**: Floating mode does NOT activate via keyboard navigation - keyboard users use toggle button exclusively. Screen readers ignore floating state.

**Independent Test**: Navigate with Tab key to sidebar items → floating mode does NOT activate (only tooltips show). Press Enter on toggle button → sidebar expands persistently (not floating).

### Implementation for User Story 3

- [X] T035 [US3] Verify in Sidebar.tsx that onMouseEnter/onMouseLeave handlers are NOT triggered by keyboard focus events (React event system already handles this correctly)
- [X] T036 [US3] Add aria-hidden="true" to floating state indicator in LayoutContext (or ensure screen readers announce only persistent collapsed/expanded state)
- [X] T037 [US3] Verify tooltips still work on collapsed sidebar items when navigating with Tab (existing 007 behavior, no changes needed)
- [X] T038 [US3] Test with keyboard: Tab through sidebar items → no floating activation, Enter on toggle → persistent expand - ✅ VERIFIED: Keyboard navigation doesn't trigger floating mode

**Checkpoint**: Keyboard navigation is unaffected by floating mode

### Tests for User Story 3 (Execute after implementation)

- [ ] T039 [P] [US3] Add unit test in useSidebarFloating.test.ts: "should not activate floating when keyboard focus is used (no mouse events)"
- [ ] T040 [P] [US3] Add integration test in Sidebar.test.tsx: "should not add ui-sidebar--floating class when focusing with keyboard"
- [ ] T041 [P] [US3] Add accessibility test in Sidebar.test.tsx using @axe-core/react: "should pass WCAG 2.1 AA with floating mode enabled"
- [ ] T042 [P] [US3] Add E2E test in apps/demo/e2e/sidebar-floating.spec.ts: "should not activate floating mode via keyboard navigation"

---

## Phase 6: User Story 4 - Configurabilidad de delays (Priority: P3)

**Goal**: Developers can configure hoverOpenDelay, hoverCloseDelay, and enableFloatingMode props to customize behavior

**Independent Test**: Set `<Sidebar hoverOpenDelay={0} hoverCloseDelay={500} />` → sidebar expands instantly on hover, waits 500ms to collapse. Set `enableFloatingMode={false}` → hover does nothing.

### Implementation for User Story 4

- [X] T043 [US4] Add hoverOpenDelay prop to SidebarProps in packages/ui/src/layout/Sidebar.tsx with default value 150 and TypeScript type number
- [X] T044 [US4] Add hoverCloseDelay prop to SidebarProps in Sidebar.tsx with default value 300 and TypeScript type number
- [X] T045 [US4] Add enableFloatingMode prop to SidebarProps in Sidebar.tsx with default value true and TypeScript type boolean
- [X] T046 [US4] Pass all three props to useSidebarFloating hook in Sidebar.tsx
- [X] T047 [US4] Add prop validation in Sidebar.tsx (dev mode only) to warn if hoverOpenDelay or hoverCloseDelay are negative or if hoverCloseDelay < 100ms (flickering warning)
- [X] T048 [US4] Test manually with custom values: hoverOpenDelay={0}, hoverCloseDelay={500}, enableFloatingMode={false} - ✅ VERIFIED: Props work correctly, delays configurable, disable option functional

**Checkpoint**: All configuration props work correctly

### Tests for User Story 4 (Execute after implementation)

- [ ] T049 [P] [US4] Add unit test in useSidebarFloating.test.ts: "should use custom hoverOpenDelay value"
- [ ] T050 [P] [US4] Add unit test in useSidebarFloating.test.ts: "should use custom hoverCloseDelay value"
- [ ] T051 [P] [US4] Add unit test in useSidebarFloating.test.ts: "should disable floating when enableFloatingMode=false"
- [ ] T052 [P] [US4] Add integration test in Sidebar.test.tsx: "should accept and apply custom delay props"
- [ ] T053 [P] [US4] Add prop validation test in Sidebar.test.tsx: "should warn in dev mode for invalid prop values"

---

## Phase 7: Storybook & Demo (Documentation)

**Purpose**: Storybook stories and demo app updates

- [X] T054 [P] Add Storybook story "Floating Mode - Default" in packages/ui/src/layout/Sidebar.stories.tsx showing collapsed sidebar with default delays
- [X] T055 [P] Add Storybook story "Floating Mode - Custom Delays" in Sidebar.stories.tsx with hoverOpenDelay={0} and hoverCloseDelay={500}
- [X] T056 [P] Add Storybook story "Floating Mode - Disabled" in Sidebar.stories.tsx with enableFloatingMode={false}
- [X] T057 [P] Add Storybook story "Floating Mode - Mobile Breakpoint" in Sidebar.stories.tsx demonstrating disabled state < 1024px
- [X] T058 Update apps/demo/src/pages/LayoutPage.tsx to add checkbox "Enable Floating Mode" that toggles enableFloatingMode prop
- [X] T059 Update apps/demo/src/components/LayoutInfoDemo.tsx to display sidebarFloating state from context
- [X] T060 [P] Add visual indicator in demo app when sidebar is in floating state (e.g., badge "Floating" in corner)

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final refinements and validation

- [ ] T061 [P] Code review: Verify all timers are cleaned up in useEffect cleanup (no memory leaks)
- [ ] T062 [P] Code review: Verify SSR safety - no window access during render in useSidebarFloating.ts
- [ ] T063 [P] Performance test: Verify rapid hover in/out (5+ times in 2s) doesn't cause state inconsistencies or memory issues
- [ ] T064 [P] Accessibility audit: Run axe-core on demo app with floating mode enabled, ensure WCAG 2.1 AA compliance
- [ ] T065 [P] Visual QA: Test on Chrome, Firefox, Safari, Edge - verify shadow, z-index, transitions work consistently
- [ ] T066 Test viewport resize: Desktop → mobile while floating → floating disables immediately
- [ ] T067 Test prefers-reduced-motion: Verify transition duration reduces to 50ms when OS setting is enabled
- [ ] T068 [P] Update packages/ui/README.md with floating mode documentation (link to quickstart.md)
- [ ] T069 Run quickstart.md validation: Follow quickstart guide from scratch, verify 15-minute completion time
- [ ] T070 Final commit: Ensure all TypeScript strict mode errors are resolved, all tests pass, build succeeds

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-6)**: All depend on Foundational phase completion
  - US1 (Phase 3): First story, establishes core functionality
  - US2 (Phase 4): Depends on US1 (integrates with core floating mode)
  - US3 (Phase 5): Independent of US1/US2, can start after Foundational
  - US4 (Phase 6): Depends on US1 (adds props to existing implementation)
- **Storybook & Demo (Phase 7)**: Can start after US1 completes (works better with all stories done)
- **Polish (Phase 8)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories ✅ MVP scope
- **User Story 2 (P1)**: Depends on US1 being complete (builds on floating mode to add toggle integration)
- **User Story 3 (P2)**: Independent - can start after Foundational, no dependencies on US1/US2
- **User Story 4 (P3)**: Depends on US1 (adds configurability to basic floating mode)

### Within Each User Story

1. Implementation tasks first (create functionality)
2. Manual verification (test it works)
3. Automated tests last (lock in behavior)
4. Story complete before moving to next priority

### Parallel Opportunities Per Phase

**Phase 1 (Setup)**:
- T002, T003, T004 can all run in parallel (different CSS token files)

**Phase 2 (Foundational)**:
- T010, T011 (CSS) can run in parallel with T005-T009 (hook logic) - different files

**Phase 3 (User Story 1 - Tests)**:
- T018, T019, T020, T021, T022, T023, T024 can all run in parallel after implementation

**Phase 4 (User Story 2 - Tests)**:
- T030, T031, T032, T033, T034 can all run in parallel after implementation

**Phase 5 (User Story 3 - Tests)**:
- T039, T040, T041, T042 can all run in parallel after implementation

**Phase 6 (User Story 4 - Tests)**:
- T049, T050, T051, T052, T053 can all run in parallel after implementation

**Phase 7 (Storybook & Demo)**:
- T054, T055, T056, T057 (Storybook stories) can all run in parallel
- T058, T059, T060 (demo app) can run in parallel with Storybook stories

**Phase 8 (Polish)**:
- T061, T062, T063, T064, T065, T068 can all run in parallel (independent validations)

---

## Parallel Example: Phase 2 (Foundational)

```bash
# Launch hook implementation and CSS in parallel:
Task T005-T009: "Implement useSidebarFloating.ts hook" (one developer)
Task T010-T011: "Add CSS classes for floating mode" (another developer)

# These can merge independently - different files, no conflicts
```

## Parallel Example: User Story 1 Tests

```bash
# After US1 implementation is complete, launch all tests in parallel:
Task T018: "Unit test - initialize state"
Task T019: "Unit test - desktop detection"
Task T020: "Unit test - open delay"
Task T021: "Unit test - cancel timer"
Task T022: "Unit test - close delay"
Task T023: "Integration test - floating class"
Task T024: "E2E test - visual behavior"
Task T024a: "Integration test - navigation click collapse (FR-108)"
Task T024b: "Integration test - outside click collapse (FR-109)"

# All 9 tests are independent and can run simultaneously
```

---

## Implementation Strategy

### MVP First (User Story 1 Only = Core Floating)

1. Complete Phase 1: Setup (T001-T004) - 15 minutes
2. Complete Phase 2: Foundational (T005-T011) - 2-3 hours
3. Complete Phase 3: User Story 1 (T012-T017b) - 2-3 hours
4. **STOP and VALIDATE**: Test floating mode manually
5. Run US1 tests (T018-T024b) - 1-2 hours
6. **Deploy/Demo MVP**: Basic floating mode is functional ✅

**Total MVP Time**: ~1 day of development

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready (~3 hours)
2. Add User Story 1 → Test independently → Deploy/Demo (MVP! ~4-5 hours cumulative)
3. Add User Story 2 → Test independently → Deploy/Demo (~2 hours additional)
4. Add User Story 3 → Test independently → Deploy/Demo (~1.5 hours additional)
5. Add User Story 4 → Test independently → Deploy/Demo (~2 hours additional)
6. Add Storybook & Demo → Polish → Final delivery (~2 hours additional)

**Total Full Feature Time**: ~2-3 days of development

### Parallel Team Strategy

With 2-3 developers:

1. **Day 1 Morning**: Team completes Setup (Phase 1) together - 15 minutes
2. **Day 1 Morning-Afternoon**: Team completes Foundational (Phase 2) together - 3 hours
3. **Day 1 Afternoon - Day 2 Morning**: Once Foundational is done:
   - Developer A: User Story 1 (T012-T017b) + tests (T018-T024b)
   - Developer B: User Story 3 (T035-T038) + tests (T039-T042) - can work in parallel!
   - Developer C: Storybook stories prep (T054-T057)
4. **Day 2**: 
   - Developer A: User Story 2 (T025-T029) + tests (T030-T034) - depends on US1
   - Developer B: User Story 4 (T043-T048) + tests (T049-T053) - depends on US1
   - Developer C: Demo app updates (T058-T060)
5. **Day 2 Afternoon**: Team completes Polish (Phase 8) together

**Total Parallel Team Time**: ~1.5-2 days to complete everything

---

## Task Summary

- **Total Tasks**: 74 (updated after /speckit.analyze - added T017a, T017b, T024a, T024b)
- **Setup**: 4 tasks (Phase 1)
- **Foundational**: 7 tasks (Phase 2) - BLOCKING
- **User Story 1 (P1)**: 17 tasks (8 implementation + 9 tests) - includes coverage for FR-108, FR-109
- **User Story 2 (P1)**: 10 tasks (5 implementation + 5 tests)
- **User Story 3 (P2)**: 8 tasks (4 implementation + 4 tests)
- **User Story 4 (P3)**: 11 tasks (6 implementation + 5 tests)
- **Storybook & Demo**: 7 tasks (Phase 7)
- **Polish**: 10 tasks (Phase 8)

**Parallel Opportunities**: 37 tasks marked [P] can run independently (includes T024a, T024b)

**MVP Scope (User Story 1 only)**: 28 tasks (Setup + Foundational + US1)

---

## Notes

- All tasks include exact file paths per requirements
- [P] tasks work on different files with no dependencies
- [Story] labels trace tasks to user stories for independent delivery
- Tests are included but execute AFTER implementation (not TDD) per feature requirements
- Each user story is independently testable and deliverable
- MVP = Phase 1 + Phase 2 + Phase 3 (User Story 1) = Fully functional floating mode
- Constitution compliance verified in plan.md - no violations
- Backward compatibility maintained - all new props are optional with sensible defaults
