# Tasks: Menu Sidebar Integration

**Input**: Design documents from `.specify/specs/020-menu-sidebar-integration/`  
**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/menu-interactions.openapi.yaml`, `quickstart.md`

**Tests**: Se incluyen tareas de testing porque el spec/constitucion requieren pruebas unitarias, accesibilidad y validacion de integracion.

**Organization**: Tareas agrupadas por historia de usuario para permitir implementacion y verificacion independiente.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar estructura de archivos y puntos de extension para el nuevo componente.

- [X] T001 Crear estructura base del componente Menu en `packages/ui/src/components/Menu/` (`Menu.tsx`, `Menu.css`, `Menu.stories.tsx`, `Menu.test.tsx`, `index.ts`)
- [X] T002 Crear archivo de tipos del componente en `packages/ui/src/components/Menu/Menu.types.ts`
- [X] T003 Crear utilidades base para arbol de items en `packages/ui/src/components/Menu/Menu.utils.ts`
- [X] T004 [P] Crear scaffold E2E del menu en `apps/demo/e2e/specs/components/menu.spec.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Infraestructura comun que bloquea todas las historias hasta completarse.

**⚠️ CRITICAL**: Ninguna historia de usuario debe iniciar antes de terminar esta fase.

- [X] T005 Definir contratos de tipos `MenuItem`, `MenuProps` y `MenuInfo` en `packages/ui/src/components/Menu/Menu.types.ts`
- [X] T006 Implementar normalizacion del arbol y deteccion de claves duplicadas (keep-first + warning dev) en `packages/ui/src/components/Menu/Menu.utils.ts`
- [X] T007 [P] Implementar helper de precedencia controlado/no-controlado (`selectedKeys/openKeys` sobre `default*`) en `packages/ui/src/components/Menu/Menu.utils.ts`
- [X] T008 Implementar esqueleto de estado del menu (selected/open/collapsed/focus) en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T009 [P] Definir clases BEM base y tokens de estado visual del menu en `packages/ui/src/components/Menu/Menu.css`
- [X] T010 Exportar API publica de Menu en `packages/ui/src/components/Menu/index.ts` y `packages/ui/src/index.ts`
- [X] T041 [P] Implementar soporte de prop `testId` y generador de ids por defecto en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T042 [P] Implementar helper de naming de `data-testid` (menu, item, toggle) en `packages/ui/src/components/Menu/Menu.utils.ts`


**Checkpoint**: Base de Menu lista; historias pueden implementarse.

---

## Phase 3: User Story 1 - Navegacion jerarquica en sidebar (Priority: P1) 🎯 MVP

**Goal**: Entregar menu inline multinivel funcional con seleccion, accordion por nivel, soporte `href` e integracion en Sidebar demo.

**Independent Test**: En demo app, el usuario navega por items/submenus, se marca activo, se respeta accordion y links `href` funcionan.

### Tests for User Story 1

- [X] T011 [US1] Implementar pruebas de render jerarquico, estados de item y seleccion en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T012 [US1] Implementar pruebas de comportamiento accordion por nivel en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T013 [US1] Implementar pruebas de `href` y payload de seleccion (`key`, `keyPath`, `href`) en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T043 [US1] Agregar pruebas de render de `data-testid` por defecto y override de `testId` en `packages/ui/src/components/Menu/Menu.test.tsx`

### Implementation for User Story 1

- [X] T014 [US1] Implementar render recursivo de items (`item`, `submenu`, `group`, `divider`) en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T015 [US1] Implementar logica de toggle de submenu con regla accordion por nivel en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T016 [US1] Implementar soporte `href` con render de `<a>` semantico y manejo de `disabled/group/divider` en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T017 [US1] Implementar comportamiento `collapsed` (solo raiz visible, apertura contextual por click/Enter, hover sin apertura) en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T018 [US1] Implementar estilos de estados visuales (`default/hover/active/focus/disabled/open`) y animacion vertical en `packages/ui/src/components/Menu/Menu.css`
- [X] T019 [US1] Integrar Menu en `apps/demo/src/components/SidebarDemo.tsx` reemplazando la navegacion manual actual por estructura declarativa de items
- [X] T020 [US1] Crear historias Storybook de Menu (basica, con submenu, collapsed) en `packages/ui/src/components/Menu/Menu.stories.tsx`

**Checkpoint**: US1 funcional y demostrable como MVP.

---

## Phase 4: User Story 2 - Accesibilidad y teclado (Priority: P2)

**Goal**: Garantizar operacion completa por teclado y semantica accesible orientada a navegacion.

**Independent Test**: Usuario navega el menu sin mouse usando flechas/Enter/Escape/Home/End; atributos ARIA reflejan estado real.

### Tests for User Story 2

- [X] T021 [US2] Implementar pruebas de navegacion por teclado (`ArrowUp/Down/Left/Right`, `Enter`, `Escape`, `Home`, `End`) en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T022 [US2] Implementar pruebas de atributos `aria-expanded`, `aria-current`, `aria-controls` y estructura `nav/ul/li/a|button` en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T023 [US2] Implementar pruebas de accesibilidad con `vitest-axe` para Menu en `packages/ui/src/components/Menu/Menu.test.tsx`

### Implementation for User Story 2

