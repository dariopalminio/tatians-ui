# Implementation Plan: Select Component

**Branch**: `feat/028-select-component` | **Date**: 2026-03-10 | **Spec**: `.specify/specs/028-select-component/spec.md`
**Input**: Feature specification from `.specify/specs/028-select-component/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementar el nuevo componente `Select` con sus componentes relacionados `SelectSection` y `SelectItem`, soportando opciones estaticas y dinamicas, modo de seleccion simple/multiple, control de seleccion (`selectedKeys`/`onSelectionChange`) y control de apertura (`isOpen`/`onOpenChange`). La solucion se implementara en `packages/ui` con CSS plano + tokens semanticos, API tipada estricta y cobertura de pruebas unitarias/E2E/demo/storybook para validar comportamiento, accesibilidad y contratos publicos.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript 5.x + React 18.2+  
**Primary Dependencies**: React + stack existente del monorepo (sin nuevas dependencias runtime en `packages/ui`)  
**Storage**: N/A (estado en memoria del componente y props controladas)  
**Testing**: Vitest (unit), Playwright (E2E demo), pruebas de accesibilidad WCAG 2.1 AA  
**Target Platform**: Web moderna + compatibilidad Next.js App Router
**Project Type**: Monorepo Turborepo + pnpm workspaces (`packages/ui`, `apps/demo`, `apps/storybook`)  
**Performance Goals**: Para listas de hasta 200 opciones: (1) apertura/cierre del panel en <=150ms p95 en entorno local de desarrollo, (2) actualizacion visual de seleccion en <=100ms p95, (3) sin flicker visible en cambios de estado de apertura/seleccion bajo interaccion continua de teclado.  
**Constraints**: TypeScript strict, sin `any`, CSS plano BEM + tokens `--ui-*`, `data-testid` como API publica, ZED (sin nuevas deps runtime), `"use client"` en componentes interactivos, fail-fast para keys duplicadas.  
**Scale/Scope**: Nuevo componente completo en `packages/ui` + exportaciones + demo + stories + unit tests + E2E specs de flujo principal.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Gate Review (Pre-Research)

- Regla II / IV: API publica del Select tipada de forma explicita, sin `any`, y con contratos claros de modo simple/multiple.
- Regla III: Navegacion por teclado, foco y semantica accesible son obligatorios para apertura, navegacion de opciones y seleccion.
- Regla V: Deben incluirse tests unitarios y E2E para escenarios clave (estatico, dinamico, multiple y controlado).
- Regla VI: `testId` y `data-testid` deben ser estables y sobrescribibles en componentes interactivos.
- Regla VII / IX: Estilos en CSS plano + tokens, sin CSS-in-JS ni valores hardcoded en componentes.
- Regla VIII: Compatibilidad con Next.js y frontera cliente correcta para componentes interactivos.
- Regla XI: No se agregaran dependencias externas runtime para resolver seleccion/listbox.

Resultado: PASS (sin bloqueos constitucionales antes de Fase 0).

## Project Structure

### Documentation (this feature)

```text
.specify/specs/028-select-component/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
packages/ui/src/components/Select/
├── Select.tsx
├── Select.css
├── Select.test.tsx
├── Select.contract.test.ts
├── Select.stories.tsx
├── Select.types.ts
├── Select.state.ts
├── Select.validation.ts
├── Select.a11y.ts
├── SelectItem.tsx
├── SelectSection.tsx
└── index.ts

packages/ui/src/index.ts

apps/demo/src/components/SelectDemo.tsx
apps/demo/src/pages/SelectPage.tsx
apps/demo/src/App.tsx
apps/demo/src/components/SidebarDemo.tsx
apps/demo/e2e/specs/components/select.spec.ts

apps/storybook/src/ (stories consumidas desde packages/ui)
```

**Structure Decision**: Se reutiliza la arquitectura de monorepo existente (libreria + demo + storybook + e2e) y se concentra la implementacion principal en `packages/ui/src/components/Select` con integracion de consumo en demo.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|

Sin violaciones registradas.

## Post-Design Constitution Check

- El diseno conserva TypeScript estricto con contratos de API explicitos para modos de seleccion y callbacks.
- El plan mantiene CSS plano + BEM + tokens semanticos, sin runtime styling ni dependencias nuevas.
- La estrategia de pruebas cubre unit, E2E y accesibilidad para escenarios funcionales principales.
- Se preserva el contrato de `data-testid` y la compatibilidad con estructura existente del monorepo.
- El enfoque fail-fast para keys duplicadas reduce ambiguedad y mejora confiabilidad en desarrollo.

Resultado post-diseno: PASS.
