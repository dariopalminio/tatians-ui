# Implementation Plan: Link Component Library Addition

**Branch**: `feat/026-link-component` | **Date**: 2026-03-10 | **Spec**: `.specify/specs/026-link-component/spec.md`
**Input**: Feature specification from `.specify/specs/026-link-component/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementar `Link` como componente polimorfico reusable en `packages/ui`, con semantica de hipervinculo, variantes visuales (`color`, `size`, `underline`), estados (`isExternal`, `isBlock`, `isDisabled`) y soporte de inyeccion de router externo mediante `as`. La implementacion seguira TypeScript estricto, CSS plano con BEM y tokens `--ui-*`, contrato publico de `data-testid`, y cobertura de pruebas unitarias + E2E para garantizar comportamiento consistente en navegacion y accesibilidad.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18.2+  
**Primary Dependencies**: React + toolchain existente del monorepo (sin nuevas dependencias runtime)  
**Storage**: N/A (componente de presentacion/controlado por props)  
**Testing**: Vitest (unit), Playwright (E2E demo), pruebas de accesibilidad en flujos de enlace  
**Target Platform**: Web moderna, compatibilidad con Next.js App Router
**Project Type**: Monorepo Turborepo + pnpm workspaces (`packages/ui`, `apps/demo`, `apps/storybook`)  
**Performance Goals**: Interaccion de Link con objetivo p95 <= 16ms en validacion ligera de 20 interacciones en entorno Chromium local del demo  
**Constraints**: TypeScript strict sin `any`, WCAG 2.1 AA, CSS plano + BEM + tokens semanticos, contrato `data-testid`, Zero External Dependencies  
**Scale/Scope**: 1 componente nuevo reusable + export publico + integracion en demo + cobertura de pruebas en escenarios base/polimorfico

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Gate Review (Pre-Research)

- Regla II / IV: API tipada de forma explicita para props polimorficas, sin `any`, con contrato de props exportado.
- Regla III: Navegacion por teclado y estados de focus visibles en todos los modos de subrayado.
- Regla V: Pruebas unitarias para variantes/estados y E2E para navegacion en demo.
- Regla VI: `testId` opcional + `data-testid` por defecto estable para Link.
- Regla VII / IX: CSS plano, clases BEM y consumo exclusivo de tokens `--ui-*`.
- Regla VIII: Export compatible con Next.js y componentes interactivos con frontera client.
- Regla XI: Sin dependencias runtime adicionales para resolver polimorfismo.

Resultado: PASS (no hay violaciones constitucionales bloqueantes antes de Fase 0).

## Project Structure

### Documentation (this feature)

```text
.specify/specs/026-link-component/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── link-component-behavior.openapi.yaml
└── tasks.md
```

### Source Code (repository root)
```text
packages/ui/src/components/Link/
├── Link.tsx
├── Link.css
├── Link.stories.tsx
├── Link.test.tsx
├── types.ts
└── index.ts

packages/ui/src/index.ts
packages/ui/src/styles.css

apps/demo/src/components/LinkDemo.tsx
apps/demo/src/pages/LinkPage.tsx
apps/demo/src/components/SidebarDemo.tsx
apps/demo/src/App.tsx

apps/demo/e2e/specs/components/link.spec.ts
```

**Structure Decision**: Se implementa `Link` en `packages/ui` con estructura estandar de componente, se expone desde el barrel de la libreria y se integra en `apps/demo` con ruta y entrada de menu dedicadas para validacion funcional y E2E.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|

Sin violaciones registradas.

## Post-Design Constitution Check

- API de `Link` diseniada con props tipadas, semantica de enlace y contrato polimorfico via `as`.
- Estados/variantes (`isExternal`, `isBlock`, `isDisabled`, `color`, `size`, `underline`) modelados sin logica de styling en runtime.
- Contrato de `testId` y fallback `data-testid` incluidos en el diseno.
- Artefactos de pruebas consideran unit + E2E + accesibilidad para navegacion por teclado y focus.
- Integracion demo y export publico garantizan descubribilidad y consumo desde `@tatians-react-ui-lib/ui`.

Resultado post-diseno: PASS.
