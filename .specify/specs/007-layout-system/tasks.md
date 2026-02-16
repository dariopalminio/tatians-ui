# Tasks: Layout System (LayoutSystem)

**Feature**: 007-layout-system  
**Branch**: `007-layout-system`  
**Input**: Design documents from `.specify/specs/007-layout-system/`  
**Prerequisites**: ✅ plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Included (required by Constitution: minimum 80% coverage)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

**Note**: Tooltip component (FR-019) postponed to v1.1 (requires separate 008-tooltip-component spec). v1.0 uses aria-label for collapsed sidebar items.

## Format: `- [ ] [ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and CSS tokens foundation

- [X] T001 [P] Install focus-trap-react dependency (~2.13.0) in packages/ui/package.json
- [X] T002 [P] Create tokens/layout.css with CSS variables (sidebar widths, heights, z-index, transitions)
- [X] T003 Add @import './tokens/layout.css' to packages/ui/src/styles.css

**Checkpoint**: Foundation tokens ready for component consumption

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before user story implementation

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 [P] Create packages/ui/src/components/AppLayout/ directory structure
- [X] T005 [P] Create LayoutContext.tsx with context definition and provider skeleton in packages/ui/src/components/AppLayout/
- [X] T006 [P] Create useLayoutContext.ts hook with error handling in packages/ui/src/components/AppLayout/
- [X] T007 [P] Create useBreakpoint.ts hook with matchMedia API in packages/ui/src/components/AppLayout/
- [X] T008 Update packages/ui/src/index.ts to export layout components (placeholder exports for now)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Estructura Básica de Layout (Priority: P1) 🎯 MVP

**Goal**: Implement AppLayout root container and Content main area - the minimal viable layout structure

**Independent Test**: Render `<AppLayout><Content>Hello World</Content></AppLayout>` and verify content displays with proper spacing

### Tests for User Story 1

> **NOTE: Write these tests FIRST (TDD), ensure they FAIL, then implement**

- [X] T009 [P] [US1] Create AppLayout.test.tsx with basic rendering tests in packages/ui/src/components/AppLayout/
- [X] T010 [P] [US1] Create Content.test.tsx with padding and flex-grow tests in packages/ui/src/components/Content/

### Implementation for User Story 1

- [X] T011 [P] [US1] Create Content/Content.tsx component with padding prop support in packages/ui/src/components/Content/
- [X] T012 [P] [US1] Create Content/Content.css with flex-grow and scroll styles in packages/ui/src/components/Content/
- [X] T013 [P] [US1] Create Content/index.ts with "use client" directive and exports in packages/ui/src/components/Content/
- [X] T014 [US1] Implement AppLayout/AppLayout.tsx with context provider, hasSider prop, flexbox layout in packages/ui/src/components/AppLayout/
- [X] T015 [US1] Create AppLayout/AppLayout.css with flex column/row, responsive classes in packages/ui/src/components/AppLayout/
- [X] T016 [US1] Create AppLayout/index.ts with "use client" directive and exports in packages/ui/src/components/AppLayout/
- [X] T017 [US1] Implement LayoutContext provider logic with useMemo and useCallback in AppLayout.tsx
- [X] T018 [US1] Wire up useBreakpoint hook into AppLayout context provider
- [X] T019 [P] [US1] Create AppLayout.stories.tsx with basic layout examples in packages/ui/src/components/AppLayout/
- [X] T020 [P] [US1] Create Content.stories.tsx with padding variants in packages/ui/src/components/Content/
- [X] T021 [US1] Update packages/ui/src/index.ts to export AppLayout, Content, useLayoutContext, LayoutContextValue type

**Checkpoint**: At this point, basic AppLayout + Content structure should work independently with full tests passing

---

## Phase 4: User Story 2 - Sistema de Temas y Tokens CSS (Priority: P1)

**Goal**: Ensure all layout components use CSS variables and integrate with existing ThemeProvider for light/dark mode

**Independent Test**: Render layout components, inspect computed styles to confirm all use `--ui-*` variables; toggle theme and verify colors update

### Tests for User Story 2

- [ ] T022 [P] [US2] Create theme integration tests in AppLayout.test.tsx verifying CSS variable usage
- [ ] T023 [P] [US2] Add theme toggle test in Content.test.tsx (render with ThemeProvider, toggle theme, check colors)

