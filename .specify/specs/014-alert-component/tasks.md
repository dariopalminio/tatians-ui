---
# Tasks: Alert Component

**Input**: Design documents from `/specs/014-alert-component/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 [P] Create Alert component directory structure in packages/ui/src/components/Alert/
- [ ] T002 [P] Create demo component file apps/demo/src/components/AlertDemo.tsx
- [ ] T003 [P] Create demo page file apps/demo/src/pages/AlertPage.tsx
- [ ] T004 [P] Add Alert entry to sidebar in apps/demo/src/App.tsx
- [ ] T005 [P] Add Alert stories file packages/ui/src/components/Alert/Alert.stories.tsx
- [ ] T006 [P] Add Alert test file packages/ui/src/components/Alert/Alert.test.tsx
- [ ] T007 [P] Add Alert CSS file packages/ui/src/components/Alert/Alert.css
- [ ] T008 [P] Add Alert export to packages/ui/src/index.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T009 [P] Configure Vitest and Playwright for Alert tests in packages/ui and apps/demo
- [ ] T010 [P] Configure axe-core for accessibility tests in Alert.test.tsx
- [ ] T011 [P] Ensure TypeScript strict mode in tsconfig.json for packages/ui
- [ ] T012 [P] Configure ESLint and Prettier for Alert component files
- [ ] T013 [P] Add semantic CSS tokens to packages/ui/src/tokens/ for Alert styling
- [ ] T013a Validate semantic CSS tokens usage in Alert.css
- [ ] T013b [P] Add unit test to ensure Alert uses only semantic CSS tokens (no hardcoded values)
- [ ] T014 [P] Add Alert testId prop support for E2E testing
- [ ] T014a [P] Add unit test for testId prop in Alert.test.tsx
- [ ] T015 [P] Add demo usage to AlertDemo.tsx and AlertPage.tsx
- [ ] T016 [P] Add unit tests for Alert visibility, close, color, variant, slots in Alert.test.tsx
- [ ] T017 [P] Add accessibility tests (axe-core) for Alert in Alert.test.tsx

---

## Phase 3: User Story 1 - Mostrar alerta temporal (Priority: P1) 🎯 MVP

**Goal**: Usuario recibe notificación temporal, puede cerrarla manualmente.
**Independent Test**: Mostrar alerta, verificar visibilidad, cierre manual y remoción del DOM.

- [ ] T018 [P] [US1] Implement Alert.tsx con props principales y lógica de visibilidad en packages/ui/src/components/Alert/Alert.tsx
- [ ] T019 [US1] Implement close button y evento onClose en Alert.tsx
- [ ] T020 [US1] Add demo usage para visibilidad y cierre en AlertDemo.tsx y AlertPage.tsx
- [ ] T021 [US1] Add unit tests para visibilidad y cierre en Alert.test.tsx
- [ ] T021a [US1] Add E2E test for Alert with closeable=false (should not show close button or data-closeable)

---

## Phase 4: User Story 2 - Variantes de color y significado (Priority: P2)

**Goal**: Usuario ve alertas en diferentes colores según significado.
**Independent Test**: Mostrar alertas de cada color, verificar color e icono.

- [ ] T022 [P] [US2] Implement color prop y lógica de color en Alert.tsx
- [ ] T023 [US2] Implement icono acorde a color/variante en Alert.tsx
- [ ] T024 [US2] Add demo de todos los colores en AlertDemo.tsx y AlertPage.tsx
- [ ] T025 [US2] Add unit tests para color e icono en Alert.test.tsx

---

## Phase 5: User Story 3 - Variantes visuales (Priority: P3)

**Goal**: Usuario ve alertas con variantes visuales: solid, bordered, flat, faded.
**Independent Test**: Mostrar alertas de cada variante, verificar visualmente y por data attributes.

- [ ] T026 [P] [US3] Implement variant prop y lógica visual en Alert.tsx
- [ ] T027 [US3] Add demo de variantes en AlertDemo.tsx y AlertPage.tsx
- [ ] T028 [US3] Add unit tests para variantes en Alert.test.tsx

---

## Phase 6: User Story 4 - Control de visibilidad y cierre (Priority: P4)

**Goal**: Usuario controla visibilidad con isVisible y onVisibleChange, puede cerrar manualmente.
**Independent Test**: Cambiar isVisible, verificar aparición/desaparición y eventos.

- [ ] T029 [P] [US4] Implement isVisible y onVisibleChange en Alert.tsx
- [ ] T030 [US4] Add demo de control de visibilidad en AlertDemo.tsx y AlertPage.tsx
- [ ] T031 [US4] Add unit tests para control de visibilidad y eventos en Alert.test.tsx

---

## Phase 7: User Story 5 - Personalización y slots (Priority: P5)

**Goal**: Usuario personaliza alerta con clases y slots.
**Independent Test**: Pasar clases/slots personalizados, verificar aplicación y renderizado.

- [ ] T032 [P] [US5] Implement customStyles y slots en Alert.tsx
- [ ] T033 [US5] Add demo de personalización y slots en AlertDemo.tsx y AlertPage.tsx
- [ ] T034 [US5] Add unit tests para customStyles y slots en Alert.test.tsx
- [ ] T034a [US5] Add unit test for Alert with empty slots (should render without errors)

---

## Phase 8: User Story 6 - Accesibilidad y atributos (Priority: P6)

**Goal**: Alert cumple WCAG 2.2 AA, role="alert", aria-label, data attributes.
**Independent Test**: Verificar atributos en DOM y accesibilidad con axe-core.

- [ ] T035 [P] [US6] Implement role="alert", aria-label, data attributes en Alert.tsx
- [ ] T036 [US6] Add demo de atributos y accesibilidad en AlertDemo.tsx y AlertPage.tsx
- [ ] T037 [US6] Add accessibility tests y verificación de atributos en Alert.test.tsx

---

## Phase 9: Polish & Cross-Cutting Concerns

- [ ] T038 [P] Update documentation in Alert.stories.tsx, README.md, and CHANGELOG.md
- [ ] T039 Code cleanup and refactoring in Alert component files
- [ ] T040 Performance optimization for Alert render and close
- [ ] T041 [P] Additional unit and E2E tests for Alert in Alert.test.tsx and apps/demo/e2e/specs/components/
- [ ] T042 Security hardening for Alert (prevent focus hijacking, ARIA compliance)
- [ ] T043 Run quickstart.md validation for Alert usage

---

## Dependencies & Execution Order

- Setup (Phase 1): No dependencies - can start immediately
- Foundational (Phase 2): Depends on Setup completion - BLOCKS all user stories
- User Stories (Phase 3+): All depend on Foundational phase completion
  - User stories can proceed in parallel after Foundational
- Polish (Final Phase): Depends on all user stories being complete

### User Story Dependencies
- User Story 1 (P1): Can start after Foundational (Phase 2) - No dependencies on other stories
- User Story 2 (P2): Can start after Foundational (Phase 2) - Independently testable
- User Story 3 (P3): Can start after Foundational (Phase 2) - Independently testable
- User Story 4 (P4): Can start after Foundational (Phase 2) - Independently testable
- User Story 5 (P5): Can start after Foundational (Phase 2) - Independently testable
- User Story 6 (P6): Can start after Foundational (Phase 2) - Independently testable

### Parallel Execution Examples
- All [P] tasks in Setup and Foundational can run in parallel
- All [P] tasks within each user story can run in parallel
- User stories can be implemented in parallel by different team members

---

## Implementation Strategy

- MVP: Completar User Story 1 (mostrar alerta temporal y cierre manual)
- Entrega incremental: Implementar cada user story como fase independiente
- Validar accesibilidad, personalización y performance en cada fase
- Demo app y Storybook como validación visual y funcional
