# Implementation Plan: Skeleton Component Library Migration

**Branch**: `feat/024-skeleton-component` | **Date**: 2026-03-09 | **Spec**: `.specify/specs/024-skeleton-component/spec.md`
**Input**: Feature specification from `.specify/specs/024-skeleton-component/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementar `Skeleton` en `packages/ui` migrando la implementacion existente de demo, con estado de carga controlado por `isLoaded`, comportamiento de slots base/content y atributo observable `data-loaded`. El componente se exportara en la API publica y la demo consumira Skeleton desde la libreria compartida para eliminar duplicacion local.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18.2+  
**Primary Dependencies**: React y toolchain existente del monorepo (sin nuevas dependencias runtime)  
**Storage**: N/A (componente de UI stateless/controlado por props)  
**Testing**: Vitest (unit), Playwright (E2E demo), pruebas de accesibilidad del componente  
**Target Platform**: Web moderna y compatibilidad Next.js App Router
**Project Type**: Monorepo Turborepo + pnpm workspaces (`packages/ui`, `apps/demo`, `apps/storybook`)  
**Performance Goals**: Render de Skeleton sin degradacion visible en vistas con multiples instancias (<16ms/frame)  
**Constraints**: TypeScript strict, WCAG 2.1 AA, CSS plano + BEM + tokens `--ui-*`, `data-testid` publico, ZED  
**Scale/Scope**: 1 componente nuevo reusable, migracion de consumo local en demo y cobertura de estados `isLoaded`/`data-loaded`

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Gate Review (Pre-Research)

- Regla II / IV: Implementar Skeleton con props tipadas explicitas y sin `any`.
- Regla III: Garantizar comportamiento accesible para estado de carga/revelado y pruebas de accesibilidad.
- Regla V: Definir pruebas unitarias y E2E para escenarios de carga, transicion y edge cases.
- Regla VI: Exponer `data-testid` y permitir override via `testId`.
- Regla VII / IX: Estilos en CSS plano con convención BEM y variables semánticas.
- Regla VIII: Export interactivo con `"use client"` en `index.ts` del componente.
- Regla XI: Sin dependencias runtime nuevas.

Resultado: PASS (sin violaciones de constitucion).

## Project Structure

### Documentation (this feature)

```text
.specify/specs/024-skeleton-component/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── skeleton-loading-behavior.openapi.yaml
└── tasks.md
```

### Source Code (repository root)
```text
packages/ui/src/components/Skeleton/
├── Skeleton.tsx
├── Skeleton.css
├── Skeleton.test.tsx
├── Skeleton.stories.tsx
└── index.ts

packages/ui/src/index.ts
packages/ui/src/styles.css

apps/demo/src/components/Hero.tsx
apps/demo/src/components/Skeleton.tsx (to be removed after migration)

apps/demo/e2e/specs/components/skeleton.spec.ts
```

**Structure Decision**: Implementar Skeleton siguiendo la estructura estándar de componentes de `packages/ui` y migrar el consumo local en demo (actualmente en `Hero.tsx`) hacia el componente exportado por la libreria.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|

Sin violaciones registradas.

## Post-Design Constitution Check

- API publica de Skeleton definida con tipos estrictos y exportacion consistente.
- Estado `isLoaded` y atributo `data-loaded` modelados con comportamiento determinista por render.
- Estilos del componente diseñados con CSS plano, BEM y tokens semánticos.
- Plan de pruebas cubre unit + E2E + accesibilidad para casos principales y edge cases.
- Migracion de demo elimina duplicacion local y consume unica fuente desde libreria.

Resultado post-diseno: PASS.
