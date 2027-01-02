# Tasks

Los comandos se ejecutan desde la raíz del repositorio. Las ejecuciones E2E reales necesitan la demo en `http://localhost:5173` (`pnpm --dir apps/react-demo dev --port 5173 --strictPort`), que en desarrollo usa el código fuente de `packages/ui` sin compilarlo.

Las decisiones citadas son las de `design.md`. Abreviaturas:

- `TABS_FEATURE`: `specs/features/layout-and-navigation/navigate-between-views/tabs.feature`.
- `E2E_TABS`: `pnpm test:e2e:single ../../specs/features/layout-and-navigation/navigate-between-views/tabs.feature`.
- `UNIT_TABS`: `pnpm test:component:file src/components/Tabs/Tabs.test.tsx`.
- `TEST_BUILD`: `pnpm --filter "@tatians-react-ui-lib/ui" test:build`, siempre después de `pnpm build`.

`pnpm --filter "@tatians-react-ui-lib/ui" type-check` ya falla antes de este cambio, con errores en tests de otros componentes. En las tareas, "tipos limpios" significa que no aparece ningún error en los archivos que toca este cambio.

## 1. Utilidades compartidas

Va en un commit propio: no toca Tabs ni cambia ningún comportamiento.

- [ ] 1.1 Trasladar `packages/ui/src/components/Dropdown/resolveOption.ts` a `packages/ui/src/utils/resolveOption.ts` y actualizar sus dos imports, en `Dropdown.tsx` y `DropdownItem.tsx` (decisión 2). La copia de `Badge` no se toca. Verificar: `pnpm test:component:file src/components/Dropdown` pasa sin cambiar sus tests y los tipos están limpios.
- [ ] 1.2 Extraer de `packages/ui/src/tokens/error-contrast.test.ts` a `packages/ui/src/tokens/contrast.ts` la lectura de los bloques de tokens, el cálculo del contraste y la lista de los tres bloques de tema (decisión 8, "Contraste de los tokens"). Verificar: `pnpm test:component:file src/tokens` pasa con los mismos tests que antes, y `pnpm --filter "@tatians-react-ui-lib/ui" lint` también.

## 2. Tabs

- [ ] 2.1 Escribir `TABS_FEATURE` con las etiquetas `@layout-and-navigation @navigate-between-views @tabs` y todo el delta: 23 `Rule:`, con el nombre y el texto normativo en español copiados del `spec.md`, y 48 escenarios con su título exacto, pasos en inglés y el nivel y el `testId` de la tabla de la decisión 8 (37 E2E, 9 `@unit`, 2 `@build`).
  - `The tabs have no accessibility violations in either theme` es un `Scenario Outline` con los dos temas.
  - Pasos existentes que se reutilizan: `I use the {word} theme`, `the user prefers reduced motion` y `I press the Tab key`. Los nuevos nombran las pestañas ("the tabs …") para no chocar con los de otras suites.
  - Verificar: `pnpm lint:spec` pasa y, respecto al recuento anterior, suma 1 feature, 37 E2E, 9 `@unit` y 2 `@build`.
- [ ] 2.2 Escribir en `packages/ui/tests/package/package-exports.build.ts` los tests de los dos escenarios `@build`, con su título exacto:
  - `The published package offers the tabs as a client component`: con `import` y con `require`, `Tabs`, `TabList`, `Tab` y `TabPanel` existen como exportaciones independientes; un Tabs con `defaultSelectedKey` se renderiza con esa pestaña en `aria-selected="true"` y solo su panel sin `hidden`; ambos archivos empiezan con `"use client"`; y los `.d.ts` exportan los cuatro componentes, `TabsProps`, `TabListProps`, `TabProps`, `TabPanelProps`, `TabsVariant`, `TabsSize`, `TabsColor` y `TabsOrientation`.
  - `An invalid tabs option does not compile`: con `typeErrorsOf` y el import `"Tabs, TabList, Tab, TabPanel"`, un consumidor válido compila sin errores, y uno inválido en `variant`, otro en `size`, otro en `color` y otro en `orientation` fallan con el error en esa prop.
  - Verificar: `TEST_BUILD` falla solo en los tests del Tabs (RED).
