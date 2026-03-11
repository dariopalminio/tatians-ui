# Tasks: Link Component Library Addition

**Input**: Design documents from `.specify/specs/026-link-component/`
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Incluidos porque la especificacion define escenarios de prueba independientes y criterios medibles de validacion funcional (SC-001..SC-004).

**Organization**: Tareas agrupadas por historia de usuario para permitir implementacion, prueba y demo independiente.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Crear estructura inicial del feature en UI package y demo app.

- [ ] T001 Crear scaffold del componente Link en `packages/ui/src/components/Link/Link.tsx`
- [ ] T002 [P] Crear estilos base del componente Link en `packages/ui/src/components/Link/Link.css`
- [ ] T003 [P] Crear entrypoint con directiva `"use client"` para Link en `packages/ui/src/components/Link/index.ts`
- [ ] T004 [P] Crear archivo de tipos del componente Link en `packages/ui/src/components/Link/types.ts`
- [ ] T005 [P] Crear spec E2E inicial de Link en `apps/demo/e2e/specs/components/link.spec.ts`
- [ ] T006 [P] Crear demo visual inicial del componente Link en `apps/demo/src/components/LinkDemo.tsx`
- [ ] T007 [P] Crear pagina dedicada para Link en `apps/demo/src/pages/LinkPage.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Definir contratos base compartidos (tipos, export publico, contrato de test IDs y wiring de navegacion).

**CRITICAL**: Ninguna historia debe comenzar antes de completar esta fase.

- [ ] T008 Definir uniones tipadas (`LinkColor`, `LinkSize`, `UnderlineMode`) y props base en `packages/ui/src/components/Link/types.ts`
- [ ] T009 Implementar contrato base `testId` -> `data-testid` con default estable y sin colisiones entre instancias en `packages/ui/src/components/Link/Link.tsx`
- [ ] T010 [P] Publicar export del componente Link desde API publica en `packages/ui/src/index.ts`
- [ ] T011 [P] Agregar entrada de navegacion Link en menu del demo en `apps/demo/src/components/SidebarDemo.tsx`
- [ ] T012 Agregar ruta `/link` para la pagina demo del componente en `apps/demo/src/App.tsx`
- [ ] T013 Migrar consumo legado de `./Link` a API publica en `apps/demo/src/components/ComponentShowcase.tsx`
- [ ] T014 Eliminar componente local legado para evitar colision con la API publica en `apps/demo/src/components/Link.tsx`

**Checkpoint**: Fundacion lista; US1-US3 pueden ejecutarse con contrato base coherente.

---

## Phase 3: User Story 1 - Navegacion con semantica de enlace (Priority: P1) MVP

**Goal**: Entregar un Link semantico y navegable con render por defecto como hipervinculo.

**Independent Test**: Desde `/link`, verificar que Link renderiza como enlace, muestra `children` y navega al destino esperado al activar click/teclado.

### Tests for User Story 1

- [ ] T015 [P] [US1] Crear pruebas unitarias de semantica de enlace, `children`, navegacion por teclado (Tab/Enter) y focus management en `packages/ui/src/components/Link/Link.test.tsx`
- [ ] T016 [P] [US1] Crear escenario E2E de navegacion basica del componente en `apps/demo/e2e/specs/components/link.spec.ts`

### Implementation for User Story 1

- [ ] T017 [US1] Implementar host por defecto `a` y soporte de `href` en `packages/ui/src/components/Link/Link.tsx`
- [ ] T018 [US1] Implementar estilos base distinguibles de hipervinculo y focus visible en `packages/ui/src/components/Link/Link.css`
- [ ] T019 [US1] Crear historias Storybook de estado base y navegacion semantica en `packages/ui/src/components/Link/Link.stories.tsx`
- [ ] T020 [US1] Implementar seccion de consumo basico de Link en demo en `apps/demo/src/components/LinkDemo.tsx`
- [ ] T021 [US1] Componer pagina Link con casos basicos para validacion manual en `apps/demo/src/pages/LinkPage.tsx`
- [ ] T022 [US1] Documentar JSDoc de API publica (`Link` y `LinkProps`) en `packages/ui/src/components/Link/types.ts`

**Checkpoint**: US1 funcional y demostrable de forma independiente.

---

## Phase 4: User Story 2 - Personalizar comportamiento y estilo (Priority: P2)

**Goal**: Soportar variantes visuales y estados (`isExternal`, `isBlock`, `isDisabled`, `color`, `size`, `underline`).

**Independent Test**: En `/link`, validar combinaciones de variantes, apertura externa segura y bloqueo de navegacion cuando `isDisabled=true`.

### Tests for User Story 2

- [ ] T023 [P] [US2] Ampliar pruebas unitarias para variantes visuales, estados externo/deshabilitado y edge case de `children` vacio/ausente en `packages/ui/src/components/Link/Link.test.tsx`
- [ ] T024 [P] [US2] Ampliar E2E para `isExternal`, `isDisabled`, edge case `isExternal` sin `href` valido, `isBlock` en layout compacto y cambio dinamico de `underline`, validando `none|hover|always|active|focus` en `apps/demo/e2e/specs/components/link.spec.ts`

### Implementation for User Story 2

- [ ] T025 [US2] Implementar variantes `color`, `size`, `underline` e `isBlock` en `packages/ui/src/components/Link/Link.tsx`
- [ ] T026 [US2] Implementar modificadores BEM para color/size/underline/block/disabled en `packages/ui/src/components/Link/Link.css`
- [ ] T027 [US2] Implementar hardening de enlaces externos (`target` y `rel`) y guard clause de no-op cuando `isExternal=true` y `href` es invalido/ausente en `packages/ui/src/components/Link/Link.tsx`
- [ ] T028 [US2] Implementar precedencia de `isDisabled` bloqueando interaccion y navegacion en `packages/ui/src/components/Link/Link.tsx`
- [ ] T029 [US2] Implementar `isBlock` con desplazamiento visual verificable y documentado para interaccion en `packages/ui/src/components/Link/Link.css`
- [ ] T030 [US2] Agregar soporte de reduced motion para transiciones de estados interactivos en `packages/ui/src/components/Link/Link.css`
- [ ] T031 [US2] Actualizar historias Storybook con matriz completa de variantes y estados en `packages/ui/src/components/Link/Link.stories.tsx`
- [ ] T032 [US2] Expandir demo con combinaciones de underline y edge cases de estados en `apps/demo/src/components/LinkDemo.tsx`

**Checkpoint**: US2 funcional y validable de forma independiente sobre US1.

---

## Phase 5: User Story 3 - Integrar router externo con patron polimorfico (Priority: P3)

**Goal**: Permitir inyeccion de host/router externo mediante `as` manteniendo API y estilo del componente.

**Independent Test**: Renderizar Link sin `as` y con host inyectado; ambos flujos deben mantener comportamiento y estilos esperados.

### Tests for User Story 3

- [ ] T033 [P] [US3] Agregar pruebas unitarias de host por defecto y host inyectado con `as` en `packages/ui/src/components/Link/Link.test.tsx`
- [ ] T034 [P] [US3] Agregar flujo E2E de ejemplo polimorfico en pagina de Link en `apps/demo/e2e/specs/components/link.spec.ts`

### Implementation for User Story 3

- [ ] T035 [US3] Implementar API polimorfica con prop `as` y tipado generico seguro en `packages/ui/src/components/Link/Link.tsx`
- [ ] T036 [US3] Implementar delegacion de props al host inyectado preservando `className` y `data-testid` en `packages/ui/src/components/Link/Link.tsx`
- [ ] T037 [US3] Documentar ejemplo de inyeccion de router en historias del componente en `packages/ui/src/components/Link/Link.stories.tsx`
- [ ] T038 [US3] Agregar ejemplo polimorfico en demo para validacion manual en `apps/demo/src/components/LinkDemo.tsx`

**Checkpoint**: US3 funcional de forma independiente y sin acoplamiento a router especifico.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre de calidad, contratos transversales y validacion final.

- [ ] T039 [P] Verificar contrato `data-testid` (default + override + no-colision entre instancias) y estabilidad de selectores en `packages/ui/src/components/Link/Link.test.tsx`
- [ ] T040 [P] Agregar page object para E2E del componente Link en `apps/demo/e2e/pages/LinkPage.ts`
- [ ] T041 [P] Integrar helper de navegacion para ruta `/link` en `apps/demo/e2e/utils/navigation.ts`
- [ ] T042 [P] Agregar test automatizado de accesibilidad (WCAG) con checks semanticos/ARIA por estado (disabled y host polimorfico) en `packages/ui/src/components/Link/Link.test.tsx`
- [ ] T043 Ejecutar verificacion de coverage minima (>=60%) para Link en `packages/ui/src/components/Link/Link.test.tsx`
- [ ] T044 Verificar inclusion de estilos de Link en entrypoint publico y salida de build en `packages/ui/src/styles.css`
- [ ] T045 Actualizar guia de uso rapido del feature con pasos ejecutables en `.specify/specs/026-link-component/quickstart.md`
- [ ] T046 Ejecutar ajuste final de regresiones E2E/Unit del feature en `apps/demo/e2e/specs/components/link.spec.ts`
- [ ] T047 Ejecutar verificacion ligera de performance de render/interaccion de Link con objetivo p95 <= 16ms en 20 interacciones en `apps/demo/e2e/specs/components/link.spec.ts`
- [ ] T048 Verificar conformidad contrato OpenAPI versus pruebas unitarias/E2E de Link en `.specify/specs/026-link-component/contracts/link-component-behavior.openapi.yaml`
- [ ] T049 Verificar compatibilidad de Link con frontera client de Next.js App Router en `packages/ui/src/components/Link/index.ts`
- [ ] T050 Actualizar documentacion publica de consumo de Link en `README.md` y `CHANGELOG.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: inicia inmediatamente.
- **Phase 2 (Foundational)**: depende de Phase 1 y bloquea todas las historias.
- **Phase 3-5 (User Stories)**: dependen de Phase 2.
- **Phase 6 (Polish)**: depende de historias objetivo completadas.

