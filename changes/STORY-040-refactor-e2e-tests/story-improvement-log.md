# Log de Implementación

Refactor E2E: eliminar `this.page.*` de los steps (regla `bdd-no-page-in-given-when`)

## Implementation 1: corregido y verificado.

### Resultado
Verificación	Antes	Después
this.page.* en step_definitions/	214 usos en 23 ficheros	0
this.page.* en Given/When	14 ficheros	0
Page Objects	15	23
pnpm test:e2e:regression	274/274 (3m42s)	274/274 (3m35s)
pnpm typecheck:e2e / pnpm lint:e2e	—	passed / 0 errores
cucumber-js --dry-run	—	0 undefined, 0 ambiguous
Los .feature no se tocaron: mismo Gherkin, mismos 1115 steps, mismo resultado.

### Cambios

POMs nuevos: DemoPage, HomePage, SelectPage, MenuPage, TooltipPage, CodePage, LinkPage, SkeletonPage.

POMs extendidos: LayoutPage (+219 líneas, absorbe las 4 features de sidebar/layout), TopbarPage (recupera sus scrollBy/scrollToTop, que topbar-sticky-solid.steps.ts duplicaba), IconsPage, ModalPage, InputPage.

ESLint: .eslintrc.cjs con bdd-no-page-in-given-when como error, id grepeable en el mensaje. Comprobado con un fichero temporal: dispara en Given/When, y correctamente no en expect(this.page) ni new AxeBuilder({ page: this.page }).

### Dos cosas que debes saber

bdd-prefer-page-object-in-then (warn) no quedó automatizada. no-restricted-syntax sólo admite una severidad por fichero y los selectores de Given/When necesitan error. Está documentado en el propio .eslintrc.cjs. Automatizarla requeriría un plugin ESLint local vía --rulesdir, más maquinaria de la aprobada. En la práctica hoy hay 0 ocurrencias en Then.

Un riesgo que el plan no preveía y que habría roto la suite: I press the Escape key está definido en select.steps.ts pero lo usan también tooltip, sidebar-interactions y sidebar-overlay-mode; y I set the viewport corre antes de cualquier navegación en sidebar-interactions.feature. Por eso los steps con texto page-agnostic van a DemoPage, y el LayoutPage se resuelve perezosamente vía utils/layout-helpers.ts en vez de asignarse desde un único Given.

## Implementation 2: Los 8 incumplimientos de la auditoría quedan cerrados.

### Resultado
Comprobación	Resultado
pnpm lint (raíz)	ahora sí ejecuta ESLint sobre test/e2e — antes no ejecutaba nada
pnpm lint:e2e	0 errores con 8 reglas bdd-* activas
pnpm typecheck:e2e	passed
cucumber-js --dry-run	274 escenarios / 1100 steps, 0 undefined, 0 ambiguous
test:e2e:smoke (dev)	56/56 (antes 41 escenarios), 42s
test:e2e:regression (dev)	274/274, 3m54s
test:e2e:smoke contra el build	56/56, 27s
test:e2e:regression contra el build	274/274, 2m37s
Las dos últimas reproducen en local el camino exacto del job e2e de CI (pnpm build + vite preview + suite contra el artefacto compilado, no contra el dev server), incluido el fallback SPA para rutas como /select.

### Cierre por incumplimiento
#2 — 15 features sin @smoke: promovido un escenario feliz por feature sustituyendo su tag de nivel. De paso, colapsados 20 @regression @regression duplicados que la auditoría no había registrado.
#3 — precisado el guardrail: la regla es sobre estructura de carpetas, y se admite un fichero de steps compartido por dominio. Comentario de cabecera en las dos features apuntando a layout-modes.steps.ts.
#4 — borrado apps/demo/playwright.config.ts (3 proyectos y un webServer sin ni un .spec.ts) y los directorios vacíos.
#5 — perfil single con not @wip.
#6 — Background de sidebar-push-open de 4 steps a 1.
#7 — **/*.auth.json en .gitignore, verificado con git check-ignore.
#8 — documentada la excepción: el Principio Inamovible 5 de vuestra constitución hace de data-testid una API pública, así que getByTestId va al nivel de getByRole.

### Tres cosas que debes saber

El job lint de CI llevaba pasando en verde sin ejecutar ESLint. pnpm lint es turbo run lint y ningún paquete definía el script. La regla que añadimos para #1 no habría corrido en CI. Añadido "lint" a apps/demo. packages/ui sigue sin script lint: su código fuente no se lintea en CI. No lo toqué — es otra historia.

test:e2e:single estaba roto (cucumber-js --, sin config ni perfil). Lo descubrí porque documenté mal el comando: un argumento posicional no sobreescribe el paths del perfil (verificado: seguía corriendo los 274). Corregido el script y los tres docs.

El job e2e de CI no ha corrido en un runner de GitHub todavía. Está validado paso a paso en local y el YAML parsea, pero eso no sustituye a verlo verde en el primer PR.

Los docs quedaron reescritos: README.md ya no dice «E2E Tests: Cypress», y apps/demo/README.md y CLAUDE.md ya no apuntan a apps/demo/e2e/specs/. La auditoría en audit.md refleja el estado final (el fichero lo renombraste tú desde insights-test-e2e-checklist.md; trabajé sobre el nombre nuevo).

### Último Cambio agregado: Lo que cambió

El guardrail vuelve a la prioridad estándar. Sustituí mi excepción por una regla de decisión: getByRole/getByLabel siempre que haya rol y nombre accesibles —en esta librería ese locator es además una aserción de accesibilidad—, y getByTestId para tres casos concretos: elementos sin rol significativo, desambiguar instancias idénticas (siempre mejor que nth()/first()), y andamiaje de la demo. Con la aclaración explícita de que el Principio 5 rige lo que la librería expone a sus consumidores, no lo que su propia suite prefiere.

El agujero de la regla ESLint era real y está cerrado. Amplié el selector a MemberExpression[object.property.name='page']. La prueba: al aplicarlo cazó exactamente alert.steps.ts:48 —el When que conducía la página a través del POM— y cero falsos positivos en todo lo demás.

Las 6 fugas están arregladas, y destaparon más de lo esperado:

AlertPage tenía 15 locators muertos; los steps los reconstruían por plantilla. Ahora usa accesores parametrizados (colorVariant, visualVariant, radiusVariant), el patrón que ya existía en ButtonPage/CodePage/LinkPage.
Tres steps aceptaban un parámetro y lo ignoraban (_id, _testId), devolviendo siempre controlled-1. Hoy lo usan de verdad. Hoy no cambiaba nada porque la feature sólo ejercita controlled-1, pero era un fallo silencioso esperando.
El .first() sin justificar desapareció: restoreButton() acota por el párrafo que anuncia qué alerta se descartó. Y cambié esa línea del Gherkin, When I click the first restore button → When I restore the controlled alert "controlled-1", porque «first» es lenguaje posicional de UI que la propia regla semántica prohíbe. Es el único .feature que toqué.
De paso, 7 ficheros pasaban { page: this.xPage.page } a AxeBuilder; ahora usan this.page.
Documentado en audit.md (sección «Corrección de la decisión del #8», con la revocación explícita del razonamiento anterior), test-e2e-checklist.md y selectors-locatores.md.

Sigue fuera de alcance migrar los ~212 getByTestId restantes: la regla aplica a código nuevo y al que se toque, y queda registrado como deuda, no como incumplimiento abierto.