### Implementation for User Story 2

- [ ] T024 [P] [US2] Review and ensure tokens/layout.css uses semantic tokens for colors (--ui-bg-surface, --ui-border-default, etc.)
- [ ] T025 [P] [US2] Update AppLayout.css to use CSS variables for all colors, no hardcoded values
- [ ] T026 [P] [US2] Update Content.css to use CSS variables for background, padding tokens
- [X] T027 [P] [US2] Add light/dark theme examples to AppLayout.stories.tsx showing theme switching
- [ ] T028 [US2] Validate all layout classes follow BEM convention (.ui-app-layout, .ui-content, etc.)

**Checkpoint**: Layout components respond to theme changes automatically via CSS variables

---

## Phase 5: User Story 6 - Integración y Contexto Compartido (Priority: P2)

**Goal**: Complete LayoutContext implementation so components can coordinate state

**Independent Test**: Create custom component using `useLayoutContext()`, verify it receives `siderCollapsed`, `hasSider`, `breakpoint` values and updates when context changes

**Note**: Implementing US6 before US3 because Sidebar (US3) depends on context being fully functional

### Tests for User Story 6

- [X] T029 [P] [US6] Create useLayoutContext.test.ts with context consumer tests and error handling (outside AppLayout)
- [X] T030 [P] [US6] Create useBreakpoint.test.ts with breakpoint detection tests (mock matchMedia API)

### Implementation for User Story 6

- [ ] T031 [P] [US6] Complete LayoutContext.tsx implementation with full context value structure
- [ ] T032 [P] [US6] Ensure useLayoutContext hook throws descriptive error when used outside AppLayout
- [ ] T033 [P] [US6] Add JSDoc documentation to useLayoutContext hook and LayoutContextValue interface
- [ ] T034 [P] [US6] Test context updates propagate to consuming components (integration test in AppLayout.test.tsx)
- [X] T035 [US6] Add context usage example to AppLayout.stories.tsx (custom component consuming context)

**Checkpoint**: LayoutContext fully functional and tested, ready for Sidebar consumption

---

## Phase 6: User Story 3 - Sidebar Colapsable con Contexto (Priority: P2)

**Goal**: Implement collapsible sidebar with desktop collapse and mobile drawer modes

**Independent Test**: Render `<AppLayout hasSider><Sidebar collapsible /><Content /></AppLayout>`, verify sidebar toggles between 240px and 64px on click, in mobile shows drawer with backdrop

### Tests for User Story 3

- [X] T036 [P] [US3] Create Sidebar.test.tsx with collapse/expand interaction tests (RTL userEvent)
- [X] T037 [P] [US3] Add mobile drawer tests (open, close on backdrop click, close on Escape key)
- [X] T038 [P] [US3] Add controlled mode tests (collapsed + onCollapse props)
- [X] T039 [P] [US3] Add accessibility tests (ARIA roles, keyboard navigation, focus trap) using axe-core

### Implementation for User Story 3

- [ ] T040 [P] [US3] Create Sidebar/types.ts with SidebarProps interface from contracts/
- [ ] T041 [P] [US3] Create Sidebar/Sidebar.css with collapse animation, drawer styles, backdrop in packages/ui/src/components/Sidebar/
- [ ] T042 [US3] Implement Sidebar/Sidebar.tsx desktop version (collapsible, controlled/uncontrolled) in packages/ui/src/components/Sidebar/
- [ ] T043 [US3] Add mobile drawer logic to Sidebar.tsx (detect breakpoint from context, render drawer sliding from left with transform: translateX(-100%) → translateX(0))
- [ ] T044 [US3] Integrate FocusTrap from focus-trap-react for mobile drawer in Sidebar.tsx
- [ ] T045 [US3] Add backdrop element rendering and click handler in Sidebar.tsx
- [ ] T046 [US3] Add Escape key handler to close mobile drawer in Sidebar.tsx
- [ ] T047 [US3] Wire up Sidebar to LayoutContext (setSiderCollapsed on toggle)
- [ ] T048 [P] [US3] Create Sidebar/index.ts with "use client" directive and exports
- [X] T049 [P] [US3] Create Sidebar.stories.tsx with variants (collapsible, collapsed, mobile drawer) in packages/ui/src/components/Sidebar/
- [ ] T050 [US3] Update packages/ui/src/index.ts to export Sidebar and SidebarProps type
- [ ] T051 [US3] Add controlled component validation: if collapsed prop provided without onCollapse, emit console.warn in development mode

