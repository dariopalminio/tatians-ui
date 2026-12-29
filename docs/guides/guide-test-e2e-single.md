---
type: guide
slug: guide-test-e2e-single
title: "Ejecutar una feature concreta con test:e2e:single"
parent: guides-index
created: 2026-11-30
updated: 2026-12-28
---

# Ejecutar una feature concreta con `test:e2e:single`

`pnpm test:e2e:single <ruta>` ejecuta las features que le indicas: un archivo, varios, una carpeta o un solo escenario. Es el perfil para implementar y depurar: das la ruta y Cucumber corre solo eso. Esta guía explica cómo funciona y cómo se usa desde la terminal, por un agente de IA y en CI.

## Cuándo usarlo

| Perfil | Qué ejecuta | Para qué |
|---|---|---|
| `single` | Las rutas que pasas por la terminal | Implementar o depurar una feature o un escenario |
| `changed` | Las features que cambiaron en tu rama | Validar todo lo que toca un PR ([guía](guide-test-e2e-changed.md)) |
| `smoke` / `sanity` / `regression` | Toda la suite, filtrada por nivel | Comprobaciones por nivel en local y CI |

`single` es el único perfil que deja `paths` vacío. Los demás fijan `../../specs/features/**/*.feature` y, como Cucumber **suma** las rutas de la terminal a las del perfil, pasarles un archivo no limita nada.

## Cómo funciona

El perfil `single` de [cucumber.cjs](../../apps/react-demo/cucumber.cjs) carga los hooks y todas las step definitions de `apps/react-demo/tests/e2e/`, pero no fija qué features ejecutar:

```js
single: {
  ...common,          // hooks + step_definitions + loader ts-node/esm
  paths: [],          // las rutas llegan por la terminal
  tags: E2E_ONLY,     // 'not @wip and not @manual and not @unit and not @build'
  format: ['progress'],
},
```

Los scripts `test:e2e:single` de [apps/react-demo/package.json](../../apps/react-demo/package.json) y del `package.json` raíz ejecutan `cucumber-js --config cucumber.cjs --profile single`, con `TS_NODE_PROJECT=tsconfig.cucumber.json`.

Tres consecuencias:

- **Sin ruta no ejecuta nada.** Si `paths` queda vacío, Cucumber busca en `./features/`, que no existe en `apps/react-demo`. Resultado: 0 escenarios y exit 0, sin aviso.
- **Las rutas son relativas a `apps/react-demo`, también desde la raíz**, porque el script raíz hace `cd apps/react-demo` antes de ejecutar. Por eso siempre empiezan por `../../specs/features/…`. En Windows también valen las barras invertidas (`..\..\specs\…`).
- **`@wip`, `@unit`, `@build` y `@manual` siempre quedan fuera.** Cucumber combina con `and` el `--tags` de la terminal y el del perfil, así que un `--tags` de la terminal se suma a esas exclusiones y no las anula. Para ejecutar un escenario `@wip` hay que quitarle la etiqueta. Los otros tres [se verifican en otro nivel](guide-organize-living-spec.md#quién-verifica-cada-escenario).

## Uso desde la terminal

Los comandos funcionan igual desde la raíz y desde `apps/react-demo`. Los ejemplos usan la raíz.

**Preparación.** La ejecución real necesita el demo servido en `http://localhost:5173`, o en `BASE_URL`. El `--dry-run` no lo necesita.

```bash
# terminal 1
pnpm --dir apps/react-demo dev --port 5173 --strictPort
```

**Una feature:**

```bash
pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature
```

**Un solo escenario**, con la línea de su `Scenario:`:

```bash
pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature:13
```

**Varias features o una carpeta entera:**

```bash
pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature ../../specs/features/data-entry/enter-values/label.feature
pnpm test:e2e:single ../../specs/features/data-entry/
```

**Filtrar dentro de la feature,** por nombre de escenario (regex) o por tag:

```bash
pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature --name "Filled variant"
pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature --tags @smoke
```

**Validar sin navegador.** El `--dry-run` cuenta los escenarios y comprueba que todos los pasos tienen step definition:

```bash
pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature --dry-run
```

Si un paso aparece como `undefined`, falta su step definition o su texto no coincide con el de la feature.

**Ver el navegador o ir más lento.** `config.ts` lee `HEADLESS` y `SLOWMO` del entorno:

```powershell
# PowerShell
$env:HEADLESS = 'false'; $env:SLOWMO = '500'
pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature
Remove-Item Env:HEADLESS, Env:SLOWMO
```

```bash
# Git Bash
HEADLESS=false SLOWMO=500 pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature
```

No uses `test:e2e:headed` ni `test:e2e:debug` con una ruta: usan el perfil por defecto, que ya fija todas las features, así que ejecutarían la suite completa.

**Otras opciones útiles:**
- `--fail-fast`: para en el primer escenario que falle.
- `--format summary`: salida compacta.
- `--format html:tests/e2e/reports/single-report.html`: genera un reporte. El perfil solo imprime `progress`, sin HTML ni JSON. Las rutas de `--format` son relativas a `apps/react-demo`.

## Uso por un agente de IA

Las instrucciones para agentes en `CLAUDE.md` y `AGENTS.md` incluyen el comando con un ejemplo. Así lo debe usar un agente:

**Cuándo ejecutarlo**
- Al escribir o modificar una feature y sus steps, para iterar solo sobre esa feature.
- Cuando falla un escenario concreto, para repetirlo aislado con `archivo.feature:LÍNEA`.

**Cómo ejecutarlo**
1. Empieza por el `--dry-run`. Debe dar los escenarios esperados y ningún paso `undefined`. Si salen 0 escenarios, revisa la ruta: tiene que ser relativa a `apps/react-demo` y empezar por `../../specs/features/`.
2. Con el demo en `:5173`, ejecuta la feature sin `--dry-run`.
3. Antes de dar el trabajo por terminado, ejecuta `pnpm test:e2e:changed` para cubrir todas las features que tocó la rama.

**Qué no hacer**
- Editar `cucumber.cjs` para fijar rutas o tags.
- Pasar una ruta a `test:e2e`, `test:e2e:smoke` u otros perfiles esperando que se limite a ella.
- Quitar `@wip` de un escenario solo para ejecutarlo y dejarlo así.

**Relación con los skills SDDF.** `sddf.config.yaml` declara `verify.e2e-single` con `required: true` y la plantilla `pnpm --filter demo-tatians-react-ui-lib run test:e2e:single {{test_file_path}}`. El marcador `{{test_file_path}}` se sustituye por la ruta de la feature, relativa a `apps/react-demo`.

Hay dos desajustes de nombres que un agente debe conocer:
- La lista de tipos que recorre `story-verify` nombra `e2e-file`, no `e2e-single`.
- `story-implement` resuelve el comando por tipo de generador: `verify.e2e`, que en este repo es `test:e2e:smoke`.

Si un skill no ejecuta `single` por su cuenta, el agente lo lanza como comando aparte.

## Uso en CI

`single` no se usa en CI. En CI, un PR corre `test:e2e:changed` y `test:e2e:sanity`, y un push corre `test:e2e:regression` (ver [ci.yml](../../.github/workflows/ci.yml)). `single` es una herramienta de desarrollo local y de agentes. Si un escenario falla en CI, se reproduce en local con `single` y la línea del escenario.

## Referencias

- [Ejecución selectiva con `test:e2e:changed`](guide-test-e2e-changed.md): qué corre en un PR.
- [Runbook de Cucumber en el monorepo](../runbooks/runbook-cucumber-living-spec.md): configuración y verificación de los perfiles.
- [Organizar las especificaciones vivas](guide-organize-living-spec.md): dónde va cada `.feature`, y por tanto qué ruta pasar.
