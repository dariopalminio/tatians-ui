# Implementation Plan: Componentes de Botones con Iconos

**Branch**: `feat/006-icon-button-components` | **Date**: 2026-02-14 | **Spec**: [spec.md](spec.md)
**Input**: Feature specification from `.specify/specs/006-icon-button-components/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Implementar tres componentes UI prioritizados para interfaces compactas:
1. **Button con isIconOnly** (P1): Extender componente Button existente con prop `isIconOnly` para renderizar solo icono sin texto, manteniendo 44x44px mínimo WCAG
2. **ButtonGroup** (P2): Contenedor que agrupa múltiples botones con alineación horizontal sin gaps, propagación automática de `isDisabled` via React.cloneElement
3. **MenuBarIcon** (P3): Componente SVG standalone de icono hamburguesa con variantes filled/outline, tamaño configurable via prop `size` + `className`

Approach técnico: CSS Variables con tokens semánticos (`--ui-*`), zero-runtime styling, TypeScript strict, tests con Vitest + Playwright, cumplimiento WCAG 2.1 AA.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), React 18.2+  
**Primary Dependencies**: React (peer dependency only), zero runtime dependencies  
**Storage**: N/A (stateless UI components)  
**Testing**: Vitest (unit/integration), Playwright (E2E), axe-core (accessibility)  
**Target Platform**: Web - navegadores modernos (Chrome, Firefox, Safari, Edge últimas 2 versiones)  
**Project Type**: Monorepo (Turborepo) - modificaciones en `packages/ui/src/components/`  
**Performance Goals**: 60fps interactions, bundle size incremental <5KB (gzipped por componente)  
**Constraints**: WCAG 2.1 AA (44x44px touch targets), Zero-runtime CSS-in-JS prohibido, Next.js App Router compatible, "use client" directive obligatoria  
**Scale/Scope**: 3 componentes (1 extensión de Button, 2 nuevos), ~15 props totales, 3 archivos CSS con tokens semánticos

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Initial Check (Pre-Phase 0)

| Principle | Requirement | Status | Notes |
|-----------|-------------|--------|-------|
| **TypeScript Strict Mode** | Tipos explícitos, no `any`, Props exportadas | ✅ PASS | Todos los componentes tendrán interfaces `ButtonProps`, `ButtonGroupProps`, `MenuBarIconProps` exportadas |
| **Test Obligatorio** | Tests antes de implementación, 60% coverage | ✅ PASS | Vitest para unit, Playwright para E2E. Cada acceptance scenario = test case |
| **Accessibility-First (WCAG 2.1 AA)** | Keyboard nav, focus, ARIA, 44x44px mínimo | ✅ PASS | FR-003 especifica 44x44px. Button mantiene keyboard support existente. ButtonGroup propaga estado disabled correctamente |
| **CSS Plano + Zero-Runtime** | CSS Variables, no CSS-in-JS, tokens semánticos | ✅ PASS | Usaremos tokens `--ui-*` exclusivamente. Archivos `.css` por componente |
| **Design Token Architecture** | Solo tokens semánticos en componentes | ✅ PASS | Componentes usarán `--ui-action-*`, `--ui-fg-*`, `--ui-space-*`, nunca valores hardcodeados |
| **Compatibilidad Next.js** | "use client" directive, React 18.2+ | ✅ PASS | Button ya tiene directive. ButtonGroup y MenuBarIcon la incluirán |
| **Zero External Dependencies** | No deps runtime | ✅ PASS | Solo React (peer). React.cloneElement es API nativa |
| **Component Structure** | Estructura estándar por componente | ✅ PASS | Seguiremos: `ComponentName/ComponentName.tsx`, `.css`, `.stories.tsx`, `.test.tsx`, `index.ts` |
| **Testing IDs** | data-testid generado, sobrescribible | ✅ PASS | Button ya soporta `testId` prop. ButtonGroup y MenuBarIcon la incluirán |
| **Theming** | Soporte light/dark via tokens | ✅ PASS | Los tokens semánticos ya manejan theming. Componentes heredan automáticamente |

**Initial Verdict**: ✅ ALL GATES PASS - No constitutional violations. Proceed to Phase 0.

---

### Post-Design Check (Post-Phase 1)

**Re-evaluation after**: research.md, data-model.md, quickstart.md generation

| Principle | Design Compliance | Status | Evidence |
|-----------|-------------------|--------|----------|
| **TypeScript Strict Mode** | All interfaces explicitly typed, no `any` | ✅ PASS | See data-model.md: `ButtonProps`, `ButtonGroupProps`, `MenuBarIconProps` fully typed with JSDoc |
| **Test Obligatorio** | Test patterns defined | ✅ PASS | See quickstart.md: Unit test examples (Vitest), E2E examples (Playwright) |
| **Accessibility-First (WCAG 2.1 AA)** | 44x44px enforced, aria-labels documented | ✅ PASS | data-model.md: CSS `min-width/min-height: 44px`; quickstart.md: aria-label guidance |
| **CSS Plano + Zero-Runtime** | Only CSS Variables, no CSS-in-JS | ✅ PASS | research.md Q5: Token mapping defined (`--ui-action-*`, `--ui-fg-*`); no styled-components |
| **Design Token Architecture** | Semantic tokens only | ✅ PASS | research.md Q5: "PROHIBIDO usar tokens primitivos"; all components use `--ui-*` |
| **Compatibilidad Next.js** | "use client" in index.ts | ✅ PASS | quickstart.md: Import examples show client components |
| **Zero External Dependencies** | React.cloneElement (native API) | ✅ PASS | research.md Q2: Uses React built-in API, no external libs |
| **Component Structure** | Standard structure followed | ✅ PASS | Project Structure section: All components follow `ComponentName/` pattern |
| **Testing IDs** | testId prop in all interfaces | ✅ PASS | data-model.md: All Props interfaces include `testId?: string` |
| **Theming** | currentColor inheritance | ✅ PASS | research.md Q4: `stroke="currentColor"` for automatic theming |

**Post-Design Verdict**: ✅ ALL GATES PASS - Design maintains constitutional compliance. No violations introduced.

**Changes Since Initial Check**: None. All initial decisions validated by detailed design.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/006-icon-button-components/
├── spec.md              # Feature specification (✅ Done)
├── plan.md              # This file (✅ Done)
├── research.md          # Phase 0 output (⏳ To be generated)
├── data-model.md        # Phase 1 output (⏳ To be generated)
├── quickstart.md        # Phase 1 output (⏳ To be generated)
└── checklists/
    └── requirements.md  # Validation checklist (✅ Done)
```

