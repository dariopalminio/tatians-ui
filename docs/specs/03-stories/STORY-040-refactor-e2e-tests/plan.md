# Plan

## Plan 1: Plan de Refactor E2E para eliminar `this.page.*` de los steps (regla `bdd-no-page-in-given-when`)

### Context

La auditoría [insights-test-e2e-checklist.md](docs/specs/03-stories/STORY-040/insights-test-e2e-checklist.md)
detectó como incumplimiento más grave (#1, severidad **error**) que la suite E2E de `apps/demo` no
respeta el patrón Page Object exigido por [test-e2e-checklist.md](docs/policies/test-e2e-checklist.md):

- **23 ficheros** `.steps.ts` de 33 manipulan `this.page.*` directamente — **214 usos**.
- **14 ficheros** lo hacen dentro de `Given`/`When`, que es la violación bloqueante
  (`bdd-no-page-in-given-when`). Peores: `select` (14), `sidebar-push-open` (10),
  `sidebar-icon-mode` (11 entre Given y When), `layout-modes` (8).
- Faltan Page Objects para `select`, `menu`, `tooltip`, `card`/`home-*`, `code`, `link`, `skeleton`.
- `LayoutPage` y `TopbarPage` **ya existen pero nadie los usa**: `topbar-sticky-solid.steps.ts`
  duplica en helpers locales el `scrollBy`/`scrollToTop` que `TopbarPage` ya expone.
- Nada de esto se detecta porque [.eslintrc.cjs](apps/demo/.eslintrc.cjs) no tiene ninguna regla `bdd-*`.

**Resultado esperado:** los 23 ficheros de steps delegan en Page Objects (Given/When ejecutan acciones
del POM; Then sólo hacen `expect()` sobre locators del POM), los POMs faltantes existen, y ESLint
impide que la deuda vuelva a entrar. **Los ficheros `.feature` no se tocan**: el texto Gherkin y el
resultado de la suite deben quedar idénticos.

### Patrón de referencia (ya existe en el repo)

[switch.steps.ts](apps/demo/test/e2e/step_definitions/components/switch.steps.ts) es el modelo a
replicar en todos los ficheros:

```ts
type SwitchWorld = PlaywrightWorld & { switchPage: SwitchPage };

Given('...', async function (this: SwitchWorld) {
  this.switchPage = new SwitchPage(this.page);   // permitido por la regla
  await this.switchPage.goto();
});

When('...', async function (this: SwitchWorld) {
  await this.switchPage.clickDefaultSwitch();     // acción de negocio, sin expect()
});

Then('...', async function (this: SwitchWorld) {
  await expect(this.switchPage.defaultSwitch).toBeVisible();  // expect sobre locator del POM
});
```

Convenciones de los 15 POMs existentes que hay que mantener ([ButtonPage.ts](apps/demo/test/e2e/pages/ButtonPage.ts),
[SwitchPage.ts](apps/demo/test/e2e/pages/SwitchPage.ts), [TopbarPage.ts](apps/demo/test/e2e/pages/TopbarPage.ts)):

- Clase `XxxPage` en `pages/XxxPage.ts`, sin herencia (no hay `BasePage`; no lo introduzcas).
- `readonly page: Page` + locators `readonly` inicializados en el constructor.
- `async goto(path = '...')` que llama a `gotoWithRetry` de [utils/navigation.ts](apps/demo/test/e2e/utils/navigation.ts)
  y espera un locator ancla — nunca `this.page.goto()` crudo (hoy `tooltip.steps.ts:6` lo hace).
- Métodos con nombre de acción de negocio; accesores `getXByY(param): Locator` para lo parametrizado
  (patrón `ButtonPage.getButtonByVariant`).
- **Prohibido `expect()` dentro de `pages/`** (regla `bdd-no-assert-in-page-object`, hoy en verde en
  los 15 POMs — no romperla). Las esperas dentro del POM se hacen con `locator.waitFor(...)`.
- Imports relativos sin extensión (`../../pages/SelectPage`): `tsconfig.cucumber.json` tiene
  `experimentalSpecifierResolution: node`.
- Prioridad de locators `getByRole` > `getByLabel` > `getByTestId` > `getByText` > CSS. Al mover un
  locator CSS al POM, si existe un rol equivalente, úsalo (p. ej. `#mode-select` → sigue siendo CSS
  porque es un `<select>` del demo sin label accesible; documenta con comentario si se conserva CSS).

### Fase 0 — Baseline (antes de tocar nada)

Arranca el demo (`pnpm dev` en la raíz, puerto 5173) y captura el resultado actual, porque el criterio
de éxito es "mismos escenarios verdes que antes", no "todo verde":

```bash
cd apps/demo && pnpm test:e2e:regression   # guardar el resumen de passed/failed
```

### Fase 1 — Page Objects nuevos (`apps/demo/test/e2e/pages/`)

| POM | Steps que lo consumen | API mínima |
|---|---|---|
| `DemoPage.ts` | steps genéricos cross-page: `code` (heading), `link` (element), `radio-group` (text), teclado | `heading(name, level)`, `textContent(text)`, `element(testId)`, `pressKey(key)`, `activeElementTag()` |
| `HomePage.ts` | `card`, `home-ai`, `home-cta-routing`, `home-features-principles`, `home-footer`, `home-hero`, `home-hero-a11y`, `home-showcase` | `goto(path='/home')`, secciones `hero/features/components/principles/ai`, `footer`, `ctaButton(testId)`, `cardsIn(section, cssClass)`, `gotoTrackingWindowOpen()` + `getWindowOpenCalls()` (mueve el `addInitScript` de home-cta-routing), `startTrackingAiRequests(sink)` |
| `SelectPage.ts` | `select` (28 usos) | `goto()`, `trigger(variant)` (`simple`/`multiple`/`sections`/`dynamic`/`controlled`/`controlled-open`), `listbox`, `optionByName(name)`, `openSelect(variant)`, `chooseOption(name)`, `externalOpenToggle`, `focusTrigger(variant)`, `pressKey(key)` |
| `MenuPage.ts` | `menu`, y el paso `I click the sidebar menu item` hoy en `code.steps.ts` | `menu`, `itemByKey(key)`, `toggleByKey(key)`, `ensureVisible()` (incluye el `forcePushMode` local), `openSidebarIfCollapsed()`, `expandAndClickItem(testId)` (traslada la lógica de submenús colapsados de `code.steps.ts:~70-105`) |
| `TooltipPage.ts` | `tooltip` (14 usos) | `goto()` **vía `gotoWithRetry`**, `firstTrigger`, `firstTooltip`, `tooltips`, `contentByTestIdSuffix(suffix)`, `hoverFirstTrigger()`, `moveMouseAway()`, `hoverDisabledTrigger()` |
| `CodePage.ts` | `code` | `goto()`, `codeElement(testId)`, `radiusVariant(radius)`, `tagNameOf(testId)` |
| `LinkPage.ts` | `link` | `goto()`, `element(testId)`, `colorVariant/sizeVariant/underlineVariant(value)` |
| `SkeletonPage.ts` | `skeleton` | `goto()`, `skeleton(testId)`, `toggleButton(testId)`, `elementsWithDataLoaded`, `loadedElements`, `clickToggle(testId)` |

### Fase 2 — Extender los Page Objects existentes

- **[LayoutPage.ts](apps/demo/test/e2e/pages/LayoutPage.ts)** (la que más crece; absorbe 73 usos de
  `layout-modes`, `sidebar-icon-mode`, `sidebar-overlay-mode`, `sidebar-push-open`):
  `gotoInMode(mode, viewport?)`, `setViewport(w,h)`, `sidebarToggleButton`, `backdrop`
  (`ui-sidebar-backdrop`), `demoOpenSidebarButton` (`demo-btn-open-sidebar`), `menuToggle(key)`,
  `openSidebarViaTopbar()`, `ensurePushSidebarClosed()`, `sidebarBoundingBox()`, `contentBoundingBox()`,
  `layoutClass()`, `setSidebarWidth(px)`, `appendScrollSpacer()`, `scrollMainContentTo(px)`,
  `effectiveScroll()` (mueve `getEffectiveScroll` de `sidebar-push-open.steps.ts:11-22`),
  `moveMouseAwayFromSidebar()`, `pressKeyOnCloseButton(key)`. Ya tiene `selectMode`, `menuItemByKey`
  y `hoverSidebarRail` — reutilízalos, no los dupliques.
- **[TopbarPage.ts](apps/demo/test/e2e/pages/TopbarPage.ts)**: ya expone `scrollBy`, `scrollTo`,
  `scrollToTop`, `hasClass`, `getBoundingBox`, `selectTopbarMode`. **Borrar** los helpers locales
  `scrollBy`/`scrollToTop` de `topbar-sticky-solid.steps.ts:28-45` y usar el POM. Añadir sólo
  `pressKey(key)` y `topbarClasses()`.
- **[IconsPage.ts](apps/demo/test/e2e/pages/IconsPage.ts)**: `pressKey(key)`, `settle(ms)` para los 5
  usos de `icon-buttons.steps.ts`.
- **[ModalPage.ts](apps/demo/test/e2e/pages/ModalPage.ts)**: `pressEscape()`, `pressTabTimes(n)`,
  `isFocusInsideBasicModal()` (mueve el `page.evaluate` de `modal.steps.ts:97`).
- **[InputPage.ts](apps/demo/test/e2e/pages/InputPage.ts)**: `waitForNetworkIdle()` para
  `input.steps.ts:229`.

> `new AxeBuilder({ page: this.page })` **no** viola la regla (no es un `MemberExpression` sobre
> `this.page`) y se queda tal cual en `home-hero-a11y.steps.ts` e `input.steps.ts`.

### Fase 3 — Migrar los 23 ficheros de steps

Patrón idéntico en todos, sin cambiar el texto Gherkin:

1. Declarar `type XWorld = PlaywrightWorld & { xPage: XPage; ...estado del escenario }`.
2. En el `Given` de navegación: `this.xPage = new XPage(this.page); await this.xPage.goto();`.
   Para los ficheros **sin `Given` propio** (`home-features-principles`, `home-footer`,
   `home-hero-a11y`, `home-showcase`, `menu`, `sidebar-push-open`) el POM se instancia perezosamente
   en cada step (`const home = new HomePage(this.page)`) — igual de válido para la regla.
3. `When` → una llamada a método del POM, **sin `expect()`** (aprovecha para sacar los `expect` que hoy
   viven en `When`: `select.steps.ts:78`, `layout-modes.steps.ts:40-41`, `menu.steps.ts:9,21`,
   `sidebar-overlay-mode.steps.ts:20`, `sidebar-push-open.steps.ts:65-71` → conviértelos en
   `waitFor` dentro del POM).
4. `Then` → `expect(this.xPage.<locator>)`. Se permite conservar `expect(this.page).toHaveURL(...)`
   (`home-hero.steps.ts`, `sidebar-icon-mode.steps.ts:35`).

Ficheros, agrupados por POM:

- `card`, `home-ai`, `home-cta-routing`, `home-features-principles`, `home-footer`, `home-hero`,
  `home-hero-a11y`, `home-showcase` → `HomePage` (+`DemoPage` para teclado). Ojo: el Given
  `I navigate to the Home page` vive en `card.steps.ts` y lo comparten `home-*`, `code.feature:66` y
  `link.feature:119` — debe seguir siendo **una sola** definición (`--dry-run` detecta ambigüedades).
- `select` → `SelectPage`; `menu` → `MenuPage`; `tooltip` → `TooltipPage`;
  `code` → `CodePage` + `MenuPage` + `DemoPage`; `link` → `LinkPage` + `DemoPage`;
  `skeleton` → `SkeletonPage` + `DemoPage`; `radio-group` (1 uso) → `DemoPage`.
- `icon-buttons` → `IconsPage`; `input` → `InputPage`; `modal` → `ModalPage`.
- `layout-modes`, `sidebar-icon-mode`, `sidebar-overlay-mode`, `sidebar-push-open` → `LayoutPage`;
  `topbar-sticky-solid` → `TopbarPage` + `LayoutPage`.

### Fase 4 — Automatizar la regla en ESLint

En [apps/demo/.eslintrc.cjs](apps/demo/.eslintrc.cjs) (hoy sin `overrides`) añadir un bloque
`overrides` para `test/e2e/step_definitions/**/*.ts` con `no-restricted-syntax`, usando los selectores
del guardrail y **el id de la regla como prefijo del mensaje** para que sea grepeable:

- `bdd-no-page-in-given-when` (**error**), con los dos selectores:
  `CallExpression[callee.name='Given'] MemberExpression[object.object.type='ThisExpression'][object.property.name='page']`
  y el equivalente para `When`.
- `bdd-prefer-page-object-in-then` (**warn**), mismo selector con `callee.name='Then'`.

No añadir las otras reglas `bdd-*` en esta historia: `bdd-no-assert-in-given-when` y la prioridad de
locators corresponden a incumplimientos que no se están cerrando aquí y dejarían `lint:e2e` en rojo.

### Verificación

```bash
cd apps/demo
pnpm typecheck:e2e                     # tsc --noEmit, 0 errores
pnpm lint:e2e                          # 0 errores; grep "bdd-no-page-in-given-when" debe salir vacío
npx cucumber-js --config cucumber.cjs --dry-run   # 0 steps undefined / ambiguous

# con el demo levantado en :5173 (pnpm dev en la raíz)
pnpm test:e2e:smoke
pnpm test:e2e:regression               # comparar passed/failed contra el baseline de la Fase 0
```

Comprobación final de la deuda: `grep -rc "this\.page\." test/e2e/step_definitions/` debe pasar de
214 a un residuo mínimo, exclusivamente `new XPage(this.page)`, `expect(this.page).toHaveURL(...)` y
`new AxeBuilder({ page: this.page })`.


## Plan 2: Plan para cerrar los incumplimientos #2–#8 de la auditoría E2E

### Context

La auditoría [insights-test-e2e-checklist.md](docs/specs/03-stories/STORY-040-refactor-e2e-tests/insights-test-e2e-checklist.md)
listó 8 desviaciones entre el guardrail [test-e2e-checklist.md](docs/policies/test-e2e-checklist.md)
y la suite E2E de `apps/demo`. El **#1 ya está resuelto** (refactor a Page Objects + regla
`bdd-no-page-in-given-when` en ESLint, 274/274 escenarios en verde). Quedan **#2–#8**, todos
intervenciones acotadas.

