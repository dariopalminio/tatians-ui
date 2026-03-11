# Tasks: Skeleton Component Library Migration

**Input**: Design documents from `.specify/specs/024-skeleton-component/`
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/skeleton-loading-behavior.openapi.yaml`, `quickstart.md`

**Tests**: Incluidos porque el spec exige validacion funcional y de estados observables, y la constitucion requiere pruebas unitarias/E2E/accesibilidad.

**Organization**: Tareas agrupadas por historia de usuario para implementacion y validacion independiente.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar estructura base de Skeleton en la libreria y pruebas asociadas.

- [ ] T001 Crear estructura del componente en `packages/ui/src/components/Skeleton/` con `Skeleton.tsx`, `Skeleton.css`, `Skeleton.test.tsx`, `Skeleton.stories.tsx` e `index.ts`
- [ ] T002 Crear spec E2E inicial del componente en `apps/demo/e2e/specs/components/skeleton.spec.ts`
- [ ] T003 [P] Preparar ejemplos base de Storybook para Skeleton en `packages/ui/src/components/Skeleton/Skeleton.stories.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Definir contratos comunes y puntos de integración antes de cualquier historia.

**⚠️ CRITICAL**: Ninguna historia de usuario debe empezar antes de completar esta fase.

- [ ] T004 Definir tipos públicos `SkeletonProps` (incluyendo `isLoaded`, `testId`) en `packages/ui/src/components/Skeleton/Skeleton.tsx`
- [ ] T005 [P] Registrar export con `"use client"` en `packages/ui/src/components/Skeleton/index.ts`
- [ ] T006 Exportar `Skeleton` y tipos desde la API pública en `packages/ui/src/index.ts`
- [ ] T007 [P] Registrar import de estilos de Skeleton en `packages/ui/src/styles.css`
- [ ] T008 Crear utilidades de test para estados de render y atributos en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`
- [ ] T009 Alinear escenarios de contrato `render` y `toggle-loaded` en `apps/demo/e2e/specs/components/skeleton.spec.ts`

**Checkpoint**: Fundación lista; implementación por historias habilitada.

---

## Phase 3: User Story 1 - Mostrar estado de carga (Priority: P1) 🎯 MVP

**Goal**: Entregar Skeleton funcional con control `isLoaded`, slot base/content y atributo `data-loaded`.

**Independent Test**: Renderizar Skeleton con `isLoaded=false` y `isLoaded=true` verificando placeholder/content y estado observable.

### Tests for User Story 1

- [ ] T010 [P] [US1] Agregar prueba de render en carga (`isLoaded=false`) en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`
- [ ] T011 [P] [US1] Agregar prueba de revelado de contenido (`isLoaded=true`) en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`
- [ ] T012 [US1] Agregar prueba de `data-loaded` en cada render en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`
- [ ] T013 [US1] Agregar caso E2E de transición loading->loaded en `apps/demo/e2e/specs/components/skeleton.spec.ts`

### Implementation for User Story 1

- [ ] T014 [US1] Implementar lógica base/content según `isLoaded` en `packages/ui/src/components/Skeleton/Skeleton.tsx`
- [ ] T015 [US1] Implementar atributo observable `data-loaded` (`"true"`/`"false"`) en `packages/ui/src/components/Skeleton/Skeleton.tsx`
- [ ] T016 [US1] Implementar `data-testid` por defecto (`ui-skeleton`) y override por `testId` en `packages/ui/src/components/Skeleton/Skeleton.tsx`
- [ ] T017 [P] [US1] Implementar estilos base del placeholder y estado cargado en `packages/ui/src/components/Skeleton/Skeleton.css`
- [ ] T018 [US1] Soportar `prefers-reduced-motion` en animación de carga en `packages/ui/src/components/Skeleton/Skeleton.css`
- [ ] T019 [US1] Documentar escenario MVP de carga/revelado en `packages/ui/src/components/Skeleton/Skeleton.stories.tsx`
- [ ] T020 [US1] Verificar comportamiento sin `children` en estado de carga en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`

**Checkpoint**: US1 funcional y testeable de forma independiente (MVP).

---

## Phase 4: User Story 2 - Composicion flexible de forma (Priority: P2)

**Goal**: Permitir representar múltiples geometrías usando el mismo Skeleton sin variantes adicionales.

**Independent Test**: Renderizar al menos 3 formas (bloque, línea corta, línea larga) y validar estabilidad visual en carga/cargado.

### Tests for User Story 2

- [ ] T021 [P] [US2] Agregar prueba unitaria de 3 geometrías distintas con `className` en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`
- [ ] T022 [US2] Agregar prueba de contenido hijo de tamaño variable en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`
- [ ] T023 [US2] Agregar caso E2E de formas múltiples en `apps/demo/e2e/specs/components/skeleton.spec.ts`

### Implementation for User Story 2

- [ ] T024 [US2] Ajustar composición para contenido arbitrario sin romper geometría del placeholder en `packages/ui/src/components/Skeleton/Skeleton.tsx`
- [ ] T025 [P] [US2] Añadir estilos de soporte para formas comunes (bloque/línea corta/línea larga) en `packages/ui/src/components/Skeleton/Skeleton.css`
- [ ] T026 [US2] Documentar ejemplos de composición flexible en `packages/ui/src/components/Skeleton/Skeleton.stories.tsx`
- [ ] T027 [US2] Verificar independencia de múltiples instancias en una vista en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`

