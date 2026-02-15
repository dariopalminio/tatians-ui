# Tasks: Input Component

**Input**: Design documents from `specs/feat/005-input-component/`  
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅, quickstart.md ✅

**Tests**: Included as per plan.md specifications (40+ unit tests, 10+ E2E tests)

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Monorepo structure:
- Component files: `packages/ui/src/components/Input/`
- Tests: `packages/ui/src/components/Input/*.test.tsx`
- Demo app: `apps/demo/src/`
- E2E tests: `apps/demo/e2e/`
- Storybook: Auto-generated from `*.stories.tsx`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 Create Input component directory at packages/ui/src/components/Input/
- [ ] T002 Create types.ts file with TypeScript type definitions (InputVariant, InputSize, InputRadius, InputLabelPlacement, InputType)
- [ ] T003 [P] Create index.ts for public exports from packages/ui/src/components/Input/
- [ ] T004 [P] Create test setup files (Input.test.tsx, Label.test.tsx, HelperText.test.tsx)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T005 Verify design tokens exist in token system (--ui-semantic-border, --ui-action-primary, --ui-semantic-text, etc.)
- [ ] T006 [P] Define BEM class naming constants in packages/ui/src/components/Input/types.ts
- [ ] T007 [P] Setup base CSS file structure in packages/ui/src/components/Input/Input.css
- [ ] T008 Create CSS variable mapping for all variants and states (reference research.md RT-08)
- [ ] T009 Add "use client" directive template for React Server Components compatibility

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Core Input Component (Priority: P1) 🎯 MVP

**Goal**: Implement core Input component with all variants (outline, filled, flushed, unstyled), sizes (sm 36px, md 44px, lg 52px), and radius options

**Independent Test**: Render Input with each variant/size combination, verify correct CSS classes and heights match 8px grid system

### Tests for User Story 1

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T010 [P] [US1] Unit test: Input renders with default props (variant="outline", size="md") in packages/ui/src/components/Input/Input.test.tsx
- [ ] T011 [P] [US1] Unit test: Input applies all variant classes (outline, filled, flushed, unstyled) in Input.test.tsx
- [ ] T012 [P] [US1] Unit test: Input applies all size classes (sm, md, lg) and verifies heights in Input.test.tsx
- [ ] T013 [P] [US1] Unit test: Input applies all radius classes (none, sm, md, lg, full) in Input.test.tsx
- [ ] T014 [P] [US1] Unit test: forwardRef works correctly and returns HTMLInputElement in Input.test.tsx

### Implementation for User Story 1

- [ ] T015 [US1] Implement base Input component structure in packages/ui/src/components/Input/Input.tsx (forwardRef, props interface, basic JSX)
- [ ] T016 [US1] Implement variant prop logic and CSS class application in Input.tsx
- [ ] T017 [US1] Implement size prop logic in Input.tsx
- [ ] T018 [US1] Implement radius prop logic in Input.tsx
- [ ] T019 [US1] Create base CSS styles for .ui-input container in packages/ui/src/components/Input/Input.css
- [ ] T020 [US1] Implement CSS for variant="outline" (border, background, focus states) in Input.css
- [ ] T021 [P] [US1] Implement CSS for variant="filled" (background, border-bottom, hover states) in Input.css
- [ ] T022 [P] [US1] Implement CSS for variant="flushed" (bottom border only, focus animation) in Input.css
- [ ] T023 [P] [US1] Implement CSS for variant="unstyled" (minimal reset styles) in Input.css
- [ ] T024 [US1] Implement size CSS classes (sm=36px, md=44px, lg=52px with 8px grid alignment) in Input.css
- [ ] T025 [US1] Implement radius CSS classes (none, sm, md, lg, full) in Input.css
- [ ] T026 [US1] Implement .ui-input__field base styles (typography, padding, transitions) in Input.css
- [ ] T027 [US1] Add placeholder styling using --ui-semantic-text-muted token in Input.css
- [ ] T028 [US1] Implement autofill styling using webkit box-shadow trick (reference research.md RT-05) in Input.css

**Checkpoint**: Core Input component renders all variants and sizes correctly, passes all US1 tests

