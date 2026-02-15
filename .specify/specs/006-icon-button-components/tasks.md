# Tasks: Componentes de Botones con Iconos

**Feature**: feat/006-icon-button-components  
**Input**: Design documents from `.specify/specs/006-icon-button-components/`  
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, quickstart.md ✅

**Tests**: Tests are MANDATORY per constitution (Test Obligatorio principle - 60% coverage required). Tasks include comprehensive testing strategy.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Monorepo structure** (Turborepo) with workspaces
- **UI Library**: `packages/ui/src/components/`
- **Demo App**: `apps/demo/src/`
- **E2E Tests**: `apps/demo/e2e/`
- **Storybook**: `apps/storybook/` (auto-discovery)

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and validation of prerequisites

- [ ] T001 [P] Verify existing Button component structure in packages/ui/src/components/Button/
- [ ] T002 [P] Verify design tokens exist (`--ui-action-*`, `--ui-fg-*`, `--ui-space-*`) in packages/ui/src/tokens/
- [ ] T003 [P] Verify test infrastructure (Vitest config, Playwright config) is functional
- [ ] T004 [P] Create feature branch checklist document in .specify/specs/006-icon-button-components/checklists/implementation.md

---

## Phase 2: Foundational (Token Validation)

**Purpose**: Ensure required CSS tokens exist before component implementation

**⚠️ CRITICAL**: Validate tokens exist before ANY component work begins

- [ ] T005 Validate token `--ui-action-disabled` exists in packages/ui/src/tokens/colors.css
- [ ] T006 Validate token `--ui-fg-disabled` exists in packages/ui/src/tokens/colors.css
- [ ] T007 Validate token `--ui-space-sm` exists in packages/ui/src/tokens/spacing.css
- [ ] T008 Document missing tokens (if any) and add to tokens/ before proceeding

**Checkpoint**: All required tokens validated - component implementation can now begin in parallel

---

## Phase 3: User Story 1 - Botón Solo Icono (Priority: P1) 🎯 MVP

**Goal**: Extender Button existente con prop `isIconOnly` para crear botones compactos que solo muestren icono, manteniendo 44x44px WCAG y todos los estados interactivos.

**Independent Test**: Crear un Button con `isIconOnly={true}` y un icono como children, verificar que solo se muestra el icono, mantiene 44x44px de área de clic, y responde a hover, focus, click. Verificar que funciona con `isDisabled`, diferentes `variant`, y lanza warning si children está vacío.

### Tests for User Story 1 (TDD - Write FIRST, ensure FAIL)

- [ ] T009 [P] [US1] Create unit test file packages/ui/src/components/Button/Button.test.tsx - Add test case "renders icon only when isIconOnly is true"
- [ ] T010 [P] [US1] Add unit test case "hides text content when isIconOnly is true and maintains aria-label"
- [ ] T011 [P] [US1] Add unit test case "maintains minimum 44x44px size (WCAG compliance)"
- [ ] T012 [P] [US1] Add unit test case "supports all existing props (variant, size, isDisabled, onClick)"
- [ ] T013 [P] [US1] Add unit test case "console.warns and shows placeholder when isIconOnly + empty children in development"
- [ ] T014 [P] [US1] Add unit test case "keyboard navigation works (Tab focus, Enter/Space activation)"

**Checkpoint**: Run tests - all should FAIL (components not implemented yet). Proceed to implementation.

### Implementation for User Story 1