- [ ] 2.3 Crear el esqueleto en `packages/ui/src/components/Tabs/`: `types.ts` con la API de la decisión 2; `Tabs.tsx`, `TabList.tsx`, `Tab.tsx` y `TabPanel.tsx`, que solo renderizan su contenido, sin roles ni comportamiento; e `index.ts` con `"use client"`. Exportar los cuatro componentes y los ocho tipos desde `packages/ui/src/index.ts`.
  - Cada prop lleva JSDoc. El de `Tabs` recomienda `defaultSelectedKey` con renderizado en servidor y advierte que todos los paneles se montan al inicio y siguen activos mientras están ocultos. El de `tabKey` pide una clave única dentro del Tabs, con una pestaña y un panel que la compartan.
  - Verificar: `An invalid tabs option does not compile` pasa en `TEST_BUILD`, del otro escenario `@build` solo falla el renderizado, y los tipos están limpios.
- [ ] 2.4 Crear la demo: `apps/react-demo/src/pages/TabsPage.tsx`, `apps/react-demo/src/components/TabsDemo.tsx` con los ejemplos y los `testId` de la decisión 8, la ruta `/tabs` en `App.tsx` y la entrada en el grupo "Navigation" de `layout/DemoSidebar.tsx`.
  - Todos los ejemplos usan las mismas claves. `tabs-basic`, `tabs-fixed` y `tabs-disabled` muestran las claves notificadas, en orden.
  - `tabs-basic`, `tabs-default`, `tabs-unknown` y `tabs-locked` tienen un botón justo delante, desde el que se llega a la lista con Tab.
  - Verificar: el menú lateral abre `/tabs`, se ven todos los ejemplos y la consola no muestra errores.
- [ ] 2.5 Crear la automatización E2E: `apps/react-demo/tests/e2e/pages/TabsPage.ts` y `apps/react-demo/tests/e2e/step_definitions/layout-and-navigation/navigate-between-views/tabs.steps.ts`.
  - Las pestañas y los paneles se localizan por su rol y su nombre dentro de la raíz, los paneles ocultos con `includeHidden`, porque sus `testId` por defecto se repiten. "Seleccionada" significa que es la única con `aria-selected="true"` y que su panel es el único visible. Los escenarios sin selección comprueban antes que las tres pestañas se ven.
  - Las esperas duran menos que los 5 s de Cucumber. Los clics en una pestaña deshabilitada usan `force: true`.
  - La auditoría espera al final de las transiciones, con el puntero fuera de la galería, y comprueba que axe midió las 50 etiquetas disponibles. El cambio de tema comprueba que la página no se ha recargado, como en `BadgePage.ts`. Lo que recibe un lector de pantalla se lee con `ariaSnapshot()`.
  - Verificar: `E2E_TABS --dry-run` descubre los 37 escenarios (38 ejecuciones) sin pasos indefinidos ni ambiguos; sin `--dry-run`, todos fallan porque no existe ninguna pestaña con `role="tab"` (RED), no por la navegación ni por errores de la página; y pasan `pnpm --filter demo-tatians-react-ui-lib lint:e2e` y `typecheck:e2e`.
- [ ] 2.6 Escribir en `packages/ui/src/components/Tabs/Tabs.test.tsx` los tests del marcado y de la selección, comprobar que fallan (RED) e implementar el contexto, el marcado con sus vínculos, las clases de cada parte y la selección por clic, controlada y no controlada (decisiones 1, 2, 3 y 4).
  - Escenarios `@unit`, con su título exacto: `A disabled tab ignores Enter and Space`, `Each tab is linked to its panel`, `The tab list exposes its orientation`, `Tabs without a variant are shown as underlined`, `Tabs without a size are shown as medium`, `Tabs without a color are shown as primary`, `The tabs have default identifiers`, `The tabs use the identifier given by their consumer` y `A tab and its panel use their own identifiers`.
  - Otros casos: una clave con espacios no rompe los vínculos; una `defaultSelectedKey` desconocida deja el Tabs sin selección; los valores inválidos de las cuatro opciones usan el valor por defecto, con `console.warn` solo en desarrollo; una parte fuera de `<Tabs>` lanza un error; `className` en las cuatro partes; el `mousedown` sobre una pestaña deshabilitada no mueve el foco; y axe sin violaciones.
  - Verificar: `UNIT_TABS` y `TEST_BUILD` pasan, los tipos están limpios y en `E2E_TABS` quedan en GREEN las reglas "Selección controlada" y "Nombre de la lista de pestañas", y `The tabs start on the tab chosen by the developer`.
