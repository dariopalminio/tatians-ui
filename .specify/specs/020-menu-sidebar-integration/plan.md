# Implementation Plan: Menu Sidebar Integration

**Branch**: `020-menu-sidebar-integration` | **Date**: 2026-03-04 | **Spec**: `.specify/specs/020-menu-sidebar-integration/spec.md`
**Input**: Feature specification from `.specify/specs/020-menu-sidebar-integration/spec.md`

## Summary

Implementar el componente `Menu` en `packages/ui` con alcance exclusivo a `mode="inline"`, soporte obligatorio de `href` y navegacion programatica por eventos, comportamiento accordion por nivel, y semantica accesible orientada a navegacion (`nav/ul/li/a|button`). Integrar el componente como navegacion principal dentro del `Sidebar` de la demo app, manteniendo compatibilidad SSR/hydration y soporte light/dark.

## Technical Context

**Language/Version**: TypeScript 5.x + React 18.2  
**Primary Dependencies**: React, React DOM, focus-trap-react (permitida por constitucion), React Router en demo app  
**Storage**: N/A (estado UI en memoria, controlado/no controlado)  
**Testing**: Vitest + React Testing Library + vitest-axe (unit/a11y), Playwright (E2E demo)  
**Target Platform**: Web (modern browsers), compatibilidad Next.js App Router SSR/hydration  
**Project Type**: Monorepo frontend (Turborepo + pnpm workspaces) con `packages/ui` y `apps/demo`  
**Performance Goals**: Interaccion de teclado y toggle sin lag perceptible en menus de hasta 200 nodos; re-renders acotados a ramas afectadas  
**Constraints**: CSS plano + design tokens (`--ui-*`), sin CSS-in-JS runtime, sin acoplar router especifico, sin `window` en render inicial  
**Scale/Scope**: 1 nuevo componente core (`Menu`) + integracion en `SidebarDemo`; alcance funcional inline-only con soporte de arbol multinivel

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Phase 0 Gate Review

- Principle III (Accessibility-First): PASS - teclado completo, ARIA requerida, y pruebas a11y planificadas.
- Principle IV (TypeScript Strict): PASS - API tipada explicitamente (`MenuItem`, `MenuInfo`, `MenuProps`), sin `any`.
- Principle V (Test Obligatorio): PASS - unit + a11y + E2E definidos como estrategia minima.
- Principle VI (data-testid public API): CONDITIONAL - pendiente de implementar FR-017 y tareas asociadas en tasks.md.
- Principle VII (CSS plano + zero runtime styling): PASS - estilos en `Menu.css` con BEM + tokens.
- Principle VIII (Next.js compatibility): PASS - componente interactivo con boundary client y SSR-safe behavior.
- Principle XI (Zero External Dependencies): PASS - sin nuevas dependencias runtime.

### Post-Phase 1 Gate Review

- Research complete: PASS (`research.md`) sin `NEEDS CLARIFICATION` pendientes.
- Data model complete: PASS (`data-model.md`) con entidades, validaciones y transiciones.
- API contracts complete: PASS (`contracts/menu-interactions.openapi.yaml`) para integracion de eventos.
- Quickstart complete: PASS (`quickstart.md`) con pasos ejecutables y validaciones.
- Constitution alignment re-check: PASS (sin violaciones nuevas).

## Project Structure

### Documentation (this feature)

```text
.specify/specs/020-menu-sidebar-integration/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── menu-interactions.openapi.yaml
└── tasks.md                # Se genera en /speckit.tasks
```

### Source Code (repository root)

```text
packages/ui/src/
├── components/
│   └── Menu/
│       ├── Menu.tsx
│       ├── Menu.css
│       ├── Menu.stories.tsx
│       ├── Menu.test.tsx
│       └── index.ts
├── layout/
│   └── Sidebar/
│       └── Sidebar.tsx             # Integracion de uso (si aplica)
└── index.ts                        # Export publico de Menu

apps/demo/src/
├── components/
│   └── SidebarDemo.tsx             # Reemplaza nav custom por Menu
└── pages/                          # Reutiliza rutas existentes

apps/demo/e2e/specs/
└── components/
   └── menu.spec.ts                 # Nuevos escenarios E2E de navegacion
```

**Structure Decision**: Se adopta arquitectura monorepo existente con implementacion principal en `packages/ui/src/components/Menu` y consumo en `apps/demo/src/components/SidebarDemo.tsx`. No se crean carpetas fuera de `.specify/specs/020-menu-sidebar-integration/` para artefactos de plan.

## Phase Deliverables

### Phase 0 - Research
- Salida: `.specify/specs/020-menu-sidebar-integration/research.md`
- Estado: Complete

### Phase 1 - Design & Contracts
- Salida: `.specify/specs/020-menu-sidebar-integration/data-model.md`
- Salida: `.specify/specs/020-menu-sidebar-integration/contracts/menu-interactions.openapi.yaml`
- Salida: `.specify/specs/020-menu-sidebar-integration/quickstart.md`
- Estado: Complete

## Complexity Tracking

No constitution violations requiring justification.

## Implementation Validation (2026-03-05)

### Feature-level checks

- `pnpm vitest run src/components/Menu/Menu.test.tsx src/components/Menu/Menu.contract.test.tsx` (desde `packages/ui`): PASS (14/14 tests).
- `npx playwright test "e2e/specs/components/menu.spec.ts" --reporter=list` (desde `apps/demo`): PASS (6/6 tests).

### Workspace-level checks

- `pnpm type-check` (desde `packages/ui`): FAIL por deuda tecnica preexistente fuera del alcance de Feature 020 en archivos de layout/storybook (`AppLayout`, `Content.stories`, `Footer.stories`, `Sidebar.stories`, `Topbar.stories`, `useSidebarFloating.test`).

### Notes

- Warnings no bloqueantes de React `act(...)` observados durante pruebas unitarias del Menu; no impiden la ejecucion ni los asserts del feature.
