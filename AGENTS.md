# AGENTS

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Language

The user communicates in Spanish. Respond in Spanish. Code, props, file names, and commit messages follow English conventions.

## Commands

```bash
# Install dependencies
pnpm install

# Development (all packages in watch mode)
pnpm dev

# Build all packages
pnpm build

# Run unit tests (Vitest, packages/ui)
pnpm test

# Unit tests related to the changes of the branch (the pre-push hook runs them too)
pnpm test:related

# Run a single unit test file
cd packages/ui && pnpm vitest run src/components/Button/Button.test.tsx

# Unit tests in watch mode
cd packages/ui && pnpm test:watch

# Unit test coverage
cd packages/ui && pnpm test:coverage

# E2E tests (Cucumber BDD + Playwright) — needs the demo served at localhost:5173 (pnpm dev)
pnpm test:e2e              # from root; also test:e2e:smoke / :sanity / :regression
cd apps/react-demo && pnpm test:e2e

# Run a specific E2E feature (only the `single` profile leaves `paths` open) or filter by tag
cd apps/react-demo && pnpm test:e2e:single ../../specs/features/actions-and-dialogs/trigger-actions/button.feature
cd apps/react-demo && pnpm test:e2e -- --tags "@input"

# Full E2E regression in parallel (serial by default). Every PR runs it: docs/guides/guide-testing-strategy.md
E2E_WORKERS=4 pnpm test:e2e:regression   # PowerShell: $env:E2E_WORKERS = '4'

# Full regression in another browser (any E2E command accepts E2E_BROWSER)
pnpm test:e2e:firefox      # also test:e2e:webkit; in GitHub Actions: gh workflow run cross-browser.yml --ref <branch>

# Run only the .feature files changed vs a base ref (base auto-detected from the branch hierarchy; override with E2E_BASE_REF)
pnpm test:e2e:changed

# Lint
pnpm lint

# Visual regression of the Storybook stories listed in apps/storybook/e2e/stories.ts (needs Docker running)
pnpm test:visual           # test:visual:update accepts the current look as the new reference

# Format
pnpm format

# Storybook
cd apps/storybook && pnpm dev  # runs on port 6006
```

## Architecture

This is a **Turborepo + pnpm workspaces** monorepo:

```
specs/features/ — Executable living specifications as E2E tests (Cucumber)
packages/ui/        — Core component library (published as @tatians-react-ui-lib/ui)
apps/react-demo/          — Vite + React app consuming the library (port 5173)
apps/storybook/     — Storybook 7 documentation (port 6006)
```

### packages/ui structure

```
src/
├── components/       — UI components (Button, Input, Checkbox, icons, ThemeProvider…)
├── layout/           — Layout system (AppLayout, Sidebar, Topbar, Content, Footer)
├── tokens/           — CSS token files (primitives, semantic-light, semantic-dark, spacing…)
├── styles.css        — Single CSS entry point (@imports all token files)
└── index.ts          — Public API (all exports)
```

Build output (via **tsup**): `dist/index.js` (ESM), `dist/index.cjs` (CJS), `dist/index.d.ts`, `dist/styles.css`.

### Component structure (mandatory)

Each component lives in its own directory:

```
components/ComponentName/
├── ComponentName.tsx          # Main component (no React.FC — use plain functions)
├── ComponentName.css          # Plain CSS with BEM classes (ui-component, ui-component--modifier)
├── ComponentName.stories.tsx  # Storybook stories
├── ComponentName.test.tsx     # Vitest unit tests
└── index.ts                   # Re-export with "use client" directive
```

Complex components may add `types.ts`, `use*.ts` hooks, or utility files.

### Design Token system

Two-level CSS Variable architecture:
- **Primitives** (`--ui-palette-{color}-{scale}`): raw palette values, never used directly in components.
- **Semantic** (`--ui-{category}-{purpose}`): mapped to primitives, the only tokens allowed in components.

All CSS variables use the `--ui-` prefix. Dark mode is controlled via `data-theme="dark"` on `<html>`.

### Theming API

`ThemeProvider` wraps the app; `useTheme()` returns `{ theme, setTheme, toggleTheme }`. Inject `themeScript` in `<head>` to prevent FOUC.

### Demo app

Each component needs:
1. `apps/react-demo/src/components/ComponentNameDemo.tsx`
2. `apps/react-demo/src/pages/ComponentNamePage.tsx`
3. A `<Route path="/{name}" element={<ComponentNamePage />} />` in `apps/react-demo/src/App.tsx`
4. An entry in `apps/react-demo/src/layout/DemoSidebar.tsx`