- [ ] 2.7 Escribir los tests de la pestaña inicial y de la parada de tabulación (RED) e implementar el efecto de layout que las decide leyendo el DOM, y el aviso de cada `Tab` a la raíz (decisión 4). El efecto lee solo las pestañas de su propia lista, para no incluir las de otro Tabs situado en un panel. En el servidor usa `useEffect`, como `Textarea/useAutoResize.ts`.
  - Casos: la selección inicial no invoca `onSelectionChange`, tampoco en `StrictMode`; una pestaña envuelta en un componente del consumidor; una pestaña que aparece, desaparece o se deshabilita por su propio estado; si desaparece la seleccionada, no hay selección y la parada pasa a la primera disponible; un Tabs dentro del panel de otro no mezcla sus pestañas; y `renderToString` con `defaultSelectedKey` da el HTML correcto sin avisos de React.
  - Verificar: `UNIT_TABS` pasa y en `E2E_TABS` quedan en GREEN las reglas "Cambio de pestaña", "Selección inicial", "Conservación del contenido de los paneles", "Una sola parada de tabulación" y "Semántica de pestañas", y `Clicking a disabled tab changes nothing`.
- [ ] 2.8 Escribir los tests del teclado (RED) e implementar el manejador de `TabList` y el movimiento del foco con `focus({ focusVisible: true })`, con un tipo propio porque TypeScript 5.9 no declara esa opción (decisión 5).
  - Casos: las teclas con Ctrl, Alt, Mayús o Meta no hacen nada; las flechas de la otra orientación y las demás teclas conservan su efecto normal (`defaultPrevented` es falso); con `selectedKey` fija, la flecha mueve el foco y notifica, pero no selecciona; y sin pestañas disponibles no ocurre nada.
  - `jsx-a11y/interactive-supports-focus` rechaza un manejador en un `role="tablist"` sin `tabindex`. Se desactiva solo en esa línea, con su motivo: el foco está en las pestañas, y un `tabindex` en la lista añadiría otra parada.
  - Verificar: `UNIT_TABS` y `pnpm --filter "@tatians-react-ui-lib/ui" lint` pasan, y en `E2E_TABS` quedan en GREEN las reglas "Aviso de cambio de selección", "Navegación con las flechas" y "Primera y última pestaña", también con `E2E_BROWSER=firefox` y `E2E_BROWSER=webkit`.
- [ ] 2.9 Escribir los tests del panel (RED) e implementar su parada de tabulación: `tabindex` `0` o `-1` según su contenido, recalculado con un `MutationObserver` mientras es visible (decisión 6).
  - Casos: un panel cuyos únicos controles están deshabilitados, ocultos o con `tabindex` negativo es una parada; deja de serlo, sin perder el foco, cuando su contenido pasa de texto a un campo; vuelve a serlo si el campo se deshabilita; y el observador se desconecta al ocultar el panel y al desmontarlo.
  - Verificar: `UNIT_TABS` pasa y la regla "Paso de la lista al panel" queda en GREEN en `E2E_TABS`, también con `E2E_BROWSER=firefox` y `E2E_BROWSER=webkit`.
- [ ] 2.10 Escribir `packages/ui/src/tokens/tabs-contrast.test.ts` con los mínimos de la tabla de la decisión 7, comprobar que falla (RED) y añadir los 18 tokens `--ui-tabs-{color}-{solid-bg|solid-fg|fg}` a `semantic-light.css` y a los dos bloques de `semantic-dark.css`, con los mismos tonos que `--ui-badge-{color}-*`.
  - Exige 4.5:1 a `solid-fg` sobre `solid-bg`, a `fg` y `--ui-fg-muted` sobre `--ui-bg-surface` y `--ui-bg-surface-raised`, y a `--ui-fg-default` sobre `--ui-bg-muted`. Exige 3:1 a `fg` y a `--ui-border-focus` sobre esos tres fondos.
  - Verificar: `pnpm test:component:file src/tokens` pasa en los tres bloques de tema, y `git diff` no muestra cambios en los tokens `--ui-action-*` ni `--ui-badge-*`.
