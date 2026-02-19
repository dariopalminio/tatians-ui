# Tasks: CheckboxGroup Component

**Input**: Design documents from `.specify/specs/011-checkbox-group-component/`

---

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Create component directory: `packages/ui/src/components/CheckboxGroup/`
- [ ] T002 [P] Create `CheckboxGroup.tsx` file for main component
- [ ] T003 [P] Create `CheckboxGroup.css` for styles (BEM, CSS variables)
- [ ] T004 [P] Create `CheckboxGroup.stories.tsx` for Storybook docs
- [ ] T005 [P] Create `CheckboxGroup.test.tsx` for Vitest unit tests
- [ ] T006 [P] Create `index.ts` with "use client" export

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T007 [P] Implement React Context for CheckboxGroup state coordination in `CheckboxGroup.tsx`
- [ ] T008 [P] Define CheckboxGroupProps interface in `contracts/CheckboxGroupProps.ts`
- [ ] T009 [P] Define BEM class constants in `contracts/CheckboxGroupClasses.ts`
- [ ] T010 [P] Import and validate Checkbox component from `packages/ui/src/components/Checkbox/`
- [ ] T011 [P] Setup accessibility testing with axe-core in `CheckboxGroup.test.tsx`

---

## Phase 3: User Story 1 - Selección múltiple básica (P1) 🎯 MVP

**Goal**: Permitir selección múltiple de opciones, con valores por defecto
**Independent Test**: Renderizar CheckboxGroup con `defaultValue`, verificar selección inicial y cambios

- [ ] T012 [US1] Implement `defaultValue` prop logic in `CheckboxGroup.tsx`
- [ ] T013 [US1] Render children and manage selection state (array of values)
- [ ] T014 [US1] Implement click handler to update selection array
- [ ] T015 [US1] Write unit tests for defaultValue and selection logic in `CheckboxGroup.test.tsx`

---

## Phase 4: User Story 2 - Componente controlado (P1)

**Goal**: Permitir control externo del estado con `value` y `onValueChange`
**Independent Test**: Renderizar CheckboxGroup controlado, verificar callback y estado

- [ ] T016 [US2] Implement controlled mode with `value` and `onValueChange` in `CheckboxGroup.tsx`
- [ ] T017 [US2] Ensure controlled mode overrides defaultValue
- [ ] T018 [US2] Write unit tests for controlled mode in `CheckboxGroup.test.tsx`

---

## Phase 5: User Story 3 - Label del grupo (P1)

**Goal**: Mostrar título/label descriptivo
**Independent Test**: Renderizar con `label`, verificar visibilidad y ARIA

- [ ] T019 [US3] Implement `label` prop and render logic in `CheckboxGroup.tsx`
- [ ] T020 [US3] Add ARIA attributes for accessibility (`aria-labelledby`)
- [ ] T021 [US3] Write unit tests for label rendering and ARIA in `CheckboxGroup.test.tsx`

---

## Phase 6: User Story 4 - Estado deshabilitado (P2)

**Goal**: Deshabilitar todo el grupo
**Independent Test**: Renderizar con `isDisabled`, verificar que ningún Checkbox responde

- [ ] T022 [US4] Implement `isDisabled` prop logic in `CheckboxGroup.tsx`
- [ ] T023 [US4] Propagate disabled state to all Checkbox children
- [ ] T024 [US4] Apply BEM class and visual styles for disabled state
- [ ] T025 [US4] Write unit tests for disabled group in `CheckboxGroup.test.tsx`

---

## Phase 7: User Story 5 - Orientación del grupo (P2)

**Goal**: Controlar orientación visual (vertical/horizontal)
**Independent Test**: Renderizar con `orientation`, verificar layout

- [ ] T026 [US5] Implement `orientation` prop logic in `CheckboxGroup.tsx`
- [ ] T027 [US5] Apply BEM class for horizontal layout
- [ ] T028 [US5] Write unit tests for orientation in `CheckboxGroup.test.tsx`

---

## Phase 8: User Story 6 - Validación requerida (P2)

**Goal**: Indicar campo obligatorio
**Independent Test**: Renderizar con `isRequired`, verificar indicador visual y ARIA

- [ ] T029 [US6] Implement `isRequired` prop logic in `CheckboxGroup.tsx`
- [ ] T030 [US6] Add ARIA attribute `aria-required`
- [ ] T031 [US6] Show required indicator (asterisco) next to label
- [ ] T032 [US6] Write unit tests for required state in `CheckboxGroup.test.tsx`

---

## Phase 9: User Story 7 - Estado inválido y descripción (P2)