- [ ] T015 [US1] Extend ButtonProps interface in packages/ui/src/components/Button/Button.tsx - Add `isIconOnly?: boolean` prop with JSDoc
- [ ] T016 [US1] Implement isIconOnly logic in Button.tsx - Add conditional className 'ui-button--icon-only' when prop is true
- [ ] T017 [US1] Implement empty children validation in Button.tsx - Add console.warn in development + render placeholder div when !children && isIconOnly
- [ ] T018 [US1] Add CSS styles in packages/ui/src/components/Button/Button.css - Add `.ui-button--icon-only` class with min-width: 44px, min-height: 44px, padding: var(--ui-space-sm)
- [ ] T019 [US1] Update Button exports in packages/ui/src/components/Button/index.ts - Verify "use client" directive exists and ButtonProps is exported
- [ ] T020 [US1] Create Storybook story in packages/ui/src/components/Button/Button.stories.tsx - Add "Icon Only" story with MenuBarIcon example
- [ ] T021 [US1] Add demo section in apps/demo/src/components/ButtonDemo.tsx - Add examples of Button with isIconOnly (various variants, disabled state)

**Checkpoint**: User Story 1 tests should now PASS. Button with isIconOnly is fully functional and independently testable.

---

## Phase 4: User Story 2 - ButtonGroup (Priority: P2)

**Goal**: Crear componente contenedor que agrupa múltiples botones con alineación horizontal (gap: 0), propagación automática de `isDisabled` via React.cloneElement, y alineación vertical al centro para botones de diferentes tamaños.

**Independent Test**: Envolver 3 Button components (incluidos icon-only) dentro de ButtonGroup, verificar alineación horizontal sin gaps, verificar que `isDisabled={true}` en el grupo deshabilita todos los botones hijos automáticamente. Verificar que ButtonGroup vacío retorna `null`.

### Tests for User Story 2 (TDD - Write FIRST, ensure FAIL)

- [ ] T022 [P] [US2] Create unit test file packages/ui/src/components/ButtonGroup/ButtonGroup.test.tsx - Add test case "renders multiple buttons horizontally aligned"
- [ ] T023 [P] [US2] Add unit test case "applies gap: 0 between buttons (no spacing)"
- [ ] T024 [P] [US2] Add unit test case "propagates isDisabled to all Button children via cloneElement"
- [ ] T025 [P] [US2] Add unit test case "preserves individual button isDisabled when group is disabled (OR logic)"
- [ ] T026 [P] [US2] Add unit test case "returns null when children is empty"
- [ ] T027 [P] [US2] Add unit test case "aligns buttons of different sizes vertically to center"
- [ ] T028 [P] [US2] Add unit test case "renders non-Button children unchanged (no cloneElement)"

**Checkpoint**: Run tests - all should FAIL (ButtonGroup not created yet). Proceed to implementation.

### Implementation for User Story 2

- [ ] T029 [P] [US2] Create component directory structure packages/ui/src/components/ButtonGroup/
- [ ] T030 [US2] Create ButtonGroup.tsx in packages/ui/src/components/ButtonGroup/ - Implement ButtonGroupProps interface with isDisabled, children, className, testId props
- [ ] T031 [US2] Implement ButtonGroup render logic in ButtonGroup.tsx - Return null if !children; Use React.Children.map to iterate children
- [ ] T032 [US2] Implement cloneElement logic in ButtonGroup.tsx - Clone Button children with isDisabled prop injected (child.props.isDisabled || isDisabled)
- [ ] T033 [US2] Create CSS file packages/ui/src/components/ButtonGroup/ButtonGroup.css - Add .ui-button-group with display: flex, flex-direction: row, gap: 0, align-items: center
- [ ] T034 [US2] Create index.ts in packages/ui/src/components/ButtonGroup/ - Export ButtonGroup component and ButtonGroupProps type with "use client" directive
- [ ] T035 [US2] Create Storybook story packages/ui/src/components/ButtonGroup/ButtonGroup.stories.tsx - Add stories: Basic Group, Disabled Group, Mixed Sizes, Icon-Only Toolbar
- [ ] T036 [US2] Create demo component apps/demo/src/components/ButtonGroupDemo.tsx - Add toolbar examples with 3-5 action buttons
- [ ] T037 [US2] Add ButtonGroup section to apps/demo/src/App.tsx - Import and render ButtonGroupDemo