- [ ] 2.11 Crear `Tabs.css` según la decisión 7: raíz por orientación, lista y pestañas con sus propios modificadores, los tres tamaños, estado deshabilitado con opacidad, anillo con `:focus-visible` en pestañas y paneles, salto de línea cuando las pestañas no caben, `@media (forced-colors: active)` y una transición de color de 150 ms que se anula con `prefers-reduced-motion: reduce`. Verificar:
  - El archivo no contiene colores literales (`#`, `rgb`, `hsl`), tokens `--ui-palette-*` ni selectores de la lista o de la pestaña que dependan de la raíz.
  - `TABS_FEATURE` completo queda en GREEN con `E2E_TABS`.
  - `The tabs change at once with reduced motion` falla si se quita temporalmente el bloque `prefers-reduced-motion`.
  - En `/tabs`, con los colores forzados emulados en las DevTools, la pestaña seleccionada se distingue en las cuatro variantes; y con 320 px de ancho, ningún Tabs horizontal provoca scroll horizontal.
- [ ] 2.12 Crear `Tabs.stories.tsx` (`Components/Tabs`) con stories del uso básico, las variantes (`Variants`, con una pestaña deshabilitada en cada una), los tamaños, los colores, la orientación vertical y la selección controlada. Verificar: `pnpm --filter tatians-react-ui-lib-storybook dev` las muestra sin errores de consola y se leen bien en tema claro y oscuro.
- [ ] 2.13 Añadir `components-tabs--variants` a `apps/storybook/e2e/stories.ts` y generar sus referencias con `pnpm test:visual:update` (necesita Docker en marcha). Hay que commitearlas: un cambio en los tokens o en `apps/storybook` lanza el job `visual` de la PR, que falla sin ellas. Verificar: `git status` muestra en `apps/storybook/e2e/snapshots/` solo dos capturas nuevas, la clara y la oscura, y ninguna modificada; y `pnpm test:visual` pasa.
- [ ] 2.14 Añadir la entrada de `Tabs` (STORY-033) en `CHANGELOG.md`, en el primer `[Unreleased]` → `Added`: partes, props y valores por defecto, clases BEM, tokens nuevos, `testId` derivados, teclado, gestión del foco, accesibilidad, ruta de la demo, limitaciones conocidas (sección "Risks / Trade-offs") y lo que queda fuera de alcance. Verificar: cada prop, valor por defecto, clase, token e identificador citados coinciden con `types.ts`, `Tabs.css`, los tokens y los componentes.

## 3. Comprobación de integración

- [ ] 3.1 Ejecutar la validación completa contra la demo compilada, como en CI: `pnpm build` y `pnpm --filter demo-tatians-react-ui-lib preview --port 5173 --strictPort`. Verificar: pasan `pnpm test`, `pnpm lint`, `TEST_BUILD`, `pnpm --filter demo-tatians-react-ui-lib typecheck:e2e`, `pnpm test:e2e:changed` (debe incluir `tabs.feature`) y `pnpm test:e2e:regression`.
- [ ] 3.2 Repetir `E2E_TABS` contra la demo compilada con `E2E_BROWSER=firefox` y con `E2E_BROWSER=webkit` (en PowerShell, `$env:E2E_BROWSER = 'firefox'`), porque las PR solo prueban Chromium. Verificar: las 38 ejecuciones pasan en los dos navegadores.

## Workflow follow-up

- Archivar con `node tools/archive-bdd.mjs add-tabs --prepare`, revisar `changes/add-tabs/bdd-evidence.json` y ejecutar `node tools/archive-bdd.mjs add-tabs`, sin sincronizar.
- Cerrar la historia de origen: marcar Tabs (FR-017) en `changes/EPIC-002-fundation/epic.md` y decidir qué hacer con `changes/STORY-033-tabs-navegacion-secciones/`. Con el Badge y el Dropdown, su historia se canceló y se archivó.
- Publicar el cambio en una versión MINOR.
