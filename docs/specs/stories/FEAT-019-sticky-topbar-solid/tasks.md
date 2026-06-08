# Tasks: Sticky Transparent-to-Solid Topbar

**Input**: Design documents from `.specify/specs/027-sticky-topbar-solid/`
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Incluidos porque la especificacion exige escenarios de prueba independientes y la constitucion requiere unit + E2E + accesibilidad.

**Organization**: Tareas agrupadas por historia de usuario para permitir implementacion y validacion independiente.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar superficie de trabajo para Topbar sticky transparente/solida en UI, demo y E2E.

- [ ] T001 Preparar scaffold de validacion de scroll para Topbar en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T002 [P] Preparar story base para sticky transparent-to-solid en `packages/ui/src/layout/Topbar/Topbar.stories.tsx`
- [ ] T003 [P] Crear spec E2E de topbar sticky solid en `apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts`
- [ ] T004 [P] Preparar datos de demo con contenido largo para pruebas de scroll en `apps/demo/src/pages/LayoutPage.tsx`
- [ ] T005 [P] Preparar estados de visualizacion de layout para diagnostico manual en `apps/demo/src/components/Layout.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Definir contratos base de estado/props/estilos para evitar ambiguedad antes de las historias.

**CRITICAL**: Ninguna historia debe comenzar antes de completar esta fase.

- [ ] T006 Definir contrato tipado de configuracion de umbral de scroll con normalizacion/clamp (0-256) en `packages/ui/src/layout/AppLayout/types.ts`
- [ ] T007 Definir contrato tipado para modo visual transparente/solido en `packages/ui/src/layout/Topbar/Topbar.tsx`
- [ ] T008 [P] Definir clases BEM base para modo transparente/solido en `packages/ui/src/layout/Topbar/Topbar.css`
- [ ] T009 [P] Alinear capas z-index topbar/sidebar para convivir en modo fijo en `packages/ui/src/layout/AppLayout/AppLayout.css`
- [ ] T010 Implementar base de estado derivado por scroll (sin transicion final) en `packages/ui/src/layout/Topbar/Topbar.tsx`
- [ ] T011 [P] Agregar contrato de `data-testid` estable para estados de topbar en `packages/ui/src/layout/Topbar/Topbar.test.tsx`

**Checkpoint**: Fundacion lista; US1-US3 pueden implementarse sin ambiguedad de contratos.

---

## Phase 3: User Story 1 - Topbar adaptativa al desplazamiento (Priority: P1) MVP

**Goal**: Topbar transparente al inicio y solida al superar umbral, con retorno coherente al inicio.

**Independent Test**: Cargar vista, verificar estado inicial transparente, hacer scroll sobre umbral y confirmar estado solido; volver al tope y confirmar retorno transparente.

### Tests for User Story 1

- [ ] T012 [P] [US1] Agregar pruebas unitarias de estado inicial transparente, cambio a solido por umbral y clamp para valores fuera de rango en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T013 [P] [US1] Agregar pruebas unitarias de retorno a transparente al volver al tope en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T014 [P] [US1] Agregar escenario E2E de cambio transparente->solido->transparente alineado a `/layout/topbar/resolve-surface-mode` en `apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts`

### Implementation for User Story 1

- [ ] T015 [US1] Implementar clase de estado `transparent` segun posicion de scroll en `packages/ui/src/layout/Topbar/Topbar.tsx`
- [ ] T016 [US1] Implementar clase de estado `solid` al superar umbral configurado en `packages/ui/src/layout/Topbar/Topbar.tsx`
- [ ] T017 [US1] Implementar tokens y estilos de legibilidad para estado transparente y solido en `packages/ui/src/layout/Topbar/Topbar.css`
- [ ] T018 [US1] Implementar separacion visual clara en estado solido en `packages/ui/src/layout/Topbar/Topbar.css`
- [ ] T019 [US1] Exponer controles de demo para validar umbral de scroll en `apps/demo/src/components/Layout.tsx`
- [ ] T020 [US1] Actualizar story de comportamiento scroll-driven para validacion manual en `packages/ui/src/layout/Topbar/Topbar.stories.tsx`

**Checkpoint**: US1 funcional e independiente (MVP).

---

## Phase 4: User Story 2 - Navegacion siempre visible (Priority: P2)

**Goal**: Mantener Topbar y Sidebar accesibles con configuracion fija durante scroll de contenido largo.

**Independent Test**: Activar configuracion fija, hacer scroll extenso y verificar visibilidad continua de topbar y sidebar.

### Tests for User Story 2

- [ ] T021 [P] [US2] Agregar pruebas unitarias de persistencia visible con `sticky=true` en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T022 [P] [US2] Agregar pruebas de integracion de coexistencia Topbar/Sidebar fijo en `packages/ui/src/layout/AppLayout/AppLayout.test.tsx`
- [ ] T023 [P] [US2] Agregar escenario E2E de navegacion visible continua alineado a `/layout/topbar/resolve-sticky-visibility` en `apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts`

### Implementation for User Story 2

- [ ] T024 [US2] Implementar control opcional de topbar fija via props sin romper defaults actuales en `packages/ui/src/layout/Topbar/Topbar.tsx`
- [ ] T025 [US2] Implementar compatibilidad de sidebar fijo superior en layouts con Sidebar en `packages/ui/src/layout/Sidebar/Sidebar.css`
- [ ] T026 [US2] Ajustar stacking y offsets para evitar solapamientos topbar/sidebar en `packages/ui/src/layout/AppLayout/AppLayout.css`
- [ ] T027 [US2] Implementar fallback coherente para paginas sin sidebar en modo sticky topbar en `packages/ui/src/layout/AppLayout/AppLayout.tsx`
- [ ] T028 [US2] Exponer toggle de configuracion fija en demo para topbar/sidebar en `apps/demo/src/pages/LayoutPage.tsx`

**Checkpoint**: US2 funcional e independiente sobre base de US1.

---

## Phase 5: User Story 3 - Transicion premium sin saltos visuales (Priority: P3)

**Goal**: Garantizar transicion suave, estable y sin parpadeos en ciclos de scroll repetidos.

**Independent Test**: Ejecutar multiples ciclos de scroll arriba/abajo y confirmar ausencia de flicker, layout shifts y cambios bruscos de altura/posicion.

### Tests for User Story 3

- [ ] T029 [P] [US3] Agregar pruebas unitarias de estabilidad de altura entre estados visuales en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T030 [P] [US3] Agregar pruebas unitarias anti-flicker en cruces rapidos de umbral en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T031 [P] [US3] Agregar pruebas E2E de 30 ciclos de scroll continuos y estabilidad visual alineadas a `/layout/topbar/resolve-transition-stability` en `apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts`

### Implementation for User Story 3

- [ ] T032 [US3] Implementar transiciones CSS suaves entre estados (background/border/shadow) en `packages/ui/src/layout/Topbar/Topbar.css`
- [ ] T033 [US3] Implementar estrategia anti-flicker con hysteresis cerca del umbral en `packages/ui/src/layout/Topbar/Topbar.tsx`
- [ ] T034 [US3] Asegurar altura estable y evitar layout shift en todos los estados de topbar en `packages/ui/src/layout/Topbar/Topbar.css`
- [ ] T035 [US3] Implementar soporte `prefers-reduced-motion` para transiciones de topbar en `packages/ui/src/layout/Topbar/Topbar.css`
- [ ] T036 [US3] Actualizar story de calidad de transicion y reduced-motion en `packages/ui/src/layout/Topbar/Topbar.stories.tsx`

**Checkpoint**: US3 funcional e independiente con calidad visual premium.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre transversal de accesibilidad, contratos, quickstart y regresiones.

- [ ] T037 [P] Verificar accesibilidad (focus management + teclado + contraste + semantica ARIA) en estados transparent/solid en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T038 [P] Verificar contrato `data-testid` sin colisiones para topbar en estados multiples en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T039 [P] Verificar conformidad contrato OpenAPI vs pruebas implementadas en `.specify/specs/027-sticky-topbar-solid/contracts/topbar-sticky-solid-behavior.openapi.yaml`
- [ ] T040 [P] Agregar helper/page-object E2E para topbar sticky solid en `apps/demo/e2e/pages/TopbarPage.ts`
- [ ] T041 Actualizar quickstart con pasos finales de validacion de scroll/sticky y documentacion de valores por defecto de props en `.specify/specs/027-sticky-topbar-solid/quickstart.md`
- [ ] T042 Ejecutar regresion final layout/topbar/sidebar en `apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts`
- [ ] T043 Documentar JSDoc de APIs publicas modificadas (`TopbarProps` y configuraciones relacionadas) en `packages/ui/src/layout/Topbar/Topbar.tsx`
- [ ] T044 Ejecutar y verificar coverage minima >=60% para Topbar/Layout en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T045 Actualizar notas de release del feature en `CHANGELOG.md`
- [ ] T046 Agregar prueba de compatibilidad de importacion/render SSR para Topbar sticky solid en React 18.2+ y Next.js App Router en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T047 Verificar mediante pruebas unitarias los valores por defecto de props de comportamiento fijo en `packages/ui/src/layout/Topbar/Topbar.test.tsx`
- [ ] T048 Agregar escenario E2E explicito para pagina corta sin scroll validando estado inicial estable en `apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts`
- [ ] T049 Agregar validacion cuantitativa de CLS <= 0.01 en escenarios de transicion de topbar en `apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: inicia inmediatamente.
- **Phase 2 (Foundational)**: depende de Phase 1 y bloquea historias.
- **Phase 3-5 (User Stories)**: dependen de Phase 2.
- **Phase 6 (Polish)**: depende de historias objetivo completadas.