### User Story Dependencies

- **US1 (P1)**: inicia tras Foundational; no depende de otras historias.
- **US2 (P2)**: inicia tras completar US1 para extender variantes sobre la base semantica estable.
- **US3 (P3)**: inicia tras completar US1 para reutilizar contrato base de render.

### Within Each User Story

- Tests primero (deben fallar antes de implementar).
- Implementacion de logica antes de refinamientos visuales/documentacion.
- Demo y Storybook deben cerrar cada historia para validacion independiente.

### Dependency Graph (Story Order)

- `Setup -> Foundational -> US1 -> (US2 || US3) -> Polish`

---

## Parallel Opportunities

- **Setup**: T002, T003, T004, T005, T006, T007.
- **Foundational**: T010 y T011.
- **US1**: T015 y T016.
- **US2**: T023 y T024.
- **US3**: T033 y T034.
- **Polish**: T039, T040, T041 y T042.

---

## Parallel Example: User Story 1

```bash
# Tests US1 en paralelo
T015 packages/ui/src/components/Link/Link.test.tsx
T016 apps/demo/e2e/specs/components/link.spec.ts
```

## Parallel Example: User Story 2

```bash
# Validacion de comportamiento y UI en paralelo
T023 packages/ui/src/components/Link/Link.test.tsx
T024 apps/demo/e2e/specs/components/link.spec.ts
```

## Parallel Example: User Story 3

```bash
# Cobertura polimorfica en paralelo
T033 packages/ui/src/components/Link/Link.test.tsx
T034 apps/demo/e2e/specs/components/link.spec.ts
```

---

## Implementation Strategy

### MVP First (US1)

1. Completar Phase 1 y Phase 2.
2. Completar US1 (Phase 3).
3. Validar navegacion semantica en demo y pruebas automatizadas.
4. Demostrar MVP antes de avanzar.

### Incremental Delivery

1. Base compartida (Phase 1-2).
2. US1 (valor principal: navegacion semantica).
3. US2 (variantes y estados completos).
4. US3 (polimorfismo con router externo).
5. Polish final.

### Suggested MVP Scope

- Entregar primero **US1** al cerrar Foundational.
