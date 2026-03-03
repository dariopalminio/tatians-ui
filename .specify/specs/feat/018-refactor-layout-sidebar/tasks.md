# Tasks: Refactor de Layout y Sidebar por Composición

**Input**: Design documents from `.specify/specs/feat/018-refactor-layout-sidebar/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/layout-sidebar-api.yaml`

**Tests**: Incluidos porque el spec y la constitución exigen validación de comportamiento, accesibilidad y regresión.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Puede ejecutarse en paralelo (archivos distintos, sin dependencia directa)
- **[Story]**: `US1`, `US2`, `US3`
- Todas las tareas incluyen rutas exactas.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Alinear baseline y estructura de trabajo para el refactor.

- [ ] T001 Crear branch baseline de cambios de layout y snapshot de comportamiento actual en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx` y `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [ ] T002 Actualizar documentación de alcance en `.specify/specs/feat/018-refactor-layout-sidebar/spec.md` (confirmar `dropdown` fuera de scope en cada iteración).
- [ ] T003 [P] Preparar esqueleto de carpetas por modo en `packages/ui/src/layout/Sidebar/modes/` (`SidebarPush/`, `SidebarOverlay/`, `SidebarIcon/`, `SidebarNone/`).

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Infraestructura base que bloquea cualquier user story.

**⚠️ CRITICAL**: No iniciar US1/US2/US3 hasta cerrar esta fase.

- [ ] T004 Definir tipos base de orquestación y reglas de modo en `packages/ui/src/layout/AppLayout/types.ts` (solo `none|push|overlay|icon`).
- [ ] T005 [P] Implementar resolvedor puro `requestedMode -> effectiveMode` en `packages/ui/src/layout/AppLayout/resolveSidebarMode.ts`.
- [ ] T006 [P] Implementar pruebas unitarias de resolvedor en `packages/ui/src/layout/AppLayout/resolveSidebarMode.test.ts`.
- [ ] T007 Crear hook compartido de estado/transiciones en `packages/ui/src/layout/hooks/useSidebar.ts`.
- [ ] T008 [P] Implementar pruebas unitarias de `useSidebar` (open/close/toggle/last-valid-action) en `packages/ui/src/layout/hooks/useSidebar.test.ts`.
- [ ] T009 Integrar `useSidebar` y `resolveSidebarMode` en `packages/ui/src/layout/AppLayout/AppLayout.tsx` preservando compatibilidad interna.
- [ ] T010 [P] Definir interfaz de diagnóstico interno en `packages/ui/src/layout/diagnostics/diagnostics.ts` (evento, severidad, code, env).
- [ ] T011 [P] Implementar pruebas de diagnóstico/fallback en `packages/ui/src/layout/AppLayout/AppLayout.diagnostics.test.tsx`.
- [ ] T012 Ajustar exports públicos en `packages/ui/src/layout/index.ts` y `packages/ui/src/layout/AppLayout/index.ts`.

**Checkpoint**: Base lista para implementar historias en paralelo.

---

## Phase 3: User Story 1 - Configurar layout por modo (Priority: P1) 🎯 MVP

**Goal**: Activar y renderizar composición funcional por modo (`none`, `push`, `overlay`, `icon`) sin romper estructura global.

**Independent Test**: Seleccionar cada modo desde demo/layout y verificar estructura topbar/sidebar/content/footer + comportamiento esperado.

### Tests for User Story 1

