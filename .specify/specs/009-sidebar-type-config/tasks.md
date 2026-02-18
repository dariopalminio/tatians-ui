# Tasks: Configuración de Tipo de Apertura del Sidebar

**Input**: Design documents from `.specify/specs/009-sidebar-type-config/`
**Prerequisites**: plan.md ✅, spec.md ✅, research.md ✅, data-model.md ✅, contracts/ ✅

**Tests**: Incluidos — la constitución requiere tests obligatorios y el spec extiende componentes con tests existentes.

**Organization**: Tasks agrupadas por user story para habilitar implementación y testing independiente.

## Format: `[ID] [P?] [Story?] Description`

- **[P]**: Puede ejecutarse en paralelo (tareas independientes sin estado compartido)
- **[Story]**: A qué user story pertenece (US1, US2, US3, US4)
- Rutas de archivos exactas incluidas

## Path Conventions

- **Library**: `packages/ui/src/`
- **Demo**: `apps/demo/src/`
- **E2E**: `apps/demo/e2e/`

---

## Phase 1: Setup (Infraestructura Compartida)

**Purpose**: Extender interfaces y contexto — prerequisito para todas las user stories

- [X] T001 Agregar tipo `SidebarOpenType` y extender interfaz `LayoutContextValue` en `packages/ui/src/layout/AppLayout/LayoutContext.tsx`
- [X] T002 Agregar estados `sidebarOpenType` y `sidebarFloatingPinned` con useState + useCallback al provider en `packages/ui/src/layout/AppLayout/AppLayout.tsx`
- [X] T003 Agregar prop `openType?: SidebarOpenType` a la interfaz `SidebarProps` en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T004 Exportar tipo `SidebarOpenType` desde `packages/ui/src/index.ts`

---

## Phase 2: Foundational (Prerequisitos Bloqueantes)

**Purpose**: Lógica interna del Sidebar que soporta ambos tipos — DEBE completarse antes de las user stories

**⚠️ CRITICAL**: Sin esta fase, ni el tipo "push" ni "float" pueden funcionar correctamente

- [X] T005 Propagar `openType` prop al LayoutContext via useEffect en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T006 Leer `sidebarFloatingPinned` y `setSidebarFloatingPinned` del contexto en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T007 Actualizar cálculo de `sidebarClasses` para incluir `ui-sidebar--floating` cuando `isFloatingPinned` sea true, y omitir `ui-sidebar--collapsed` cuando `isFloatingPinned` en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T008 Actualizar renderizado del backdrop flotante para mostrarse también cuando `sidebarFloatingPinned` sea true en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T009 Deshabilitar `onMouseEnter`/`onMouseLeave` del `<aside>` cuando `sidebarFloatingPinned` es true en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T010 Actualizar `handleClose` para distinguir tres estados: floatingPinned (colapsar directo), isFloating hover (convertir a push), y expanded push (colapsar) en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T011 Agregar useEffect para resetear `sidebarFloatingPinned` a false cuando `collapsed` cambia a false en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T012 Agregar useEffect de validación de `openType` en dev mode (warn si valor inválido) en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T013 Bifurcar `handleOpenSidebar` en Topbar: leer `sidebarOpenType` y `setSidebarFloatingPinned` del contexto, llamar `setSidebarFloatingPinned(true)` si tipo es "float" o `setSiderCollapsed(false)` si tipo es "push" en `packages/ui/src/layout/Topbar/Topbar.tsx`

**Checkpoint**: Infraestructura completa — implementación de user stories puede comenzar

---

## Phase 3: User Story 1 — Apertura tipo "push" (retrocompatibilidad) (Priority: P1) 🎯 MVP

**Goal**: Verificar que el comportamiento actual no cambia cuando `openType` es "push" (default) o no se especifica

**Independent Test**: Sin especificar `openType`, el sidebar se abre desplazando contenido al hacer clic en "Open sidebar"

### Tests for User Story 1