**Checkpoint**: User Story 2 tests should now PASS. ButtonGroup is fully functional and independently testable. US1 + US2 both work.

---

## Phase 5: User Story 3 - MenuBarIcon (Priority: P3)

**Goal**: Crear componente SVG standalone de icono hamburguesa con variantes filled (strokes gruesos) y outline (strokes delgados), tamaño configurable via prop `size`, color heredado via `currentColor`, y soporte para `className` personalizado.

**Independent Test**: Renderizar MenuBarIcon standalone, verificar que muestra SVG 24x24px por defecto, cambiar `filled={true}` y verificar stroke-width diferente, cambiar `size={32}` y verificar dimensiones, verificar que hereda color del padre via currentColor, integrar dentro de Button isIconOnly y verificar alineación correcta.

### Tests for User Story 3 (TDD - Write FIRST, ensure FAIL)

- [ ] T038 [P] [US3] Create unit test file packages/ui/src/components/MenuBarIcon/MenuBarIcon.test.tsx - Add test case "renders SVG with default 24x24px dimensions"
- [ ] T039 [P] [US3] Add unit test case "renders filled variant with stroke-width: 2 when filled={true}"
- [ ] T040 [P] [US3] Add unit test case "renders outline variant with stroke-width: 1.5 when filled={false}"
- [ ] T041 [P] [US3] Add unit test case "accepts custom size prop (number converts to px, string passthrough)"
- [ ] T042 [P] [US3] Add unit test case "uses stroke='currentColor' for theming inheritance"
- [ ] T043 [P] [US3] Add unit test case "accepts custom className prop and merges with base class"
- [ ] T044 [P] [US3] Add unit test case "renders aria-label when provided"

**Checkpoint**: Run tests - all should FAIL (MenuBarIcon not created yet). Proceed to implementation.

### Implementation for User Story 3

- [ ] T045 [P] [US3] Create component directory structure packages/ui/src/components/MenuBarIcon/
- [ ] T046 [US3] Create MenuBarIcon.tsx in packages/ui/src/components/MenuBarIcon/ - Implement MenuBarIconProps interface extending SVGAttributes with filled, size, color, className, testId, aria-label props
- [ ] T047 [US3] Implement MenuBarIcon render logic in MenuBarIcon.tsx - Render <svg> with viewBox="0 0 24 24", width/height from size prop, fill="none", stroke={color || 'currentColor'}
- [ ] T048 [US3] Implement conditional paths in MenuBarIcon.tsx - Ternary: filled ? (3 paths with strokeWidth=2) : (3 paths with strokeWidth=1.5); paths use d="M3 6h18", d="M3 12h18", d="M3 18h18"
- [ ] T049 [US3] Create CSS file packages/ui/src/components/MenuBarIcon/MenuBarIcon.css - Add .ui-menu-bar-icon base class (minimal styling, color inheritance)
- [ ] T050 [US3] Create index.ts in packages/ui/src/components/MenuBarIcon/ - Export MenuBarIcon component and MenuBarIconProps type with "use client" directive
- [ ] T051 [US3] Create Storybook story packages/ui/src/components/MenuBarIcon/MenuBarIcon.stories.tsx - Add stories: Default, Filled, Custom Size, Custom Color, In Button
- [ ] T052 [US3] Create demo component apps/demo/src/components/MenuBarIconDemo.tsx - Show standalone icon variants and integrated in Button isIconOnly
- [ ] T053 [US3] Add MenuBarIcon section to apps/demo/src/App.tsx - Import and render MenuBarIconDemo

**Checkpoint**: User Story 3 tests should now PASS. MenuBarIcon is fully functional. All 3 user stories (US1, US2, US3) independently work.

---

## Phase 6: Integration & E2E Testing

**Purpose**: Validate end-to-end workflows combining all components

