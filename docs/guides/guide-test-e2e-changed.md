---
type: guide
slug: guide-test-e2e-changed
title: "Ejecución selectiva de features con test:e2e:changed"
parent: guides-index
created: 2026-11-30
updated: 2026-11-30
---

# Ejecución selectiva de features con `test:e2e:changed`

`pnpm test:e2e:changed` ejecuta solo las features de `specs/features/` que cambiaron en tu rama, con todos sus escenarios. Esta guía explica cómo decide qué ejecutar y cómo se usa desde la terminal, por un agente de IA y en CI.

## Por qué existe

Las features viven versionadas en el repositorio, así que git ya sabe qué criterios de aceptación se crearon o modificaron en una rama. Usar el diff como fuente de verdad tiene dos ventajas:

- **Nadie tiene que acordarse de etiquetar.** Ni una persona ni un agente tienen que marcar a mano los escenarios nuevos para que el PR los valide.
- **El nivel del escenario no lo deja fuera.** Smoke y sanity filtran por tag, así que un escenario `@regression` nuevo o modificado no correría en el PR. `changed` ejecuta todos los escenarios de cada feature tocada, sea cual sea su tag de nivel.

`changed` no reemplaza a los demás niveles: en un PR corre junto a `test:e2e:sanity`.

## Qué selecciona

1. Busca las `.feature` de `specs/features/` **añadidas, modificadas o renombradas** (`git diff --diff-filter=AMR`). Las borradas no se ejecutan.
2. Compara desde el **merge-base** entre la rama base y `HEAD`. El merge-base es el commit donde tu rama se separó de la base, así que solo entra lo que cambió tu rama y no lo que otros añadieron a la base después.
3. Compara contra los archivos tal como están en disco. En local también entran los cambios sin commitear y las features nuevas sin trackear. En CI no hay nada sin commitear, así que el resultado es el mismo que `git diff <base>...HEAD`.
4. De esas features ejecuta todos los escenarios E2E. Quedan fuera los `@wip` y los que se verifican en otro nivel: `@unit`, `@build` y `@manual`.

Si no hay features cambiadas, ejecuta 0 escenarios y termina con exit 0.

## Cómo elige la rama base

Git no guarda de qué rama salió otra. El script resuelve la base en este orden:

| Orden | Fuente | Cuándo se usa |
|---|---|---|
| 1 | `E2E_BASE_REF` | Si la variable está definida. CI la define siempre en los PR. |
| 2 | Detección automática | Si estás en una rama con nombre. Es el caso normal en local. |
| 3 | `origin/main` | Si no se puede inferir: HEAD detached o ninguna rama candidata. |

La **detección automática** se basa en la jerarquía de nombres de rama:

| Nivel | Ramas |
|---|---|
| 0 | `main`, `master`, `develop`, `development` |
| 1 | `epic/*` |
| 2 | `feat/*`, `fix/*`, `hotfix/*`, `chore/*`, `doc/*` y cualquier otro nombre |

Solo son candidatas las ramas locales y de `origin` con nivel **estrictamente inferior** al de tu rama. Entre ellas gana la que te deja menos commits propios por delante, es decir, la de merge-base más cercano a `HEAD`.

```text
main:                   o---M
                             \
epic/fundation:               A---B---E
                                       \
feat/new-feature-123:                   F---G
```

- En `feat/new-feature-123` la base es `epic/fundation`, con 2 commits por delante: solo cuentan F y G.
- En `epic/fundation` la base es `main`. `epic/mvp` no es candidata porque es del mismo nivel.

El filtro por nivel evita el error típico de este tipo de detección: elegir como base una rama hermana, o una rama que se creó *después* a partir de la tuya.

Si dos candidatas empatan, el diff es idéntico porque comparten merge-base; solo cambia el nombre que se muestra. Las ramas remotas son las que conoce tu repo local, así que conviene ejecutar `git fetch` de vez en cuando. Los niveles se definen en la constante `BRANCH_LEVELS` del script.

## Piezas

| Pieza | Ubicación | Qué hace |
|---|---|---|
| Script de detección | [changed-features.cjs](../../apps/react-demo/scripts/changed-features.cjs) | Resuelve la base, calcula el diff y, ejecutado como CLI, imprime la lista |
| Perfil de Cucumber | `changed` en [cucumber.cjs](../../apps/react-demo/cucumber.cjs) | Pasa las rutas detectadas a Cucumber. Solo llama a git cuando pides este perfil |
| Scripts npm | `test:e2e:changed` en [apps/react-demo/package.json](../../apps/react-demo/package.json) y en el `package.json` raíz | `cucumber-js --config cucumber.cjs --profile changed` |
| CI | job `e2e` en [ci.yml](../../.github/workflows/ci.yml) | Lo ejecuta en cada PR junto a sanity |

Todas las features se ejecutan con el runner de `apps/react-demo`, que aporta los steps, los Page Objects y los hooks.

## Uso desde la terminal

Los comandos se ejecutan desde la raíz del repositorio.

**Ver qué detecta.** No hace falta el demo.

```bash
node apps/react-demo/scripts/changed-features.cjs
```

La primera línea dice qué base usó y por qué:

```text
[e2e:changed] 2 feature(s) cambiadas vs epic/fundation (auto: rama base más cercana, 1 commit(s) por delante; merge-base a914859)
  - specs/features/actions-and-dialogs/trigger-actions/button.feature
  - specs/features/content-and-feedback/present-content/new-thing.feature
```

