# Implementation Plan: Refactor de Layout y Sidebar por Composición

**Branch**: `feat/018-refactor-layout-sidebar` | **Date**: 2026-03-03 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `.specify/specs/feat/018-refactor-layout-sidebar/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Refactorizar el sistema actual de layout/sidebar hacia arquitectura por composición (orquestador + hook compartido + componentes específicos por modo), manteniendo comportamiento estable para `none`, `push`, `overlay` e `icon`, dejando `dropdown` fuera de alcance (nuevo feature). La estrategia técnica prioriza migración incremental con capa adaptadora interna, contratos de comportamiento observables y validación por capas (unit/integration/E2E) para minimizar regresiones.

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript 5.x + React 18.2  
**Primary Dependencies**: React, focus-trap-react (excepción ZED permitida), CSS Variables, Turborepo/pnpm  
**Storage**: N/A (estado efímero UI en memoria)  
**Testing**: Vitest + Testing Library (unit/integration), Playwright (E2E en demo)  
**Target Platform**: Librería web React consumida por apps Vite/Next.js (SSR compatible)
**Project Type**: Monorepo frontend (package library + demo + storybook)  
**Performance Goals**: Transiciones de sidebar sin jank perceptible; sin listeners globales duplicados; preservar UX fluida en desktop/mobile  
**Constraints**: Sin CSS-in-JS runtime en `packages/ui`, sin nuevas deps runtime (excepto las ya permitidas), WCAG 2.1 AA, strict typing, BEM + tokens semánticos  
**Scale/Scope**: Refactor focalizado en `packages/ui/src/layout/*` y demo de layout; 4 modos (`none`, `push`, `overlay`, `icon`); `dropdown` fuera de alcance

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Gate 1 — TypeScript Strict + sin `any`**: PASS. El diseño define tipos explícitos para configuración, estado, reglas y contrato de composición.
- **Gate 2 — Styling architecture**: PASS. Refactor mantiene CSS plano + BEM + tokens `--ui-*`; no introduce CSS-in-JS.
- **Gate 3 — ZED (Zero External Dependencies)**: PASS. No se planifican nuevas dependencias runtime; se reutiliza `focus-trap-react` existente.
- **Gate 4 — Accessibility (WCAG 2.1 AA)**: PASS con condición. Se mantiene foco atrapado en contextuales, teclado (`Escape`) y click fuera sólo en modos contextuales; debe verificarse con tests.
- **Gate 5 — Testing obligatorio**: PASS con condición. Plan incluye cobertura por capas y validación E2E en demo para flujos críticos.
- **Gate 6 — Test IDs como API pública**: PASS. Se conserva contrato `testId` y data-testid por defecto en componentes interactivos.
- **Gate 7 — Next.js compatibility**: PASS. Se mantiene `"use client"` en componentes interactivos exportados.
- **Gate 8 — Idioma y documentación**: PASS. Specs en español; código/props en inglés.

**Post-Phase-1 Re-check**: PASS. Artefactos de diseño (research/data-model/contracts/quickstart) no violan constitución y mantienen restricciones de arquitectura, accesibilidad, testing y ZED.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/feat/018-refactor-layout-sidebar/
├── plan.md
├── spec.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── layout-sidebar-api.yaml
└── tasks.md
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
packages/ui/src/
├── layout/
│   ├── AppLayout/
│   ├── Sidebar/
│   ├── Topbar/
│   ├── Content/
│   ├── Footer/
│   └── hooks/
├── components/
└── tokens/

apps/demo/src/
├── components/
└── pages/

apps/demo/e2e/specs/
├── components/
└── layout/
```

**Structure Decision**: Se usa la estructura monorepo existente (library + demo + e2e). La implementación se concentra en `packages/ui/src/layout/` con validación funcional en `apps/demo` y pruebas automatizadas en Vitest/Playwright.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Breaking changes de API de layout | El refactor por composición puede requerir ajuste de contrato público para claridad y mantenibilidad | Mantener 100% retrocompatibilidad inmediata preserva deuda estructural y bloquea arquitectura objetivo |