---

## Phase 4: User Story 2 - Icons and Loading State (Priority: P1) 🎯 MVP

**Goal**: Add support for left/right icons and loading spinner state with proper spacing and multi-icon layout

**Independent Test**: Render Input with leftIcon, rightIcon, and isLoading; verify all icons visible with correct spacing (4px gap)

### Tests for User Story 2

- [ ] T029 [P] [US2] Unit test: Input shows leftIcon in correct position in Input.test.tsx
- [ ] T030 [P] [US2] Unit test: Input shows rightIcon in correct position in Input.test.tsx
- [ ] T031 [P] [US2] Unit test: Input shows loading spinner when isLoading=true in Input.test.tsx
- [ ] T032 [P] [US2] Unit test: Input padding adjusts when leftIcon present in Input.test.tsx
- [ ] T033 [P] [US2] Unit test: Input padding adjusts when rightIcon present in Input.test.tsx

### Implementation for User Story 2

- [ ] T034 [P] [US2] Add leftIcon and rightIcon props to InputProps interface in packages/ui/src/components/Input/types.ts
- [ ] T035 [P] [US2] Add isLoading prop to InputProps interface in types.ts
- [ ] T036 [US2] Implement leftIcon rendering logic in packages/ui/src/components/Input/Input.tsx
- [ ] T037 [US2] Implement rightIcon rendering logic with .ui-input__right-icons container in Input.tsx
- [ ] T038 [US2] Implement loading spinner JSX structure with .ui-input__spinner in Input.tsx
- [ ] T039 [US2] Implement .ui-input__icon base styles (flex, color, pointer-events) in packages/ui/src/components/Input/Input.css
- [ ] T040 [US2] Implement .ui-input__icon--left positioning and margin in Input.css
- [ ] T041 [US2] Implement .ui-input__right-icons flexbox layout (gap: 4px, dynamic padding) in Input.css (reference research.md RT-04)
- [ ] T042 [US2] Implement dynamic padding for .ui-input--has-left-icon in Input.css
- [ ] T043 [US2] Implement dynamic padding for .ui-input--has-right-icon in Input.css
- [ ] T044 [US2] Implement loading spinner CSS animation (border animation, pointer-events: none) in Input.css (reference research.md RT-03)

**Checkpoint**: Icons and loading state work correctly, proper spacing maintained in all combinations

---

## Phase 5: User Story 3 - Password Toggle (Priority: P2)

**Goal**: Implement password visibility toggle with eye/eye-slash icons and proper ARIA attributes

**Independent Test**: Render Input with type="password", click toggle button, verify input type changes and ARIA attributes update

### Tests for User Story 3

- [ ] T045 [P] [US3] Unit test: Input shows password toggle button when type="password" in Input.test.tsx
- [ ] T046 [P] [US3] Unit test: Password toggle changes input type from "password" to "text" in Input.test.tsx
- [ ] T047 [P] [US3] Unit test: Password toggle button has correct aria-label (dynamic) in Input.test.tsx
- [ ] T048 [P] [US3] Unit test: Password toggle button has aria-pressed attribute in Input.test.tsx
- [ ] T049 [P] [US3] Unit test: Password toggle works with rightIcon (both visible) in Input.test.tsx

### Implementation for User Story 3

- [ ] T050 [US3] Add type prop to InputProps interface (InputType = "text" | "password" | "email" | "tel" | "url" | "search") in packages/ui/src/components/Input/types.ts
- [ ] T051 [US3] Implement password visibility state management (useState for showPassword) in packages/ui/src/components/Input/Input.tsx
- [ ] T052 [US3] Implement password toggle button JSX structure in Input.tsx
- [ ] T053 [US3] Implement toggle button onClick handler (toggles type "password" ↔ "text") in Input.tsx
- [ ] T054 [US3] Add dynamic aria-label to toggle button ("Show password" / "Hide password") in Input.tsx
- [ ] T055 [US3] Add aria-pressed attribute to toggle button in Input.tsx
- [ ] T056 [US3] Implement conditional rendering: show toggle only when type="password" in Input.tsx
- [ ] T057 [US3] Implement icon switching logic (eye icon vs eye-slash icon) in Input.tsx
- [ ] T058 [US3] Implement .ui-input__password-toggle button styles in packages/ui/src/components/Input/Input.css
- [ ] T059 [US3] Add hover and focus styles to password toggle button in Input.css
- [ ] T060 [US3] Ensure toggle button order in .ui-input__right-icons (rightIcon left, toggle right) in Input.css