**Goal**: Mostrar estado inválido y descripción
**Independent Test**: Renderizar con `isInvalid` y `description`, verificar estilos y ARIA

- [ ] T033 [US7] Implement `isInvalid` prop logic in `CheckboxGroup.tsx`
- [ ] T034 [US7] Implement `description` prop rendering and ARIA (`aria-describedby`)
- [ ] T035 [US7] Apply BEM class and visual styles for invalid state
- [ ] T036 [US7] Write unit tests for invalid state and description in `CheckboxGroup.test.tsx`

---

## Phase 10: User Story 8 - Color semántico del grupo (P3)

**Goal**: Propagar color semántico a los Checkbox hijos
**Independent Test**: Renderizar con `color`, verificar estilos y propagación

- [ ] T037 [US8] Implement `color` prop logic in `CheckboxGroup.tsx`
- [ ] T038 [US8] Propagate color to Checkbox children unless overridden
- [ ] T039 [US8] Write unit tests for color propagation in `CheckboxGroup.test.tsx`

---

## Phase 11: User Story 9 - Accesibilidad completa (P1)

**Goal**: Cumplir WCAG 2.1 AA, navegación por teclado, ARIA
**Independent Test**: Navegar con Tab, verificar ARIA y foco

- [ ] T040 [US9] Implement `role="group"` and ARIA attributes in `CheckboxGroup.tsx`
- [ ] T041 [US9] Ensure keyboard navigation between Checkbox children
- [ ] T042 [US9] Write accessibility tests with axe-core in `CheckboxGroup.test.tsx`

---

## Phase 12: Documentation & Demo (Constitution Gates)

- [ ] T040 Add Storybook stories for CheckboxGroup in CheckboxGroup.stories.tsx (cover all props, edge cases, accessibility)
- [ ] T041 Add demo usage in apps/demo/src/App.tsx
- [ ] T042 Validate accessibility with axe-core and document results
- [ ] T043 Ensure minimum 60% test coverage for CheckboxGroup
- [ ] T044 Export CheckboxGroup from packages/ui/src/index.ts
- [ ] T045 Add "use client" directive in index.ts
- [ ] T046 Ensure CSS tokens (--ui-*) are used for all visual styles in CheckboxGroup.css
- [ ] T047 Add prefers-reduced-motion support in CheckboxGroup.tsx
- [ ] T048 Implement testId prop and default data-testid in CheckboxGroup.tsx

---

## Phase 13: Edge Cases & Validation

- [ ] T049 Add unit test for rendering non-Checkbox children in CheckboxGroup (should be ignored in selection logic)
- [ ] T050 Add validation/warning for duplicate Checkbox values (consumer responsibility)

---

## Phase 14: Demo App Integration

- [ ] T051 Create CheckboxGroupDemo.tsx in apps/demo/src/components/ (functional, accessible demo)
- [ ] T052 Create CheckboxGroupPage.tsx in apps/demo/src/pages/ (dedicated demo page)
- [ ] T053 Add route entry for CheckboxGroup in apps/demo/src/App.tsx (label: "CheckboxGroup", path: "/checkboxgroup", icon: 🟦)
- [ ] T054 Add menu entry for CheckboxGroup in apps/demo/src/sidebar/index.tsx (label: "CheckboxGroup", path: "/checkboxgroup", icon: 🟦)
- [ ] T055 Ensure demo page references and showcases CheckboxGroup component

---

## Final Phase: Polish & Cross-Cutting Concerns

- [ ] T051 [P] Add responsive styles to `CheckboxGroup.css`
- [ ] T052 [P] Ensure extensibility via `className` prop
- [ ] T053 [P] Export CheckboxGroup from `packages/ui/src/index.ts`
- [ ] T054 [P] Add demo usage in `apps/demo/src/App.tsx`
- [ ] T055 [P] Add Storybook stories for all states in `CheckboxGroup.stories.tsx`
- [ ] T056 [P] Update README.md with usage and props

---

## Dependencies & Execution Order

- Setup and foundational tasks must be completed before user story phases
- User stories can be implemented independently after foundation
- Parallel tasks marked [P] can be executed simultaneously

---

## Parallel Execution Examples

- T002, T003, T004, T005, T006 can run in parallel
- T007, T008, T009, T010, T011 can run in parallel
- Each user story phase can be implemented/tested independently

---

## MVP Scope

- Phase 3 (User Story 1) is the MVP: selección múltiple básica con valores por defecto

---

## Format Validation

- All tasks follow checklist format: `- [ ] TXXX [P?] [US?] Description with file path`
- Each task specifies exact file path
- User story tasks are grouped and independently testable
