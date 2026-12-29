---
type: runbook
slug: runbook-cucumber-monorepo
title: "Configurar Cucumber en un monorepo"
parent: runbooks-index
created: 2026-11-24
updated: 2026-12-28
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

   // Los demás escenarios se verifican en otro nivel o están en curso
   const E2E_ONLY = 'not @wip and not @manual and not @unit and not @build';

   module.exports = {
     default: { ...suite, tags: E2E_ONLY },
     smoke: { ...suite, tags: `@smoke and ${E2E_ONLY}` },
     single: { ...common, paths: [], tags: E2E_ONLY },
   };
   ```

3. Inicia el demo desde la raíz con `pnpm --dir apps/react-demo dev --port 5173 --strictPort`. Cucumber usa `http://localhost:5173` por defecto. Configura `BASE_URL` si sirves el demo en otra dirección.

### Ejecución selectiva por diff (`test:e2e:changed`)

Las features viven versionadas en `specs/features/`, así que git ya sabe qué criterios de aceptación se crearon o modificaron en una rama. El perfil `changed` ejecuta todos los escenarios E2E de esas features, incluidos los `@sanity` y `@regression` y excluidos los `@wip`. Así nadie, ni persona ni agente de IA, tiene que recordar etiquetar los escenarios nuevos para que el PR los valide. La explicación completa, con el uso desde la terminal, por agentes y en CI, está en la [guía de `test:e2e:changed`](../guides/guide-test-e2e-changed.md).

```bash
pnpm test:e2e:changed                               # contra la rama base inferida
E2E_BASE_REF=origin/epic/mvp pnpm test:e2e:changed  # contra otra base
node apps/react-demo/scripts/changed-features.cjs   # solo lista lo detectado
```

- **Qué detecta.** Las `.feature` añadidas, modificadas o renombradas (`--diff-filter=AMR`) desde el merge-base entre la base y `HEAD`, que es el commit donde la rama se separó de la base. En local también entran los cambios sin commitear y las features nuevas sin trackear. En CI equivale a `git diff <base>...HEAD`. [Script de detección](../../apps/react-demo/scripts/changed-features.cjs)
- **Base.** Se resuelve en este orden:
  1. `E2E_BASE_REF`, si está definida. En CI es la rama destino del PR (`origin/${{ github.base_ref }}`) y el checkout usa `fetch-depth: 0`.
  2. Auto. Git no guarda de qué rama salió otra, así que el script la infiere por la jerarquía de nombres: nivel 0 `main`/`develop`, nivel 1 `epic/*`, nivel 2 `feat/*`, `fix/*`, `chore/*`, `doc/*` y el resto. Entre las ramas locales y de `origin` de nivel inferior a la actual, elige la de merge-base más cercano a `HEAD`. Por ejemplo, `feat/x` creada desde `epic/fundation` usa `epic/fundation`, y `epic/fundation` usa `main`. Nunca elige una rama hermana ni una creada después a partir de la actual. Las ramas remotas son las que conoce tu repo local, así que conviene `git fetch`.
  3. `origin/main`, si no se puede inferir (HEAD detached o sin candidatos).

  La primera línea de la salida indica qué base usó y por qué. Si la ref no existe, falla con un mensaje que indica qué `git fetch` ejecutar.
- **Sin cambios.** Ejecuta 0 escenarios y termina con exit 0.
- **Límite.** Un cambio solo en steps o Page Objects no toca ninguna `.feature` y no se detecta. Lo cubren `test:e2e:sanity`, que en el PR corre junto a `test:e2e:changed`, y `test:e2e:regression` en el push.
- **Runner.** Todas las features de `specs/features/` se ejecutan con el runner de `apps/react-demo`. Si aparece otro paquete ejecutor, su perfil `changed` debe filtrar la lista por prefijo de ruta.

## Verificación

Ejecuta desde la raíz en otra terminal.

```bash
pnpm test:e2e:smoke --fail-fast --format summary
pnpm --dir apps/react-demo test:e2e:single ../../specs/features/actions-and-dialogs/trigger-actions/button.feature --dry-run
pnpm --dir apps/react-demo test:e2e:changed --dry-run
```

El smoke debe pasar en el navegador. El `--dry-run` de `single` debe descubrir solo los escenarios de `button.feature` y resolver sus pasos. El de `changed` debe listar las features cambiadas respecto a la base y descubrir solo sus escenarios.
