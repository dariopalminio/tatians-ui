# Implementation Plan: Sticky Transparent-to-Solid Topbar

**Branch**: `feat/027-sticky-topbar-solid` | **Date**: 2026-03-09 | **Spec**: `.specify/specs/027-sticky-topbar-solid/spec.md`
**Input**: Feature specification from `.specify/specs/027-sticky-topbar-solid/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementar comportamiento de Topbar transparente al inicio y solida durante scroll con transicion estable, configurable por umbral y compatible con modo sticky/fijo junto con Sidebar fijo en layouts que lo requieran. La solucion se apoyara en estado derivado por desplazamiento, estilos CSS con tokens semanticos y pruebas unitarias/E2E para garantizar legibilidad, ausencia de saltos visuales y consistencia en distintos modos de layout.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18.2+  
**Primary Dependencies**: React + infraestructura actual del monorepo (sin nuevas dependencias runtime)  
**Storage**: N/A (comportamiento visual/controlado por props y estado derivado de scroll)  
**Testing**: Vitest (unit), Playwright (E2E demo), pruebas de accesibilidad y regresion visual/UX  
**Target Platform**: Web moderna, compatibilidad con Next.js App Router
**Project Type**: Monorepo Turborepo + pnpm workspaces (`packages/ui`, `apps/demo`, `apps/storybook`)  
**Performance Goals**: Cambio de estado del topbar sin flicker en ciclos de scroll rapido y con estabilidad de layout alineada a NFR-002 (CLS <= 0.01 en escenarios de validacion).  
**Constraints**: TypeScript strict, WCAG 2.1 AA, CSS plano + BEM + tokens `--ui-*`, contrato `data-testid`, ZED, altura estable entre estados  
**Scale/Scope**: Ajustes en `Topbar` + `Sidebar` + `AppLayout` + demos/storybook + cobertura unit/E2E para escenarios de scroll y layouts largos

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Gate Review (Pre-Research)

- Regla II / IV: Props nuevas deben ser tipadas y con JSDoc en API publica (`TopbarProps`/layout props relacionadas).
- Regla III: Navegacion y foco no deben degradarse con la transicion transparente/solida.
- Regla V: Incluir unit + E2E + checks de accesibilidad para cambio por scroll y modos fijos.
- Regla VI: Mantener contrato `testId/data-testid` estable en Topbar y layout.
- Regla VII / IX: Resolver apariencia via CSS plano y tokens, sin hardcode de colores/spacing en runtime.
- Regla VIII: Mantener frontera cliente para componentes interactivos y compatibilidad Next.js.
- Regla XI: No introducir dependencias externas para detectar scroll/transiciones.

Resultado: PASS (sin violaciones constitucionales bloqueantes antes de Fase 0).

## Project Structure

### Documentation (this feature)

```text
.specify/specs/027-sticky-topbar-solid/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── topbar-sticky-solid-behavior.openapi.yaml
└── tasks.md
```

### Source Code (repository root)
```text
packages/ui/src/layout/Topbar/
├── Topbar.tsx
├── Topbar.css
├── Topbar.test.tsx
├── Topbar.stories.tsx
└── index.ts

packages/ui/src/layout/Sidebar/Sidebar.css
packages/ui/src/layout/AppLayout/AppLayout.css
packages/ui/src/layout/AppLayout/AppLayout.test.tsx
packages/ui/src/layout/AppLayout/types.ts

apps/demo/src/components/Layout.tsx
apps/demo/src/pages/LayoutPage.tsx
apps/demo/e2e/specs/layout/topbar-sticky-solid.spec.ts

apps/storybook/ (consumo de stories actualizadas)
```

**Structure Decision**: Se extiende el sistema de layout existente (`Topbar`, `Sidebar`, `AppLayout`) sin crear paquetes nuevos, aprovechando la arquitectura actual de layout + demo + Storybook + E2E para validar comportamiento sticky/solid y estabilidad visual en scroll.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|

Sin violaciones registradas.

## Post-Design Constitution Check

- Diseno mantiene TypeScript estricto y API tipada para comportamiento de scroll y sticky configurable.
- Cambios visuales se resuelven en CSS/BEM/tokens, sin CSS-in-JS ni dependencias runtime externas.
- Plan de pruebas cubre unit + E2E + accesibilidad para transicion, legibilidad y estabilidad.
- Contratos de `testId` y compatibilidad con layout existentes se mantienen estables.
- Solucion preserva compatibilidad Next.js App Router y patrones del monorepo.

Resultado post-diseno: PASS.