- [ ] T054 [P] Create E2E test file apps/demo/e2e/icon-buttons.spec.ts - Setup Playwright test structure
- [ ] T055 [US1] Add E2E test "Button isIconOnly is keyboard accessible (Tab, Enter, Space)" in icon-buttons.spec.ts
- [ ] T056 [US1] Add E2E test "Button isIconOnly maintains 44x44px touch target" in icon-buttons.spec.ts
- [ ] T057 [US2] Add E2E test "ButtonGroup toolbar navigation works with multiple icon buttons" in icon-buttons.spec.ts
- [ ] T058 [US2] Add E2E test "ButtonGroup disabled state prevents all button clicks" in icon-buttons.spec.ts
- [ ] T059 [US3] Add E2E test "MenuBarIcon in Button renders and is clickable" in icon-buttons.spec.ts
- [ ] T060 Add E2E test "Complete workflow: ButtonGroup with MenuBarIcon buttons in toolbar" in icon-buttons.spec.ts

---

## Phase 7: Exports & Documentation

**Purpose**: Make components publicly available and document usage

- [ ] T061 Update packages/ui/src/index.ts - Add export statements for ButtonGroup and MenuBarIcon components and their types
- [ ] T062 [P] Verify packages/ui/src/styles.css - Confirm Button.css, ButtonGroup.css, MenuBarIcon.css are imported (should be automatic via build)
- [ ] T063 [P] Update CHANGELOG.md - Add entry for version with new components (MINOR version bump per semver)
- [ ] T064 [P] Update packages/ui/README.md - Add brief mention of ButtonGroup and MenuBarIcon in features list
- [ ] T065 Run `pnpm build` from repository root - Verify all components compile without TypeScript errors
- [ ] T066 Run `pnpm test` from packages/ui/ - Verify all unit tests pass and coverage ≥ 60%

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final improvements affecting multiple components

- [ ] T067 [P] Accessibility audit - Run axe-core on demo pages, verify WCAG 2.1 AA compliance (no violations)
- [ ] T068 [P] Visual regression check - Manually verify in Storybook that components render correctly in light and dark themes
- [ ] T069 [P] Cross-browser testing - Test demo app in Chrome, Firefox, Safari, Edge (latest versions)
- [ ] T070 [P] Code cleanup - Remove any console.log statements, unused imports, commented code
- [ ] T071 [P] JSDoc validation - Verify all public props have JSDoc comments in ButtonProps, ButtonGroupProps, MenuBarIconProps
- [ ] T072 Run quickstart.md validation - Follow quickstart.md guide manually to verify all examples work as documented
- [ ] T073 Performance check - Verify bundle size increase <5KB gzipped per component (check build output)
- [ ] T074 Final constitution compliance check - Review implementation against all 10 constitution principles

---

## Dependencies & Execution Order

### Phase Dependencies

1. **Setup (Phase 1)**: No dependencies - can start immediately
2. **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
3. **User Story 1 (Phase 3)**: Depends on Foundational - MVP baseline
4. **User Story 2 (Phase 4)**: Depends on Foundational - Can start in parallel with US1 if staffed
5. **User Story 3 (Phase 5)**: Depends on Foundational - Can start in parallel with US1/US2 if staffed
6. **Integration & E2E (Phase 6)**: Depends on US1, US2, US3 completion
7. **Exports & Docs (Phase 7)**: Depends on US1, US2, US3 completion
8. **Polish (Phase 8)**: Depends on all previous phases

### User Story Dependencies

- **User Story 1 (P1)**: Extends existing Button component - No dependencies on other stories ✅ MVP
- **User Story 2 (P2)**: Depends on US1 (uses Button component) but implements independently
- **User Story 3 (P3)**: Independent component - No dependencies on US1/US2, but typically used WITH US1 (Button isIconOnly)

### Critical Path (Minimum MVP)

For minimal viable product, implement in this order:
1. Phase 1 (Setup)
2. Phase 2 (Foundational)  
3. Phase 3 (User Story 1 - Button isIconOnly) ← **MVP COMPLETE HERE**
4. Phase 7 (Exports & Docs for US1 only)
5. Phase 8 (Polish for US1 only)

