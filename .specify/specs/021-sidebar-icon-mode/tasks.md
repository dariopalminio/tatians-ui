# Tasks: Sidebar Modo Icon

**Input**: Design documents from `.specify/specs/021-sidebar-icon-mode/`
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Incluidos porque la especificacion define escenarios de prueba independientes y criterios medibles por historia.

**Organization**: Tareas agrupadas por historia de usuario para permitir implementacion y validacion independiente.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar fixtures, superficie de validacion y trazabilidad para modo icon.

- [X] T001 Preparar fixtures de navegacion con items disabled y labels largos en `apps/demo/src/components/SidebarDemo.tsx`
- [X] T002 [P] Extender selectores y helpers de layout para interacciones icon en `apps/demo/e2e/pages/LayoutPage.ts`
- [X] T003 [P] Crear spec E2E base para sidebar icon mode en `apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts`
- [X] T004 [P] Agregar escenario baseline de icon mode para validacion manual en `packages/ui/src/layout/Sidebar/Sidebar.stories.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Definir reglas base compartidas (modos efectivos, estado visual y tokens de transicion).

**CRITICAL**: Ninguna historia debe comenzar antes de completar esta fase.

- [X] T005 Normalizar tokens de ancho, z-index y transiciones de icon mode en `packages/ui/src/tokens/layout.css`
- [X] T006 Aplicar reglas base de icon/floating con variables semanticas en `packages/ui/src/layout/Sidebar/Sidebar.css`
- [X] T007 [P] Consolidar resolucion de modo efectivo `icon -> overlay` por breakpoint en `packages/ui/src/layout/AppLayout/resolveSidebarMode.ts`
- [X] T008 [P] Cubrir resolucion por breakpoint y diagnosticos de compatibilidad en `packages/ui/src/layout/AppLayout/resolveSidebarMode.test.ts`
- [X] T009 Alinear estado visual derivado (`isVisuallyOpen`, `sidebarExpanded`) en `packages/ui/src/layout/AppLayout/AppLayout.tsx`
- [X] T010 [P] Validar estado derivado y contratos de contexto en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx`

**Checkpoint**: Fundacion lista; US1-US4 pueden ejecutarse sin ambiguedad.

---

## Phase 3: User Story 1 - Navegacion util en modo compacto (Priority: P1) MVP

**Goal**: Mantener navegacion clara en sidebar compacto con estado activo, tooltip legible y disabled consistente.

**Independent Test**: En desktop con `sidebarMode=icon`, verificar item activo, hover/focus visibles, tooltip correcto y ausencia de navegacion en item disabled.

### Tests for User Story 1

- [X] T011 [P] [US1] Agregar pruebas unitarias de estados `active/hover/focus/disabled` del menu compacto en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T012 [P] [US1] Agregar escenario E2E de navegacion compacta, tooltip y disabled en `apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts`

### Implementation for User Story 1

- [X] T013 [US1] Ajustar semantica de seleccion activa y bloqueo de navegacion disabled en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T014 [US1] Implementar jerarquia visual `hover/active/focus/disabled` con indicador lateral en `packages/ui/src/components/Menu/Menu.css`
- [X] T015 [US1] Implementar visibilidad de tooltip solo cuando label no es visible en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T016 [US1] Estilizar legibilidad del tooltip para rail compacto en `packages/ui/src/components/Menu/Menu.css`
- [X] T017 [US1] Integrar datos de demo para estado activo por ruta y disabled en `apps/demo/src/components/SidebarDemo.tsx`
- [X] T018 [US1] Exponer indicadores de verificacion manual de modo icon en `apps/demo/src/components/LayoutInfoDemo.tsx`

**Checkpoint**: US1 funcional e independiente en desktop compacto.

---

## Phase 4: User Story 2 - Expansion estable y sin parpadeo (Priority: P1)

**Goal**: Garantizar expansion temporal por hover y expansion persistente por boton sin flicker.

**Independent Test**: En desktop, medir apertura/cierre por hover y click con ventanas de tiempo objetivo y sin oscilaciones.

### Tests for User Story 2

- [X] T019 [P] [US2] Extender pruebas de ventanas anti-flicker (open 150-250ms, close 300-400ms) en `packages/ui/src/layout/hooks/useSidebarFloating.test.ts`
- [X] T020 [P] [US2] Agregar escenario E2E de expansion temporal y expansion persistente en `apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts`

### Implementation for User Story 2

- [X] T021 [US2] Endurecer cancelacion de timers y guardas de transicion en `packages/ui/src/layout/hooks/useSidebarFloating.ts`
- [X] T022 [US2] Sincronizar expansion temporal/persistente y colapso contextual en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T023 [US2] Ajustar visibilidad del boton de apertura persistente en icon mode en `packages/ui/src/layout/Topbar/Topbar.tsx`
- [X] T024 [US2] Afinar duracion y easing de expand/collapse para icon mode en `packages/ui/src/layout/Sidebar/Sidebar.css`

**Checkpoint**: US2 estable sin flicker perceptible y control persistente confiable.

---

## Phase 5: User Story 3 - Comportamiento responsivo coherente (Priority: P2)

**Goal**: Resolver `icon` como `overlay` en tablet/mobile y desactivar hover-expansion fuera de desktop.

**Independent Test**: Cambiar viewport a tablet/mobile y verificar `effectiveMode=overlay` sin expansion temporal por hover.

### Tests for User Story 3