El hilo que las une: **nada de esto se detecta solo**. Al explorar aparecieron dos agujeros que la
auditoría no registró y que son la causa raíz:

- **`pnpm lint` no lintea nada.** Es `turbo run lint`, y **ningún** paquete define un script `lint`
  (ni `apps/demo` ni `packages/ui`). El job `lint` de CI pasa en verde sin ejecutar ESLint. La regla
  `bdd-no-page-in-given-when` que acabamos de añadir **no corre en CI hoy**.
- **20 escenarios tienen el tag duplicado** `@regression @regression` (`card`, `code`, `link`,
  `select`, `skeleton`, `tooltip`, `checkbox`). Inocuo para cucumber, pero es ruido en el mismo sitio
  que vamos a tocar para #2.

Decisiones ya tomadas para este lote: **#3 y #8 se cierran precisando el guardrail**, no cambiando
tests (ver Fase 7). CI corre **smoke en PR y regression en push a main**.

### Fase 1 — Que ESLint corra de verdad, y con las 7 reglas `bdd-*` que faltan

Sin esto lo demás es decorativo.

1. **`apps/demo/package.json`**: añadir `"lint": "eslint test/e2e"`. Turbo ya declara la tarea `lint`
   en [turbo.json](turbo.json), así que `pnpm lint` en raíz —y por tanto el job `lint` de CI— empieza
   a ejecutar ESLint sobre la suite. Mantener `lint:e2e` como alias.
