# Tasks: Select Component

**Input**: Design documents from `.specify/specs/028-select-component/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Se incluyen tareas de pruebas porque la especificacion y la constitucion del proyecto exigen cobertura unitaria/E2E y validaciones de accesibilidad.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., [US1], [US2], [US3])
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar estructura base de archivos para el nuevo componente y puntos de integracion.

- [ ] T001 Create Select component directory structure in `packages/ui/src/components/Select/`
- [ ] T002 [P] Create initial barrel file for component exports in `packages/ui/src/components/Select/index.ts`
- [ ] T003 [P] Validate contract coverage against implementation scenarios in `.specify/specs/028-select-component/contracts/select-component-behavior.openapi.yaml`
- [ ] T004 [P] Create initial demo scaffolding component in `apps/demo/src/components/SelectDemo.tsx`
- [ ] T005 [P] Create initial E2E spec scaffolding for Select in `apps/demo/e2e/specs/components/select.spec.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Infraestructura compartida que bloquea la implementacion de todas las historias.

**CRITICAL**: No user story work can begin until this phase is complete.

- [ ] T006 Define shared public/internal types for Select entities and state in `packages/ui/src/components/Select/Select.types.ts`
- [ ] T007 Implement shared selection-state helpers (single/multiple, ordering, reconciliation) in `packages/ui/src/components/Select/Select.state.ts`
- [ ] T008 [P] Implement option integrity validation (fail-fast duplicate keys) in `packages/ui/src/components/Select/Select.validation.ts`
- [ ] T009 [P] Implement shared accessibility helpers for trigger/listbox/options in `packages/ui/src/components/Select/Select.a11y.ts`
- [ ] T010 Create base Select styles (BEM + semantic tokens + variants/sizes/radius) in `packages/ui/src/components/Select/Select.css`
- [ ] T011 Wire component export in root public API file `packages/ui/src/index.ts`
- [ ] T012 Add JSDoc for public APIs and props in `packages/ui/src/components/Select/Select.tsx`, `packages/ui/src/components/Select/Select.types.ts`, `packages/ui/src/components/Select/SelectItem.tsx`, and `packages/ui/src/components/Select/SelectSection.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin.

---

## Phase 3: User Story 1 - Seleccionar opcion en formulario (Priority: P1) 🎯 MVP

**Goal**: Entregar `Select` funcional para seleccion simple/multiple con placeholder y render base.

**Independent Test**: Renderizar una pagina con un `Select` simple y otro multiple, abrir desplegable, seleccionar opciones y validar estado visible en UI.

### Tests for User Story 1

- [ ] T013 [P] [US1] Add unit tests for single selection flow in `packages/ui/src/components/Select/Select.test.tsx`
- [ ] T014 [P] [US1] Add unit tests for multiple selection toggle flow in `packages/ui/src/components/Select/Select.test.tsx`
- [ ] T015 [P] [US1] Add accessibility keyboard/focus tests for base interactions in `packages/ui/src/components/Select/Select.test.tsx`
- [ ] T016 [P] [US1] Add E2E scenario for static simple/multiple selection in `apps/demo/e2e/specs/components/select.spec.ts`
- [ ] T017 [P] [US1] Add empty-state tests (no options available) in `packages/ui/src/components/Select/Select.test.tsx` and `apps/demo/e2e/specs/components/select.spec.ts`

### Implementation for User Story 1

- [ ] T018 [US1] Implement `SelectItem` rendering and registration behavior in `packages/ui/src/components/Select/SelectItem.tsx`
- [ ] T019 [US1] Implement core `Select` single/multiple selection behavior in `packages/ui/src/components/Select/Select.tsx`
- [ ] T020 [US1] Implement placeholder/label/description rendering rules in `packages/ui/src/components/Select/Select.tsx`
- [ ] T021 [US1] Implement explicit empty-state UI when no options are available in `packages/ui/src/components/Select/Select.tsx`
- [ ] T022 [US1] Add US1 stories (single + multiple + placeholder + empty-state) in `packages/ui/src/components/Select/Select.stories.tsx`
- [ ] T023 [US1] Implement static options demo examples in `apps/demo/src/components/SelectDemo.tsx`
- [ ] T024 [US1] Create demo page container for Select in `apps/demo/src/pages/SelectPage.tsx`
- [ ] T025 [US1] Register Select page route in `apps/demo/src/App.tsx`
- [ ] T026 [US1] Add Select navigation entry in `apps/demo/src/components/SidebarDemo.tsx`

**Checkpoint**: User Story 1 should be fully functional and testable as MVP.

---

## Phase 4: User Story 2 - Consumir opciones estaticas y dinamicas (Priority: P2)

**Goal**: Soportar opciones dinamicas, secciones y reconciliacion automatica de seleccion.

**Independent Test**: Simular recarga de dataset dinamico y comprobar que solo sobreviven keys validas, incluyendo grupos con `SelectSection`.

### Tests for User Story 2

- [ ] T027 [P] [US2] Add unit tests for dynamic options reconciliation in `packages/ui/src/components/Select/Select.test.tsx`
- [ ] T028 [P] [US2] Add unit tests for duplicate keys fail-fast validation in `packages/ui/src/components/Select/Select.test.tsx`
- [ ] T029 [P] [US2] Add E2E scenario for dynamic options updates in `apps/demo/e2e/specs/components/select.spec.ts`
- [ ] T030 [P] [US2] Add contract-alignment tests for reconciliation behavior in `packages/ui/src/components/Select/Select.contract.test.ts`

### Implementation for User Story 2

- [ ] T031 [US2] Implement `SelectSection` grouping behavior in `packages/ui/src/components/Select/SelectSection.tsx`
- [ ] T032 [US2] Implement dynamic options reconciliation in `packages/ui/src/components/Select/Select.tsx`
- [ ] T033 [US2] Integrate duplicate key detection into render pipeline in `packages/ui/src/components/Select/Select.tsx`
- [ ] T034 [US2] Add grouped and dynamic stories in `packages/ui/src/components/Select/Select.stories.tsx`
- [ ] T035 [US2] Add dynamic data source example in `apps/demo/src/components/SelectDemo.tsx`

**Checkpoint**: User Stories 1 and 2 should work independently and together.

---

## Phase 5: User Story 3 - Controlar estado de seleccion y apertura externamente (Priority: P3)

**Goal**: Habilitar patron controlado completo para `selectedKeys` y `isOpen` con callbacks consistentes.

**Independent Test**: Usar controles externos para cambiar `selectedKeys`/`isOpen` y verificar sincronizacion bidireccional sin estados inconsistentes.

### Tests for User Story 3

- [ ] T036 [P] [US3] Add unit tests for controlled selection contract (`string`/`Set<string>`) in `packages/ui/src/components/Select/Select.test.tsx`
- [ ] T037 [P] [US3] Add unit tests for controlled open-state behavior in `packages/ui/src/components/Select/Select.test.tsx`
- [ ] T038 [P] [US3] Add E2E scenario for externally controlled open/select in `apps/demo/e2e/specs/components/select.spec.ts`
- [ ] T039 [P] [US3] Add contract-alignment tests for open-state endpoint behavior in `packages/ui/src/components/Select/Select.contract.test.ts`

### Implementation for User Story 3

- [ ] T040 [US3] Implement controlled selection wiring (`selectedKeys`, `onSelectionChange`) in `packages/ui/src/components/Select/Select.tsx`
- [ ] T041 [US3] Implement controlled open-state wiring (`isOpen`, `onOpenChange`) in `packages/ui/src/components/Select/Select.tsx`
- [ ] T042 [US3] Implement mode transition rule multiple-to-single preserving first selected key in `packages/ui/src/components/Select/Select.tsx`
- [ ] T043 [US3] Add controlled usage stories in `packages/ui/src/components/Select/Select.stories.tsx`
- [ ] T044 [US3] Add controlled-open demo with external trigger in `apps/demo/src/components/SelectDemo.tsx`

**Checkpoint**: All user stories should now be independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Mejoras transversales y validaciones finales.

- [ ] T045 [P] Run and fix full Select unit suite in `packages/ui/src/components/Select/Select.test.tsx`
- [ ] T046 [P] Run and fix Select E2E suite in `apps/demo/e2e/specs/components/select.spec.ts`
- [ ] T047 [P] Run coverage gate and ensure minimum 60% per component for Select in `packages/ui` (e.g., `pnpm -C packages/ui test:coverage`)
- [ ] T048 [P] Validate quickstart scenarios against implementation in `.specify/specs/028-select-component/quickstart.md`
- [ ] T049 Update component documentation and public usage notes in `packages/ui/README.md`
- [ ] T050 Final API export and typing audit for Select family in `packages/ui/src/index.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: No dependencies.
- **Phase 2 (Foundational)**: Depends on Phase 1 completion.
- **Phase 3 (US1)**: Depends on Phase 2 completion.
- **Phase 4 (US2)**: Depends on Phase 2 completion; can run after US1 or in paralelo parcial una vez este estable la base.
- **Phase 5 (US3)**: Depends on Phase 2 completion; recomienda ejecutarse tras US1 por reutilizacion de flujo base.
- **Phase 6 (Polish)**: Depends on all desired user stories completion.