- [X] T024 [US2] Implementar gestion de foco y handlers de teclado en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T025 [US2] Implementar semantica accesible final (`nav`, listas, elementos interactivos) en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T026 [US2] Ajustar estilos de foco visible y soporte `prefers-reduced-motion` en `packages/ui/src/components/Menu/Menu.css`
- [X] T027 [US2] Ajustar demo para validar flujo teclado/cierre contextual en `apps/demo/src/components/SidebarDemo.tsx`

**Checkpoint**: US2 funciona independientemente con cobertura de teclado y a11y.

---

## Phase 5: User Story 3 - Integracion controlada con routing (Priority: P3)

**Goal**: Asegurar API controlada/no-controlada robusta, navegacion programatica y seguridad SSR/hydration.

**Independent Test**: Consumidor controla `selectedKeys/openKeys`, recibe eventos estables y puede navegar programaticamente sin acoplar router.

### Tests for User Story 3

- [X] T028 [US3] Implementar pruebas de precedencia de props controladas sobre `default*` en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T029 [US3] Implementar pruebas de callbacks `onSelect` y `onOpenChange` con snapshots de estado en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T030 [US3] Implementar prueba SSR/hidratacion sin mismatch para Menu en `packages/ui/src/components/Menu/Menu.test.tsx`
- [X] T031 [US3] Implementar pruebas de contrato de payload alineadas a `contracts/menu-interactions.openapi.yaml` en `packages/ui/src/components/Menu/Menu.contract.test.tsx`

### Implementation for User Story 3

- [X] T032 [US3] Completar logica controlada/no-controlada y emision de eventos (`MenuInteraction`) en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T033 [US3] Implementar builder de `keyPath` y payload de interaccion en `packages/ui/src/components/Menu/Menu.utils.ts`
- [X] T034 [US3] Eliminar dependencias de APIs browser en render inicial para SSR-safe behavior en `packages/ui/src/components/Menu/Menu.tsx`
- [X] T035 [US3] Implementar ejemplo de navegacion programatica en `apps/demo/src/components/SidebarDemo.tsx` usando `onSelect`
- [X] T036 [US3] Implementar E2E de integracion sidebar+menu (`href`, programatica, collapsed) en `apps/demo/e2e/specs/components/menu.spec.ts`
- [X] T044 [US3] Agregar verificacion E2E de selectores `data-testid` en `apps/demo/e2e/specs/components/menu.spec.ts`

**Checkpoint**: US3 completo, API reusable en React y Next.js.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Cierre de calidad, documentacion y validacion transversal.

- [X] T037 [P] Actualizar arquitectura de menu con decisiones finales en `doc/architecture/menu-system.md`
- [X] T038 [P] Refinar `quickstart.md` con comandos/verificaciones finales en `.specify/specs/020-menu-sidebar-integration/quickstart.md`
- [X] T039 Ejecutar validacion integral de calidad y registrar resultado en `.specify/specs/020-menu-sidebar-integration/plan.md`
- [X] T040 Actualizar notas de release del componente Menu en `CHANGELOG.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: inicia inmediatamente.
- **Phase 2 (Foundational)**: depende de Phase 1 y bloquea todas las historias.
- **Phase 3+ (User Stories)**: dependen de Phase 2; se ejecutan por prioridad P1 → P2 → P3 para entrega incremental.
- **Phase 6 (Polish)**: depende de completar las historias objetivo.

### User Story Dependencies

- **US1 (P1)**: inicia tras Foundational, sin dependencia de otras historias.
- **US2 (P2)**: inicia tras Foundational; aprovecha base de render de US1 pero mantiene test independiente.
- **US3 (P3)**: inicia tras Foundational; valida control/routing/SSR sobre la base de US1/US2.

### Within Each User Story

- Primero pruebas (fallando inicialmente), luego implementacion.
- Tipos/utilidades antes de logica de UI dependiente.
- Integracion demo/E2E despues de cerrar comportamiento core del componente.

## Parallel Opportunities

- `T004` puede ejecutarse en paralelo con `T001-T003`.
- `T007` y `T009` pueden ejecutarse en paralelo durante Foundational.
- En Polish, `T037` y `T038` pueden ejecutarse en paralelo.

## Parallel Example: User Story 1

```bash
# Flujo 1 (core logic)
T014 -> T015 -> T017

# Flujo 2 (presentation)
T018 -> T020

# Integracion demo al final
T019
```

## Parallel Example: User Story 2

```bash
# Tests y mejoras visuales/accesibilidad
T021 -> T022 -> T023
T026 (en paralelo con pruebas si no hay conflicto)

# Implementacion base y demo
T024 -> T025 -> T027
```

## Parallel Example: User Story 3

```bash
# Contratos y estado
T031 -> T032 -> T033

# SSR + integracion
T034 -> T035 -> T036
```

## Implementation Strategy

### MVP First (US1)

1. Completar Phase 1 y Phase 2.
2. Completar Phase 3 (US1).
3. Validar US1 de forma independiente en demo y tests.
4. Demostrar MVP antes de continuar.

### Incremental Delivery

1. Base lista (Phase 1 + 2).
2. Entregar US1 (navegacion jerarquica en sidebar).
3. Entregar US2 (accesibilidad/teclado).
4. Entregar US3 (controlado + routing + SSR).
5. Cerrar con Polish.

### Suggested MVP Scope

- MVP recomendado: **solo User Story 1 (Phase 3)** tras completar Setup + Foundational.
- Valor entregado: Menu inline funcional dentro de Sidebar demo con `href`, seleccion y accordion.
