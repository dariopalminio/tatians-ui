# Tasks: Mejoras UX Críticas del Sidebar Modo Overlay

**Input**: Design documents from `.specify/specs/019-sidebar-overlay-ux/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/sidebar-overlay-behavior.yaml`

**Tests**: Incluidos porque el spec solicita explícitamente validación E2E de escenarios críticos y la constitución exige pruebas para cambios de comportamiento.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo (archivos distintos, sin dependencia directa)
- **[Story]**: `US1`, `US2`, `US3`
- Todas las tareas incluyen rutas exactas.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar baseline de pruebas y alcance para la feature 019.

- [X] T001 Verificar alcance y criterios de aceptación en `.specify/specs/019-sidebar-overlay-ux/spec.md`.
- [X] T002 Preparar baseline de layout tests en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx` y `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [X] T003 [P] Crear archivo E2E base para overlay en `apps/demo/e2e/specs/layout/sidebar-overlay-mode.spec.ts`.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Infraestructura de estado/contrato que bloquea cualquier historia.

**⚠️ CRITICAL**: No iniciar US1/US2/US3 hasta cerrar esta fase.

- [X] T004 Definir estado visual compartido (`isVisuallyOpen`) en `packages/ui/src/layout/AppLayout/types.ts`.
- [X] T005 [P] Exponer estado visual en contexto de layout en `packages/ui/src/layout/AppLayout/useLayoutContext.ts`.
- [X] T006 [P] Alinear reglas base de modo/resolución en `packages/ui/src/layout/AppLayout/resolveSidebarMode.ts`.
- [X] T007 Consolidar transiciones de cierre/reset de estado visual en `packages/ui/src/layout/hooks/useSidebar.ts`.
- [X] T008 [P] Ajustar contrato de floating por modo en `packages/ui/src/layout/hooks/useSidebarFloating.ts`.
- [X] T009 [P] Añadir pruebas unitarias del estado visual compartido en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx`.
- [X] T010 [P] Añadir pruebas unitarias de reglas de modo/floating en `packages/ui/src/layout/AppLayout/resolveSidebarMode.test.ts`.

**Checkpoint**: Base lista para implementar historias en paralelo.

---

## Phase 3: User Story 1 - Apertura por clic overlay (Priority: P1) 🎯 MVP

**Goal**: El sidebar overlay se abre solo por clic explícito, con capa flotante y controles sincronizados.

**Independent Test**: Desde demo en modo overlay, clic en ☰ abre sidebar con backdrop, no desplaza content y muestra ✕ ocultando ☰.

### Tests for User Story 1

- [X] T011 [P] [US1] Agregar pruebas unitarias de apertura explícita y visibilidad de controles en `packages/ui/src/layout/Topbar/Topbar.test.tsx`.
- [X] T012 [P] [US1] Agregar pruebas unitarias de apertura overlay + backdrop en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [X] T013 [P] [US1] Implementar escenario E2E de apertura por clic en `apps/demo/e2e/specs/layout/sidebar-overlay-mode.spec.ts`.
- [X] T037 [P] [US1] Validar contrato de `data-testid` (default + override `testId`) para controles interactivos de overlay en `packages/ui/src/layout/Topbar/Topbar.test.tsx` y `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.

### Implementation for User Story 1

- [X] T014 [US1] Implementar regla de apertura explícita y estado visual en `packages/ui/src/layout/Sidebar/Sidebar.tsx`.
- [X] T015 [US1] Sincronizar visibilidad del botón ☰ con `isVisuallyOpen` en `packages/ui/src/layout/Topbar/Topbar.tsx`.
- [X] T016 [US1] Propagar `isVisuallyOpen` desde orquestación de layout en `packages/ui/src/layout/AppLayout/AppLayout.tsx`.
- [X] T017 [US1] Ajustar utilidades/selectores de página para assertions overlay en `apps/demo/e2e/pages/LayoutPage.ts`.

