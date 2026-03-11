# tatians-react-ui-lib Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-02-13

## Active Technologies
- [e.g., Python 3.11, Swift 5.9, Rust 1.75 or NEEDS CLARIFICATION] + [e.g., FastAPI, UIKit, LLVM or NEEDS CLARIFICATION] (feat/005-input-component)
- [if applicable, e.g., PostgreSQL, CoreData, files or N/A] (feat/005-input-component)
- TypeScript 5.x (strict mode), React 18.2+ + React (peer dependency only), zero runtime dependencies (006-icon-button-components)
- N/A (stateless UI components) (006-icon-button-components)
- TypeScript 5.3+ with strict mode enabled, React 18.2+ + React 18.2+ (peer dependency), focus-trap-react ~2.13.0 (drawer focus management exception to ZED policy, justified byWCAG compliance complexity) (feat/007-layout-system)
- N/A (UI component library) (feat/007-layout-system)
- TypeScript 5.0+ with strict mode (`strict: true` in tsconfig.json) + React 18.2+, CSS Variables (native browser support, no CSS-in-JS runtime) (008-sidebar-hybrid-mode)
- N/A (estado flotante es temporal; persistencia del estado colapsado/expandido ya implementada en 007) (008-sidebar-hybrid-mode)
- TypeScript 5.x + React 18.2+ + React (peer), focus-trap-react (excepción ZED) (009-sidebar-type-config)
- N/A (estado en React — no persiste) (009-sidebar-type-config)
- TypeScript 5.x (strict mode), React 18.2+ + React (peer dependency), ninguna runtime dependency nueva (ZED) (feat/010-checkbox-component)
- TypeScript 5.x, React 18.2+ + None (Zero External Dependencies, ZED). Uses React Context API. (011-checkbox-group-component)
- N/A (stateless, no persistence) (011-checkbox-group-component)
- TypeScript 5.x (strict mode) + React 18.2+, focus-trap-react (for accessible focus management) (013-modal-component)
- N/A (UI component, no persistent storage) (013-modal-component)
- TypeScript 5.x, React 18.2+ + Ninguna (Zero External Dependencies, salvo excepciones mínimas como focus-trap-react si aplica) (015-ai-friendly-button)
- N/A (no requiere almacenamiento) (015-ai-friendly-button)
- TypeScript 5.x + React 18.2+ + React (peer dependency), zero runtime dependencies en packages/ui (Zero External Dependencies policy) (016-sidebar-modes)
- N/A (componentes UI sin estado persistente) (016-sidebar-modes)
- TypeScript 5.x + React 18.x + React, Vitest, Testing Library, Storybook 7, Playwright (apps/demo) (017-sidebar-refactor-sidebar-mode)
- TypeScript 5.x + React 18.2 + React, focus-trap-react (excepción ZED permitida), CSS Variables, Turborepo/pnpm (feat/018-refactor-layout-sidebar)
- N/A (estado efímero UI en memoria) (feat/018-refactor-layout-sidebar)
- N/A (estado UI efímero en memoria) (019-sidebar-overlay-ux)
- TypeScript 5.x + React 18.2 + React, React DOM, focus-trap-react (permitida por constitucion), React Router en demo app (020-menu-sidebar-integration)
- N/A (estado UI en memoria, controlado/no controlado) (020-menu-sidebar-integration)
- TypeScript 5.x + React 18.2 + React, focus-trap-react (excepción ZED ya aprobada), CSS Variables, pnpm workspaces + Turborepo (feat/021-sidebar-icon-mode)
- N/A (estado de UI en memoria, sin persistencia) (feat/021-sidebar-icon-mode)
- TypeScript 5.x + React 18.2 + `react`, `react-dom`, `react-router-dom`, `@tatians-react-ui-lib/ui`, Vite 4 (feat/022-app-demo-landing-page)
- N/A (static frontend content) (feat/022-app-demo-landing-page)
<<<<<<< HEAD
- TypeScript 5.x, React 18.2+ + React + toolchain existente del monorepo (sin nuevas dependencias runtime) (feat/026-link-component)
- N/A (componente de presentacion/controlado por props) (feat/026-link-component)
=======
<<<<<<< HEAD
- TypeScript 5.x, React 18.2+ + React + infraestructura existente del monorepo (sin nuevas dependencias runtime) (feat/025-code-component)
- N/A (componente visual stateless/controlado por props) (feat/025-code-component)
>>>>>>> c9d831c655a55518456f8c70a58d3faa778d0bbc

=======
- TypeScript 5.x, React 18.2+ + React + libreria interna de componentes (sin nuevas dependencias runtime) (feat/023-card-component)
- N/A (componente de UI stateless) (feat/023-card-component)
- TypeScript 5.x, React 18.2+ + React y toolchain existente del monorepo (sin nuevas dependencias runtime) (feat/024-skeleton-component)
- N/A (componente de UI stateless/controlado por props) (feat/024-skeleton-component)
>>>>>>> 40614a762b4c5d6b2677f425ea81b961588e686d
- TypeScript 5+ (Strict Mode), React 18.2+ + React (existente), sin dependencias nuevas (feat/004-theming-system-types)

## Project Structure

```text
src/
tests/
```

## Commands

npm test; npm run lint

## Code Style

TypeScript 5+ (Strict Mode), React 18.2+: Follow standard conventions

## Recent Changes
<<<<<<< HEAD
- feat/026-link-component: Added TypeScript 5.x, React 18.2+ + React + toolchain existente del monorepo (sin nuevas dependencias runtime)
=======
<<<<<<< HEAD
- feat/025-code-component: Added TypeScript 5.x, React 18.2+ + React + infraestructura existente del monorepo (sin nuevas dependencias runtime)
=======

- feat/024-skeleton-component: Added TypeScript 5.x, React 18.2+ + React y toolchain existente del monorepo (sin nuevas dependencias runtime)
>>>>>>> 40614a762b4c5d6b2677f425ea81b961588e686d
>>>>>>> c9d831c655a55518456f8c70a58d3faa778d0bbc
- feat/022-app-demo-landing-page: Added TypeScript 5.x + React 18.2 + `react`, `react-dom`, `react-router-dom`, `@tatians-react-ui-lib/ui`, Vite 4
- feat/021-sidebar-icon-mode: Added TypeScript 5.x + React 18.2 + React, focus-trap-react (excepción ZED ya aprobada), CSS Variables, pnpm workspaces + Turborepo


<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->
