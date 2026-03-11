# Tasks: Card Component for UI Library

**Input**: Design documents from `.specify/specs/023-card-component/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/card-interactions.openapi.yaml`, `quickstart.md`

**Tests**: Incluidos porque el spec exige validacion de escenarios independientes por historia y estados interactivos.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar estructura base del componente y archivos de soporte.

- [ ] T001 Crear estructura del componente Card en `packages/ui/src/components/Card/` (`Card.tsx`, `Card.css`, `Card.test.tsx`, `Card.stories.tsx`, `index.ts`)
- [ ] T002 Crear esqueleto de spec E2E de Card en `apps/demo/e2e/specs/components/card.spec.ts`
- [ ] T003 [P] Agregar placeholder de imports y casos en `packages/ui/src/components/Card/Card.stories.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Definir contratos compartidos y puntos de integracion que bloquean todas las historias.

**⚠️ CRITICAL**: No iniciar historias de usuario antes de completar esta fase.

- [ ] T004 Definir tipos publicos `CardProps`, `CardHeaderProps`, `CardBodyProps`, `CardFooterProps` en `packages/ui/src/components/Card/Card.tsx`
- [ ] T005 [P] Registrar export del modulo Card en `packages/ui/src/components/Card/index.ts`
- [ ] T006 Exportar Card y tipos en API publica de `packages/ui/src/index.ts`
- [ ] T007 [P] Registrar estilos de Card en `packages/ui/src/styles.css`
- [ ] T008 Preparar utilidades de prueba (render helpers/test ids) en `packages/ui/src/components/Card/Card.test.tsx`

**Checkpoint**: Fundacion lista; implementacion por historias habilitada.

---

## Phase 3: User Story 1 - Consumir Card desde la libreria (Priority: P1) 🎯 MVP

**Goal**: Exponer `Card` con `CardHeader`, `CardBody` y `CardFooter` desde la libreria y migrar demo a consumo publico.

**Independent Test**: Importar Card desde `@tatians-react-ui-lib/ui` en demo y verificar render de header/body/footer con contenido visible.

### Tests for User Story 1

- [ ] T009 [P] [US1] Cubrir render de slots base/header/body/footer en `packages/ui/src/components/Card/Card.test.tsx`
- [ ] T010 [P] [US1] Cubrir export publico de Card/subcomponentes en `packages/ui/src/components/Card/Card.test.tsx`
- [ ] T010A [US1] Validar contrato de `testId`/`data-testid` (default + override) en `packages/ui/src/components/Card/Card.test.tsx`
- [ ] T011 [US1] Validar migracion de consumo en demo con Playwright en `apps/demo/e2e/specs/components/card.spec.ts`

### Implementation for User Story 1

- [ ] T012 [US1] Implementar `Card` base y slots `CardHeader`, `CardBody`, `CardFooter` en `packages/ui/src/components/Card/Card.tsx`
- [ ] T012A [US1] Implementar prop `testId` y `data-testid` por defecto estable para Card en `packages/ui/src/components/Card/Card.tsx`
- [ ] T013 [P] [US1] Implementar clases BEM base de Card y slots en `packages/ui/src/components/Card/Card.css`
- [ ] T014 [US1] Documentar uso basico de slots en `packages/ui/src/components/Card/Card.stories.tsx`
- [ ] T015 [US1] Migrar `AISection` a import desde libreria en `apps/demo/src/components/AISection.tsx`
- [ ] T016 [US1] Migrar `ComponentShowcase` a import desde libreria en `apps/demo/src/components/ComponentShowcase.tsx`
- [ ] T017 [US1] Migrar `PrinciplesSection` a import desde libreria en `apps/demo/src/components/PrinciplesSection.tsx`
- [ ] T018 [US1] Eliminar implementacion local heredada en `apps/demo/src/components/Card.tsx`

**Checkpoint**: US1 funcional y testeable de forma independiente.

---

## Phase 4: User Story 2 - Usar variantes visuales de blur (Priority: P2)

**Goal**: Soportar `isBlurred` e `isFooterBlurred` con comportamiento visual diferenciado entre base y footer.

**Independent Test**: Renderizar tarjetas con blur en base/footer y verificar estado visual esperado sin afectar contenido del body.

### Tests for User Story 2

- [ ] T019 [P] [US2] Agregar pruebas de `isBlurred` y `isFooterBlurred` en `packages/ui/src/components/Card/Card.test.tsx`
- [ ] T020 [US2] Agregar escenario E2E de blur base/footer en `apps/demo/e2e/specs/components/card.spec.ts`

### Implementation for User Story 2

- [ ] T021 [US2] Implementar props `isBlurred` e `isFooterBlurred` en `packages/ui/src/components/Card/Card.tsx`
- [ ] T022 [P] [US2] Implementar modificadores CSS `ui-card--blurred` y footer blur en `packages/ui/src/components/Card/Card.css`
- [ ] T023 [US2] Agregar historias de blur para base y footer en `packages/ui/src/components/Card/Card.stories.tsx`
- [ ] T024 [US2] Verificar edge case `isFooterBlurred` sin `CardFooter` en `packages/ui/src/components/Card/Card.test.tsx`

**Checkpoint**: US2 funcional y testeable independientemente de US3.

---

## Phase 5: User Story 3 - Usar Card como accion primaria (Priority: P3)

**Goal**: Habilitar `isPressable` con `onPress`, accesibilidad por teclado y data attributes de estado.

**Independent Test**: Interactuar con Card pressable via mouse/teclado y verificar disparo de `onPress` y atributos `data-*`.

### Tests for User Story 3

- [ ] T025 [P] [US3] Agregar pruebas unitarias de `isPressable` y `onPress` en `packages/ui/src/components/Card/Card.test.tsx`
- [ ] T026 [P] [US3] Agregar pruebas unitarias de `data-hover`, `data-focus`, `data-focus-visible`, `data-disabled`, `data-pressed` en `packages/ui/src/components/Card/Card.test.tsx`
- [ ] T027 [US3] Agregar pruebas E2E de interaccion mouse/teclado en `apps/demo/e2e/specs/components/card.spec.ts`
- [ ] T027A [US3] Agregar pruebas de accesibilidad (teclado, focus-visible, `aria-disabled`) en `packages/ui/src/components/Card/Card.test.tsx`

### Implementation for User Story 3

- [ ] T028 [US3] Implementar `isPressable`, `isDisabled`, `onPress` y semantica accesible (`role`, `tabIndex`, teclado) en `packages/ui/src/components/Card/Card.tsx`
- [ ] T029 [US3] Implementar exposicion de data attributes de estado en `packages/ui/src/components/Card/Card.tsx`
- [ ] T029A [US3] Implementar atributos ARIA para modo interactivo (`role`, `aria-disabled`) y asegurar navegacion por teclado en `packages/ui/src/components/Card/Card.tsx`
- [ ] T030 [P] [US3] Implementar estados visuales pressable/disabled/focus en `packages/ui/src/components/Card/Card.css`
- [ ] T031 [US3] Agregar historias de Card pressable y disabled en `packages/ui/src/components/Card/Card.stories.tsx`
- [ ] T032 [US3] Cubrir edge case `isPressable` sin `onPress` en `packages/ui/src/components/Card/Card.test.tsx`

**Checkpoint**: US3 funcional con estados interactivos completos y validacion independiente.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre de calidad transversal, documentacion y validacion final.

- [ ] T033 [P] Actualizar guia de uso de Card en `packages/ui/README.md`
- [ ] T034 Ajustar `quickstart` del feature con ejemplos finales en `.specify/specs/023-card-component/quickstart.md`
- [ ] T035 Ejecutar y ajustar suite de pruebas relacionadas de Card en `packages/ui/src/components/Card/Card.test.tsx`
- [ ] T035A Ejecutar gate de coverage del componente Card (minimo >=60%) y registrar resultado en `packages/ui/src/components/Card/Card.test.tsx`
- [ ] T036 Ejecutar y ajustar escenarios E2E de Card en `apps/demo/e2e/specs/components/card.spec.ts`
- [ ] T036A Ejecutar validacion final de accesibilidad del feature (WCAG 2.1 AA) para Card en `apps/demo/e2e/specs/components/card.spec.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Sin dependencias.
- **Phase 2 (Foundational)**: Depende de Phase 1; bloquea todas las historias.
- **Phase 3 (US1)**: Depende de Phase 2; define MVP y base de consumo.
- **Phase 4 (US2)**: Depende de Phase 3 (requiere Card base ya operativo).
- **Phase 5 (US3)**: Depende de Phase 3 (comportamiento interactivo sobre Card base).
- **Phase 6 (Polish)**: Depende de historias completadas.