2. **`apps/demo/.eslintrc.cjs`**: ampliar el array `no-restricted-syntax` del override ya existente
   sobre `test/e2e/step_definitions/**/*.ts` con las reglas del guardrail que hoy están en verde y se
   pueden congelar (todas de severidad `error`, así que conviven en el mismo array):
   - `bdd-no-arrow-steps` → `CallExpression[callee.name=/^(Given|When|Then|Before|After)$/] > ArrowFunctionExpression`
   - `bdd-no-assert-in-given-when` → `CallExpression[callee.name='Given'] CallExpression[callee.name='expect']` y el gemelo con `When`
   - `bdd-no-module-state` → `Program > VariableDeclaration[kind=/^(let|var)$/]`
   - `bdd-no-hardcoded-url` → `Literal[value=/^https?:\/\//]`
   Añadir además `no-restricted-imports` con `{ paths: [{ name: '@playwright/test', importNames: ['test'] }] }`.
   Y un **override nuevo** para `test/e2e/pages/**/*.ts` con `bdd-no-assert-in-page-object`
   (`CallExpression[callee.name='expect']`) y otro para `test/e2e/support/**/*.ts` con
   `bdd-no-page-in-global-hooks` (`CallExpression[callee.name=/^(BeforeAll|AfterAll)$/] MemberExpression[property.name='page']`).
