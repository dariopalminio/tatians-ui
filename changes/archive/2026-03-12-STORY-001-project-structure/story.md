---
alwaysApply: false
type: story
id: STORY-001
slug: STORY-001-project-structure
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Monorepo Turborepo + pnpm
El repositorio SHALL organizarse como monorepo usando Turborepo y pnpm workspaces con tres paquetes: `packages/ui` (librería), `apps/demo` (app de demostración Vite+React), `apps/storybook` (documentación Storybook 7).

#### Scenario: Instalación de dependencias
- **WHEN** se ejecuta `pnpm install` en la raíz
- **THEN** se instalan las dependencias de todos los workspaces correctamente

#### Scenario: Build completo
- **WHEN** se ejecuta `pnpm build` en la raíz
- **THEN** Turborepo compila todos los paquetes en orden de dependencias

### Requirement: Estructura estándar de componentes
Cada componente en `packages/ui/src/components/` SHALL seguir la estructura de directorio: `ComponentName.tsx`, `ComponentName.css`, `ComponentName.stories.tsx`, `ComponentName.test.tsx`, `index.ts`. Componentes complejos pueden incluir `types.ts` o hooks `use*.ts`.

#### Scenario: Exportación con directiva use client
- **WHEN** se importa un componente interactivo desde `packages/ui`
- **THEN** el archivo `index.ts` del componente incluye `"use client"` como primera línea

### Requirement: Convenciones de commits y ramas
Los commits MUST seguir Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `feat!:` para breaking changes). Las ramas MUST seguir el formato `feat/`, `bugfix/`, `hotfix/`, `chore/`.

#### Scenario: Commit convencional válido
- **WHEN** se crea un commit con mensaje `feat: add Select component`
- **THEN** el mensaje es válido y trazable al tipo de cambio

### Requirement: Bundle de librería con tsup
`packages/ui` SHALL compilarse usando tsup generando: `dist/index.js` (ESM), `dist/index.cjs` (CJS), `dist/index.d.ts` (tipos), `dist/styles.css` (estilos).

#### Scenario: Build produce artefactos esperados
- **WHEN** se ejecuta `pnpm build` en `packages/ui`
- **THEN** existen los archivos `dist/index.js`, `dist/index.cjs`, `dist/index.d.ts` y `dist/styles.css`

### Requirement: Suite de tests
`packages/ui` SHALL tener tests unitarios con Vitest + React Testing Library. `apps/demo` SHALL tener tests E2E con Playwright apuntando a `http://localhost:5173`. La cobertura mínima por componente es 60%.

#### Scenario: Tests unitarios ejecutables
- **WHEN** se ejecuta `pnpm test` en la raíz
- **THEN** Vitest ejecuta todos los archivos `*.test.tsx` en `packages/ui/src`

#### Scenario: Tests E2E ejecutables
- **WHEN** se ejecuta `pnpm test:e2e` desde `apps/demo` con el servidor corriendo
- **THEN** Playwright ejecuta todos los specs en `apps/demo/e2e/specs/`