- [X] T025 [P] [US3] Agregar casos unitarios de remapeo por breakpoint para icon en `packages/ui/src/layout/AppLayout/resolveSidebarMode.test.ts`
- [X] T026 [P] [US3] Agregar pruebas E2E multi-viewport de modo efectivo en `apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts`

### Implementation for User Story 3

- [X] T027 [US3] Garantizar remapeo deterministico de icon a overlay en tablet/mobile en `packages/ui/src/layout/AppLayout/resolveSidebarMode.ts`
- [X] T028 [US3] Evitar activacion de floating hover en modo efectivo overlay y resetear estado en cambios de breakpoint en `packages/ui/src/layout/Sidebar/Sidebar.tsx`
- [X] T029 [US3] Exponer `requested mode` y `effective mode` para validacion manual en `apps/demo/src/components/Layout.tsx`

**Checkpoint**: US3 confirma coherencia responsive y elimina interacciones hover no tactiles.

---

## Phase 6: User Story 4 - Integracion visual con topbar/content/footer (Priority: P3)

**Goal**: Mantener expansion flotante sin empujar contenido y con transiciones suaves en layout completo.

**Independent Test**: Verificar en desktop que topbar/content/footer no cambian posicion durante floating expand y que la transicion es consistente.

### Tests for User Story 4

- [X] T030 [P] [US4] Agregar aserciones E2E de no-desplazamiento en topbar/content/footer en `apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts`

### Implementation for User Story 4

- [X] T031 [US4] Ajustar capas y coexistencia sidebar/backdrop/topbar para floating expand en `packages/ui/src/layout/Sidebar/Sidebar.css`
- [X] T032 [US4] Refinar contenedor de modo icon para expansion flotante sin ruptura de flujo en `packages/ui/src/layout/Sidebar/modes/SidebarIcon/SidebarIcon.tsx`
- [X] T033 [US4] Actualizar historia integrada de layout para validar comportamiento visual completo en `packages/ui/src/layout/AppLayout/AppLayout.stories.tsx`

**Checkpoint**: US4 asegura integracion visual consistente del layout completo.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Cierre de calidad, documentacion y regresion.

- [X] T034 [P] Documentar matriz de estados y decisiones finales de icon mode en `assets/diagrams/sidebar-icon-mode.md`
- [X] T035 [P] Endurecer estabilidad de selectores compartidos de E2E en `apps/demo/e2e/pages/LayoutPage.ts`
- [X] T036 Ejecutar y ajustar cobertura de regresion Sidebar/Menu en `packages/ui/src/layout/Sidebar/Sidebar.test.tsx`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: inicia inmediatamente.
- **Phase 2 (Foundational)**: depende de Phase 1 y bloquea todas las historias.
- **Phase 3-6 (User Stories)**: dependen de Phase 2.
- **Phase 7 (Polish)**: depende de completar historias objetivo.

### User Story Dependencies

- **US1 (P1)**: inicia tras Phase 2; no depende de otras historias.
- **US2 (P1)**: inicia tras Phase 2; puede correr en paralelo con US1 coordinando cambios de `Sidebar.tsx`.
- **US3 (P2)**: inicia tras Phase 2; puede correr en paralelo, pero recomienda consumir la base de resolver establecida en Foundational.
- **US4 (P3)**: depende funcionalmente de US2 y US3 para cerrar integracion visual.

### Within Each User Story

- Pruebas primero (deben fallar antes de implementar).
- Logica de estado antes de estilos finos.
- Integracion demo/E2E al final de cada historia.

### Dependency Graph (Story Order)

- `Setup -> Foundational -> (US1 || US2 || US3) -> US4 -> Polish`
- Camino recomendado de riesgo: `US1 -> US2 -> US3 -> US4`.

---

## Parallel Opportunities

- **Setup**: T002, T003 y T004.
- **Foundational**: T007, T008 y T010 tras T005-T006.
- **US1**: T011 y T012 en paralelo.
- **US2**: T019 y T020 en paralelo.
- **US3**: T025 y T026 en paralelo.
- **US4**: T030 y T033 en paralelo.
- **Polish**: T034 y T035 en paralelo.

---

## Parallel Example: User Story 1

```bash
# Tests US1 en paralelo
T011 packages/ui/src/components/Menu/Menu.test.tsx
T012 apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts
```

## Parallel Example: User Story 2

```bash
# Validaciones US2 en paralelo
T019 packages/ui/src/layout/hooks/useSidebarFloating.test.ts
T020 apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts
```

## Parallel Example: User Story 3

```bash
# Cobertura responsive en paralelo
T025 packages/ui/src/layout/AppLayout/resolveSidebarMode.test.ts
T026 apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts
```

## Parallel Example: User Story 4

```bash
# Integracion visual en paralelo
T030 apps/demo/e2e/specs/layout/sidebar-icon-mode.spec.ts
T033 packages/ui/src/layout/AppLayout/AppLayout.stories.tsx
```

---

## Implementation Strategy

### MVP First (US1)

1. Completar Phase 1 y Phase 2.
2. Completar Phase 3 (US1).
3. Validar navegacion compacta (activo, tooltip, disabled) en desktop.
4. Demostrar MVP antes de continuar.

### Incremental Delivery

1. Base compartida (Phase 1-2).
2. US1 (valor principal de navegacion compacta).
3. US2 (estabilidad de interaccion).
4. US3 (coherencia responsive).
5. US4 (integracion visual completa).
6. Polish.

### Suggested MVP Scope

- Entregar primero **US1** tras completar Foundation.