3. **4 arreglos que `bdd-no-assert-in-given-when` destapa** (son las únicas violaciones vivas):
   - [switch.steps.ts](apps/demo/test/e2e/step_definitions/components/switch.steps.ts) líneas ~175, ~187, ~207:
     los tres `When … se renderiza` hacen `expect(locator).toBeVisible()`. Sustituir por
     `await locator.waitFor({ state: 'visible' })` — misma sincronización, sin aserción.
   - [home-hero.steps.ts](apps/demo/test/e2e/step_definitions/components/home-hero.steps.ts):
     el `Given the hero section is visible` igual.

### Fase 2 — #2: un `@smoke` por feature (+ limpieza de tags duplicados)

15 de 35 features no tienen ningún `@smoke`, así que `pnpm test:e2e:smoke` no toca `card`, `code`,
`link`, `tooltip`, `skeleton`, `icon-buttons`, 5 `home-*`, ni 4 features de layout.

**Patrón:** en cada una de las 15, promover **el primer escenario feliz** sustituyendo su tag de nivel
de ejecución (`@sanity`/`@regression` → `@smoke`); el tag de tipo (`@happy`, `@a11y`) se conserva. No
añadir `@smoke` *además de* `@sanity`: los tags de nivel son excluyentes y el perfil `sanity`
(`@smoke or @sanity`) los sigue incluyendo igual.