**Checkpoint**: Password toggle fully functional with correct ARIA attributes and icon behavior

---

## Phase 6: User Story 4 - Label Component (Priority: P2)

**Goal**: Implement separate Label component with all placement options including floating Material Design animation

**Independent Test**: Render Label with each placement, verify positioning; test floating label animation on focus/value change

### Tests for User Story 4

- [ ] T061 [P] [US4] Unit test: Label renders with correct text in packages/ui/src/components/Input/Label.test.tsx
- [ ] T062 [P] [US4] Unit test: Label applies htmlFor attribute correctly in Label.test.tsx
- [ ] T063 [P] [US4] Unit test: Label shows asterisk when isRequired=true in Label.test.tsx
- [ ] T064 [P] [US4] Unit test: Label applies placement classes (outside-top, outside-left, inside) in Label.test.tsx
- [ ] T065 [P] [US4] Unit test: Label applies floating class when isFloating=true in Label.test.tsx

### Implementation for User Story 4

- [ ] T066 [P] [US4] Create LabelProps interface in packages/ui/src/components/Input/types.ts (children, htmlFor, placement, isFloating, isRequired)
- [ ] T067 [US4] Implement Label component in packages/ui/src/components/Input/Label.tsx
- [ ] T068 [US4] Implement placement prop logic (outside, outside-top, outside-left, inside) in Label.tsx
- [ ] T069 [US4] Implement isRequired prop with asterisk rendering in Label.tsx
- [ ] T070 [US4] Implement isFloating prop logic in Label.tsx
- [ ] T071 [US4] Create Label.css file at packages/ui/src/components/Input/Label.css
- [ ] T072 [US4] Implement .ui-label base styles (typography, color, spacing) in Label.css
- [ ] T073 [US4] Implement .ui-label__required asterisk styles in Label.css
- [ ] T074 [P] [US4] Implement placement="outside-top" styles (block display, margin-bottom) in Label.css
- [ ] T075 [P] [US4] Implement placement="outside-left" styles (inline-flex, align-items, margin-right) in Label.css (reference research.md RT-07)
- [ ] T076 [US4] Implement placement="inside" base positioning (absolute, left, top, transform) in Label.css
- [ ] T077 [US4] Implement floating label animation (translateY, scale 0.75, transition) in Label.css (reference research.md RT-01)
- [ ] T078 [US4] Implement :focus and :not(:placeholder-shown) selectors for floating animation in Label.css
- [ ] T079 [US4] Add padding-top to input when floating label present in Input.css

**Checkpoint**: Label component works with all placements, floating animation smooth and accessible

---

## Phase 7: User Story 5 - HelperText and Validation (Priority: P2)

**Goal**: Implement HelperText component for error messages and help text with proper ARIA integration

**Independent Test**: Render Input with error message, verify aria-invalid and aria-describedby linkage, check role="alert"

### Tests for User Story 5

- [ ] T080 [P] [US5] Unit test: HelperText renders with correct text in packages/ui/src/components/Input/HelperText.test.tsx
- [ ] T081 [P] [US5] Unit test: HelperText applies role="alert" when isError=true in HelperText.test.tsx
- [ ] T082 [P] [US5] Unit test: HelperText applies aria-live="polite" when isError=true in HelperText.test.tsx
- [ ] T083 [P] [US5] Unit test: HelperText applies error class when isError=true in HelperText.test.tsx
- [ ] T084 [P] [US5] Unit test: Input has aria-invalid="true" when isInvalid prop is true in Input.test.tsx

### Implementation for User Story 5