**Checkpoint**: Sidebar fully functional in desktop (collapse) and mobile (drawer) modes with accessibility

---

## Phase 7: User Story 4 - Topbar Sticky (Priority: P2)

**Goal**: Implement sticky topbar with hamburger menu button for mobile

**Independent Test**: Render `<AppLayout><Topbar sticky><Logo /></Topbar><Content /></AppLayout>`, verify topbar stays visible on scroll (position: sticky), in mobile with sidebar shows hamburger button

### Tests for User Story 4

- [X] T052 [P] [US4] Create Topbar.test.tsx with sticky positioning tests
- [X] T053 [P] [US4] Add hamburger button tests (only visible in mobile with hasSider=true)
- [X] T054 [P] [US4] Add custom height prop test

### Implementation for User Story 4

- [ ] T055 [P] [US4] Create Topbar/Topbar.tsx with sticky prop, height prop, flexbox layout in packages/ui/src/components/Topbar/
- [ ] T056 [P] [US4] Create Topbar/Topbar.css with sticky positioning (z-index: 100), height variables
- [ ] T057 [US4] Add hamburger button rendering logic (check context breakpoint === 'mobile' && hasSider)
- [ ] T058 [US4] Connect hamburger button to context setSiderCollapsed (toggle mobile drawer) in Topbar.tsx
- [ ] T059 [US4] Import and integrate MenuBarIcon component from packages/ui for hamburger button in Topbar.tsx
- [ ] T060 [P] [US4] Create Topbar/index.ts with "use client" directive and exports
- [X] T061 [P] [US4] Create Topbar.stories.tsx with sticky/non-sticky, custom height variants in packages/ui/src/components/Topbar/
- [ ] T062 [US4] Update packages/ui/src/index.ts to export Topbar and TopbarProps type

**Checkpoint**: Topbar works with sticky behavior and mobile responsiveness

---

## Phase 8: User Story 5 - Footer (Priority: P3)

**Goal**: Implement simple footer component with fixed height

**Independent Test**: Render `<AppLayout><Content /><Footer>© 2026</Footer></AppLayout>`, verify footer displays at bottom with correct height

### Tests for User Story 5

- [X] T063 [P] [US5] Create Footer.test.tsx with rendering and height prop tests

### Implementation for User Story 5

- [ ] T064 [P] [US5] Create Footer/Footer.tsx with height prop, children rendering in packages/ui/src/components/Footer/
- [ ] T065 [P] [US5] Create Footer/Footer.css with fixed height, centered text, semantic footer element
- [ ] T066 [P] [US5] Create Footer/index.ts with "use client" directive and exports
- [X] T067 [P] [US5] Create Footer.stories.tsx with default and custom height examples
- [ ] T068 [US5] Update packages/ui/src/index.ts to export Footer and FooterProps type

**Checkpoint**: Footer component complete

---

## Phase 9: User Story 7 - Anidamiento de Layouts (Priority: P2)

**Goal**: Ensure AppLayout components can be nested with independent contexts

**Independent Test**: Render nested `<AppLayout hasSider><Sidebar /><AppLayout><Topbar /><Content /></AppLayout></AppLayout>`, verify each level maintains its own context

### Tests for User Story 7