**Dry-run.** No hace falta el demo. Cuenta los escenarios que correría y comprueba que todos los pasos tienen definición:

```bash
pnpm test:e2e:changed --dry-run
```

**Ejecución real.** Necesita el demo servido en `http://localhost:5173`, o en `BASE_URL`:

```bash
# terminal 1
pnpm --dir apps/react-demo dev --port 5173 --strictPort
# terminal 2
pnpm test:e2e:changed
```

Los reportes quedan en `apps/react-demo/tests/e2e/reports/` (`changed-report.html`, `changed-report.json`, `changed-junit.xml`). Esa carpeta está ignorada por git.

**Forzar la base.**

```powershell
# PowerShell
$env:E2E_BASE_REF = 'origin/epic/mvp'
pnpm test:e2e:changed --dry-run
Remove-Item Env:E2E_BASE_REF
```

```bash
# Git Bash
E2E_BASE_REF=origin/epic/mvp pnpm test:e2e:changed --dry-run
```

Con `E2E_BASE_REF=HEAD` solo cuenta lo que tienes sin commitear. Sirve para probar una feature que estás editando.

Si la base no existe, el comando falla e indica qué `git fetch` ejecutar.

## Uso por un agente de IA

Las instrucciones para agentes en `CLAUDE.md` y `AGENTS.md` incluyen el comando. Así lo debe usar un agente:

**Cuándo ejecutarlo**
- Después de crear o modificar una `.feature` y sus steps, para validar esa feature completa con todos sus niveles.
- Antes de abrir un PR, para ejecutar en local lo mismo que correrá CI.

**Cómo ejecutarlo**
1. Sin el demo levantado, empieza por `pnpm test:e2e:changed --dry-run`. Si aparece algún paso `undefined`, falta su step definition. Si salen 0 escenarios con la feature ya guardada, revisa la base.
2. Con el demo en `:5173`, ejecuta `pnpm test:e2e:changed`.

**Cómo interpretar la salida**
- Lee la primera línea antes de los resultados: base elegida, origen (`auto`, `E2E_BASE_REF` o `por defecto`) y commits por delante.
- Si la base no es la rama de la que salió el trabajo, o el número de features es inesperado, repite con `E2E_BASE_REF` apuntando a la base correcta.
  - Ejemplo de número inesperado: las 40 features cuando solo tocó una.
  - Causas típicas de una base inesperada: la rama de la que salió tiene un nombre fuera de la convención y por eso no es candidata, o HEAD está detached y la base cae a `origin/main`.

**Qué no hacer**
- Añadir o quitar tags para que un escenario entre o salga de la selección. La selección depende solo de qué archivos cambiaron.
- Modificar una `.feature` sin necesidad solo para que se ejecute. Para correr una feature sin tocarla está `test:e2e:single`.

**Relación con los skills SDDF.** `story-verify` arma sus pruebas desde la sección `verify` de `sddf.config.yaml` (`e2e-smoke`, `e2e-sanity`, `e2e-regression`, `e2e-single`…). `changed` no figura ahí, así que esos skills no lo ejecutan solos: el agente lo lanza como comando aparte.

## Uso en CI

Se ejecuta en el job `e2e` de [ci.yml](../../.github/workflows/ci.yml), solo en eventos `pull_request`:

1. `actions/checkout` con `fetch-depth: 0`. Sin el historial completo no se puede calcular el merge-base.
2. Instalación, build, demo servido con `preview` en `:5173` y espera a que responda.
3. **Detect changed features**: `node apps/react-demo/scripts/changed-features.cjs` deja la lista en el log y falla pronto si la base no existe.
4. **E2E changed**: `pnpm test:e2e:changed`.
5. **E2E sanity**: `pnpm test:e2e:sanity`, que incluye smoke. Corre aunque falle el paso anterior para ver ambos resultados, pero no si falló algo antes, como el build o el servidor.
6. Si algo falla, `upload-artifact` sube `apps/react-demo/tests/e2e/reports/`, incluido el reporte de `changed`.

El job define `E2E_BASE_REF: origin/${{ github.base_ref }}`, es decir, la rama destino del PR. En CI no se usa la detección automática: el destino del PR es la base real, y el checkout del PR es un merge commit sin rama con nombre.

En `push` no corre `changed`, sino `test:e2e:regression` completo.

## Límites

- **Steps o Page Objects sin `.feature` tocada.** Si un PR solo cambia steps o Page Objects, no se detecta nada. Lo cubren sanity en el PR y regression en el push.
- **Features borradas.** No se ejecutan, porque ya no existen.
- **Convención de nombres.** La detección automática depende de ella. Una rama con nombre fuera de la convención se trata como nivel 2 y, en general, sigue funcionando.
- **PR hacia `epic/*`.** Hoy no disparan CI, porque `on.pull_request.branches` solo incluye `main` y `develop`. Para cubrirlos hay que añadir `epic/**` a los triggers.
- **Otros runners.** Si aparece otro paquete que ejecute features, su perfil `changed` tiene que filtrar la lista por prefijo de ruta.

## Referencias

- [Runbook de Cucumber en el monorepo](../runbooks/runbook-cucumber-living-spec.md): configuración y verificación de los perfiles.
- [Checklist E2E](../policies/test-e2e-checklist.md): reglas de la suite y comandos de validación.
- [Organizar las especificaciones vivas](guide-organize-living-spec.md): dónde va cada `.feature`.
