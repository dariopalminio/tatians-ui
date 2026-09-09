# Auditoría: coherencia entre el guardrail E2E y el código implementado

**Documento auditado:** [test-e2e-checklist.md](docs/policies/test-e2e-checklist.md)
**Código auditado:** suite E2E de [apps/demo/test/e2e/](apps/demo/test/e2e/)

## Veredicto

**Coherente en arquitectura, incoherente en ~8 reglas concretas.**

El guardrail describe correctamente el stack real (`@cucumber/cucumber` v12 + Playwright driver + TS,
layout `test/e2e/{features,step_definitions,pages,support,utils}`, perfiles smoke/sanity/regression).
No es un documento copiado de otro proyecto. Pero **ninguna de sus reglas deterministas está
automatizada** y 8 se incumplen hoy.

Base medida: 35 ficheros `.feature`, 260 escenarios, 33 ficheros `.steps.ts`, 15 Page Objects.

## Lo que sí cumple (verificado)

| Regla | Evidencia |
|---|---|
| Sin arrow functions en steps/hooks | 0 ocurrencias |
| `this: PlaywrightWorld` en todo step/hook | OK |
| Sin `expect()` en `pages/` | 0 ocurrencias (15 POMs) |
| Sin `let`/`var` a nivel de módulo | 0 ocurrencias |
| Nunca importa `test` de `@playwright/test` | solo `chromium`, `expect`, tipos |
| `After` cierra en `finally` + `this.attach()` screenshot | [hooks.ts:31-42](apps/demo/test/e2e/support/hooks.ts#L31-L42) — calcado del ejemplo del guardrail |
| Sin URLs/credenciales literales en steps | todo vía [utils/config.ts](apps/demo/test/e2e/utils/config.ts) |
| `publishQuiet` + scripts y perfiles homónimos + tags acumulativos | [cucumber.cjs](apps/demo/cucumber.cjs) vía `common` |
| Naming kebab-case y `XxxPage.ts` ↔ `class XxxPage` | OK |
| `reports/` git-ignored | `.gitignore:58` |

## Incumplimientos reales del código

| # | Regla | Severidad | Hallazgo |
|---|---|---|---|
| 1 | `bdd-no-page-in-given-when` | error | **La más grave.** 19 de 33 ficheros de steps no usan Page Object; 15 manipulan `this.page.*` dentro de `Given`/`When`. Peor en [select.steps.ts](apps/demo/test/e2e/step_definitions/components/select.steps.ts) (14), [sidebar-icon-mode.steps.ts](apps/demo/test/e2e/step_definitions/layout/sidebar-icon-mode.steps.ts) (11), [sidebar-push-open.steps.ts](apps/demo/test/e2e/step_definitions/layout/sidebar-push-open.steps.ts) (10). 214 usos de `this.page.` en total. Faltan POMs para `select`, `menu`, `tooltip`, `card`, `code`, `link`, `skeleton`, `home-*`. |
| 2 | Cada `.feature` con al menos un `@smoke` | error | 15 de 35 no lo tienen (`card`, `code`, `link`, `tooltip`, `skeleton`, los 5 `home-*`, `icon-buttons`, `sidebar-interactions`, `sidebar-none-mode`, `sidebar-push-open`, `topbar-sticky-solid`). Consecuencia práctica: `pnpm test:e2e:smoke` no toca esos componentes. |
| 3 | `step_definitions/` espeja `features/` | error | `sidebar-interactions.feature` y `sidebar-none-mode.feature` no tienen fichero de steps propio. |
| 4 | Layout exacto | error | Falta `test-data/`; sobran `specs/` (vacío, muerto) y `playwright-report/`. |
| 5 | Todos los perfiles con `not @wip` | error | El perfil `single` ([cucumber.cjs:84-89](apps/demo/cucumber.cjs#L84-L89)) no declara `tags`. |
| 6 | `Background` ≤ 3 steps | warn | [sidebar-push-open.feature](apps/demo/test/e2e/features/layout/sidebar-push-open.feature) tiene 5. |
| 7 | `*.auth.json` git-ignored | error | No está en `.gitignore` (hoy no hay ficheros, es riesgo latente). |
| 8 | Prioridad de locators | semántica | 305 `getByTestId` vs 92 `getByRole`. Además [selectors-locatores.md](apps/demo/test/e2e/pages/selectors-locatores.md) declara la misma prioridad y también se incumple. |

## Donde el guardrail está mal, no el código

- **`cucumber.js` en la raíz** → el proyecto usa `cucumber.cjs` porque `apps/demo` es
  `"type": "module"`. El código tiene razón; la regla debe admitir `.cjs`.
- **`tsconfig` `"commonjs"` o `"NodeNext"`** → [tsconfig.cucumber.json](apps/demo/tsconfig.cucumber.json)
  usa `ESNext` + `moduleResolution: Node` + `ts-node/esm`. Funciona (imports con extensión `.js`
  explícita), pero incumple la letra de la regla.
- **Supuesto de raíz de proyecto** → el guardrail asume un proyecto único; aquí todo vive en
  `apps/demo` dentro de un monorepo. No lo dice.

## Lo que hace que nada de esto se detecte

- [.eslintrc.cjs](apps/demo/.eslintrc.cjs) **no tiene ni una sola** de las 8 reglas `bdd-*` ni
  `no-restricted-imports`. El guardrail las declara «greppables en la salida de ESLint» — no existen.
- [.github/workflows/ci.yml](.github/workflows/ci.yml) **no ejecuta E2E** en absoluto (0 menciones de
  e2e/cucumber/playwright). El perfil `ci` de `cucumber.cjs` no lo invoca nadie.
- [apps/demo/playwright.config.ts](apps/demo/playwright.config.ts) es código muerto:
  `testDir: './test/e2e'` sin ningún `.spec.ts`. Induce a error sobre qué runner se usa.
- Docs desactualizados que contradicen el guardrail: [apps/demo/README.md](apps/demo/README.md),
  [README.md:271](README.md#L271) (dice «E2E Tests: Cypress»), y [CLAUDE.md:33-38](CLAUDE.md#L33-L38)
  apunta a `apps/demo/e2e/specs/` (ruta inexistente).

## Decisiones pendientes

Dos bifurcaciones quedan abiertas antes de remediar:

1. **Alcance de la remediación.** El incumplimiento #1 es un refactor grande (crear ~8 Page Objects y
   migrar 214 usos de `this.page.` en 19 ficheros de steps) y es separable del resto. Los
   incumplimientos #2–#7, más automatizar las reglas `bdd-*` en ESLint, meter E2E en CI y ajustar el
   guardrail a `.cjs`/monorepo, son intervenciones acotadas.
2. **Severidad inicial de las reglas que hoy se incumplen masivamente** (`bdd-no-page-in-given-when`,
   prioridad de locators). Activarlas como `error` rompe `lint:e2e` hasta completar el refactor;
   activarlas como `warn` mantiene el lint en verde pero no bloquea la deuda.