- [ ] T085 [P] [US5] Create HelperTextProps interface in packages/ui/src/components/Input/types.ts (children, isError, id)
- [ ] T086 [P] [US5] Add isInvalid prop to InputProps interface in types.ts
- [ ] T087 [US5] Implement HelperText component in packages/ui/src/components/Input/HelperText.tsx
- [ ] T088 [US5] Implement isError prop logic (role="alert", aria-live="polite") in HelperText.tsx
- [ ] T089 [US5] Implement id prop for aria-describedby linkage in HelperText.tsx
- [ ] T090 [US5] Add aria-invalid attribute to Input when isInvalid=true in packages/ui/src/components/Input/Input.tsx
- [ ] T091 [US5] Add aria-describedby attribute to Input (links to helperText/error id) in Input.tsx
- [ ] T092 [US5] Create HelperText.css file at packages/ui/src/components/Input/HelperText.css
- [ ] T093 [US5] Implement .ui-helper-text base styles (font-size, color, margin-top, line-height) in HelperText.css
- [ ] T094 [US5] Implement .ui-helper-text--error styles (color: --ui-semantic-danger) in HelperText.css
- [ ] T095 [US5] Add invalid state border color to Input variants in packages/ui/src/components/Input/Input.css

**Checkpoint**: Validation and error messaging fully accessible with proper ARIA attributes

---

## Phase 8: User Story 6 - Advanced States (Priority: P2)

**Goal**: Implement disabled, readonly, and invalid visual states with proper behavior

**Independent Test**: Render Input with each state, verify cursor, opacity, interaction blocking, and copy functionality (readonly)

### Tests for User Story 6

- [ ] T096 [P] [US6] Unit test: Input is disabled when disabled=true in Input.test.tsx
- [ ] T097 [P] [US6] Unit test: Input applies disabled class and reduced opacity in Input.test.tsx
- [ ] T098 [P] [US6] Unit test: Input is readonly when readOnly=true in Input.test.tsx
- [ ] T099 [P] [US6] Unit test: ReadOnly input is focusable and allows text selection in Input.test.tsx
- [ ] T100 [P] [US6] Unit test: Invalid state applies error border color in Input.test.tsx

### Implementation for User Story 6

- [ ] T101 [P] [US6] Add disabled prop handling to InputProps in packages/ui/src/components/Input/types.ts
- [ ] T102 [P] [US6] Add readOnly prop handling to InputProps in types.ts
- [ ] T103 [US6] Implement disabled prop logic in packages/ui/src/components/Input/Input.tsx
- [ ] T104 [US6] Implement readOnly prop logic in Input.tsx
- [ ] T105 [US6] Implement conditional class application for disabled state in Input.tsx
- [ ] T106 [US6] Implement .ui-input--disabled styles (opacity: 0.5, cursor: not-allowed) in packages/ui/src/components/Input/Input.css
- [ ] T107 [US6] Implement .ui-input--readonly styles (background subtle, cursor: text) in Input.css
- [ ] T108 [US6] Implement .ui-input--invalid styles (border-color: --ui-semantic-danger) in Input.css
- [ ] T109 [US6] Add focus styles for invalid state (box-shadow with danger color) in Input.css

**Checkpoint**: All advanced states work correctly with proper visual feedback and behavior

---

## Phase 9: User Story 7 - Accessibility Polish (Priority: P1)

**Goal**: Ensure WCAG 2.1 AA compliance, keyboard navigation, focus management, and screen reader support

**Independent Test**: Run axe-core accessibility tests, verify keyboard navigation (Tab, Enter, Space), test with screen readers

### Tests for User Story 7

- [X] T110 [P] [US7] E2E test: Input is keyboard navigable (Tab focus) in apps/demo/e2e/input.spec.ts
- [X] T111 [P] [US7] E2E test: Password toggle works with keyboard (Enter/Space) in input.spec.ts
- [X] T112 [P] [US7] E2E test: Focus ring visible on keyboard navigation in input.spec.ts
- [X] T113 [P] [US7] E2E test: axe-core reports no accessibility violations in input.spec.ts
- [X] T114 [P] [US7] E2E test: Screen reader announces label and error messages in input.spec.ts

### Implementation for User Story 7

