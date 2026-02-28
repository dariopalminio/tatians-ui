# Tasks: CheckboxGroup Component

**Input**: Design documents from `.specify/specs/011-checkbox-group-component/`

---

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 Create component directory: `packages/ui/src/components/CheckboxGroup/`
- [x] T002 [P] Create `CheckboxGroup.tsx` file for main component
- [x] T003 [P] Create `CheckboxGroup.css` for styles (BEM, CSS variables)
- [x] T004 [P] Create `CheckboxGroup.stories.tsx` for Storybook docs
- [x] T005 [P] Create `CheckboxGroup.test.tsx` for Vitest unit tests
- [x] T006 [P] Create `index.ts` with "use client" export

---

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T007 [P] Implement React Context for CheckboxGroup state coordination in `CheckboxGroupContext.ts`
- [x] T008 [P] Define CheckboxGroupProps interface in `CheckboxGroup.tsx`
- [x] T009 [P] Define BEM class constants in `CheckboxGroup.tsx` (CHECKBOX_GROUP_CSS_CLASSES)
- [x] T010 [P] Import and validate Checkbox component from `packages/ui/src/components/Checkbox/`
- [x] T011 [P] Setup accessibility testing in `CheckboxGroup.test.tsx`

---

## Phase 3: User Story 1 - Selección múltiple básica (P1) 🎯 MVP

**Goal**: Permitir selección múltiple de opciones, con valores por defecto
**Independent Test**: Renderizar CheckboxGroup con `defaultValue`, verificar selección inicial y cambios

- [x] T012 [US1] Implement `defaultValue` prop logic in `CheckboxGroup.tsx`
- [x] T013 [US1] Render children and manage selection state (array of values)
- [x] T014 [US1] Implement click handler to update selection array
- [x] T015 [US1] Write unit tests for defaultValue and selection logic in `CheckboxGroup.test.tsx`

---

## Phase 4: User Story 2 - Componente controlado (P1)

**Goal**: Permitir control externo del estado con `value` y `onValueChange`
**Independent Test**: Renderizar CheckboxGroup controlado, verificar callback y estado

- [x] T016 [US2] Implement controlled mode with `value` and `onValueChange` in `CheckboxGroup.tsx`
- [x] T017 [US2] Ensure controlled mode overrides defaultValue
- [x] T018 [US2] Write unit tests for controlled mode in `CheckboxGroup.test.tsx`

---

## Phase 5: User Story 3 - Label del grupo (P1)

**Goal**: Mostrar título/label descriptivo
**Independent Test**: Renderizar con `label`, verificar visibilidad y ARIA

- [x] T019 [US3] Implement `label` prop and render logic in `CheckboxGroup.tsx`
- [x] T020 [US3] Add ARIA attributes for accessibility (`aria-labelledby`)
- [x] T021 [US3] Write unit tests for label rendering and ARIA in `CheckboxGroup.test.tsx`

---

## Phase 6: User Story 4 - Estado deshabilitado (P2)

**Goal**: Deshabilitar todo el grupo
**Independent Test**: Renderizar con `isDisabled`, verificar que ningún Checkbox responde

- [x] T022 [US4] Implement `isDisabled` prop logic in `CheckboxGroup.tsx`
- [x] T023 [US4] Propagate disabled state to all Checkbox children via Context
- [x] T024 [US4] Apply BEM class and visual styles for disabled state
- [x] T025 [US4] Write unit tests for disabled group in `CheckboxGroup.test.tsx`

---

## Phase 7: User Story 5 - Orientación del grupo (P2)

**Goal**: Controlar orientación visual (vertical/horizontal)
**Independent Test**: Renderizar con `orientation`, verificar layout

- [x] T026 [US5] Implement `orientation` prop logic in `CheckboxGroup.tsx`
- [x] T027 [US5] Apply BEM class for horizontal layout
- [x] T028 [US5] Write unit tests for orientation in `CheckboxGroup.test.tsx`

---

## Phase 8: User Story 6 - Validación requerida (P2)

**Goal**: Indicar campo obligatorio
**Independent Test**: Renderizar con `isRequired`, verificar indicador visual y ARIA

