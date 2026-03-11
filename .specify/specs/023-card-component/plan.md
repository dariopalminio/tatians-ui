# Implementation Plan: Card Component for UI Library

**Branch**: `feat/023-card-component` | **Date**: 2026-03-09 | **Spec**: `.specify/specs/023-card-component/spec.md`
**Input**: Feature specification from `.specify/specs/023-card-component/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementar `Card` en `packages/ui` con subcomponentes `CardHeader`, `CardBody` y `CardFooter`, exportacion publica y migracion de la demo para consumir el componente desde la libreria. El componente debe soportar `isBlurred`, `isFooterBlurred`, `isPressable`, `isDisabled`, `onPress` y exponer atributos de estado (`data-hover`, `data-focus`, `data-focus-visible`, `data-disabled`, `data-pressed`) con enfoque accesible y sin dependencias runtime adicionales.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18.2+  
**Primary Dependencies**: React + libreria interna de componentes (sin nuevas dependencias runtime)  
**Storage**: N/A (componente de UI stateless)  
**Testing**: Vitest (unit), Playwright (E2E demo), validaciones de accesibilidad en pruebas unitarias  
**Target Platform**: Web moderna, compatibilidad Next.js App Router
**Project Type**: Monorepo Turborepo + pnpm workspaces (UI library + demo + storybook)  
**Performance Goals**: Interacciones de Card sin lag perceptible (<16ms/frame en hover/focus/press)  
**Constraints**: TypeScript strict, WCAG 2.1 AA, CSS plano + tokens, BEM, `data-testid` como API publica, ZED  
**Scale/Scope**: 1 nuevo componente reusable con 3 subcomponentes, migracion de 3 usos activos en demo

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Gate Review (Pre-Research)

- Regla II / IV: Implementacion en TypeScript estricto, sin `any`, props explicitas para API publica.
- Regla III: Componente pressable debe incluir semantica de teclado (`Enter`/`Space`), foco visible y estado deshabilitado accesible.
- Regla V: Se planifican pruebas unitarias y E2E para cubrir slots, blur y estado interactivo.
- Regla VI: `Card` interactivo debe aceptar `testId` y exponer `data-testid` estable.
- Regla VII / IX: Estilos con CSS plano + variables `--ui-*`, clases BEM (`ui-card*`), sin CSS-in-JS.
- Regla VIII: Se usara `"use client"` en export interactivo y API compatible con Next.js.
- Regla XI: No se agregan dependencias runtime nuevas.

Resultado: PASS (sin violaciones ni excepciones requeridas).

## Project Structure

### Documentation (this feature)

```text
.specify/specs/023-card-component/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── card-interactions.openapi.yaml
└── tasks.md
```

### Source Code (repository root)
```text
packages/ui/src/components/Card/
├── Card.tsx
├── Card.css
├── Card.test.tsx
├── Card.stories.tsx
└── index.ts

packages/ui/src/index.ts
packages/ui/src/styles.css

apps/demo/src/components/AISection.tsx
apps/demo/src/components/ComponentShowcase.tsx
apps/demo/src/components/PrinciplesSection.tsx

apps/demo/e2e/specs/components/card.spec.ts
```

**Structure Decision**: Feature de componente UI dentro de la estructura existente del monorepo. Se implementa en `packages/ui` y se migra consumo en `apps/demo` reemplazando importaciones locales de `./Card` por la API publica de la libreria.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|

Sin violaciones registradas.

## Post-Design Constitution Check

- API publica definida con tipos explicitos para `Card` y subcomponentes.
- Interaccion pressable modelada con semantica accesible y data attributes requeridos.
- Estilos definidos en CSS plano con convencion BEM y tokens semanticos.
- Plan de pruebas cubre unit + E2E para escenarios P1/P2/P3 y edge cases.
- No se introduce ninguna dependencia runtime nueva.

Resultado post-diseno: PASS.