Candidatos ya identificados (uno por fichero), p. ej.:

| Feature | Escenario a promover |
|---|---|
| `card.feature:9` | Card renders in the showcase section |
| `code.feature:12` | Code demo page renders |
| `home-hero-a11y.feature:7` | Home page exposes semantic landmarks… (`@sanity @a11y` → `@smoke @a11y`) |
| `icon-buttons.feature:12` | Icon-only button is keyboard accessible… (`@sanity @a11y` → `@smoke @a11y`) |
| `sidebar-none-mode.feature:13` | Sidebar is not attached to the DOM in none mode |
| `topbar-sticky-solid.feature:13` | Topbar shows transparent state at scroll top |

Los 9 restantes siguen el mismo criterio (`home-ai`, `home-features-principles`, `home-footer`,
`home-showcase`, `link`, `skeleton`, `tooltip`, `sidebar-interactions`, `sidebar-push-open`).

**De paso**, colapsar los 20 `@regression @regression` a `@regression` (`card` ×4, `link` ×6,
`skeleton` ×3, `select` ×3, `code` ×2, `tooltip` ×1, `checkbox` ×1).

Efecto: el perfil smoke pasa de **41 a ~56 escenarios**.

### Fase 3 — #5: perfil `single` sin `not @wip`

En [cucumber.cjs](apps/demo/cucumber.cjs), el perfil `single` (~línea 84) no declara `tags`. Añadir
`tags: 'not @wip'` como el resto.

### Fase 4 — #7: `*.auth.json` git-ignored

En [.gitignore](.gitignore), junto al bloque de reportes de cucumber (~línea 57), añadir `**/*.auth.json`.
Riesgo latente: hoy no hay ficheros de sesión, pero el guardrail los contempla en `test-data/`.