### User Story Dependencies

- **US1 (P1)**: Sin dependencia de otras historias; entrega valor MVP.
- **US2 (P2)**: Depende funcionalmente de Card base de US1.
- **US3 (P3)**: Depende funcionalmente de Card base de US1; puede ejecutarse en paralelo con US2 tras completar US1.

### Within Each User Story

- Pruebas primero (fallando inicialmente).
- Implementacion de componente/logica.
- Estilos e historias.
- Validacion de edge cases y regresion.

---

## Parallel Opportunities

- Setup en paralelo: `T003` con `T001`/`T002`.
- Fundacional en paralelo: `T005` y `T007` despues de `T004`.
- US1 en paralelo: `T009` y `T010`; migraciones demo `T015`/`T016`/`T017` pueden dividirse.
- US2 en paralelo: `T019` con `T022`.
- US3 en paralelo: `T025` y `T026`; `T030` puede avanzar tras `T028`.

---

## Parallel Example: User Story 1

```bash
# Ejecutar en paralelo tareas de pruebas US1
T009: packages/ui/src/components/Card/Card.test.tsx
T010: packages/ui/src/components/Card/Card.test.tsx

# Ejecutar en paralelo migraciones demo US1
T015: apps/demo/src/components/AISection.tsx
T016: apps/demo/src/components/ComponentShowcase.tsx
T017: apps/demo/src/components/PrinciplesSection.tsx
```

## Parallel Example: User Story 2

```bash
# Tests + estilos en paralelo para blur
T019: packages/ui/src/components/Card/Card.test.tsx
T022: packages/ui/src/components/Card/Card.css
```

## Parallel Example: User Story 3

```bash
# Tests de comportamiento y data attributes en paralelo
T025: packages/ui/src/components/Card/Card.test.tsx
T026: packages/ui/src/components/Card/Card.test.tsx

# Estilos interactivos despues de logica pressable
T030: packages/ui/src/components/Card/Card.css
```

---

## Implementation Strategy

### MVP First (US1 Only)

1. Completar Phase 1 y Phase 2.
2. Completar US1 (Phase 3).
3. Validar importacion y render de slots en demo.
4. Mostrar MVP con Card consumido desde libreria.

### Incremental Delivery

1. MVP: US1 (consumo publico + migracion demo).
2. Incremento visual: US2 (blur base/footer).
3. Incremento de interaccion: US3 (pressable + data states).
4. Cierre transversal: Phase 6.

### Parallel Team Strategy

1. Equipo A: tests unitarios (`Card.test.tsx`).
2. Equipo B: implementacion componente y CSS (`Card.tsx`, `Card.css`).
3. Equipo C: migracion demo + E2E (`apps/demo/...`, `card.spec.ts`).