- [ ] T069 [US7] Add nested layout tests to AppLayout.test.tsx (verify independent contexts, no interference)
- [ ] T070 [US7] Add nested sidebar test (outer sidebar doesn't affect inner sidebar state)

### Implementation for User Story 7

- [ ] T071 [US7] Review AppLayout.tsx context isolation (ensure each AppLayout creates new context instance)
- [X] T072 [US7] Add nested layout example to AppLayout.stories.tsx showing multi-level structure
- [ ] T073 [US7] Document nested layout pattern in quickstart.md (validation task)

**Checkpoint**: Nested layouts work correctly with isolated contexts

---

## Phase 10: User Story 8 - Responsive y Adaptación Móvil (Priority: P2)

**Goal**: Validate full responsive behavior across all breakpoints with smooth transitions

**Independent Test**: Render full layout, resize window from desktop to mobile, verify sidebar becomes drawer, hamburger appears, no layout breaks

### Tests for User Story 8

- [ ] T074 [P] [US8] Create layout.spec.ts E2E test in apps/demo/e2e/ with Playwright
- [ ] T075 [P] [US8] Add responsive transition test (desktop ↔ mobile) in layout.spec.ts
- [ ] T076 [P] [US8] Add mobile drawer interaction test (open via hamburger, close via backdrop) in layout.spec.ts
- [ ] T077 [P] [US8] Add keyboard navigation E2E test (Tab, Escape) in layout.spec.ts

### Implementation for User Story 8

- [ ] T078 [US8] Review useBreakpoint.ts for debouncing/throttling (avoid excessive re-renders)
- [ ] T079 [US8] Add prefers-reduced-motion support to all CSS animations in layout components
- [ ] T080 [US8] Test responsive breakpoint transitions in all component .test.tsx files (mock window.matchMedia)
- [ ] T081 [US8] Validate mobile drawer animations (300ms, 60 FPS) - add will-change: transform

**Checkpoint**: Full responsive behavior validated across all devices and breakpoints

---

## Phase 11: Demo App Integration

**Purpose**: Showcase layout system in working demo application

- [X] T082 [P] Create apps/demo/src/components/LayoutDemo.tsx full layout example with navigation items
- [X] T083 Update apps/demo/src/App.tsx to use AppLayout structure with sidebar, topbar, footer
- [X] T084 [P] Add theme toggle to demo app topbar for showcasing light/dark mode
- [X] T085 [P] Add responsive viewport test link in demo app (instructions to resize)
- [X] T086 Ensure demo app has realistic navigation content (at least 10 nav items for scrolling)

**Checkpoint**: Demo app showcases all layout features

---

## Phase 12: Storybook Documentation

**Purpose**: Complete Storybook stories for all components

- [X] T087 [P] Review and enhance AppLayout.stories.tsx (add all variants, controls, documentation)
- [X] T088 [P] Review and enhance Sidebar.stories.tsx (all props, mobile examples, interactions)
- [X] T089 [P] Review and enhance Topbar.stories.tsx (sticky demo, hamburger example)
- [X] T090 [P] Review and enhance Content.stories.tsx (padding scale examples, scroll demo)
- [X] T091 [P] Review and enhance Footer.stories.tsx (custom content examples)
- [X] T092 Add layout system overview story (composition examples, best practices)

**Checkpoint**: Storybook documentation complete

---

## Phase 13: Polish & Cross-Cutting Concerns

**Purpose**: Final validation, documentation, and quality checks

- [ ] T093 [P] Run full test suite (pnpm test) and verify 80%+ coverage for layout components
- [ ] T094 [P] Run E2E tests (pnpm test:e2e) and verify all scenarios pass
- [ ] T095 [P] Run accessibility audit with axe-core on demo app, fix any violations
- [ ] T096 [P] Validate keyboard navigation across all layout components (manual testing checklist)
- [ ] T097 [P] Test screen reader announcements (sidebar collapse, drawer open/close)
- [ ] T098 Validate bundle size of layout system (should be <8KB gzipped)
- [ ] T099 [P] Review and update README.md with layout system examples
- [ ] T100 [P] Update CHANGELOG.md with new layout system feature (follow Keep a Changelog format)
- [ ] T101 Run quickstart.md validation (manually follow guide, verify all examples work)
- [ ] T102 Verify all components exported from packages/ui/src/index.ts
- [ ] T103 [P] Code review checklist: TypeScript strict mode, no `any`, BEM naming, ESLint passing
- [ ] T104 Confirm Definition of Done checklist completion (see Constitution)

**Checkpoint**: Feature ready for release

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup (Phase 1)
- **User Story 1 (Phase 3 - P1)**: Depends on Foundational (Phase 2) ✅ MVP Core
- **User Story 2 (Phase 4 - P1)**: Depends on Foundational (Phase 2), can run parallel with US1 if careful
- **User Story 6 (Phase 5 - P2)**: Depends on US1 (AppLayout must exist), independent otherwise
- **User Story 3 (Phase 6 - P2)**: Depends on US6 (needs LayoutContext), depends on US1 (needs AppLayout)
- **User Story 4 (Phase 7 - P2)**: Depends on US6 (needs context for hamburger), can run parallel with US3
- **User Story 5 (Phase 8 - P3)**: Depends on US1 (needs AppLayout), fully independent otherwise
- **User Story 7 (Phase 9 - P2)**: Depends on US1, US3, US4 (tests nested layouts with all components)
- **User Story 8 (Phase 10 - P2)**: Depends on US3, US4 (tests responsive behavior of sidebar/topbar)
- **Demo Integration (Phase 11)**: Depends on US1-US5 complete
- **Storybook (Phase 12)**: Can run parallel with any phase (iterative documentation)
- **Polish (Phase 13)**: Depends on all features complete

### Critical Path for MVP (P1 Stories Only)

```
Phase 1 (Setup)
  ↓
Phase 2 (Foundational) ← BLOCKING
  ↓
Phase 3 (US1: AppLayout + Content) ← MVP Core
  ↓
Phase 4 (US2: Tokens Integration) ← MVP Complete
  ↓
Validate US1 + US2 working independently
  ↓
Deploy MVP or continue to P2 features
```

### Full Feature Path (All Stories)

```
Phases 1-2 (Setup + Foundation)
  ↓
Phase 3 (US1: AppLayout + Content) ← P1
  ↓
Phase 4 (US2: Tokens) ← P1
  ↓
Phase 5 (US6: Context) ← P2 (blocks Sidebar)
  ↓
Phase 6 (US3: Sidebar) ← P2 (depends on US6)
  ↓
Phase 7 (US4: Topbar) ← P2 (parallel with US3 possible)
  ↓
Phase 8 (US5: Footer) ← P3 (parallel with US3/US4)
  ↓
Phase 9 (US7: Nested Layouts) ← P2 (needs all components)
  ↓
Phase 10 (US8: Responsive) ← P2 (final integration)
  ↓
Phases 11-13 (Demo + Docs + Polish)
```

### Parallel Opportunities Within Phases

**Phase 1 (Setup)**: All 3 tasks can run in parallel (T001, T002, T003)

**Phase 2 (Foundational)**: T004-T007 can run in parallel (different files)

**Phase 3 (US1)**:
- Tests: T009, T010 parallel
- Content component: T011, T012, T013 parallel (before T014)
- Stories: T019, T020 parallel

**Phase 4 (US2)**: T022, T023 parallel (test files); T024-T026 parallel (CSS updates)

**Phase 5 (US6)**: T029, T030 parallel (tests); T031-T033 parallel (implementation)

**Phase 6 (US3)**:
- Tests: T036-T039 all parallel
- Implementation: T040, T041 parallel; T048, T049 parallel

**Phase 7 (US4)**:
- Tests: T052-T054 all parallel
- Implementation: T055, T056 parallel; T060, T061 parallel

**Phase 8 (US5)**: All tasks can run in parallel (simple component)

**Phase 10 (US8)**: T074-T077 E2E tests can run in parallel

**Phase 11 (Demo)**: T082, T084, T085, T086 can run in parallel

**Phase 12 (Storybook)**: T087-T091 all parallel

**Phase 13 (Polish)**: T093-T095, T096-T097, T099-T100, T103 can run in parallel

---

## Implementation Strategy

### Option 1: MVP First (Recommended for Solo Developer)

**Week 1**: MVP Core
1. Complete Phase 1: Setup (1 day)
2. Complete Phase 2: Foundational (1 day)
3. Complete Phase 3: User Story 1 (AppLayout + Content) (2 days)
4. Complete Phase 4: User Story 2 (Tokens) (1 day)
5. **STOP and VALIDATE**: Test US1 + US2 independently, demo to stakeholders

**Week 2**: Add Navigation
6. Complete Phase 5: User Story 6 (Context) (1 day)
7. Complete Phase 6: User Story 3 (Sidebar) (3 days - most complex)
8. **VALIDATE**: Test sidebar in isolation

**Week 3**: Complete Layout
9. Complete Phase 7: User Story 4 (Topbar) (2 days)
10. Complete Phase 8: User Story 5 (Footer) (1 day)
11. Complete Phase 9: User Story 7 (Nested layouts) (1 day)
12. Complete Phase 10: User Story 8 (Responsive) (1 day)

**Week 4**: Polish & Ship
13. Complete Phase 11: Demo Integration (1 day)
14. Complete Phase 12: Storybook (1 day)
15. Complete Phase 13: Polish (2 days)
16. **RELEASE** 🚀

### Option 2: Parallel Team Strategy (3 Developers)

**Sprint 1 (2 weeks)**: Foundation + P1 Stories
- All devs: Phases 1-2 together (2 days)
- Dev A: User Story 1 (AppLayout + Content) (3 days)
- Dev B: User Story 2 (Tokens) + User Story 6 (Context) (3 days)
- Dev C: Setup tests infrastructure, prepare test templates (3 days)
- Integration: Merge US1 + US2 (2 days)
- **Demo MVP at sprint end**

**Sprint 2 (2 weeks)**: P2 Stories
- Dev A: User Story 3 (Sidebar) (5 days - most complex)
- Dev B: User Story 4 (Topbar) (3 days) → User Story 5 (Footer) (2 days)
- Dev C: User Story 7 (Nested) + User Story 8 (Responsive) (5 days)
- Integration: Full layout testing (2 days)

**Sprint 3 (1 week)**: Polish & Ship
- Dev A: E2E tests + Demo app
- Dev B: Storybook documentation
- Dev C: Accessibility audit + bundle optimization
- **RELEASE** 🚀

### Option 3: Incremental Delivery (Agile Sprints)

**Sprint 1**: MVP (US1 + US2) → Deploy basic layout
**Sprint 2**: Add Sidebar (US6 + US3) → Deploy with navigation
**Sprint 3**: Add Header/Footer (US4 + US5) → Deploy complete structure
**Sprint 4**: Advanced features (US7 + US8) → Deploy responsive + nested
**Sprint 5**: Polish → Production release

Each sprint delivers working, tested, deployable increment.

---

## Validation Checkpoints

### After Phase 3 (US1 Complete)
- [ ] Can render `<AppLayout><Content>Hello</Content></AppLayout>`
- [ ] Content area grows to fill space (flex-grow works)
- [ ] Test coverage >80% for AppLayout and Content
- [ ] Storybook stories render correctly

### After Phase 4 (US2 Complete)
- [ ] All layout classes use CSS variables (no hardcoded colors/sizes)
- [ ] Theme toggle works (light ↔ dark)
- [ ] Tokens documented in Storybook

### After Phase 6 (US3 Complete)
- [ ] Sidebar collapses/expands on desktop (240px ↔ 64px)
- [ ] Mobile drawer opens/closes with animations
- [ ] Focus trap works in drawer
- [ ] Keyboard navigation (Tab, Escape) works
- [ ] ARIA roles and labels present

### After Phase 7 (US4 Complete)
- [ ] Topbar stays sticky on scroll
- [ ] Hamburger button appears in mobile
- [ ] Hamburger toggles drawer correctly

### After Phase 8 (US5 Complete)
- [ ] Footer displays at bottom
- [ ] Footer doesn't overlap content

### After Phase 10 (US8 Complete)
- [ ] Resize desktop ↔ mobile: smooth transitions
- [ ] No layout breaks at breakpoints (768px, 1024px)
- [ ] Animations run at 60 FPS
- [ ] Mobile interactions feel native

### Before Release (Phase 13 Complete)
- [ ] All 104 tasks checked off
- [ ] Test coverage ≥80%
- [ ] Bundle size <8KB gzipped
- [ ] WCAG 2.1 AA compliance verified
- [ ] Demo app works perfectly
- [ ] Storybook fully documented
- [ ] All Constitution DoD items checked

---

## Notes

- **[P] tasks**: Different files, no dependencies, can parallelize
- **[Story] labels**: Map to user stories in spec.md for traceability
- **Test-first**: Write tests, watch them fail, then implement
- **Independent stories**: Each should work standalone without others
- **Commit often**: After each task or logical group
- **Stop at checkpoints**: Validate story independently before continuing
- **Constitution compliance**: All tasks follow TypeScript strict, accessibility, zero-runtime CSS rules

---

**Total Tasks**: 104  
**Estimated Duration (solo)**: 3-4 weeks  
**Estimated Duration (team of 3)**: 2-3 weeks  
**MVP Scope (US1 + US2)**: 28 tasks (~1 week solo)  
**Parallel Opportunities**: ~40% of tasks can parallelize with proper staffing

**Ready to implement!** 🚀