### User Story Dependencies

- **US1 (P1)**: inicia tras Foundational; no depende de otras historias.
- **US2 (P2)**: inicia tras Foundational; se integra mejor sobre US1 pero mantiene criterio independiente de visibilidad fija.
- **US3 (P3)**: inicia tras Foundational; depende funcionalmente de la base de estado de US1 para validar transicion premium.

### Within Each User Story

- Tests primero (deben fallar antes de implementar).
- Logica de estado antes de refinamientos visuales.
- Storybook/demo como cierre de validacion por historia.

### Dependency Graph (Story Order)

- `Setup -> Foundational -> US1 -> (US2 || US3) -> Polish`

---

## Parallel Opportunities

- **Setup**: T002, T003, T004, T005.
- **Foundational**: T008, T009, T011.
- **US1**: T012, T013, T014.
- **US2**: T021, T022, T023.
- **US3**: T029, T030, T031.
- **Polish**: T037, T038, T039, T040, T045, T046, T047, T048, T049.

---

## Parallel Example: User Story 1

```bash
# Tests US1 en paralelo
T012 packages/ui/src/layout/Topbar/Topbar.test.tsx
T013 packages/ui/src/layout/Topbar/Topbar.test.tsx
T014 apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts
```

## Parallel Example: User Story 2

```bash
# Cobertura de visibilidad fija en paralelo
T021 packages/ui/src/layout/Topbar/Topbar.test.tsx
T022 packages/ui/src/layout/AppLayout/AppLayout.test.tsx
T023 apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts
```

## Parallel Example: User Story 3

```bash
# Estabilidad de transicion en paralelo
T029 packages/ui/src/layout/Topbar/Topbar.test.tsx
T030 packages/ui/src/layout/Topbar/Topbar.test.tsx
T031 apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts
```

---

## Implementation Strategy

### MVP First (US1)

1. Completar Setup + Foundational.
2. Completar US1.
3. Validar cambio transparente/solido/retorno en unit + E2E.
4. Demo de MVP antes de continuar.

### Incremental Delivery

1. Base compartida (Phase 1-2).
2. US1 (valor principal: estado adaptativo de topbar).
3. US2 (visibilidad fija de navegacion).
4. US3 (calidad premium de transicion).
5. Polish final.

### Suggested MVP Scope

- Entregar primero **US1** tras completar Foundational.
