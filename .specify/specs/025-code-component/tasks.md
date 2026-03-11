# Tasks: Code Component Library Migration

**Input**: Design documents from `.specify/specs/025-code-component/`
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/code-component-behavior.openapi.yaml`, `quickstart.md`

**Tests**: Incluidos porque el spec exige validación de escenarios y la constitución requiere pruebas unitarias, E2E y de accesibilidad en features nuevas.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar estructura base del componente y andamiaje de demostración.

- [ ] T001 Crear estructura de componente en `packages/ui/src/components/Code/` con `Code.tsx`, `Code.css`, `Code.test.tsx`, `Code.stories.tsx`, `index.ts`
- [ ] T002 Crear spec E2E inicial en `apps/demo/e2e/specs/components/code.spec.ts`
- [ ] T003 [P] Preparar esqueleto de demo en `apps/demo/src/components/CodeDemo.tsx` y `apps/demo/src/pages/CodePage.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Definir contratos base y exportaciones que bloquean historias.

**⚠️ CRITICAL**: No iniciar historias de usuario antes de completar esta fase.

- [ ] T004 Definir tipos `CodeProps` incluyendo `radius`, `testId` y valores válidos en `packages/ui/src/components/Code/Code.tsx`
- [ ] T005 [P] Registrar export con `"use client"` en `packages/ui/src/components/Code/index.ts`
- [ ] T006 Exportar `Code` y tipos en `packages/ui/src/index.ts`
- [ ] T007 [P] Registrar estilos de Code en `packages/ui/src/styles.css`
- [ ] T008 Preparar utilidades de test para inline rendering, radius y test ids en `packages/ui/src/components/Code/Code.test.tsx`
- [ ] T009 Alinear escenarios del contrato (`render-inline`, `apply-radius`, `navigate`) en `apps/demo/e2e/specs/components/code.spec.ts`

**Checkpoint**: Fundación lista; implementación por historias habilitada.

---

## Phase 3: User Story 1 - Mostrar codigo en linea (Priority: P1) 🎯 MVP

**Goal**: Renderizar `Code` como fragmento inline legible, estable y consumible desde API pública.

**Independent Test**: Insertar `Code` dentro de un párrafo y verificar render inline con flujo de lectura intacto.

### Tests for User Story 1

- [ ] T010 [P] [US1] Agregar prueba de render inline con texto corto en `packages/ui/src/components/Code/Code.test.tsx`
- [ ] T011 [P] [US1] Agregar prueba de uso dentro de párrafo en `packages/ui/src/components/Code/Code.test.tsx`
- [ ] T012 [US1] Agregar prueba de contenido vacío y estructura válida en `packages/ui/src/components/Code/Code.test.tsx`
- [ ] T013 [US1] Agregar prueba de caracteres especiales como texto literal en `packages/ui/src/components/Code/Code.test.tsx`
- [ ] T014 [US1] Agregar prueba de consumo desde API pública en `packages/ui/src/components/Code/Code.test.tsx`

### Implementation for User Story 1

- [ ] T015 [US1] Implementar render semántico inline (`<code>`) en `packages/ui/src/components/Code/Code.tsx`
- [ ] T016 [US1] Implementar `data-testid` por defecto (`ui-code-inline`) y override con `testId` en `packages/ui/src/components/Code/Code.tsx`
- [ ] T017 [P] [US1] Implementar estilos base de inline code con BEM en `packages/ui/src/components/Code/Code.css`
- [ ] T018 [US1] Soportar múltiples instancias inline con espaciado/lectura adecuada en `packages/ui/src/components/Code/Code.css`
- [ ] T019 [US1] Documentar ejemplos inline básicos en `packages/ui/src/components/Code/Code.stories.tsx`

**Checkpoint**: US1 funcional y testeable de forma independiente (MVP).

---

## Phase 4: User Story 2 - Ajustar borde con radio (Priority: P2)

**Goal**: Permitir personalizar radio de borde con fallback visual consistente.

**Independent Test**: Renderizar `Code` con radius por defecto y dos valores personalizados, verificando resultado visual coherente.

### Tests for User Story 2

- [ ] T020 [P] [US2] Agregar prueba de radius por defecto cuando prop no se define en `packages/ui/src/components/Code/Code.test.tsx`
- [ ] T021 [P] [US2] Agregar prueba de dos variantes de radius personalizadas en `packages/ui/src/components/Code/Code.test.tsx`
- [ ] T022 [US2] Agregar prueba de fallback para radius inválido en `packages/ui/src/components/Code/Code.test.tsx`

### Implementation for User Story 2

- [ ] T023 [US2] Implementar prop `radius` y resolución de valor seguro en `packages/ui/src/components/Code/Code.tsx`
- [ ] T024 [P] [US2] Implementar modificadores CSS BEM para radius (`none`, `sm`, `md`, `lg`, `full`) en `packages/ui/src/components/Code/Code.css`
- [ ] T025 [US2] Añadir `data-radius` para trazabilidad de pruebas en `packages/ui/src/components/Code/Code.tsx`
- [ ] T026 [US2] Documentar variantes de radius en `packages/ui/src/components/Code/Code.stories.tsx`