### Fase 5 — #6: `Background` de más de 3 steps

[sidebar-push-open.feature](apps/demo/test/e2e/features/layout/sidebar-push-open.feature) tiene un
Background de 4 steps (viewport → navegar → modo push → cerrar sidebar).

Reutilizar el precedente que ya existe en la misma carpeta: `sidebar-icon-mode.feature` usa un único
`Given I navigate to the Layout demo page in icon mode`. Crear el equivalente
`Given I navigate to the Layout demo page in push mode with the sidebar closed`, implementado en
[sidebar-push-open.steps.ts](apps/demo/test/e2e/step_definitions/layout/sidebar-push-open.steps.ts)
sobre los métodos que **ya existen** en [LayoutPage](apps/demo/test/e2e/pages/LayoutPage.ts):
`gotoInMode('push')` + `ensurePushSidebarClosed()`. Background 4 → 1 step.

### Fase 6 — #4: código y directorios muertos

- **Borrar [apps/demo/playwright.config.ts](apps/demo/playwright.config.ts)**: declara
  `testDir: './test/e2e'` con 3 proyectos y un `webServer`, pero **no existe ni un `.spec.ts`** — el
  runner real es cucumber-js. Induce a error sobre qué se ejecuta. No afecta a `test:e2e:visual`, que
  usa el `playwright.config.ts` propio de `apps/storybook`. Tampoco rompe la detección de modo del
  skill `story-verify`, que también dispara con `features/*.feature`.
- **Borrar los directorios muertos locales** `test/e2e/specs/{components,layout}` (vacíos) y
  `test/e2e/playwright-report/`. Están git-ignored o vacíos, así que no aparecen en el diff: es
  limpieza de disco.
- `test-data/` **no se crea vacío**: se precisa en el guardrail (Fase 7) como directorio requerido
  sólo cuando la suite necesita fixtures.

### Fase 7 — Guardrail y documentación

#### `docs/policies/test-e2e-checklist.md`

- **#3 (mirroring)**: precisar que la regla es sobre **estructura de carpetas**
  (`features/layout/` ↔ `step_definitions/layout/`) y admitir explícitamente un fichero de steps
  compartido por dominio. Motivo real medido: `sidebar-interactions.feature` y
  `sidebar-none-mode.feature` **no usan ni un solo step exclusivo** — todos viven en
  `layout-modes.steps.ts`, que es de facto la librería de steps de layout. Añadir en la cabecera de
  esas dos features un comentario que apunte a dónde están sus steps.
- **#8 (prioridad de locators)**: documentar la excepción del proyecto. El **Principio Inamovible 5**
  de [constitution.md](docs/policies/constitution.md) define `data-testid` como **API pública** y
  «contrato estable para QA y E2E testing»; la prioridad genérica del guardrail lo contradice. Dejar
  `getByRole`/`getByLabel` como preferentes donde ya hay rol accesible, y `getByTestId` a su nivel
  para elementos no semánticos. Ratio actual tras el refactor de #1: 212 `getByTestId` / 45 `getByRole`.
- **`test-data/`**: marcar como requerido sólo si la suite usa fixtures.
- **Monorepo/`.cjs`**: el guardrail ya contempla ambos casos; verificar que el ejemplo de comandos
  refleja que en este repo la raíz **sí** reexporta `test:e2e*`.
- **Nota sobre `bdd-prefer-page-object-in-then`**: sigue sin poder automatizarse
  (`no-restricted-syntax` admite una severidad única por fichero y los selectores `Given`/`When`
  necesitan `error`). Registrarlo como regla de revisión semántica.

#### Docs desactualizados que contradicen el código