**Checkpoint**: US2 funcional y validable independientemente de US3.

---

## Phase 5: User Story 3 - Consistencia entre libreria y demo (Priority: P3)

**Goal**: Consumir Skeleton desde la librería en demo y eliminar duplicación local.

**Independent Test**: Confirmar que demo importa Skeleton desde `@tatians-react-ui-lib/ui` y no desde implementación local.

### Tests for User Story 3

- [ ] T028 [P] [US3] Agregar prueba E2E de consumo desde librería en `apps/demo/e2e/specs/components/skeleton.spec.ts`
- [ ] T029 [US3] Agregar prueba de regresión del flujo Skeleton en `Hero` en `apps/demo/e2e/specs/components/skeleton.spec.ts`
- [ ] T030 [US3] Agregar verificación unitaria de API pública para Skeleton en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`

### Implementation for User Story 3

- [ ] T031 [US3] Migrar import de Skeleton en `apps/demo/src/components/Hero.tsx` para usar `@tatians-react-ui-lib/ui`
- [ ] T032 [US3] Eliminar implementación local duplicada en `apps/demo/src/components/Skeleton.tsx`
- [ ] T033 [US3] Ajustar uso de clases en demo para mantener comportamiento previo tras migración en `apps/demo/src/components/Hero.tsx`
- [ ] T034 [US3] Validar build y ejecución de demo con Skeleton de librería en `apps/demo/src/components/Hero.tsx`

**Checkpoint**: US3 funcional y demostrable sin dependencia de componente local.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre transversal de calidad, documentación y validación final.

- [ ] T035 [P] Actualizar documentación de consumo de Skeleton en `packages/ui/README.md`
- [ ] T036 Ajustar guía de uso final en `.specify/specs/024-skeleton-component/quickstart.md`
- [ ] T037 Ejecutar gate de cobertura mínima (>=60% componente Skeleton) en `packages/ui/src/components/Skeleton/Skeleton.test.tsx`
- [ ] T038 Ejecutar validación final de accesibilidad WCAG 2.1 AA para Skeleton en `apps/demo/e2e/specs/components/skeleton.spec.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Sin dependencias.
- **Phase 2 (Foundational)**: Depende de Phase 1; bloquea todas las historias.
- **Phase 3 (US1)**: Depende de Phase 2; entrega MVP funcional.
- **Phase 4 (US2)**: Depende de Phase 3 para reutilizar Skeleton base.
- **Phase 5 (US3)**: Depende de Phase 3; puede ejecutarse en paralelo con Phase 4 tras completar US1.
- **Phase 6 (Polish)**: Depende de historias completadas.

### User Story Dependencies

- **US1 (P1)**: Sin dependencia de otras historias; representa el MVP.
- **US2 (P2)**: Depende del comportamiento base de US1.
- **US3 (P3)**: Depende de la API pública establecida en US1; independiente de la composición visual de US2.

### Within Each User Story

- Pruebas primero (deben fallar inicialmente).
- Implementación de lógica.
- Estilos y documentación de historias.
- Verificación de edge cases y regresión.

---

## Parallel Opportunities

- Setup en paralelo: `T003` con `T001`/`T002`.
- Foundational en paralelo: `T005` y `T007` tras `T004`.
- US1 en paralelo: `T010` y `T011`; `T017` puede avanzar tras `T014`.
- US2 en paralelo: `T021` y `T025`.
- US3 en paralelo: `T028` y `T030`; `T031` y `T033` pueden dividirse.

---

## Parallel Example: User Story 1

```bash
# Pruebas en paralelo US1
T010: packages/ui/src/components/Skeleton/Skeleton.test.tsx
T011: packages/ui/src/components/Skeleton/Skeleton.test.tsx

# Implementación en paralelo US1
T014: packages/ui/src/components/Skeleton/Skeleton.tsx
T017: packages/ui/src/components/Skeleton/Skeleton.css
```

## Parallel Example: User Story 2

```bash
# Tests + estilos en paralelo US2
T021: packages/ui/src/components/Skeleton/Skeleton.test.tsx
T025: packages/ui/src/components/Skeleton/Skeleton.css
```

## Parallel Example: User Story 3

```bash
# Verificación API + migración demo
T030: packages/ui/src/components/Skeleton/Skeleton.test.tsx
T031: apps/demo/src/components/Hero.tsx
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Phase 1 (Setup).
2. Completar Phase 2 (Foundational).
3. Completar Phase 3 (US1).
4. Validar de forma independiente el flujo loading/reveal y `data-loaded`.

### Incremental Delivery

1. MVP: US1 (estado de carga funcional).
2. Incremento visual y reutilizable: US2 (composición flexible).
3. Incremento de arquitectura: US3 (migración demo y fuente única).
4. Cierre transversal: Phase 6.

### Parallel Team Strategy

1. Equipo A: pruebas unitarias de Skeleton (`Skeleton.test.tsx`).
2. Equipo B: lógica + estilos (`Skeleton.tsx`, `Skeleton.css`).
3. Equipo C: demo + E2E (`Hero.tsx`, `skeleton.spec.ts`).