- [ ] T013 [P] [US1] Agregar/actualizar pruebas de composición por modo en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx`.
- [ ] T014 [P] [US1] Agregar pruebas de clases/estados visuales por modo en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [ ] T015 [P] [US1] Añadir smoke E2E de cambio de modo y render base en `apps/demo/e2e/specs/layout/layout-modes.spec.ts`.

### Implementation for User Story 1

- [ ] T016 [P] [US1] Implementar componente específico `packages/ui/src/layout/Sidebar/modes/SidebarPush/SidebarPush.tsx` + `index.ts`.
- [ ] T017 [P] [US1] Implementar componente específico `packages/ui/src/layout/Sidebar/modes/SidebarOverlay/SidebarOverlay.tsx` + `index.ts`.
- [ ] T018 [P] [US1] Implementar componente específico `packages/ui/src/layout/Sidebar/modes/SidebarIcon/SidebarIcon.tsx` + `index.ts`.
- [ ] T019 [P] [US1] Implementar componente específico `packages/ui/src/layout/Sidebar/modes/SidebarNone/SidebarNone.tsx` + `index.ts`.
- [ ] T020 [US1] Refactorizar `packages/ui/src/layout/Sidebar/Sidebar.tsx` para orquestar/renderizar componentes por modo (eliminar condicionales monolíticas redundantes).
- [ ] T021 [US1] Ajustar estilos compartidos y por modo en `packages/ui/src/layout/Sidebar/Sidebar.css` y archivos CSS por modo si aplica.
- [ ] T022 [US1] Actualizar demo de selector de modos en `apps/demo/src/pages/LayoutPage.tsx` para 4 modos (sin dropdown).
- [ ] T023 [US1] Actualizar composición demo en `apps/demo/src/components/Layout.tsx` y `apps/demo/src/components/SidebarDemo.tsx`.

**Checkpoint**: MVP funcional con 4 modos y sin dropdown.

---

## Phase 4: User Story 2 - Interacciones por reglas de modo (Priority: P2)

**Goal**: Garantizar abrir/cerrar, cierre contextual y expansión temporal según reglas del modo.

**Independent Test**: Verificar `Escape`/click fuera solo en modos contextuales, expansión temporal solo en `icon`, y no-op en `none`.

### Tests for User Story 2

- [ ] T024 [P] [US2] Añadir pruebas de cierre contextual (`Escape`, click fuera) en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx`.
- [ ] T025 [P] [US2] Añadir pruebas de interacción temporal `icon` en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [ ] T026 [P] [US2] Añadir prueba de ráfagas “última acción válida gana” en `packages/ui/src/layout/hooks/useSidebar.test.ts`.
- [ ] T027 [P] [US2] Añadir E2E de interacciones contextuales en `apps/demo/e2e/specs/layout/sidebar-interactions.spec.ts`.

### Implementation for User Story 2

- [ ] T028 [US2] Consolidar listeners de cierre contextual en `packages/ui/src/layout/hooks/useSidebar.ts` y/o `packages/ui/src/layout/Sidebar/Sidebar.tsx` según diseño final.
- [ ] T029 [US2] Garantizar activación de cierre contextual solo cuando `supportsContextClose=true` en `packages/ui/src/layout/AppLayout/resolveSidebarMode.ts` y `packages/ui/src/layout/hooks/useSidebar.ts`.
- [ ] T030 [US2] Implementar regla determinística de ráfagas en `packages/ui/src/layout/hooks/useSidebar.ts`.
- [ ] T031 [US2] Alinear apertura/cierre desde topbar en `packages/ui/src/layout/Topbar/Topbar.tsx`.

**Checkpoint**: US1 + US2 funcionales e independientes.

---

## Phase 5: User Story 3 - Extensibilidad y mantenibilidad (Priority: P3)

**Goal**: Dejar arquitectura extensible con bajo acoplamiento y contrato claro de migración/breaking changes.

**Independent Test**: Cambiar lógica de un modo y validar que los demás no se ven afectados; validar contrato/documentación de migración.

### Tests for User Story 3