**MVP delivers**: Button with isIconOnly functionality, fully tested, accessible, documented.

### Full Feature Completion Path

For complete feature with all user stories:
1. Phases 1-2 (Setup + Foundational)
2. Phases 3-5 in parallel (US1 + US2 + US3 if team capacity allows)
3. Phase 6 (Integration tests)
4. Phase 7 (Exports & Docs)
5. Phase 8 (Polish)

### Within Each User Story

**Test-Driven Development (TDD) workflow**:
1. Write tests FIRST (T009-T014 for US1, T022-T028 for US2, T038-T044 for US3)
2. Run tests - **confirm they FAIL** (no implementation yet)
3. Implement component (T015-T021 for US1, T029-T037 for US2, T045-T053 for US3)
4. Run tests - **confirm they PASS**
5. Refactor if needed while keeping tests green

**Within implementation**:
- TypeScript interface before component logic
- Core component implementation before CSS
- CSS before Storybook stories
- Storybook stories before demo integration

### Parallel Opportunities

**Phase 1 (Setup)**: ALL tasks [P] can run in parallel (T001-T004)

**Phase 2 (Foundational)**: Token validation tasks can run in parallel BUT T008 depends on T005-T007 results

**Phase 3 (User Story 1) - Tests**: ALL test creation tasks marked [P] can run in parallel (T009-T014)

**Phase 3 (User Story 1) - Implementation**: Sequential EXCEPT T020-T021 (Storybook + Demo) can run in parallel after T019

**Phase 4 (User Story 2) - Tests**: ALL test creation tasks marked [P] can run in parallel (T022-T028)

**Phase 4 (User Story 2) - Implementation**:
- T029-T030 sequential (create directory then file)
- T031-T032 must follow T030 (need component to add logic)
- T033-T034 can run in parallel [P] after T032
- T035-T036-T037 can run in parallel [P] after T034

**Phase 5 (User Story 3) - Tests**: ALL test creation tasks marked [P] can run in parallel (T038-T044)

**Phase 5 (User Story 3) - Implementation**:
- T045-T046 sequential
- T047-T048 must follow T046
- T049-T050 can run in parallel [P] after T048
- T051-T052-T053 can run in parallel [P] after T050

**Phase 6 (Integration & E2E)**: T054 must complete first, then T055-T060 can run in parallel [P]

**Phase 7 (Exports & Docs)**: T062-T063-T064 can run in parallel [P]; T065-T066 sequential after T061

**Phase 8 (Polish)**: T067-T069-T070-T071 can run in parallel [P]; T072-T073-T074 sequential after others

**Cross-Story Parallelization** (if team capacity):
- **After Phase 2 completes**: Start ALL user stories in parallel
  - Developer A: Phase 3 (US1 - Button isIconOnly)
  - Developer B: Phase 4 (US2 - ButtonGroup)
  - Developer C: Phase 5 (US3 - MenuBarIcon)
- When all three complete, merge and proceed to Phase 6

---

## Parallel Execution Examples

### Example 1: Solo Developer (Sequential MVP-First)

**Week 1**: Setup + US1 (MVP)
```bash
# Day 1-2: Setup + Foundational
T001 → T002 → T003 → T004  # Setup
T005 → T006 → T007 → T008  # Tokens

# Day 3-4: Tests for US1 (write all, see failures)
T009, T010, T011, T012, T013, T014 (in any order)
Run: npm test -- Button.test.tsx (all FAIL ✓)

# Day 5-7: Implement US1
T015 → T016 → T017 → T018 → T019
T020 || T021 (parallel)
Run: npm test -- Button.test.tsx (all PASS ✓)
```

**Week 2**: US2 + US3
```bash
# Day 1-2: ButtonGroup
T022-T028 (tests), T029-T037 (implementation)

# Day 3-4: MenuBarIcon
T038-T044 (tests), T045-T053 (implementation)

# Day 5: Integration
T054-T060 (E2E tests)
```