### User Story Dependencies

- **US1 (P1)**: Independiente despues de Fundacional; define MVP.
- **US2 (P2)**: Independiente despues de Fundacional, pero se beneficia de `Select` base de US1.
- **US3 (P3)**: Independiente despues de Fundacional, con dependencia practica de la base funcional de US1.

### Within Each User Story

- Tests first (deben fallar antes de implementar).
- Implementacion de logica base antes de demos/stories.
- Integracion demo/E2E despues de estabilizar componente.

## Parallel Opportunities

- Setup: T002, T003, T004, T005 en paralelo.
- Foundational: T008 y T009 en paralelo con T007/T010 despues de T006.
- US1 tests: T012, T013, T014, T015 en paralelo.
- US2 tests: T024, T025, T026, T027 en paralelo.
- US3 tests: T033, T034, T035, T036 en paralelo.
- Polish: T045, T046, T047, T048 en paralelo.

## Parallel Example: User Story 1

```bash
# Tests en paralelo (US1)
T013 packages/ui/src/components/Select/Select.test.tsx
T014 packages/ui/src/components/Select/Select.test.tsx
T015 packages/ui/src/components/Select/Select.test.tsx
T016 apps/demo/e2e/specs/components/select.spec.ts

# Implementacion desacoplada inicial (US1)
T018 packages/ui/src/components/Select/SelectItem.tsx
T022 packages/ui/src/components/Select/Select.stories.tsx
T023 apps/demo/src/components/SelectDemo.tsx
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Setup (Phase 1).
2. Completar Foundational (Phase 2).
3. Completar US1 (Phase 3).
4. Validar MVP de seleccion simple/multiple en unit + demo + E2E basico.

### Incremental Delivery

1. US1 (MVP): seleccion base.
2. US2: datos dinamicos + secciones + reconciliacion.
3. US3: control externo de seleccion/apertura.
4. Polish final con auditoria de API y quickstart.

### Parallel Team Strategy

1. Equipo completo en Phase 1 y 2.
2. Luego dividir por frentes:
   - Dev A: logica core Select/Selection.
   - Dev B: demo/storybook.
   - Dev C: pruebas unitarias/E2E/contract alignment.

## Notes

- `[P]` significa archivos distintos y sin bloqueo directo de dependencias incompletas.
- Cada tarea de historia incluye ruta de archivo exacta para ejecucion directa por LLM.
- Mantener compatibilidad con reglas constitucionales: TS strict, WCAG, CSS plano, ZED, testId como API publica.
