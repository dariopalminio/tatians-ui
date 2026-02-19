# Tasks: Reusable Checkbox Component

**Input**: Design documents from `.specify/specs/010-checkbox-component/`  
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅, quickstart.md ✅

**Tests**: Included — plan.md mandates Vitest + RTL unit tests and Playwright E2E tests. Constitution requires ≥60% coverage.

**Organization**: Tasks grouped by priority tier (P1 → P2 → P3) mapping to plan phases (A → B → C → D). Each task labeled with its user story for traceability.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Can run in parallel (different files or non-overlapping sections, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (US1–US7 from spec.md)
- All paths relative to repository root

---

## Phase 1: Setup

**Purpose**: Create component directory structure, types, and barrel exports.

- [ ] T001 Create component directory `packages/ui/src/components/Checkbox/`
- [ ] T002 [P] Create TypeScript types (`CheckboxColor`, `CheckboxSize`, `CheckboxRadius`, `CheckboxProps`) and `CHECKBOX_CSS_CLASSES` constant in `packages/ui/src/components/Checkbox/types.ts` — follow Input pattern with separate types file, frozen `as const` object for BEM classes, JSDoc on all exported types, validation arrays (`VALID_SIZES`, `VALID_COLORS`, `VALID_RADII`) for runtime fallback. Include `ariaLabel?: string` prop for accessible name when children are omitted
- [ ] T003 [P] Create barrel exports with `"use client"` directive in `packages/ui/src/components/Checkbox/index.ts` — export component, all types, and CSS class constants

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Component skeleton and base CSS that ALL user stories depend on.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T004 Create component skeleton in `packages/ui/src/components/Checkbox/Checkbox.tsx` — HTML structure: `<label class="ui-checkbox">` wrapping visually hidden `<input type="checkbox">`, `<span class="ui-checkbox__box"><span class="ui-checkbox__icon"></span></span>`, and conditional `<span class="ui-checkbox__label">{children}</span>`. Accept all props from `CheckboxProps`. Compose BEM classes via `array.filter(Boolean).join(" ")` pattern. Add `data-testid` support with `"ui-checkbox"` default. Pass `ariaLabel` prop as `aria-label` attribute on the native `<input>` element for labelless usage.
- [ ] T005 Create base CSS layout in `packages/ui/src/components/Checkbox/Checkbox.css` — root as `inline-flex` with `align-items: center` and `cursor: pointer`, visually hidden input (position absolute, 1px clip), box as `flex-shrink: 0` with `border: 2px solid var(--ui-border-default)` and default md dimensions (20×20px), icon centered inside box, label text baseline-aligned with `gap: var(--ui-space-sm)`, `transition: background-color 150ms ease, border-color 150ms ease` on box
- [ ] T006 Register Checkbox CSS import in `packages/ui/src/styles.css` — add `@import "./components/Checkbox/Checkbox.css";` following existing import pattern

**Checkpoint**: Component renders as an unstyled but structurally correct checkbox. Ready for feature implementation.

---

## Phase 3: Core Functionality — US1 + US2 + US7 (Priority: P1) 🎯 MVP

**Goal**: Functional checkbox with controlled toggle, disabled state, and full keyboard/screen-reader accessibility. This is the minimum viable component.

**Independent Test**: Render a Checkbox with `isSelected` and `onValueChange`, click to toggle, verify callback fires. Render with `isDisabled`, verify no toggle. Navigate with Tab + Space, verify keyboard operation.

### Implementation for P1 Stories

- [ ] T007 [US1] Implement controlled toggle logic in `packages/ui/src/components/Checkbox/Checkbox.tsx` — map `isSelected` → native `checked` attribute, attach `onChange` handler that calls `onValueChange(!isSelected)` when not disabled, apply `CHECKBOX_CSS_CLASSES.CHECKED` modifier class when `isSelected=true`
- [ ] T008 [US1] Add checked/unchecked visual states in `packages/ui/src/components/Checkbox/Checkbox.css` — unchecked: border-only with `var(--ui-border-default)`, checked: `background-color: var(--ui-action-primary)` + `border-color: var(--ui-action-primary)`. Checkmark via `::after` pseudo-element on `.ui-checkbox__icon` using border trick (width 30%, height 60%, `border: solid var(--ui-fg-on-primary)`, `border-width: 0 2px 2px 0`, `transform: rotate(45deg)`, `opacity: 0` → `opacity: 1` on checked). NOTE: unchecked hover border colors are handled per-color in T016 (Phase 4) — do NOT add primary-specific hover here
- [ ] T009 [US2] Implement disabled state in `packages/ui/src/components/Checkbox/Checkbox.tsx` — when `isDisabled=true`: set native `disabled` attribute, add `aria-disabled="true"`, apply `CHECKBOX_CSS_CLASSES.DISABLED` class, skip `onValueChange` call in handler, set `tabIndex={-1}` to remove from tab order
- [ ] T010 [US2] Add disabled visual styles in `packages/ui/src/components/Checkbox/Checkbox.css` — `.ui-checkbox--disabled`: `opacity: 0.5`, `cursor: not-allowed`, `pointer-events: none` (prevents hover effects). Disabled + checked retains checked appearance with reduced opacity
- [ ] T011 [US7] Add accessibility styles in `packages/ui/src/components/Checkbox/Checkbox.css` — focus-visible ring: `.ui-checkbox__input:focus-visible ~ .ui-checkbox__box` with `outline: 2px solid var(--ui-border-focus)` and `outline-offset: 2px`. Add `@media (prefers-reduced-motion: reduce)` to disable transitions on box and checkmark opacity

### Tests for P1 Stories

- [ ] T012 [US1] Write unit tests for basic toggle in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: renders without crashing, renders with children text, renders without children, calls `onValueChange(true)` on click when unchecked, calls `onValueChange(false)` on click when checked, clicking label text toggles (label click delegation), `data-testid="ui-checkbox"` present by default
- [ ] T013 [P] [US2] Write unit tests for disabled state in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: does not call `onValueChange` when disabled + clicked, has `disabled` attribute on input, has `aria-disabled="true"`, applies `ui-checkbox--disabled` class, disabled checkbox is not focusable (`tabIndex={-1}`)
- [ ] T014 [P] [US7] Write unit tests for accessibility in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: receives focus via Tab (user-event `tab()`), toggles on Space key press, has implicit `role="checkbox"` (native input), `checked` attribute reflects `isSelected` prop, `ariaLabel` prop maps to `aria-label` on native input, checkbox without children + with `ariaLabel` passes axe-core, axe-core accessibility check passes (no A/AA violations)

**Checkpoint**: Core Checkbox is fully functional — toggles, disables, keyboard-accessible, screen-reader announced. MVP complete. Stories 1, 2, 7 pass.

---

## Phase 4: Visual Variants — US3 (Size) + US4 (Color) (Priority: P2)

**Goal**: Full visual customization with 3 sizes × 6 colors. Runtime prop validation with graceful fallback.

**Independent Test**: Render Checkbox with each `size` value, verify BEM class. Render with each `color` value when checked, verify BEM class. Pass invalid prop, verify fallback to default.

### Implementation for P2 Stories

- [ ] T015 [P] [US3] Add size modifier styles in `packages/ui/src/components/Checkbox/Checkbox.css` — `.ui-checkbox--sm`: box 16×16px, checkmark border-width 1.5px, label `font-size: var(--ui-font-size-xs)`, gap `var(--ui-space-xs)`. `.ui-checkbox--md`: box 20×20px (default, already base), checkmark border-width 2px, label `font-size: var(--ui-font-size-sm)`, gap `var(--ui-space-sm)`. `.ui-checkbox--lg`: box 24×24px, checkmark border-width 2.5px, label `font-size: var(--ui-font-size-md)`, gap `var(--ui-space-sm)`
- [ ] T016 [P] [US4] Add color modifier styles in `packages/ui/src/components/Checkbox/Checkbox.css` — for each of 6 colors (default, primary, secondary, success, warning, danger): `.ui-checkbox--{color}.ui-checkbox--checked .ui-checkbox__box` → `background-color: var(--ui-action-{color})`, `border-color: var(--ui-action-{color})`. Hover (unchecked): `.ui-checkbox--{color}:not(.ui-checkbox--disabled):not(.ui-checkbox--checked):hover .ui-checkbox__box` → `border-color: var(--ui-action-{color}-hover)`. Hover (checked): `.ui-checkbox--{color}.ui-checkbox--checked:not(.ui-checkbox--disabled):hover .ui-checkbox__box` → `background-color: var(--ui-action-{color}-hover)`
- [ ] T017 Implement runtime prop validation in `packages/ui/src/components/Checkbox/Checkbox.tsx` — use `VALID_SIZES`, `VALID_COLORS`, `VALID_RADII` arrays from types.ts. Validate each prop with `.includes()` check, fallback to defaults (`"md"`, `"primary"`, `"md"`). Add `console.warn()` in development (`process.env.NODE_ENV !== "production"`) for invalid values, following Button component pattern

### Tests for P2 Stories

- [ ] T018 [P] [US3] Write unit tests for size variants in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: applies `ui-checkbox--sm` class for `size="sm"`, applies `ui-checkbox--md` for `size="md"`, applies `ui-checkbox--lg` for `size="lg"`, falls back to `ui-checkbox--md` for invalid size value
- [ ] T019 [P] [US4] Write unit tests for color variants in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: applies `ui-checkbox--{color}` class for each of 6 valid colors, falls back to `ui-checkbox--primary` for invalid color value, checked variant has correct class combination
- [ ] T020 [P] Write unit tests for testId prop in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: default `data-testid="ui-checkbox"` is present, custom `testId="custom-id"` overrides default

**Checkpoint**: Checkbox supports all 3 sizes × 6 colors with proper validation. Stories 3, 4 pass. All visual combinations render correctly.

---

## Phase 5: Advanced Variants — US5 (Radius) + US6 (Line-through) (Priority: P3)

**Goal**: Radius customization, line-through label effect, className extension, and edge case handling.

**Independent Test**: Render with each `radius` value, verify BEM class. Render with `lineThrough` + `isSelected=true`, verify line-through style. Pass custom `className`, verify it appends to root.

### Implementation for P3 Stories

- [ ] T021 [P] [US5] Add radius modifier styles in `packages/ui/src/components/Checkbox/Checkbox.css` — `.ui-checkbox--radius-none .ui-checkbox__box`: `border-radius: var(--ui-radius-none)`. `.ui-checkbox--radius-sm .ui-checkbox__box`: `border-radius: var(--ui-radius-sm)`. `.ui-checkbox--radius-md .ui-checkbox__box`: `border-radius: var(--ui-radius-md)`. `.ui-checkbox--radius-lg .ui-checkbox__box`: `border-radius: var(--ui-radius-lg)`. `.ui-checkbox--radius-full .ui-checkbox__box`: `border-radius: var(--ui-radius-full)`
- [ ] T022 [P] [US6] Add lineThrough modifier style in `packages/ui/src/components/Checkbox/Checkbox.css` — `.ui-checkbox--line-through.ui-checkbox--checked .ui-checkbox__label`: `text-decoration: line-through`. Ensure no line-through when unchecked (style only applies when both modifier AND checked class present)
- [ ] T023 Implement className passthrough in `packages/ui/src/components/Checkbox/Checkbox.tsx` — append consumer `className` to the root element's BEM classes without replacing base classes. Apply `CHECKBOX_CSS_CLASSES.LINE_THROUGH` modifier when `lineThrough=true` (visual effect is CSS-controlled based on checked state)

### Tests for P3 Stories

- [ ] T024 [P] [US5] Write unit tests for radius variants in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: applies `ui-checkbox--radius-{value}` class for each of 5 valid radii (none, sm, md, lg, full), falls back to `ui-checkbox--radius-md` for invalid radius
- [ ] T025 [P] [US6] Write unit tests for lineThrough effect in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: applies `ui-checkbox--line-through` class when `lineThrough=true`, class present regardless of `isSelected` (CSS handles conditional display), label text visually shows line-through only when also checked
- [ ] T026 [P] Write unit tests for className, render stability, and edge cases in `packages/ui/src/components/Checkbox/Checkbox.test.tsx` — test cases: custom `className` appended to root element, base classes preserved when custom className added, rapid sequential clicks produce correct `onValueChange` callbacks, re-render with same `isSelected` value produces identical DOM output (SC-008 coverage), re-render with same props is stable (no side effects)

**Checkpoint**: All 6 user stories pass. Full visual customization operational. Edge cases handled.

---

## Phase 6: Integration & Documentation

**Purpose**: Export from library, Storybook documentation, demo app integration, E2E tests, and build validation.

- [ ] T027 Export Checkbox component and types from `packages/ui/src/index.ts` — add named exports: `Checkbox`, `CheckboxProps`, `CheckboxColor`, `CheckboxSize`, `CheckboxRadius`, `CHECKBOX_CSS_CLASSES` following existing export pattern
- [ ] T028 [P] Create Storybook stories in `packages/ui/src/components/Checkbox/Checkbox.stories.tsx` — stories: Default, AllSizes, AllColors, AllRadii, Disabled, DisabledChecked, LineThrough, WithoutLabel, CustomClassName, CustomTestId. Include controls for all props. Follow existing Button.stories pattern
- [ ] T029 [P] Create CheckboxDemo component in `apps/demo/src/components/CheckboxDemo.tsx` — demonstrate all variants: basic toggle with state, sizes, colors, radii, disabled, lineThrough, without label. Use `useState` for controlled state. Follow existing ButtonDemo/InputDemo pattern
- [ ] T030 Create CheckboxPage in `apps/demo/src/pages/CheckboxPage.tsx` — wrap CheckboxDemo in demo page layout, following ButtonPage/InputPage pattern
- [ ] T031 Add Checkbox route to `apps/demo/src/App.tsx` — add navigation link and route for CheckboxPage following existing routing pattern
- [ ] T032 [P] Create E2E test spec in `apps/demo/e2e/specs/components/checkbox.spec.ts` — test scenarios: checkbox toggles on click, checkbox toggles on Space key, disabled checkbox does not toggle. Create `apps/demo/e2e/pages/CheckboxPage.ts` page object if needed
- [ ] T033 Verify library build passes with `pnpm build` from monorepo root — ensure tsup bundles Checkbox component, types are emitted, CSS is included in `dist/styles.css`
- [ ] T034 Run full test suite with `pnpm test` — validate unit tests pass and coverage ≥60% for Checkbox component
- [ ] T035 Run quickstart.md validation — verify all code examples from `quickstart.md` work correctly when used with the built library
- [ ] T036 Update README.md to include Checkbox in the component list and add basic usage example (if applicable per Definition of Done)

**Checkpoint**: Component fully integrated. Library builds. All tests green. Documentation complete.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Phase 1 (T001, T002, T003) — BLOCKS all user stories
- **Core P1 (Phase 3)**: Depends on Phase 2 — delivers MVP
- **Visual P2 (Phase 4)**: Depends on Phase 3 (core toggle + BEM composition must exist)
- **Advanced P3 (Phase 5)**: Depends on Phase 3 (core must exist); can run in parallel with Phase 4 since they touch different CSS sections
- **Integration (Phase 6)**: Depends on Phase 3 minimum (MVP); ideally after Phase 5 for full coverage

### User Story Dependencies

| Story | Phase | Depends On | Can Parallel With |
|-------|-------|------------|-------------------|
| US1 (Basic Toggle) | 3 | Phase 2 | — |
| US2 (Disabled) | 3 | US1 (same phase, sequential) | — |
| US7 (Accessibility) | 3 | US1 (same phase, sequential) | — |
| US3 (Size) | 4 | Phase 3 complete | US4 |
| US4 (Color) | 4 | Phase 3 complete | US3 |
| US5 (Radius) | 5 | Phase 3 complete | US6, US3, US4 |
| US6 (Line-through) | 5 | Phase 3 complete | US5, US3, US4 |

### Within Each Phase

- Implementation tasks before test tasks (tests need component to exist)
- CSS additions marked [P] within the same phase can run in parallel (different CSS sections)
- Test tasks marked [P] can run in parallel (different describe blocks in same file)

### Parallel Opportunities

```
Phase 1: T002 ║ T003 (both [P], different files)

Phase 3: T007 → T008 → T009 → T010 → T011 (sequential, same files)
         Then: T012 → T013 ║ T014 (tests [P])

Phase 4: T015 ║ T016 (both [P], different CSS sections)
         T017 (sequential, depends on validation arrays from types.ts)
         T018 ║ T019 ║ T020 (all [P] tests)

Phase 5: T021 ║ T022 (both [P], different CSS sections)
         T023 (sequential, component logic)
         T024 ║ T025 ║ T026 (all [P] tests)

Phase 6: T028 ║ T029 ║ T032 (all [P], different files)
```

---

## Implementation Strategy

### MVP First (Phase 1 + 2 + 3 Only)

1. Complete Phase 1: Setup (3 tasks)
2. Complete Phase 2: Foundational (3 tasks)
3. Complete Phase 3: Core P1 (8 tasks)
4. **STOP and VALIDATE**: Test US1 + US2 + US7 independently
5. Checkbox toggles, disables, and is accessible → MVP ready

### Incremental Delivery

1. Setup + Foundational → Structure ready
2. Phase 3 (P1) → Core checkbox works → **MVP! Can demo.**
3. Phase 4 (P2) → Visual variants → Richer component
4. Phase 5 (P3) → Advanced features → Full feature set
5. Phase 6 → Integrated, documented, tested → **Release ready**

Each phase adds value without breaking previous phases.

---

## Summary

| Phase | Tasks | Parallel Tasks | Stories Covered |
|-------|-------|----------------|-----------------|
| 1. Setup | 3 | 2 | — |
| 2. Foundational | 3 | 0 | — |
| 3. Core P1 (MVP) | 8 | 2 | US1, US2, US7 |
| 4. Visual P2 | 6 | 5 | US3, US4 |
| 5. Advanced P3 | 6 | 5 | US5, US6 |
| 6. Integration | 10 | 3 | — |
| **Total** | **36** | **17** | **7/7** |