- [X] T115 [US7] Add tabIndex handling logic (exclude password toggle from tab order with tabIndex={-1}) in packages/ui/src/components/Input/Input.tsx
- [X] T116 [US7] Implement keyboard handler for password toggle (Enter and Space keys) in Input.tsx
- [X] T117 [US7] Add aria-label prop to InputProps for inputs without visible labels in packages/ui/src/components/Input/types.ts
- [X] T118 [US7] Implement focus ring styles using :focus-visible in packages/ui/src/components/Input/Input.css
- [X] T119 [US7] Ensure focus ring meets 3:1 contrast ratio (WCAG 2.1 AA) in Input.css
- [X] T120 [US7] Add high contrast mode support (@media (prefers-contrast: high)) in Input.css
- [X] T121 [US7] Verify color contrast ratios for all text (4.5:1 minimum) using design tokens
- [X] T122 [US7] Test with VoiceOver (macOS) or NVDA (Windows) for screen reader compatibility
- [X] T123 [US7] Create E2E test file at apps/demo/e2e/input.spec.ts with Playwright + axe-core setup

**Checkpoint**: Component passes all accessibility audits and works perfectly with assistive technologies

---

## Phase 10: Storybook Documentation (Priority: P2)

**Goal**: Create comprehensive Storybook stories showcasing all variants, states, and usage patterns

**Independent Test**: Open Storybook, visit Input stories, interact with all controls, verify visual correctness

### Implementation for Storybook

- [X] T124 [P] Create Input.stories.tsx at packages/ui/src/components/Input/Input.stories.tsx
- [X] T125 [P] Story: Default Input with basic props
- [X] T126 [P] Story: All variants (outline, filled, flushed, unstyled) side-by-side
- [X] T127 [P] Story: All sizes (sm, md, lg) comparison
- [X] T128 [P] Story: All radius options (none, sm, md, lg, full)
- [X] T129 [P] Story: Icons showcase (leftIcon, rightIcon, both)
- [X] T130 [P] Story: Password input with visibility toggle
- [X] T131 [P] Story: Loading state with spinner
- [X] T132 [P] Story: Invalid/error state with HelperText
- [X] T133 [P] Story: With Label and HelperText (complete form field)
- [X] T134 [P] Story: All label placements (outside, outside-top, outside-left, inside/floating)
- [X] T135 [P] Story: Disabled and readonly states
- [X] T136 [P] Story: Complex example with all features (password + icons + loading + validation)

**Checkpoint**: Storybook provides complete visual documentation, all stories interactive and functional

---

## Phase 11: Integration & Demo App (Priority: P2)

**Goal**: Integrate Input components into demo app and update package exports

**Independent Test**: Run demo app, verify all Input examples render and function correctly

### Implementation for Integration

- [X] T137 Update packages/ui/src/components/index.ts to export Input, Label, HelperText components
- [X] T138 Update packages/ui/src/components/index.ts to export all Input types (InputProps, LabelProps, HelperTextProps, InputVariant, InputSize, etc.)
- [X] T139 Update packages/ui/src/styles.css to import Input.css, Label.css, HelperText.css
- [X] T140 Add Input examples to apps/demo/src/App.tsx (basic usage section)
- [X] T141 Add Input with all variants section to demo app
- [X] T142 Add Input with label placements section to demo app
- [X] T143 Add form validation example with Input in demo app
- [X] T144 Add password input with toggle example in demo app
- [X] T145 Test demo app in development mode (pnpm dev)
- [X] T146 Test demo app in production build (pnpm build)

**Checkpoint**: Input component fully integrated, accessible from package exports, visible in demo app

---

## Phase 12: E2E Testing (Priority: P2)

**Goal**: Create comprehensive Playwright E2E tests covering all user journeys and interactions

**Independent Test**: Run `pnpm test:e2e` and verify all tests pass

### Implementation for E2E Tests

