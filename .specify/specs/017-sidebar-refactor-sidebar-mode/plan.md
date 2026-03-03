# Implementation Plan: Sidebar Mode Naming Refactor

**Branch**: `[017-sidebar-refactor-sidebar-mode]` | **Date**: 2026-03-02 | **Spec**: `D:\code\tatians-ui\.specify\specs\017-sidebar-refactor-sidebar-mode\spec.md`
**Input**: Feature specification from `D:\code\tatians-ui\.specify\specs\017-sidebar-refactor-sidebar-mode\spec.md`

## Summary

Refactorizar el contrato público de `sidebarMode` en AppLayout desde `persistent | floating | mini | none` hacia `push | overlay | icon | none`, aplicando cambio estricto (breaking) y en cascada sobre librería, demo, storybook, tests y documentación editable. El enfoque técnico será `type-first`: actualizar primero la unión literal canónica y luego corregir todos los usos fallidos por compilación/búsqueda, añadiendo validación runtime con fallback seguro a `none` para entradas no tipadas.

## Technical Context

**Language/Version**: TypeScript 5.x + React 18.x  
**Primary Dependencies**: React, Vitest, Testing Library, Storybook 7, Playwright (apps/demo)  
**Storage**: N/A  
**Testing**: Vitest (packages/ui), Playwright (apps/demo)  
**Target Platform**: Web (librería UI consumida por React/Next.js)  
**Project Type**: Monorepo (Turborepo + pnpm workspaces)  
**Performance Goals**: Mantener comportamiento actual del layout sin regresiones perceptibles; cero sobrecarga significativa por validación runtime de `sidebarMode`  
**Constraints**: Cambio breaking sin compatibilidad legacy, literales sin espacios, alcance repo completo, sin nuevas dependencias runtime en `packages/ui`  
**Scale/Scope**: Refactor transversal en `packages/ui`, `apps/demo`, `apps/storybook` y docs/tests relacionados

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Pre-Phase 0 Gate Review

- **TypeScript strict / sin `any`**: PASS — el plan mantiene unión literal tipada y validación explícita.
- **Testing obligatorio**: PASS — se planifica actualizar pruebas unitarias y E2E impactadas.
- **Accesibilidad WCAG 2.1 AA**: PASS — no se altera interacción base; se conservarán flujos de teclado/foco existentes en modos.
- **CSS plano + tokens / no CSS-in-JS**: PASS — cambio nominal de modos, sin introducir nuevas técnicas de estilo.
- **Zero external runtime deps en `packages/ui`**: PASS — no se añaden dependencias.
- **Compatibilidad Next.js (`"use client"`)**: PASS — no cambia frontera client/server.
- **Convenciones de estructura y naming**: PASS — cambios in-place en archivos existentes y docs.

### Post-Phase 1 Design Re-check

- **Estado**: PASS.
- **Justificación**: `research.md`, `data-model.md`, `contracts/` y `quickstart.md` mantienen cumplimiento constitucional; no requieren excepciones ni desviaciones.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/017-sidebar-refactor-sidebar-mode/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── openapi.yaml
└── tasks.md
```

### Source Code (repository root)

```text
packages/ui/src/
├── index.ts
├── layout/
│   ├── AppLayout/
│   │   ├── types.ts
│   │   ├── AppLayout.tsx
│   │   ├── AppLayout.test.tsx
│   │   ├── AppLayout.stories.tsx
│   │   └── LayoutSystem.stories.tsx
│   ├── Sidebar/
│   │   ├── Sidebar.tsx
│   │   └── Sidebar.test.tsx
│   └── Topbar/
│       ├── Topbar.tsx
│       └── Topbar.test.tsx

apps/demo/src/
├── pages/LayoutPage.tsx
└── components/LayoutInfoDemo.tsx

apps/storybook/
└── (stories fuentes y documentación editable asociada)
```

**Structure Decision**: Se mantiene la arquitectura monorepo existente y se ejecuta un refactor in-place con alcance transversal, excluyendo artefactos generados (`dist`, `storybook-static`, reportes de test) como fuentes de edición.

## Phase 0 - Research Strategy

1. Consolidar decisiones de contrato breaking estricto y semántica de mapeo old→new.
2. Definir patrón de validación runtime para consumo JS no tipado con fallback a `none`.
3. Definir estrategia de migración asistida por compilador + búsqueda para eliminar literales legacy residuales.

Resultado: `research.md` con decisiones, rationale y alternativas descartadas.

## Phase 1 - Design & Contracts

1. Modelar entidades de dominio (`SidebarMode`, `LayoutConfiguration`, `ModeMigrationMap`) en `data-model.md`.
2. Definir contrato OpenAPI en `contracts/openapi.yaml` para estandarizar validación/normalización de modos y checklist de integración.
3. Documentar ejecución local y validaciones en `quickstart.md`.
4. Actualizar contexto del agente con script oficial.

## Phase 2 - Task Planning Approach

`/speckit.tasks` deberá generar tareas atómicas en este orden:
1. Contrato tipado y fallback runtime en `packages/ui`.
2. Actualización de pruebas unitarias y stories de layout.
3. Cascada en demo/storybook/docs editables.
4. Validación final por búsqueda de literales legacy + test suite objetivo.

## Complexity Tracking

No se identifican violaciones constitucionales que requieran justificación.
