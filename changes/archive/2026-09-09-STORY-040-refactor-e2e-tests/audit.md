# Auditoría: coherencia entre el guardrail E2E y el código implementado

**Documento auditado:** [test-e2e-checklist.md](docs/policies/test-e2e-checklist.md)
**Código auditado:** suite E2E de [apps/demo/test/e2e/](apps/demo/test/e2e/)

## Veredicto

**Coherente en arquitectura, incoherente en ~8 reglas concretas.**
**Estado actual: los 8 incumplimientos están CERRADOS** — #1, #2 y #4–#7 corrigiendo el código;
#3 y #8 precisando el guardrail por decisión documentada.

El guardrail describe correctamente el stack real (`@cucumber/cucumber` v12 + Playwright driver + TS,
layout `test/e2e/{features,step_definitions,pages,support,utils}`, perfiles smoke/sanity/regression).
No es un documento copiado de otro proyecto. Su problema era que **ninguna de sus reglas deterministas
estaba automatizada**; hoy **8 de las 9** corren en ESLint (la excepción es
`bdd-prefer-page-object-in-then`, ver más abajo) y la suite E2E corre en CI.

Base medida en la auditoría: 35 ficheros `.feature`, 260 escenarios, 33 ficheros `.steps.ts`,
15 Page Objects. Tras la remediación: 35 features, **23 Page Objects**, 274 escenarios / 1100 steps
en verde (regresión), 56 escenarios en smoke.

### Dos causas raíz que la auditoría no registró

- **`pnpm lint` no lintaba nada.** Es `turbo run lint` y ningún paquete definía un script `lint`
  (ni `apps/demo` ni `packages/ui`), así que el job `lint` de CI pasaba en verde sin ejecutar ESLint.
  Corregido añadiendo `"lint": "eslint test/e2e"` a `apps/demo`. **`packages/ui` sigue sin script
  `lint`**: su código fuente no se lintea en CI. Queda fuera del alcance de esta historia.
- **`test:e2e:single` estaba roto** (`cucumber-js --`, sin config ni perfil). Corregido; es la única
  forma de ejecutar una feature suelta, porque un argumento posicional **no** sobreescribe el
  `paths` de los demás perfiles (verificado).

## Lo que sí cumple (verificado)