- [x] T029 [US6] Implement `isRequired` prop logic in `CheckboxGroup.tsx`
- [x] T030 [US6] Add ARIA attribute `aria-required`
- [x] T031 [US6] Show required indicator (asterisco) next to label
- [x] T032 [US6] Write unit tests for required state in `CheckboxGroup.test.tsx`

---

## Phase 9: User Story 7 - Estado inválido y descripción (P2)

**Goal**: Mostrar estado inválido y descripción
**Independent Test**: Renderizar con `isInvalid` y `description`, verificar estilos y ARIA

- [x] T033 [US7] Implement `isInvalid` prop logic in `CheckboxGroup.tsx`
- [x] T034 [US7] Implement `description` prop rendering and ARIA (`aria-describedby`)
- [x] T035 [US7] Apply BEM class and visual styles for invalid state
- [x] T036 [US7] Write unit tests for invalid state and description in `CheckboxGroup.test.tsx`

---

## Phase 10: User Story 8 - Color semántico del grupo (P3)

**Goal**: Propagar color semántico a los Checkbox hijos
**Independent Test**: Renderizar con `color`, verificar estilos y propagación

- [x] T037 [US8] Implement `color` prop logic in `CheckboxGroup.tsx`
- [x] T038 [US8] Propagate color to Checkbox children via Context
- [x] T039 [US8] Write unit tests for color propagation in `CheckboxGroup.test.tsx`

---

## Phase 11: User Story 9 - Accesibilidad completa (P1)

**Goal**: Cumplir WCAG 2.1 AA, navegación por teclado, ARIA
**Independent Test**: Navegar con Tab, verificar ARIA y foco

- [x] T040 [US9] Implement `role="group"` and ARIA attributes in `CheckboxGroup.tsx`
- [x] T041 [US9] Ensure keyboard navigation between Checkbox children
- [x] T042 [US9] Write accessibility tests in `CheckboxGroup.test.tsx`

---

## Phase 12: Documentation & Demo (Constitution Gates)

- [x] T040 Add Storybook stories for CheckboxGroup in CheckboxGroup.stories.tsx (cover all props, edge cases, accessibility)
- [x] T041 Add demo usage in apps/demo/src/App.tsx
- [x] T042 Validate accessibility via ARIA attribute tests
- [x] T043 Ensure minimum 60% test coverage for CheckboxGroup (40 tests)
- [x] T044 Export CheckboxGroup from packages/ui/src/index.ts
- [x] T045 Add "use client" directive in index.ts
- [x] T046 Ensure CSS tokens (--ui-*) are used for all visual styles in CheckboxGroup.css
- [x] T047 Add prefers-reduced-motion support in CheckboxGroup.css
- [x] T048 Implement testId prop and default data-testid in CheckboxGroup.tsx

---

## Phase 13: Edge Cases & Validation

- [x] T049 Add unit test for rendering non-Checkbox children in CheckboxGroup (should be ignored in selection logic)
- [x] T050 Duplicate Checkbox values documented as consumer responsibility (per spec)

---

## Phase 14: Demo App Integration

- [x] T051 Create CheckboxGroupDemo.tsx in apps/demo/src/components/ (functional, accessible demo)
- [x] T052 Create CheckboxGroupPage.tsx in apps/demo/src/pages/ (dedicated demo page)
- [x] T053 Add route entry for CheckboxGroup in apps/demo/src/App.tsx (path: "/checkbox-group")
- [x] T054 Add menu entry for CheckboxGroup in apps/demo/src/components/Layout.tsx
- [x] T055 Ensure demo page references and showcases CheckboxGroup component

---

## Final Phase: Polish & Cross-Cutting Concerns

- [x] T051 [P] Add responsive styles to `CheckboxGroup.css` (flex-wrap for horizontal)
- [x] T052 [P] Ensure extensibility via `className` prop
- [x] T053 [P] Export CheckboxGroup from `packages/ui/src/index.ts`
- [x] T054 [P] Add demo usage in `apps/demo/src/App.tsx`
- [x] T055 [P] Add Storybook stories for all states in `CheckboxGroup.stories.tsx`
- [ ] T056 [P] Update README.md with usage and props (deferred to documentation phase)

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

- All tasks follow checklist format: `- [x] TXXX [P?] [US?] Description with file path`
- Each task specifies exact file path
- User story tasks are grouped and independently testable