- [X] T014 [P] [US1] Test: sidebar sin openType se abre desplazando contenido (comportamiento idéntico al actual) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T015 [P] [US1] Test: sidebar con `openType="push"` se abre desplazando contenido en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T016 [P] [US1] Test: sidebar con `openType="push"` se cierra normalmente con botón close en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T017 [P] [US1] Test: hover sigue funcionando igual con `openType="push"` en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`

### Implementation for User Story 1

- [X] T018 [US1] Verificar que el default `openType='push'` produce el mismo comportamiento que antes — no requiere cambios de código, solo validar que los tests existentes siguen pasando. Ejecutar `pnpm test -- --filter packages/ui`

**Checkpoint**: US1 completa — retrocompatibilidad verificada

---

## Phase 4: User Story 2 — Apertura tipo "float" (nueva funcionalidad) (Priority: P1)

**Goal**: Al configurar `openType="float"`, el clic en "Open sidebar" abre el sidebar flotando sin desplazar contenido

**Independent Test**: Configurar `openType="float"`, hacer clic en "Open sidebar" y verificar que el sidebar flota sobre el contenido

### Tests for User Story 2

- [X] T019 [P] [US2] Test: sidebar con `openType="float"` al hacer clic aplica clase `ui-sidebar--floating` y NO `ui-sidebar--collapsed` en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T020 [P] [US2] Test: sidebar en float-pinned se cierra con botón close (setSidebarFloatingPinned false + onCollapse true) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T021 [P] [US2] Test: sidebar en float-pinned se cierra con backdrop click en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T022 [P] [US2] Test: sidebar en float-pinned se cierra con tecla Escape en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T023 [P] [US2] Test: sidebar en float-pinned se cierra con clic en enlace de navegación en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T024 [P] [US2] Test: hover funciona igual con `openType="float"` (comportamiento no cambia) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T025 [P] [US2] Test: mouse leave NO cierra sidebar cuando `isFloatingPinned` es true en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`

### Implementation for User Story 2

- [X] T026 [US2] Verificar que toda la lógica de Phase 2 funciona correctamente ejecutando los tests de US2. Ajustar si algún test falla
- [X] T027 [US2] Actualizar `handleSidebarClick` (nav click) para que también cierre `sidebarFloatingPinned` además de `isFloating` en `packages/ui/src/layout/Sidebar/Sidebar.tsx`

**Checkpoint**: US2 completa — tipo "float" funcional con todos los mecanismos de cierre

---

## Phase 5: User Story 3 — Coherencia visual entre modos flotantes (Priority: P2)

**Goal**: La apariencia visual del sidebar es idéntica cuando se abre flotante por clic vs por hover

**Independent Test**: Abrir sidebar por hover y por clic tipo "float" — verificar misma clase CSS, misma sombra, mismo backdrop

### Tests for User Story 3

- [X] T028 [P] [US3] Test: sidebar en float-pinned (clic) tiene misma clase CSS `ui-sidebar--floating` que hover floating en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T029 [P] [US3] Test: backdrop se renderiza idénticamente para float-pinned y hover-floating en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`

### Implementation for User Story 3

- [X] T030 [US3] Verificar que no hay diferencias visuales — la implementación de Phase 2 ya reutiliza la misma clase CSS. No requiere código adicional, solo validar tests

**Checkpoint**: US3 completa — coherencia visual verificada

---

## Phase 6: User Story 4 — Accesibilidad del tipo de apertura (Priority: P2)

**Goal**: Navegación por teclado y lectores de pantalla funcionan igual para ambos tipos

**Independent Test**: Usar solo teclado para abrir sidebar con tipo "float" vía Enter/Space, cerrar con Escape

### Tests for User Story 4

- [X] T031 [P] [US4] Test: activar "Open sidebar" con Enter/Space respeta `openType="float"` (activa floatingPinned) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T032 [P] [US4] Test: Escape cierra sidebar en modo float-pinned y foco retorna al botón "Open sidebar" en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T033 [P] [US4] Test: al abrir sidebar en modo float, el foco se mueve al primer elemento interactivo del sidebar en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T034 [P] [US4] Test: verificar roles y atributos ARIA correctos cuando sidebar está en estado float-pinned (región de navegación abierta) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`

### Implementation for User Story 4

- [X] T035 [US4] Verificar que la accesibilidad funciona — la implementación existente ya soporta keyboard via Button component. No requiere código adicional, solo validar tests

**Checkpoint**: US4 completa — accesibilidad verificada para ambos tipos

---

## Phase 7: Edge Cases & Validación

**Purpose**: Cubrir casos borde documentados en el spec

