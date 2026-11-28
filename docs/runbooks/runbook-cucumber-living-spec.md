---
type: runbook
slug: runbook-cucumber-monorepo
title: "Configurar Cucumber en un monorepo"
parent: runbooks-index
created: 2026-11-24
updated: 2026-11-24
---

# Configurar Cucumber en un monorepo para features como Living spec

Las features en `specs/` son el contrato ejecutable de `packages/ui`. Las aplicaciones como`apps/react-demo` sirven los componentes y aporta las definiciones de pasos, los Page Objects y los hooks que ejecutan Playwright.

## Precondiciones

Instala las dependencias del workspace con `pnpm install`. Si falta Chromium, instálalo desde la raíz con `pnpm --dir apps/react-demo exec playwright install chromium`.

## Procedimiento

### Estructura organizativa de features (Living spec)

```text
specs/features/
└── <domain-name>/
    └── <capability-name>/
        └── <feature-name>.feature
```

1. Coloca cada feature en el dominio y la capacidad del comportamiento que describe. Usa la misma ruta para sus pasos dentro del entorno de pruebas. Por ejemplo, `specs/features/actions-and-dialogs/trigger-actions/button.feature` corresponde a `apps/react-demo/tests/e2e/step_definitions/actions-and-dialogs/trigger-actions/button.steps.ts`.
2. Configura Cucumber en el paquete ejecutor. Desde `apps/react-demo`, `paths` apunta a las specs de la raíz e `import` carga los hooks y pasos locales. El perfil `single` deja `paths` vacío para recibir el archivo por CLI. Los scripts del paquete fijan `TS_NODE_PROJECT=tsconfig.cucumber.json`. [Configuración de Cucumber](../../apps/react-demo/cucumber.cjs)

   ```js
   const common = {
     import: ['tests/e2e/support/hooks.ts', 'tests/e2e/step_definitions/**/*.ts'],
     loader: ['ts-node/esm'],
   };

   const suite = { ...common, paths: ['../../specs/features/**/*.feature'] };

   module.exports = {
     default: { ...suite, tags: 'not @wip' },
     smoke: { ...suite, tags: '@smoke and not @wip' },
     single: { ...common, paths: [], tags: 'not @wip' },
   };
   ```

3. Inicia el demo desde la raíz con `pnpm --dir apps/react-demo dev --port 5173 --strictPort`. Cucumber usa `http://localhost:5173` por defecto. Configura `BASE_URL` si sirves el demo en otra dirección.

## Verificación

Ejecuta desde la raíz en otra terminal.

```bash
pnpm test:e2e:smoke --fail-fast --format summary
pnpm --dir apps/react-demo test:e2e:single ../../specs/features/actions-and-dialogs/trigger-actions/button.feature --dry-run
```

El smoke debe pasar en el navegador. El `--dry-run` debe descubrir solo los escenarios de `button.feature` y resolver sus pasos.
