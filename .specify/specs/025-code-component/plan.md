# Implementation Plan: Code Component Library Migration

**Branch**: `feat/025-code-component` | **Date**: 2026-03-09 | **Spec**: `.specify/specs/025-code-component/spec.md`
**Input**: Feature specification from `.specify/specs/025-code-component/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Migrar el componente `Code` existente en demo hacia `packages/ui` como componente reusable de codigo en linea, con soporte de `radius` y valor por defecto consistente. Publicar `Code` en la API publica de la libreria y exponerlo en demo mediante nueva opcion de menu y pagina dedicada para descubrimiento y validacion rapida.

## Technical Context

**Language/Version**: TypeScript 5.x, React 18.2+  
**Primary Dependencies**: React + infraestructura existente del monorepo (sin nuevas dependencias runtime)  
**Storage**: N/A (componente visual stateless/controlado por props)  
**Testing**: Vitest (unit), Playwright (E2E demo), validaciones de accesibilidad para componente nuevo  
**Target Platform**: Web moderna y compatibilidad Next.js App Router
**Project Type**: Monorepo Turborepo + pnpm workspaces (`packages/ui`, `apps/demo`, `apps/storybook`)  
**Performance Goals**: Render de Code en linea sin degradacion perceptible en textos con multiples instancias (<16ms/frame)  
**Constraints**: TypeScript strict, WCAG 2.1 AA, CSS plano + BEM + tokens `--ui-*`, `data-testid` publico, ZED  
**Scale/Scope**: 1 componente reusable + integracion en demo (menu + pagina dedicada) + migracion de implementacion local

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Gate Review (Pre-Research)

- Regla II / IV: Implementar `Code` con props tipadas explicitas y sin `any`.
- Regla III: Validar accesibilidad para contenido en linea y contraste/lectura en contexto textual.
- Regla V: Incluir pruebas unitarias, E2E y validacion de accesibilidad.
- Regla VI: Incluir `data-testid` por defecto y override via `testId`.
- Regla VII / IX: Estilos en CSS plano, BEM y tokens del sistema; sin CSS-in-JS.
- Regla VIII: Export de componente interactivo con `"use client"` en el `index.ts` del componente.
- Regla XI: Sin agregar dependencias runtime nuevas.

Resultado: PASS (sin violaciones de constitucion).

## Project Structure

### Documentation (this feature)

```text
.specify/specs/025-code-component/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── code-component-behavior.openapi.yaml
└── tasks.md
```

### Source Code (repository root)
```text
packages/ui/src/components/Code/
├── Code.tsx
├── Code.css
├── Code.test.tsx
├── Code.stories.tsx
└── index.ts

packages/ui/src/index.ts
packages/ui/src/styles.css

apps/demo/src/components/CodeDemo.tsx
apps/demo/src/pages/CodePage.tsx
apps/demo/src/App.tsx
apps/demo/src/components/SidebarDemo.tsx
apps/demo/src/components/Code.tsx (to be removed after migration)

apps/demo/e2e/specs/components/code.spec.ts
```

**Structure Decision**: Implementar `Code` en `packages/ui` con estructura estándar de componente y migrar demo para consumir desde API pública con navegación dedicada (menu + ruta + página), eliminando duplicidad local.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|

Sin violaciones registradas.

## Post-Design Constitution Check

- API pública de `Code` tipada y exportada con convenciones del repositorio.
- `radius` definido como configuración visual explícita con fallback por defecto.
- Estilos definidos en CSS plano con BEM y tokens semánticos.
- Plan de pruebas contempla unit + E2E + accesibilidad y migración demo.
- Integración en demo resuelve descubrimiento por menú y página dedicada.

Resultado post-diseno: PASS.