- [X] T036 [P] Test: cambio dinámico de `openType` mientras sidebar está abierto cierra el sidebar primero en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T037 [P] Test: pasar valor inválido a `openType` muestra warning en dev y usa "push" como fallback en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T038 [P] Test: en mobile, `openType` es ignorado — siempre abre como drawer en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T039 [P] Test: hover flotante + clic "Open sidebar" con tipo "float" convierte a floating pinned (no se cierra con mouse leave) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T040 [P] Test: hover flotante + clic "Open sidebar" con tipo "push" convierte a push expandido (desplaza contenido) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T041 [P] Test: clic en "Open sidebar" durante transición de animación respeta el transition guard existente (EC6) en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`
- [X] T042 Implementar useEffect para cerrar sidebar si `openType` cambia dinámicamente mientras está abierto en `packages/ui/src/layout/Sidebar/Sidebar.tsx`

**Checkpoint**: Todos los edge cases cubiertos

---

## Phase 8: Demo & Polish

**Purpose**: Actualizar demo app y verificación final

- [X] T043 [P] Agregar control de `openType` (selector push/float) al demo layout en `apps/demo/src/components/Layout.tsx`
- [X] T044 [P] Agregar indicador visual del tipo de apertura activo en `apps/demo/src/components/LayoutInfoDemo.tsx`
- [X] T045 [P] Actualizar Sidebar.stories.tsx con ejemplos del prop `openType` (push/float) en `apps/storybook/` (DoD: Storybook)
- [X] T046 Agregar entrada en CHANGELOG.md para el nuevo prop `openType` (MINOR) en `CHANGELOG.md`
- [X] T047 Ejecutar suite completa de tests unitarios y verificar cero regresiones: `pnpm test -- --filter packages/ui`
- [X] T048 Ejecutar tests e2e existentes y verificar cero regresiones: `cd apps/demo && npx playwright test e2e/specs/layout/`
- [X] T049 Ejecutar type check: `pnpm tsc --noEmit`
- [X] T050 Verificar build completo: `pnpm build`

---

## Dependencies & Execution Order

### Phase Dependencies

```
Phase 1: Setup (T001-T004) → No dependencies — start immediately
   ↓
Phase 2: Foundational (T005-T013) → Depends on Phase 1 — BLOCKS all user stories
   ↓
Phase 3: US1 (T014-T018) ──┐
Phase 4: US2 (T019-T027) ──┤── All depend on Phase 2
Phase 5: US3 (T028-T030) ──┤    Can run in parallel or sequentially P1→P2
Phase 6: US4 (T031-T035) ──┘
   ↓
Phase 7: Edge Cases (T036-T042) → Depends on Phase 4 (US2)
   ↓
Phase 8: Demo & Polish (T043-T050) → Depends on all phases
```

### User Story Dependencies

- **US1 (P1)**: Independiente — solo verifica retrocompatibilidad
- **US2 (P1)**: Independiente — implementa el tipo "float"
- **US3 (P2)**: Depende de US2 (necesita float-pinned implementado para comparar)
- **US4 (P2)**: Depende de US2 (necesita float-pinned implementado para probar keyboard)

### Within Each User Story

- Tests PRIMERO (deben fallar antes de implementación)
- Verificar implementación después
- Story completa antes de avanzar a la siguiente prioridad

### Parallel Opportunities

Phase 1:
```
T001 (LayoutContext.tsx) ←── must be first
T002 (AppLayout.tsx)     ←── depends on T001
T003 (Sidebar.tsx)       ←── depends on T001
T004 (index.ts)          ←── depends on T001
```

Phase 2: T005-T012 all modify Sidebar.tsx (sequential), T013 modifies Topbar.tsx (parallel with T005-T012)

User Stories: All tests within a story marked [P] can run in parallel

Phase 8: T043, T044, and T045 are parallel (different files)

---

## Implementation Strategy

### MVP First (User Story 1 + 2)

1. Complete Phase 1: Setup (interfaces + types)
2. Complete Phase 2: Foundational (lógica interna)
3. Complete Phase 3: US1 — verificar retrocompatibilidad ← **STOP if any regression**
4. Complete Phase 4: US2 — implementar tipo "float"
5. **VALIDATE**: Ambos tipos funcionan, tests pasan, hover sin cambios

### Incremental Delivery

1. Setup + Foundational → Base lista
2. US1 → Retrocompatibilidad verificada (MVP mínimo)
3. US2 → Tipo "float" funcional (MVP completo)
4. US3 → Coherencia visual verificada
5. US4 → Accesibilidad verificada
6. Edge Cases → Robustez
7. Demo & Polish → Feature lista para merge

### Task Summary

| Phase | Tasks | Parallel |
|-------|-------|----------|
| Setup | 4 | Partial (T001 first) |
| Foundational | 9 | T013 parallel with T005-T012 |
| US1 (P1) | 5 | 4 test tasks parallel |
| US2 (P1) | 9 | 7 test tasks parallel |
| US3 (P2) | 3 | 2 test tasks parallel |
| US4 (P2) | 5 | 4 test tasks parallel |
| Edge Cases | 7 | 6 test tasks parallel |
| Demo & Polish | 8 | T043/T044/T045 parallel |
| **Total** | **50** | |

---

## Notes

- [P] tasks = tareas independientes sin estado compartido
- [Story] label mapea la tarea a su user story para trazabilidad
- `useSidebarFloating.ts` NO se modifica — hover behavior intacto
- `Sidebar.css` NO se modifica — reutiliza clases flotantes existentes
- Commit después de cada fase o grupo lógico de tareas
- Parar en cualquier checkpoint para validar story independientemente