**Checkpoint**: US2 funcional y testeable independientemente de US3.

---

## Phase 5: User Story 3 - Descubrir y probar en demo (Priority: P3)

**Goal**: Exponer Code en demo con opción de menú y página dedicada navegable en <= 2 clics.

**Independent Test**: Navegar desde menú a `/code` y verificar render de ejemplos representativos.

### Tests for User Story 3

- [ ] T027 [P] [US3] Agregar caso E2E de navegación desde menú a `/code` en `apps/demo/e2e/specs/components/code.spec.ts`
- [ ] T028 [US3] Agregar caso E2E de render de ejemplo en `CodePage` en `apps/demo/e2e/specs/components/code.spec.ts`
- [ ] T029 [US3] Agregar prueba de regresión para flujo de 2 clics máximo en `apps/demo/e2e/specs/components/code.spec.ts`

### Implementation for User Story 3

- [ ] T030 [US3] Implementar `CodeDemo` con ejemplos representativos en `apps/demo/src/components/CodeDemo.tsx`
- [ ] T031 [US3] Implementar `CodePage` integrando `CodeDemo` en `apps/demo/src/pages/CodePage.tsx`
- [ ] T032 [US3] Registrar ruta `/code` en `apps/demo/src/App.tsx`
- [ ] T033 [US3] Añadir entrada de menú `Code` en `apps/demo/src/components/SidebarDemo.tsx`
- [ ] T034 [US3] Eliminar implementación local duplicada en `apps/demo/src/components/Code.tsx`

**Checkpoint**: US3 funcional y demostrable de forma independiente.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre transversal de calidad, accesibilidad y documentación.

- [ ] T035 [P] Actualizar guía de uso de Code en `packages/ui/README.md`
- [ ] T036 Ajustar ejemplos finales en `.specify/specs/025-code-component/quickstart.md`
- [ ] T037 Ejecutar gate de cobertura mínima (>=60% componente Code) en `packages/ui/src/components/Code/Code.test.tsx`
- [ ] T038 Ejecutar validación final de accesibilidad WCAG 2.1 AA para Code en `apps/demo/e2e/specs/components/code.spec.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Sin dependencias.
- **Phase 2 (Foundational)**: Depende de Phase 1; bloquea todas las historias.
- **Phase 3 (US1)**: Depende de Phase 2; define MVP.
- **Phase 4 (US2)**: Depende de US1 (base de render ya implementada).
- **Phase 5 (US3)**: Depende de US1 (API pública establecida); puede correr en paralelo con US2.
- **Phase 6 (Polish)**: Depende de historias completadas.

### User Story Dependencies

- **US1 (P1)**: Sin dependencia de otras historias.
- **US2 (P2)**: Depende funcionalmente de comportamiento base de US1.
- **US3 (P3)**: Depende de export y comportamiento base de US1; no depende de `radius`.

### Within Each User Story

- Pruebas primero (deben fallar inicialmente).
- Implementación de componente.
- Estilos/variantes.
- Integración y verificación de edge cases.

---

## Parallel Opportunities

- Setup en paralelo: `T003` con `T001` y `T002`.
- Foundational en paralelo: `T005` y `T007` tras `T004`.
- US1 en paralelo: `T010` y `T011`; `T017` tras `T015`.
- US2 en paralelo: `T020` y `T021`; `T024` tras `T023`.
- US3 en paralelo: `T027` y `T028`; `T032` y `T033` pueden dividirse.

---

## Parallel Example: User Story 1

```bash
# Pruebas en paralelo US1
T010: packages/ui/src/components/Code/Code.test.tsx
T011: packages/ui/src/components/Code/Code.test.tsx

# Implementación paralela US1
T015: packages/ui/src/components/Code/Code.tsx
T017: packages/ui/src/components/Code/Code.css
```

## Parallel Example: User Story 2

```bash
# Radius tests + estilos en paralelo
T020: packages/ui/src/components/Code/Code.test.tsx
T024: packages/ui/src/components/Code/Code.css
```

## Parallel Example: User Story 3

```bash
# Navegación demo + pruebas
T032: apps/demo/src/App.tsx
T033: apps/demo/src/components/SidebarDemo.tsx
T027: apps/demo/e2e/specs/components/code.spec.ts
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Setup + Foundational.
2. Implementar US1.
3. Validar consumo público e inline readability.

### Incremental Delivery

1. MVP: US1 (inline code usable).
2. Incremento visual: US2 (`radius` personalizable).
3. Incremento de descubrimiento: US3 (menu + página demo).
4. Cierre transversal: Polish.

### Parallel Team Strategy

1. Equipo A: pruebas unitarias del componente (`Code.test.tsx`).
2. Equipo B: implementación + estilos (`Code.tsx`, `Code.css`).
3. Equipo C: integración demo + E2E (`CodePage`, `SidebarDemo`, `code.spec.ts`).
