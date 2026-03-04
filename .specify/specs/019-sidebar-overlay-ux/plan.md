# Implementation Plan: Mejoras UX Críticas del Sidebar Modo Overlay

**Branch**: `feat/019-sidebar-overlay-ux` | **Date**: 2026-03-04 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `.specify/specs/019-sidebar-overlay-ux/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Corregir inconsistencias de UX en modo overlay del sidebar separando visibilidad real vs apertura explícita, deshabilitando floating por hover en overlay, unificando visibilidad de controles ☰/✕ con estado visual y estandarizando cierre contextual (Escape/click fuera/✕). La implementación será incremental sobre la arquitectura actual de layout, enfocada en reglas de estado y validación E2E de flujos críticos.

## Technical Context

**Language/Version**: TypeScript 5.x + React 18.2  
**Primary Dependencies**: React, focus-trap-react (excepción ZED permitida), CSS Variables, Turborepo/pnpm  
**Storage**: N/A (estado UI efímero en memoria)  
**Testing**: Vitest + Testing Library (unit/integration), Playwright (E2E en demo)  
**Target Platform**: Web (desktop/tablet/mobile) en librería React consumida por Vite/Next.js
**Project Type**: Monorepo frontend (packages/ui + apps/demo + apps/storybook)  
**Performance Goals**: Mantener transiciones fluidas (200-300ms) sin jank perceptible y sin reflow del content en overlay  
**Constraints**: WCAG 2.1 AA, TypeScript strict, sin CSS-in-JS runtime en packages/ui, sin nuevas dependencias runtime, BEM + tokens semánticos  
**Scale/Scope**: Cambios focalizados en layout/sidebar/topbar y pruebas E2E overlay (3 escenarios críticos, 15+ casos)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Gate 1 — TypeScript Strict + sin any**: PASS. El plan modela estados y reglas con tipos explícitos y sin ampliar deuda tipada.
- **Gate 2 — Styling architecture (CSS plano + tokens + BEM)**: PASS. No introduce CSS-in-JS ni hardcodes fuera de tokens; solo ajustes de comportamiento.
- **Gate 3 — ZED (Zero External Dependencies)**: PASS. No se incorporan nuevas dependencias runtime.
- **Gate 4 — Accessibility (WCAG 2.1 AA)**: PASS con condición. Se asegura cierre por Escape/click fuera y consistencia de control visual; validar foco y teclado en pruebas.
- **Gate 5 — Testing obligatorio**: PASS. Incluye validación E2E de escenarios críticos y pruebas existentes de layout.
- **Gate 6 — Test IDs como API pública**: PASS. El alcance no rompe contrato de data-testid en componentes interactivos.
- **Gate 7 — Next.js compatibility**: PASS. No cambia fronteras client/server ni exportes.
- **Gate 8 — Idioma y documentación**: PASS. Artefactos de spec/plan en español, sin alterar estándares de código.

**Post-Phase-1 Re-check**: PASS. Los artefactos (research, data-model, contracts, quickstart) mantienen compatibilidad con constitución y restricciones del monorepo.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/019-sidebar-overlay-ux/
├── plan.md
├── spec.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── sidebar-overlay-behavior.yaml
└── tasks.md
```

### Source Code (repository root)
```text
packages/ui/src/
├── layout/
│   ├── AppLayout/
│   ├── Sidebar/
│   ├── Topbar/
│   └── hooks/
├── components/
└── tokens/

apps/demo/src/
├── components/
└── pages/

apps/demo/e2e/specs/
└── layout/
```

**Structure Decision**: Se mantiene la estructura monorepo existente. La implementación se concentra en packages/ui/src/layout para lógica de comportamiento y en apps/demo/e2e/specs/layout para validación end-to-end de escenarios críticos.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | No se requieren violaciones a la constitución para esta feature | N/A |