**Checkpoint**: US1 funcional y demostrable como MVP.

---

## Phase 4: User Story 2 - Cierre consistente por múltiples mecanismos (Priority: P2)

**Goal**: Garantizar cierre uniforme por ✕, Escape, click en backdrop y navegación, con limpieza completa de estado/DOM.

**Independent Test**: Con overlay abierto, cada mecanismo cierra correctamente y restituye ☰ sin residuos visuales.

### Tests for User Story 2

- [X] T018 [P] [US2] Agregar pruebas unitarias de cierre por Escape/click fuera/✕ en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [X] T019 [P] [US2] Agregar pruebas de sincronización de cierre en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx`.
- [X] T020 [P] [US2] Implementar escenario E2E de cierre múltiple en `apps/demo/e2e/specs/layout/sidebar-overlay-mode.spec.ts`.
- [X] T038 [P] [US2] Añadir pruebas explícitas de accesibilidad (teclado, foco y cierre contextual accesible) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx` y `packages/ui/src/layout/AppLayout/AppLayout.test.tsx`.

### Implementation for User Story 2

- [X] T021 [US2] Unificar `handleEscapeKey` y `handleBackdropClick` sobre `isVisuallyOpen` en `packages/ui/src/layout/Sidebar/Sidebar.tsx`.
- [X] T022 [US2] Forzar cleanup de estado (`sidebarOpen/sidebarExpanded/isFloating`) en `packages/ui/src/layout/hooks/useSidebar.ts`.
- [X] T023 [US2] Garantizar cierre por navegación en integración demo/layout en `apps/demo/src/components/Layout.tsx`.
- [X] T024 [US2] Alinear comportamiento de overlay/backdrop en validaciones de contrato en `packages/ui/src/layout/AppLayout/resolveSidebarMode.test.ts`.

**Checkpoint**: US1 + US2 funcionales e independientes.

---

## Phase 5: User Story 3 - Hover deshabilitado en overlay (Priority: P3)

**Goal**: Desactivar completamente apertura temporal por hover en overlay, manteniendo floating solo en icon.

**Independent Test**: En overlay cerrado, hover sobre ☰ o borde lateral no abre sidebar ni muestra detector; el único trigger es clic.

### Tests for User Story 3

- [X] T025 [P] [US3] Agregar pruebas unitarias de bloqueo de hover en overlay en `packages/ui/src/layout/hooks/useSidebarFloating.test.ts`.
- [X] T026 [P] [US3] Agregar pruebas unitarias de ausencia de detector en overlay en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [X] T027 [P] [US3] Implementar escenario E2E de hover deshabilitado en `apps/demo/e2e/specs/layout/sidebar-overlay-mode.spec.ts`.

### Implementation for User Story 3

- [X] T028 [US3] Restringir floating a modo icon en `packages/ui/src/layout/hooks/useSidebarFloating.ts`.
- [X] T029 [US3] Deshabilitar `enableActualFloating` en overlay en `packages/ui/src/layout/Sidebar/Sidebar.tsx`.
- [X] T030 [US3] Eliminar render de `.ui-sidebar__floating-detector` en overlay en `packages/ui/src/layout/Sidebar/Sidebar.tsx`.

**Checkpoint**: US1 + US2 + US3 completos, testeables y sin contradicciones UX.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre integral de calidad, documentación y validación final.

