# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: TypeScript 5.x, React 18.2+
**Primary Dependencies**: Ninguna (Zero External Dependencies, salvo excepciones mínimas como focus-trap-react si aplica)
**Storage**: N/A (no requiere almacenamiento)
**Testing**: Vitest (unit), Playwright (E2E), axe-core (accesibilidad)
**Target Platform**: Web (React, Next.js 13.4+ compatible)
**Project Type**: Monorepo (Turborepo), librería UI + CLI
**Performance Goals**: Bundle size mínimo, sin dependencias externas, render instantáneo, sin lógica de estilos en runtime
**Constraints**: TypeScript strict, sin CSS-in-JS, sin valores hardcodeados, accesibilidad WCAG 2.1 AA, responsive, estructura AI-friendly
**Scale/Scope**: Uso en apps empresariales, escalable a decenas de componentes y miles de usuarios finales

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

**Gates (deben cumplirse antes de avanzar):**

- Zero External Dependencies (ZED): No dependencias externas en runtime (excepto focus-trap-react si aplica)
- TypeScript strict mode: Obligatorio
- Accesibilidad WCAG 2.1 AA: Obligatorio
- Estructura de archivos por componente (ver estándar)
- CSS plano, variables CSS, sin CSS-in-JS
- Test unitarios (Vitest) y E2E (Playwright), mínimo 60% coverage
- Documentación en Storybook y demo app
- Exportación desde packages/ui/src/index.ts
- Props tipadas y documentadas
- Controlled, stateless, extensible styles
- Responsive y compatible Next.js
- AI-friendly: estructura y comentarios claros para agentes IA

**Gate status (post-diseño):**
- Todos los requisitos siguen cubiertos tras el diseño detallado (data-model, contracts, quickstart). No hay violaciones ni excepciones.

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
├── contracts/           # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)
ios/ or android/

```text
Monorepo structure:
packages/
  ui/
    src/
      components/
        Button/
          Button.tsx
          Button.css
          Button.stories.tsx
          Button.test.tsx
          index.ts
      tokens/
      styles.css
    package.json
apps/
  demo/
    src/
      components/
        ButtonDemo.tsx
      pages/
        ButtonPage.tsx
      App.tsx
    package.json
  storybook/
    package.json
components/
  ui/
    button/   # Copiable por CLI
      Button.tsx
      Button.css
      Button.stories.tsx
      Button.test.tsx
      index.ts
```

**Structure Decision**: Se usará la estructura real del monorepo, con el componente copiable generado en `./components/ui/button/` y la fuente oficial en `packages/ui/src/components/Button/`. Demo y documentación en `apps/demo/` y `apps/storybook/`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