**Week 3**: Polish
```bash
# Day 1-2: Exports + Docs
T061-T066

# Day 3-4: Polish
T067-T074
```

### Example 2: Team of 3 (Parallel User Stories)

**Week 1**: Setup + Parallel Implementation
```bash
# Day 1 (All together): Setup + Foundational
T001-T004 (parallel setup)
T005-T008 (token validation)

# Day 2-5 (Split team):
Developer A: Phase 3 (US1 - Button isIconOnly)
  T009-T014 (tests) → T015-T021 (impl)
  
Developer B: Phase 4 (US2 - ButtonGroup)
  T022-T028 (tests) → T029-T037 (impl)
  
Developer C: Phase 5 (US3 - MenuBarIcon)
  T038-T044 (tests) → T045-T053 (impl)
```

**Week 2**: Integration + Polish (All together)
```bash
# Day 1-2: Integration
T054-T060 (E2E tests - can split between developers)

# Day 3-4: Exports + Docs
T061-T066 (parallel where marked)

# Day 5: Polish
T067-T074 (parallel where marked)
```

**Time Savings**: ~10 days → ~7-8 days with team parallelization

### Example 3: Incremental Delivery (MVP → Full Feature)

**Sprint 1 (MVP)**: Deliver US1 only
```bash
Phases 1-3 + Partial 7-8
T001-T004 → T005-T008 → T009-T021 → T061, T065-T066 → T067, T070-T074
Deploy: Button with isIconOnly ✅
```

**Sprint 2**: Add US2
```bash
Phase 4 + Update Phase 7-8
T022-T037 → Re-run T061, T065-T066 → Re-run T067-T074
Deploy: Button + ButtonGroup ✅
```

**Sprint 3**: Complete with US3
```bash
Phase 5 + Phase 6 + Update Phase 7-8
T038-T053 → T054-T060 → Re-run T061-T066 → Re-run T067-T074
Deploy: Full feature (Button + ButtonGroup + MenuBarIcon) ✅
```

---

## Success Metrics (Aligned with Success Criteria)

After completing all tasks, verify:

- [ ] **SC-001**: Developer can create icon-only button in <1 minute (test with team member)
- [ ] **SC-002**: Developer can create 5-button toolbar in <3 minutes (test with team member)
- [ ] **SC-003**: All icon-only buttons ≥ 44x44px (verify in E2E tests T056)
- [ ] **SC-004**: MenuBarIcon renders consistently across browsers (manual check T069)
- [ ] **SC-005**: Keyboard navigation works (verify in E2E test T055)
- [ ] **SC-006**: ButtonGroup example <10 lines JSX (check quickstart.md examples)
- [ ] **SC-007**: Buttons in group have gap: 0 (verify in unit test T023, visual check in Storybook)
- [ ] **SC-008**: MenuBarIcon filled toggle works visually (verify in unit tests T039-T040, Storybook)

**Coverage Target**: ≥ 60% per constitution (verify with T066)

**Total Tasks**: 74  
**Estimated Effort**: Solo dev: ~3 weeks | Team of 3: ~1.5 weeks | MVP only: ~5 days

---

## Notes

- **Task IDs are sequential** (T001-T074) to track progress
- **[P] marker** indicates parallelizable tasks (different files, no blocking dependencies)
- **[USX] marker** maps tasks to user stories for independent tracking
- **File paths are absolute** from repository root for clarity
- **TDD workflow enforced**: Tests before implementation for all user stories
- **Constitution compliance**: All tasks align with TypeScript strict, WCAG 2.1 AA, zero-runtime, token architecture principles
- **Incremental delivery**: MVP (US1 only) can be delivered after Phase 3 + minimal Phase 7-8
- **Demo app changes**: Ensure to run `pnpm dev` to see changes in Vite hot reload during development