- [ ] T147 [P] E2E test: Input renders all variants correctly in apps/demo/e2e/input.spec.ts
- [ ] T148 [P] E2E test: User can type text in input and value updates in input.spec.ts
- [ ] T149 [P] E2E test: Password toggle changes input type on click in input.spec.ts
- [ ] T150 [P] E2E test: Icons render in correct positions in input.spec.ts
- [ ] T151 [P] E2E test: Loading spinner displays when isLoading=true in input.spec.ts
- [ ] T152 [P] E2E test: Disabled input blocks interaction in input.spec.ts
- [ ] T153 [P] E2E test: ReadOnly input allows selection but blocks editing in input.spec.ts
- [ ] T154 [P] E2E test: Form validation shows error message in input.spec.ts
- [ ] T155 [P] E2E test: Floating label animates on focus in input.spec.ts
- [ ] T156 [P] E2E test: Multi-icon layout works correctly (loading + password toggle + rightIcon) in input.spec.ts

**Checkpoint**: E2E tests provide confidence in production-ready functionality

---

## Phase 13: Polish & Documentation (Priority: P3)

**Goal**: Documentation updates, README examples, CHANGELOG, and final cleanup

### Implementation for Documentation

- [X] T157 [P] Add Input component section to main README.md with installation and basic usage
- [X] T158 [P] Create comprehensive usage examples in README (all variants, states, compositions)
- [X] T159 [P] Update CHANGELOG.md with Input component release notes
- [X] T160 [P] Add Input component to package.json keywords (if applicable)
- [X] T161 [P] Review and update JSDoc comments in all Input component files
- [X] T162 [P] Run code formatter (prettier) on all Input component files
- [X] T163 [P] Run linter (eslint) and fix any warnings
- [X] T164 [P] Verify all design tokens are correctly referenced (no hardcoded colors/spacing)
- [X] T165 [P] Run quickstart.md validation scenarios to ensure documentation accuracy
- [X] T166 [P] Performance audit: verify bundle size <5KB gzipped for Input components
- [X] T167 [P] Generate type definition files (.d.ts) and verify correct exports

**Checkpoint**: Component fully documented, polished, and ready for release

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup (Phase 1) completion - BLOCKS all user stories
- **User Stories (Phases 3-9)**: All depend on Foundational (Phase 2) completion
  - US1 (Core Input) - Must complete first (foundation for all others)
  - US2 (Icons/Loading) - Depends on US1 (builds on core component)
  - US3 (Password) - Depends on US1 and US2 (uses rightIcon slot)
  - US4 (Label) - Can run parallel with US1-3 (separate component file)
  - US5 (HelperText) - Can run parallel with US1-4 (separate component file)
  - US6 (States) - Depends on US1 (modifies core component styles)
  - US7 (A11y) - Should integrate throughout but polish at end
- **Storybook (Phase 10)**: Depends on US1-6 completion (documents all features)
- **Integration (Phase 11)**: Depends on US1-7 completion
- **E2E Tests (Phase 12)**: Depends on Phases 10-11 (tests integrated demo)
- **Polish (Phase 13)**: Depends on all previous phases

### Critical Path (Sequential)

```
Phase 1 → Phase 2 → US1 (P3) → US2 (P4) → US3 (P5) → US6 (P8) → Phase 10 → Phase 11 → Phase 12 → Phase 13
```

### Parallel Opportunities

**After Phase 2 completes:**
- US1 implementation can start (core)
- US4 (Label) can start in parallel (separate file)
- US5 (HelperText) can start in parallel (separate file)

**After US1 completes:**
- US2 (Icons) implementation
- US3 (Password) can start once US2 is done
- US4 (Label) continues if not done
- US5 (HelperText) continues if not done

**Test parallelization:**
- All test files (Input.test.tsx, Label.test.tsx, HelperText.test.tsx) can run in parallel
- All P-marked tasks within each phase can run in parallel

**Storybook stories (Phase 10):**
- All stories marked [P] can be written in parallel (T125-T136)

**E2E tests (Phase 12):**
- All E2E test cases marked [P] can run in parallel (T147-T156)

**Documentation (Phase 13):**
- All documentation tasks marked [P] can be written in parallel (T157-T167)

---

## Parallel Example: User Story 1 (Core Input)

**Scenario**: 3 developers implementing US1 in parallel after Phase 2:

**Developer A**: Types and component structure
```bash
T015: Implement base Input.tsx
T016-T018: Add variant/size/radius logic
```

**Developer B**: CSS for variants
```bash
T020: Implement outline variant CSS
T021: Implement filled variant CSS
T022: Implement flushed variant CSS
T023: Implement unstyled variant CSS
(All marked [P] can work in parallel)
```

**Developer C**: CSS for sizing and base styles
```bash
T024: Implement size classes CSS
T025: Implement radius classes CSS
T026-T028: Base field styles, placeholder, autofill
```

**Test Engineer**: Tests (can start before or during implementation - TDD)
```bash
T010-T014: All US1 unit tests
(All marked [P] - written first, fail until implementation complete)
```

Once all tasks T015-T028 complete, US1 tests (T010-T014) should pass.

---

## Parallel Example: User Story 4 (Label Component)

**Scenario**: US4 can run in parallel with US1-3 since it's a separate component file

**Developer D**: Label component (while A/B/C work on Input)
```bash
T066: Create LabelProps interface
T067-T070: Implement Label.tsx
T071-T079: Implement Label.css (placements and animations)
```

**Test Engineer**: Label tests
```bash
T061-T065: All label unit tests (can write in parallel, marked [P])
```

---

## MVP Scope Recommendation

**Phase 1 + 2 + US1 + US4 + US7 (basic) = Minimum Viable Input**

This provides:
- ✅ Core Input with all variants and sizes
- ✅ Label component with basic placements
- ✅ Basic accessibility (ARIA attributes)
- ✅ Keyboard navigation
- ✅ Production-ready for simple forms

**Defer to v2**:
- Icons and loading state (US2)
- Password toggle (US3)
- Floating label animation (US4 advanced)
- HelperText component (US5)
- Advanced states (US6)

---

## Task Count Summary

- **Total Tasks**: 167
- **Setup & Foundation**: 9 tasks (T001-T009)
- **User Story 1** (Core Input): 19 tasks (T010-T028)
- **User Story 2** (Icons/Loading): 16 tasks (T029-T044)
- **User Story 3** (Password): 16 tasks (T045-T060)
- **User Story 4** (Label): 19 tasks (T061-T079)
- **User Story 5** (HelperText/Validation): 16 tasks (T080-T095)
- **User Story 6** (Advanced States): 14 tasks (T096-T109)
- **User Story 7** (Accessibility): 14 tasks (T110-T123)
- **Storybook**: 13 tasks (T124-T136)
- **Integration**: 10 tasks (T137-T146)
- **E2E Tests**: 10 tasks (T147-T156)
- **Polish & Documentation**: 11 tasks (T157-T167)

**Parallelizable Tasks**: 89 tasks marked [P] (53% of total)

**Estimated Timeline**: 4 days with 3-4 developers working in parallel

---

## Validation Checklist

Before marking this feature complete, verify:

- [ ] All 167 tasks marked as complete
- [ ] All unit tests passing (40+ tests)
- [ ] All E2E tests passing (10+ tests)
- [ ] Storybook builds successfully (12+ stories)
- [ ] Demo app renders Input examples without errors
- [ ] Bundle size <5KB gzipped
- [ ] axe-core reports 0 accessibility violations
- [ ] TypeScript compiles with no errors (strict mode)
- [ ] All design tokens correctly referenced (no hardcoded values)
- [ ] README and CHANGELOG updated
- [ ] quickstart.md scenarios verified working
- [ ] Component exported from packages/ui/src/index.ts
- [ ] Lighthouse Accessibility score ≥95

---

## References

- **Specification**: `.specify/specs/005-input-component/spec.md`
- **Implementation Plan**: `specs/feat/005-input-component/plan.md`
- **Research**: `specs/feat/005-input-component/research.md`
- **Data Model**: `specs/feat/005-input-component/data-model.md`
- **API Contract**: `specs/feat/005-input-component/contracts/InputProps.ts`
- **CSS Classes**: `specs/feat/005-input-component/contracts/InputClasses.ts`
- **Quick Start**: `specs/feat/005-input-component/quickstart.md`
- **Feature Branch**: `feat/005-input-component`