### Source Code (repository root)

```text
packages/ui/src/
├── components/
│   ├── Button/                      # [MODIFY] Extend existing component
│   │   ├── Button.tsx              # Add isIconOnly prop logic
│   │   ├── Button.css              # Add .ui-button--icon-only styles
│   │   ├── Button.test.tsx         # Add icon-only test cases
│   │   └── Button.stories.tsx      # Add icon-only stories
│   ├── ButtonGroup/                # [NEW] Group container component
│   │   ├── ButtonGroup.tsx         # Main component with cloneElement
│   │   ├── ButtonGroup.css         # Horizontal alignment styles
│   │   ├── ButtonGroup.test.tsx    # Tests para alignment, disabled prop
│   │   ├── ButtonGroup.stories.tsx # Storybook documentation
│   │   └── index.ts                # Export with "use client"
│   └── MenuBarIcon/                # [NEW] SVG icon component
│       ├── MenuBarIcon.tsx         # SVG rendering logic
│       ├── MenuBarIcon.css         # Color/size variables
│       ├── MenuBarIcon.test.tsx    # Tests para filled/outline variants
│       ├── MenuBarIcon.stories.tsx # Storybook visual examples
│       └── index.ts                # Export with "use client"
├── tokens/                          # [NO CHANGES] Existing tokens
│   ├── colors.css
│   ├── spacing.css
│   └── ...
├── index.ts                         # [MODIFY] Export ButtonGroup, MenuBarIcon
└── styles.css                       # [AUTO-UPDATE] Imports component CSS

apps/demo/src/
├── App.tsx                          # [MODIFY] Add demo sections
└── components/
    ├── ButtonDemo.tsx               # [MODIFY] Add icon-only examples
    ├── ButtonGroupDemo.tsx          # [NEW] Demo toolbar examples
    └── MenuBarIconDemo.tsx          # [NEW] Demo icon variants

apps/storybook/                      # [AUTO-UPDATE] Stories auto-discovered

apps/demo/e2e/
└── icon-buttons.spec.ts             # [NEW] Playwright E2E tests
```

**Structure Decision**: Esta feature modifica el componente Button existente y agrega dos componentes nuevos (ButtonGroup, MenuBarIcon) en `packages/ui/`. La estructura sigue el estándar de monorepo Turborepo con workspaces separados para UI library, demo app, y Storybook.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations detected. All constitutional principles are satisfied by this feature design.