- [README.md:271](README.md#L271) dice «**E2E Tests: Cypress**» — es cucumber + Playwright.
  Además líneas ~60 y ~94-104 documentan `e2e/specs/*.spec.ts` y `npx playwright test`, rutas y runner
  inexistentes.
- [apps/demo/README.md](apps/demo/README.md) líneas ~32-73: mismo problema (`e2e/`, `specs/`,
  `npx playwright test`).
- [CLAUDE.md](CLAUDE.md) líneas ~33-38: apunta a `apps/demo/e2e/specs/` (no existe) y afirma que
  `pnpm test:e2e` desde la raíz «no está disponible» — **sí lo está**, la raíz reexporta
  `test:e2e`, `test:e2e:smoke`, `test:e2e:sanity` y `test:e2e:regression`.

### Fase 8 — E2E en CI

Añadir un job `e2e` a [.github/workflows/ci.yml](.github/workflows/ci.yml), en paralelo con
`lint`/`test`/`build`:

```yaml
e2e:
  runs-on: ubuntu-latest
  steps:
    - uses: actions/checkout@v3
    - uses: pnpm/action-setup@v2
      with: { version: 8 }
    - uses: actions/setup-node@v3
      with: { node-version: 18, cache: pnpm }
    - run: pnpm install
    - run: pnpm exec playwright install --with-deps chromium
    - run: pnpm build                     # turbo: packages/ui antes que apps/demo
    - name: Serve demo on :5173
      run: pnpm --filter demo-tatians-react-ui-lib preview --port 5173 --strictPort &
    - name: Wait for server
      run: until curl -sf http://localhost:5173 >/dev/null; do sleep 1; done
    - name: E2E smoke (PR)
      if: github.event_name == 'pull_request'
      run: cd apps/demo && pnpm test:e2e:smoke
    - name: E2E regression (main)
      if: github.event_name == 'push'
      run: cd apps/demo && pnpm test:e2e:regression
    - uses: actions/upload-artifact@v4
      if: failure()
      with: { name: cucumber-report, path: apps/demo/test/e2e/reports/ }
```

Detalles verificados: los hooks de cucumber lanzan su propio chromium
([hooks.ts:18](apps/demo/test/e2e/support/hooks.ts#L18)) y **no arrancan servidor** — la URL sale de
[utils/config.ts](apps/demo/test/e2e/utils/config.ts) (`BASE_URL` o `localhost:5173`), de ahí
`--port 5173 --strictPort`. `vite preview` sirve el fallback SPA, necesario para rutas como `/select`.
En build (no en `serve`) el alias de [vite.config.ts](apps/demo/vite.config.ts) apunta al `dist` del
paquete, por eso `pnpm build` va antes.

Añadir también `pnpm --filter demo-tatians-react-ui-lib typecheck:e2e` al job `lint`.

### Verificación

```bash
cd apps/demo
pnpm typecheck:e2e
pnpm lint:e2e            # 0 errores con las 8 reglas bdd-* activas
cd ../.. && pnpm lint    # ahora sí ejecuta ESLint sobre test/e2e

cd apps/demo
npx cross-env TS_NODE_PROJECT=tsconfig.cucumber.json cucumber-js --config cucumber.cjs --dry-run
# esperado: 274 escenarios / 1115 steps, 0 undefined, 0 ambiguous

# con el demo en :5173
pnpm test:e2e:smoke        # debe pasar de 41 a ~56 escenarios, todos verdes
pnpm test:e2e:regression   # debe seguir en 274/274
```

Checks de cierre por incumplimiento:

```bash
# #2 — ninguna feature sin @smoke
cd apps/demo/test/e2e/features && for f in $(find . -name "*.feature"); do grep -q "@smoke" "$f" || echo "SIN SMOKE: $f"; done
# #2b — sin tags de nivel duplicados
grep -rn "^  @" . | grep -E "@([a-z-]+).*@\1\b"
# #5 — todos los perfiles con not @wip
grep -c "not @wip" apps/demo/cucumber.cjs        # esperado: 5
# #6 — Background <= 3 steps
awk '/Background:/{c=0;f=1;next} f&&/^\s+(Given|When|Then|And)/{c++} f&&/^\s*$/{if(c>3)print FILENAME": "c;f=0}' $(find . -name "*.feature")
# #7 — auth files ignorados
git check-ignore -v test/e2e/test-data/x.auth.json
```

Además, verificar el job `e2e` en un PR real (o con `act`) antes de dar #2–#8 por cerrados: es el
único cambio que no se puede probar del todo en local.