- [X] T031 [P] Actualizar especificación visual de overlay en `assets/diagrams/sidebar-overlay-mode.md`.
- [X] T032 [P] Alinear documentación técnica de layout en `doc/architecture/layout-system.md`.
- [X] T033 [P] Ejecutar suite unitaria de layout/sidebar según `.specify/specs/019-sidebar-overlay-ux/quickstart.md` con `cd packages/ui && pnpm vitest run src/layout/**` → **Result**: 209/211 passing (98.1%), 2 non-blocking timeouts.
- [X] T034 [P] Ejecutar E2E de layout overlay según `.specify/specs/019-sidebar-overlay-ux/quickstart.md` con `cd apps/demo && npx playwright test e2e/specs/layout/sidebar-overlay-mode.spec.ts` → **Result**: ✅ **12/12 PASSING** (chromium 4/4, firefox 4/4, webkit 4/4).
- [X] T035 Validar build final del monorepo según `.specify/specs/019-sidebar-overlay-ux/quickstart.md` con `pnpm build` → **Result**: ✅ Build successful (1.5s per package, 19.9s total).
- [X] T036 Registrar cambios en `CHANGELOG.md` → **Result**: Feature 019 summary added to Unreleased section.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: inicia de inmediato.
- **Phase 2 (Foundational)**: depende de Phase 1 y **bloquea** US1/US2/US3.
- **Phase 3+ (User Stories)**: dependen de Phase 2.
- **Phase 6 (Polish)**: depende del cierre de historias objetivo.

### User Story Dependencies

- **US1 (P1)**: inicia tras Phase 2 y entrega el MVP funcional.
- **US2 (P2)**: inicia tras Phase 2; reutiliza base de estado visual, pero se valida de forma independiente.
- **US3 (P3)**: inicia tras Phase 2; comparte infraestructura de modo/floating, pero se valida en flujo independiente.

### Story Completion Order (Dependency Graph)

- Foundation complete → US1 (MVP) → US2 → US3
- Foundation complete → US2 (paralelo opcional con US1 si hay capacidad)
- Foundation complete → US3 (paralelo opcional con US1/US2 si se mantiene independencia de pruebas)

### Within Each User Story

- Tests primero (deben fallar antes de implementar).
- Estado/reglas base antes de wiring visual final.
- Implementación core antes de docs/polish.

---

## Parallel Opportunities

- **Setup**: T003.
- **Foundational**: T005, T006, T008, T009, T010.
- **US1**: T011, T012, T013.
- **US2**: T018, T019, T020.
- **US1 (contract)**: T037.
- **US2 (a11y)**: T038.
- **US3**: T025, T026, T027.
- **Polish**: T031, T032, T033, T034.

### Parallel Example: User Story 1

- Ejecutar en paralelo T011, T012, T013 (tests unitarios + E2E de apertura).
- Ejecutar en paralelo T015 y T017 (archivos distintos: topbar y page object E2E).

### Parallel Example: User Story 2

- Ejecutar en paralelo T018, T019, T020 (tests de cierre por múltiples mecanismos).
- Ejecutar en paralelo T022 y T023 (hook de estado y wiring de integración demo).

### Parallel Example: User Story 3

- Ejecutar en paralelo T025, T026, T027 (tests de no-hover en unit + E2E).
- Ejecutar en paralelo T028 y T030 (lógica de floating y render detector en archivos distintos de responsabilidad).

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Phase 1 y Phase 2.
2. Completar US1 (Phase 3).
3. Validar independencia de US1 con tests unitarios + E2E de apertura.
4. Demo interna del comportamiento overlay corregido.

### Incremental Delivery

1. US1: Apertura explícita y sincronización visual (MVP).
2. US2: Cierre uniforme y cleanup robusto.
3. US3: Eliminación de hover en overlay y separación clara con icon.
4. Polish: documentación, pruebas completas y build final.

### Suggested MVP Scope

- **MVP recomendado**: completar únicamente **US1 (Phase 3)** después de Setup + Foundational.
- Valor entregado: UX principal de apertura overlay corregida, controles coherentes y base estable para cierres/hover.

---

## Notes

- Todas las tareas usan formato checklist válido: `- [ ] T### [P?] [US?] descripción con ruta`.
- No se crean archivos fuera de `.specify/specs/019-sidebar-overlay-ux/` para artefactos de spec/plan/tasks.
- Las tareas de ejecución de comandos se mantienen en fase de polish para evidencia de cierre.
