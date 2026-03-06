# Implementation Plan: Sidebar Modo Icon

**Branch**: `feat/021-sidebar-icon-mode` | **Date**: 2026-03-05 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `.specify/specs/021-sidebar-icon-mode/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Completar y estabilizar el modo `icon` del `Sidebar` para desktop con dos estados visuales (compacto y expandido), expansión temporal por hover sin flicker, expansión persistente por acción explícita, tooltips y estado activo legible, además de degradación automática a `overlay` en tablet/mobile. La implementación se enfocará en `packages/ui/src/layout` (estado y reglas visuales), estilos BEM con tokens, pruebas unitarias en Vitest y pruebas E2E en Playwright dentro de `apps/demo`.

## Technical Context

**Language/Version**: TypeScript 5.x + React 18.2  
**Primary Dependencies**: React, focus-trap-react (excepción ZED ya aprobada), CSS Variables, pnpm workspaces + Turborepo  
**Storage**: N/A (estado de UI en memoria, sin persistencia)  
**Testing**: Vitest + Testing Library (`packages/ui`), Playwright (`apps/demo/e2e`)  
**Target Platform**: Web responsiva (desktop/tablet/mobile), consumo desde Vite y compatibilidad Next.js App Router  
**Project Type**: Monorepo frontend (`packages/ui`, `apps/demo`, `apps/storybook`)  
**Performance Goals**: Transiciones de expansión/colapso dentro de 200-250 ms, sin desplazamiento del contenido en expansión flotante, sin parpadeo perceptible en hover (>95% interacciones)  
**Constraints**: WCAG 2.1 AA, TypeScript strict sin `any`, CSS plano + BEM + tokens semánticos `--ui-*`, sin nuevas dependencias runtime, contrato estable de `data-testid`  
**Scale/Scope**: Ajustes acotados a layout/sidebar/topbar y pruebas de regresión; sin cambios de API pública fuera de comportamiento documentado de modo `icon`

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Gate 1 - TypeScript Strict + Tipado explícito**: PASS. El plan define estados, transiciones y contratos con tipos explícitos.
- **Gate 2 - Estilos (CSS plano + tokens + BEM)**: PASS. Cambios de estilo quedan en CSS existente de sidebar/menu, sin CSS-in-JS ni hardcodes de diseño.
- **Gate 3 - ZED (Zero External Dependencies)**: PASS. No se agregan dependencias runtime nuevas.
- **Gate 4 - Accessibility First (WCAG 2.1 AA)**: PASS con validación obligatoria. Se cubren foco visible, tooltip legible en compacto y navegación por teclado.
- **Gate 5 - Testing obligatorio**: PASS. Se planifican unit tests de estado/interacción y E2E de flujos `icon` por breakpoint.
- **Gate 6 - Test IDs como API pública**: PASS. Se conserva `testId` configurable y defaults predecibles para sidebar/controles.
- **Gate 7 - Compatibilidad Next.js**: PASS. Sin cambios en límites cliente/servidor ni en patrón de exports.
- **Gate 8 - Idioma/documentación**: PASS. Artefactos de spec/plan en español y código en inglés conforme al repositorio.

**Post-Phase-1 Re-check**: PASS. `research.md`, `data-model.md`, `contracts/` y `quickstart.md` mantienen consistencia con la constitución y no introducen violaciones.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/021-sidebar-icon-mode/
├── plan.md
├── spec.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── sidebar-icon-behavior.yaml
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

apps/demo/e2e/
├── pages/
└── specs/layout/
```

**Structure Decision**: Se mantiene la arquitectura actual del monorepo. La lógica de comportamiento se implementa en `packages/ui/src/layout` y la validación funcional se complementa en `apps/demo` (manual + E2E), evitando refactors estructurales fuera del alcance de la feature.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| N/A | No se requieren excepciones para esta feature | N/A |