| Regla | Evidencia |
|---|---|
| Sin arrow functions en steps/hooks | 0 ocurrencias |
| `this: PlaywrightWorld` en todo step/hook | OK |
| Sin `expect()` en `pages/` | 0 ocurrencias (23 POMs tras remediar #1) |
| Sin `let`/`var` a nivel de módulo | 0 ocurrencias |
| Nunca importa `test` de `@playwright/test` | solo `chromium`, `expect`, tipos |
| `After` cierra en `finally` + `this.attach()` screenshot | [hooks.ts:31-42](apps/demo/test/e2e/support/hooks.ts#L31-L42) — calcado del ejemplo del guardrail |
| Sin URLs/credenciales literales en steps | todo vía [utils/config.ts](apps/demo/test/e2e/utils/config.ts) |
| `publishQuiet` + scripts y perfiles homónimos + tags acumulativos | [cucumber.cjs](apps/demo/cucumber.cjs) vía `common` |
| Naming kebab-case y `XxxPage.ts` ↔ `class XxxPage` | OK |
| `reports/` git-ignored | `.gitignore:58` |

## Incumplimientos reales del código

| # | Regla | Severidad | Estado | Hallazgo |
|---|---|---|---|---|
| 1 | `bdd-no-page-in-given-when` | error | ✅ **RESUELTO** | **Era la más grave.** 19 de 33 ficheros de steps no usaban Page Object; 15 manipulaban `this.page.*` dentro de `Given`/`When`. Peor en `select.steps.ts` (14), `sidebar-icon-mode.steps.ts` (11), `sidebar-push-open.steps.ts` (10). 214 usos de `this.page.` en total. Ver [remediación](#remediación-del-incumplimiento-1). |
| 2 | Cada `.feature` con al menos un `@smoke` | error | ✅ **RESUELTO** | Eran 15 de 35 sin `@smoke`. Promovido un escenario feliz por feature sustituyendo su tag de nivel (`@sanity`/`@regression` → `@smoke`). Smoke pasa de 41 a **56 escenarios**. De paso, colapsados 20 `@regression @regression` duplicados.
| 3 | `step_definitions/` espeja `features/` | error | ✅ **RESUELTO** (decisión) | Ninguna de las dos features define un step propio: todos viven en `layout-modes.steps.ts`, la librería de steps del dominio layout. Precisado el guardrail (la regla es sobre estructura de **carpetas**) + comentario de cabecera en ambas features apuntando a sus steps.
| 4 | Layout exacto | error | ✅ **RESUELTO** | Borrado `apps/demo/playwright.config.ts` (código muerto: 3 proyectos y un `webServer` sin ni un `.spec.ts`) y los directorios vacíos `specs/` y `playwright-report/`. `test-data/` se precisa en el guardrail como requerido sólo cuando hay fixtures.
| 5 | Todos los perfiles con `not @wip` | error | ✅ **RESUELTO** | El perfil `single` ya declara `tags: 'not @wip'`. Además su script `test:e2e:single` estaba roto (`cucumber-js --`, sin config ni perfil) y ahora funciona.
| 6 | `Background` ≤ 3 steps | warn | ✅ **RESUELTO** | El Background pasa de 4 steps a 1 con `Given I navigate to the Layout demo page in push mode with the sidebar closed`, siguiendo el precedente de `sidebar-icon-mode.feature`.
| 7 | `*.auth.json` git-ignored | error | ✅ **RESUELTO** | `**/*.auth.json` añadido a `.gitignore` (verificado con `git check-ignore`).
| 8 | Prioridad de locators | semántica | ✅ **RESUELTO** (regla de decisión) | La prioridad estándar `getByRole` > `getByLabel` > `getByTestId` > `getByText` > CSS **se mantiene**. El guardrail explica ahora cuándo desviarse: `getByTestId` para elementos sin rol significativo, para desambiguar instancias idénticas (siempre mejor que `nth()`/`first()`) y para andamiaje de la demo. Ver [corrección](#corrección-de-la-decisión-del-8). |

## Lo que hacía que nada de esto se detectase — y cómo quedó

| Causa | Estado |
|---|---|
| [.eslintrc.cjs](apps/demo/.eslintrc.cjs) no tenía ni una regla `bdd-*` | ✅ 8 de 9 automatizadas: `bdd-no-page-in-given-when`, `bdd-no-assert-in-given-when`, `bdd-no-arrow-steps`, `bdd-no-module-state`, `bdd-no-hardcoded-url`, `bdd-no-assert-in-page-object`, `bdd-no-page-in-global-hooks` y `no-restricted-imports`. Cada mensaje lleva el id de la regla como prefijo, greppable |
| `pnpm lint` no ejecutaba ESLint (ningún paquete definía `lint`) | ✅ `apps/demo` define `lint`; el job `lint` de CI ya lintea la suite, y ejecuta `typecheck:e2e` |
| [ci.yml](.github/workflows/ci.yml) no ejecutaba E2E | ✅ job `e2e`: build + `vite preview` en :5173 + smoke en PR y regression en push a main, con el reporte cucumber como artefacto si falla |
| `apps/demo/playwright.config.ts` era código muerto | ✅ borrado |
| README, apps/demo/README y CLAUDE.md desactualizados («E2E Tests: Cypress», rutas `e2e/specs/`, `npx playwright test`) | ✅ los tres reescritos con el runner, rutas, perfiles y comandos reales |

Sigue sin automatizarse `bdd-prefer-page-object-in-then` (warn): `no-restricted-syntax` admite una
única severidad por fichero y los selectores `Given`/`When` necesitan `error`. Documentado como
regla de revisión semántica en el propio guardrail y en `.eslintrc.cjs`.

## Remediación del incumplimiento #1

Refactor completo a Page Objects, sin tocar ni un solo `.feature`: mismo Gherkin, mismos 274
escenarios y 1115 steps antes y después. (Los steps bajaron después a 1100 al reducir el Background
de `sidebar-push-open` en #6.)

### Métricas

| Verificación | Antes | Después |
|---|---|---|
| `this.page.*` en `step_definitions/` | 214 usos en 23 ficheros | **0** |
| `this.page.*` en `Given`/`When` | 14 ficheros | **0** |
| Page Objects | 15 | **23** |
| `pnpm test:e2e:regression` | 274/274 (3m42s) | **274/274** (3m35s) |
| `pnpm typecheck:e2e` / `pnpm lint:e2e` | sin regla `bdd-*` | passed / 0 errores |
| `cucumber-js --dry-run` | — | 0 undefined, 0 ambiguous |

### Qué se creó

- **POMs nuevos:** `DemoPage` (steps genéricos cross-page), `HomePage` (card + los 7 `home-*`),
  `SelectPage`, `MenuPage`, `TooltipPage`, `CodePage`, `LinkPage`, `SkeletonPage`.
- **POMs extendidos:** `LayoutPage` absorbe las 4 features de sidebar/layout; `TopbarPage` recupera
  sus `scrollBy`/`scrollToTop`, que `topbar-sticky-solid.steps.ts` duplicaba en helpers locales;
  además `IconsPage`, `ModalPage`, `InputPage`.
- **`utils/layout-helpers.ts`:** resolución perezosa del `LayoutPage` (ver decisiones de diseño).

### Decisiones de diseño no previstas en el plan

1. **Steps con texto page-agnostic van a `DemoPage`, no al POM de su fichero.** `I press the Escape
   key` está definido en `select.steps.ts` pero lo usan también `tooltip`, `sidebar-interactions` y
   `sidebar-overlay-mode`; atarlo a `SelectPage` habría roto esas features con `this.selectPage`
   undefined. Igual para `the page heading …`, `the element {string} …` y `the text {string} …`.
2. **`LayoutPage` se resuelve perezosamente.** En `sidebar-interactions.feature`, `I set the viewport`
   corre *antes* de cualquier navegación, así que el POM no puede asignarse desde un único `Given`.
   `layoutPage(world)` en `utils/layout-helpers.ts` lo crea en el primer uso (convención
   `<domain>-helpers.ts` del propio guardrail).
3. **Los `expect()` que vivían en `Given`/`When` pasaron a esperas del POM** (`locator.waitFor`,
   `page.waitForFunction`), respetando `bdd-no-assert-in-page-object`.

### Limitación conocida

`bdd-prefer-page-object-in-then` (warn en el guardrail) **no quedó automatizada**:
`no-restricted-syntax` admite una única severidad por fichero y los selectores de `Given`/`When`
necesitan `error`. Queda como revisión semántica, documentado en el propio `.eslintrc.cjs`.
Automatizarla exigiría un plugin ESLint local vía `--rulesdir`. Hoy hay 0 ocurrencias en `Then`.

## Remediación de los incumplimientos #2–#8

### Verificación

| Comprobación | Resultado |
|---|---|
| `pnpm lint` (raíz) | ejecuta ESLint sobre `test/e2e` — antes no ejecutaba nada |
| `pnpm lint:e2e` | 0 errores con las 8 reglas `bdd-*` activas |
| `pnpm typecheck:e2e` | passed |
| `cucumber-js --dry-run` | 274 escenarios / 1100 steps, 0 undefined, 0 ambiguous |
| `pnpm test:e2e:smoke` (dev server) | **56/56** (antes 41 escenarios), 42s |
| `pnpm test:e2e:regression` (dev server) | **274/274**, 3m54s |
| `pnpm test:e2e:smoke` contra el **build** (`vite preview`) | **56/56**, 27s |
| `pnpm test:e2e:regression` contra el **build** | **274/274**, 2m37s |

Las dos últimas filas reproducen en local el camino exacto del job `e2e` de CI (build + `vite preview`
+ suite contra el artefacto compilado, no contra el dev server).

### Pendiente

- **`packages/ui` no tiene script `lint`**, así que su código fuente sigue sin lintearse en CI. Es el
  mismo agujero que tenía `apps/demo`, fuera del alcance de esta historia.
- **`bdd-prefer-page-object-in-then`** sigue como revisión semántica (ver arriba). Automatizarla
  exigiría una regla ESLint propia vía `--rulesdir`.
- El job `e2e` de CI está verificado en local paso a paso, pero **no se ha ejecutado todavía en un
  runner de GitHub**: falta confirmarlo en el primer PR.

## Corrección de la decisión del #8

La primera versión de esta decisión era **incorrecta y se ha revertido**. Decía que `getByTestId`
va «al nivel de `getByRole`» porque el Principio Inamovible 5 declara `data-testid` API pública.

El Principio 5 dice qué debe **exponer la librería a sus consumidores** («todo componente interactivo
debe renderizar `data-testid` y aceptar prop `testId`... contrato estable para QA y E2E testing»).
No dice nada sobre qué localizador debe preferir la suite E2E **propia**. Eran dos cosas distintas.

Y para esta suite el argumento va justo al revés: el **Principio Inamovible 3** es *Accessibility-First
(WCAG 2.1 AA)*, «no negociable». Que `getByRole('button', { name: 'Close' })` falle significa que se
rompió el nombre accesible, y en esta librería eso **es un defecto de producto**. Un `getByTestId`
equivalente ocultaría precisamente el fallo que la librería promete no tener. El orden estándar
prioriza por **cuánto se parece el locator a cómo un usuario encuentra el elemento**, y ese es el
trade-off real: acoplamiento contra señal.

### Regla vigente

`getByRole` / `getByLabel` siempre que el elemento exponga rol y nombre accesibles. `getByTestId`
cuando (a) no hay rol significativo — wrappers, skeletons, dividers, regiones de layout;
(b) hay que elegir una instancia entre varias idénticas, donde **siempre gana a `nth()`/`first()`**;
(c) el objetivo es andamiaje de la app de demo, no superficie de la librería. `getByText` nunca para
elementos accionables; CSS/XPath, último recurso.

### Un agujero que esto destapó

`bdd-no-page-in-given-when` sólo casaba `this.page.*`, **no** `this.<pom>.page.*`. Es decir, un step
podía conducir la página igual de directamente con sólo atravesar el Page Object, y linteaba limpio:

```ts
// alert.steps.ts:48 — un `When` que pasaba el lint
await this.alertPage.page.getByRole('button', { name: 'Restore' }).first().click();
```

Había 6 fugas así (1 en `When`, 5 en `Then`) en `alert`, `checkbox` y `checkbox-group` — los tres
ficheros que el refactor del #1 no tocó precisamente porque *parecían* conformes.

**Corregido** ampliando el selector a `MemberExpression[object.property.name='page']`, que casa
cualquier `<lo que sea>.page.<algo>` y subsume el anterior. Verificado: caza la violación real y
produce **cero falsos positivos** sobre lo que el guardrail sí permite (`new XPage(this.page)`,
`expect(this.page)`, `new AxeBuilder({ page: this.page })`, `gotoWithRetry(this.page, …)`).

### Efectos colaterales del arreglo

- **`AlertPage` tenía 15 locators muertos** (`colorDefault`, `variantSolid`, `radiusNone`…): los steps
  los reconstruían por plantilla a través de `.page`. Sustituidos por accesores parametrizados
  (`colorVariant`, `visualVariant`, `radiusVariant`), el patrón que ya usaban `ButtonPage`,
  `CodePage` y `LinkPage`.
- **Tres steps aceptaban un parámetro y lo ignoraban** (`_id`, `_testId`) devolviendo siempre la
  alerta `controlled-1`. Hoy usan el parámetro de verdad.
- **Eliminado el `.first()` sin justificar** de `alert.steps.ts`. La demo renderiza un botón
  «Restore» por alerta controlada, todos con el mismo nombre accesible, así que `AlertPage.restoreButton()`
  acota por el párrafo que anuncia cuál se descartó. El Gherkin pasa de `When I click the first
  restore button` (lenguaje posicional de UI, que la regla semántica prohíbe) a
  `When I restore the controlled alert "controlled-1"`.

### Fuera de alcance

Migrar los ~212 `getByTestId` existentes a `getByRole` donde haya rol accesible es un refactor grande
con riesgo de flakiness. La regla aplica a código nuevo y al que se toque; el resto queda como deuda
registrada aquí, no como incumplimiento abierto.