- [ ] T032 [P] [US3] Añadir pruebas de aislamiento por modo en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [ ] T033 [P] [US3] Añadir pruebas de compatibilidad de API pública (testIds + contratos) en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx`.

### Implementation for User Story 3

- [ ] T034 [US3] Incorporar adaptador temporal de compatibilidad en `packages/ui/src/layout/AppLayout/AppLayout.tsx` y `packages/ui/src/layout/AppLayout/types.ts`.
- [ ] T035 [US3] Implementar canal de diagnóstico interno y hook/adaptador de logger en `packages/ui/src/layout/diagnostics/diagnostics.ts` y `packages/ui/src/layout/AppLayout/AppLayout.tsx`.
- [ ] T036 [US3] Documentar migración de breaking changes en `.specify/specs/feat/018-refactor-layout-sidebar/quickstart.md` y `CHANGELOG.md`.
- [ ] T037 [US3] Alinear documentación técnica en `doc/architecture/layout-system.md` con arquitectura final sin dropdown en 018.

**Checkpoint**: Todas las historias completas, independientes y mantenibles.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre de calidad transversal.

- [ ] T038 [P] Ejecutar suite de tests layout unit/integration: `cd packages/ui && pnpm vitest run src/layout/**`.
- [ ] T039 [P] Ejecutar E2E de layout en demo: `cd apps/demo && npx playwright test e2e/specs/layout`.
- [ ] T040 Validar build de paquetes: `pnpm build`.
- [ ] T041 Verificar accesibilidad base en flujos críticos de sidebar (focus trap/keyboard) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`.
- [ ] T042 Limpieza final de código/documentación y verificación de exports públicos en `packages/ui/src/index.ts`.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: inicia de inmediato.
- **Phase 2 (Foundational)**: depende de Phase 1 y **bloquea** US1/US2/US3.
- **Phase 3+ (User Stories)**: dependen de Phase 2.
- **Phase 6 (Polish)**: depende de cierre de historias seleccionadas.

### User Story Dependencies

- **US1 (P1)**: inicia tras Phase 2, sin depender de US2/US3.
- **US2 (P2)**: inicia tras Phase 2; puede reutilizar artefactos de US1 pero debe seguir siendo testeable sola.
- **US3 (P3)**: inicia tras Phase 2; puede integrarse con US1/US2 sin romper independencia.

### Story Completion Order (Dependency Graph)

- Foundation complete → US1 (MVP) → US2 → US3
- Foundation complete → US2 (en paralelo opcional con US1 si hay capacidad)
- Foundation complete → US3 (en paralelo opcional con US1/US2, manteniendo independencia de pruebas)

### Within Each User Story

- Tests primero (deben fallar antes de implementación).
- Lógica base/hook antes que wiring visual final.
- Implementación core antes de demo/docs.

---

## Parallel Opportunities

- T003, T005, T006, T008, T010, T011, T013, T014, T015, T016, T017, T018, T019, T024, T025, T026, T027, T032, T033, T038, T039.

### Parallel Example: US1

- Ejecutar en paralelo: T013, T014, T015 (tests por modo).
- Ejecutar en paralelo: T016, T017, T018, T019 (componentes específicos por modo).

### Parallel Example: US2

- Ejecutar en paralelo: T024, T025, T026, T027 (tests de interacción y E2E).
- Ejecutar en paralelo: T028 y T031 (archivos distintos `useSidebar.ts` y `Topbar.tsx`).

### Parallel Example: US3

- Ejecutar en paralelo: T032 y T033 (tests de aislamiento y compatibilidad).
- Ejecutar en paralelo: T036 y T037 (documentación de migración y arquitectura).

---

## Implementation Strategy

### MVP First (US1)

1. Completar Phase 1 + Phase 2.
2. Completar US1 (Phase 3).
3. Validar demo + tests de composición por modo.

### Incremental Delivery

1. US1 (modos y composición base).
2. US2 (interacciones determinísticas/contextuales).
3. US3 (extensibilidad, diagnóstico y migración).

### Scope Guard

- `dropdown` permanece fuera de alcance en 018 (FR-015).
- Cualquier trabajo de `dropdown` se mueve a un nuevo feature/spec.