The demo is the browser test environment for `packages/ui`. Match the domain and capability folders under `specs/features/` when adding step definitions under `apps/react-demo/tests/e2e/step_definitions/`. Page Objects, World, hooks, and helpers live in `apps/react-demo/tests/e2e/`. Profiles are in `apps/react-demo/cucumber.cjs`. Start the demo server at `http://localhost:5173` or set `BASE_URL`.

## Key conventions (from the Constitution)

- **E2E**: Los archivos .feature de pruebas E2E se ubican en `specs/features/`. Antes de modificar specs/features/, consulta docs/guardrails/bdd-cucumber-checklist.md
- **Living-spec**: Los archivos .feature se organizan como `specs/features/<domain>/<capability>/<feature-name>.feature`
- **BDD**: Se implementa con TDD y BDD (Behabiour-Driven Development), escribiendo primero las pruebas Unitarias y E2E y luego el código.
- **No CSS-in-JS** in `packages/ui`. Plain CSS + CSS Variables only.
- **No external runtime dependencies** in `packages/ui` (only exception: `focus-trap-react`).
- **TypeScript strict mode** — no `any`, explicit props types with `interface`/`type`, JSDoc on public APIs.
- **Components are plain functions** (not `React.FC`). Stateless and controlled by default.
- **`"use client"` directive** required on interactive components (Next.js App Router compatibility).
- **BEM class naming**: `ui-button`, `ui-button--primary`, `ui-button--disabled`.
- **`data-testid`** is a public API: every interactive component must render `data-testid` and accept a `testId` prop. Default format: `ui-{component}-{variant}`. Consumer format: `{scope}-{element}-{action}`.
- **Commits**: Conventional Commits (`feat:`, `fix:`, `refactor:`, etc.).
- **Branches**: Conventional Branch (`feat/`, `fix/`, `hotfix/`, `chore/`).

## Spec-Driven Development (SDD)

Read `.specify/memory/constitution.md` first for any implementation task. The living specification of `packages/ui` is `specs/features/<domain>/<capability>/<feature>.feature`, the single source of truth: one `Rule:` per requirement, with its normative text and all its scenarios. Scenarios tagged `@unit` or `@build` are verified by a test titled exactly like them, and `@manual` ones by a person; Cucumber runs the rest. A `spec.md` under `changes/` is only the temporary proposal of a change: archive it without syncing. See `docs/guides/guide-organize-living-spec.md`. .

### ⚠️ MANDATORY for GitHub Spec Kit: Feature Creation Workflow 

**ALWAYS execute `create-new-feature.ps1` FIRST** when starting a new GitHub Spec Kit change:

```powershell
# Step 1: Create feature with auto-incremented ID
.\.\.specify\scripts\powershell\create-new-feature.ps1 -Json "feature description"

# Step 2: Continue with /speckit.specify workflow
```

This script automatically:
- ✅ Detects next consecutive ID by scanning all branches and `.specify/specs/` directories
- ✅ Creates branch with correct format: `feat/NNN-feature-name`
- ✅ Creates directory: `.specify/specs/NNN-feature-name/`
- ✅ Initializes `spec.md` from template

**DO NOT manually create directories or guess feature IDs** - this causes ID conflicts.

### Directory Structure

GitHub Spec Kit change artifacts live in `.specify/specs/{ID}-{name}/` (e.g., `.specify/specs/016-sidebar-modes/`).

Key files per spec: `spec.md`, `plan.md`, `tasks.md`, `research.md`, `contracts/`.

**Use the generated `.specify/specs/{ID}-{name}/` directory for GitHub Spec Kit change artifacts.**

Implementation branches must match the spec: `feat/{ID}-{name}` or `{ID}-{name}`.

## Reglas de seguridad en GitHub — prohibido sin autorización explícita

Las siguientes acciones están **prohibidas** salvo que el usuario proporcione en el mismo mensaje el comando exacto y confirme explícitamente que comprende las consecuencias irreversibles:

- `git push --force` / `git push -f` (incluye `--force-with-lease`)
- `git reset --hard` sobre commits ya enviados
- `git rebase` sobre ramas ya enviadas
- `git filter-repo` o cualquier reescritura de historial
- `gh pr merge` / fusionar en `main` / `master` / ramas de release
- `gh release delete` / eliminar tags
- `gh secret set/delete` / modificar permisos de Actions
- Eliminar ramas remotas (`git push origin --delete`)
- Cualquier comando `gh` que elimine recursos del repositorio
