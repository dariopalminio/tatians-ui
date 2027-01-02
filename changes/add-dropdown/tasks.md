# Tasks

Los comandos se ejecutan desde la raíz del repositorio. Las ejecuciones E2E reales necesitan la demo en `http://localhost:5173` (`pnpm --dir apps/react-demo dev --port 5173 --strictPort`), que en desarrollo usa el código fuente de `packages/ui` sin compilarlo.

Las decisiones citadas son las de `design.md`. Abreviaturas:

- `DROPDOWN_FEATURE`: `specs/features/actions-and-dialogs/trigger-actions/dropdown.feature`.
- `E2E_DROPDOWN`: `pnpm test:e2e:single ../../specs/features/actions-and-dialogs/trigger-actions/dropdown.feature`.
- `UNIT_DROPDOWN`: `pnpm test:component:file src/components/Dropdown/Dropdown.test.tsx`.
- `TEST_BUILD`: `pnpm --filter "@tatians-react-ui-lib/ui" test:build`, siempre después de `pnpm build`.

`pnpm --filter "@tatians-react-ui-lib/ui" type-check` ya falla antes de este cambio, con errores en tests de otros componentes. En las tareas, "tipos limpios" significa que no aparece ningún error en `src/components/Dropdown/` ni en `src/index.ts`.

## 1. Comprobación de tipos compartida

Va en un commit propio: toca los tests del Badge, no el Dropdown.

- [x] 1.1 Generalizar `typeErrorsOfBadge` en `packages/ui/tests/package/package-exports.build.ts` para que compile en memoria cualquier JSX que use el paquete, y usarla en los tests del Badge sin cambiar sus títulos ni sus aserciones (decisión 9, "Tipos"). Verificar: `TEST_BUILD` está en GREEN antes y después, con los mismos tests.

## 2. Dropdown

- [x] 2.1 Escribir `DROPDOWN_FEATURE` con las etiquetas `@actions-and-dialogs @trigger-actions @dropdown` y todo el delta: 22 `Rule:`, con el nombre y el texto normativo en español copiados del `spec.md`, y 48 escenarios con su título exacto, pasos en inglés y el nivel y el `testId` de la tabla de la decisión 9 (40 E2E, 6 `@unit`, 2 `@build`).
  - Son `Scenario Outline`: `Enter and Space open the menu from the trigger` y `Enter and Space run the action of the focused item once`, con las dos teclas; `The panel opens on the requested side of the trigger`, con los cuatro `placement`; y `The dropdown has no accessibility violations in either theme`, con los dos temas.
  - Pasos existentes que se reutilizan: `I use the {word} theme`, `the user prefers reduced motion`, `I press the Tab key`, `I press the Escape key` y `I press the ArrowDown key`. Los nuevos nombran el dropdown para no chocar con los de otras suites.
  - `Typing several letters finds the item that starts with them` lleva el foco a "Duplicar" antes de teclear, porque en `dropdown-typeahead` el primer ítem es "Editar".
  - Verificar: `pnpm lint:spec` pasa y, respecto al recuento anterior, suma 1 feature, 40 E2E, 6 `@unit` y 2 `@build`.
- [x] 2.2 Escribir en `packages/ui/tests/package/package-exports.build.ts` los tests de los dos escenarios `@build`, con su título exacto:
  - `The published package offers the dropdown as a client component`: con `import` y con `require`, `Dropdown.Trigger`, `Dropdown.Menu` y `Dropdown.Item` existen y un Dropdown cerrado se renderiza con su trigger y `aria-expanded="false"`; ambos archivos empiezan con `"use client"`; y los `.d.ts` exportan `Dropdown`, `DropdownProps`, `DropdownTriggerProps`, `DropdownMenuProps`, `DropdownItemProps`, `DropdownPlacement` y `DropdownItemColor`.
  - `An invalid dropdown option does not compile`: un consumidor válido compila sin errores, y uno inválido en `placement` y otro en el `color` de un ítem fallan con el error en esa prop.
  - Verificar: `TEST_BUILD` falla solo en los tests del Dropdown (RED).
- [x] 2.3 Crear el esqueleto en `packages/ui/src/components/Dropdown/`: `types.ts` con la API de la decisión 2; `Dropdown.tsx`, `DropdownTrigger.tsx`, `DropdownMenu.tsx` y `DropdownItem.tsx`, que solo renderizan la raíz y el trigger, sin comportamiento; e `index.ts` con `"use client"`. Exportar `Dropdown` y sus seis tipos desde `packages/ui/src/index.ts`.
  - Cada prop lleva JSDoc. El del componente advierte que un contenedor con `overflow` recorta el panel y que, si una acción elimina su propia fila, el consumidor debe decidir adónde va el foco. El de `DropdownTriggerProps` pide un `Button` o un `<button>`.
  - Verificar: `An invalid dropdown option does not compile` pasa en `TEST_BUILD`, del otro escenario `@build` solo falla el renderizado con `aria-expanded`, y los tipos están limpios.
- [x] 2.4 Crear la demo: `apps/react-demo/src/pages/DropdownPage.tsx`, `apps/react-demo/src/components/DropdownDemo.tsx` con los ejemplos y los `testId` de la decisión 9, la ruta `/dropdown` en `App.tsx` y la entrada en el grupo "Actions" de `layout/DemoSidebar.tsx`.
  - Cada ejemplo muestra las acciones que se han ejecutado.
  - En `dropdown-basic`, el campo "Nota" va al lado del trigger, donde el panel no lo tapa, y es el siguiente elemento enfocable. El párrafo va justo debajo del trigger.
  - Un panel abierto no tapa los triggers de otros ejemplos, y los cuatro `dropdown-placement-*` tienen espacio libre alrededor.
  - Verificar: el menú lateral abre `/dropdown`, se ven todos los triggers y la consola no muestra errores.
- [x] 2.5 Crear la automatización E2E: `apps/react-demo/tests/e2e/pages/DropdownPage.ts` y `apps/react-demo/tests/e2e/step_definitions/actions-and-dialogs/trigger-actions/dropdown.steps.ts`.
  - "Cerrado" significa que el panel no existe y que el trigger expone `aria-expanded="false"`. El método que deja el menú abierto espera a que el panel sea visible. Así ningún escenario pasa con un menú que nunca llegó a abrirse.
  - Las esperas duran menos que los 5 s de Cucumber. Los clics en un ítem o en un trigger deshabilitado usan `force: true`.
  - La auditoría abre el menú con el teclado, espera al final del fundido y comprueba que axe midió todas las etiquetas accionables. El cambio de tema con el menú abierto se hace con `emulateMedia`, y lo que recibe un lector de pantalla se lee con `ariaSnapshot()`.
  - Verificar: `E2E_DROPDOWN --dry-run` descubre los 40 escenarios (46 ejecuciones) sin pasos indefinidos ni ambiguos; sin `--dry-run`, todos fallan porque el menú no se abre o el trigger no expone su estado (RED), no por la navegación ni por errores de la página; y pasan `pnpm --filter demo-tatians-react-ui-lib lint:e2e` y `typecheck:e2e`.
- [x] 2.6 Escribir en `packages/ui/src/components/Dropdown/Dropdown.test.tsx` los tests de apertura y marcado, comprobar que fallan (RED) e implementar el marcado, el contexto, la apertura desde el trigger y el foco inicial (decisiones 1, 2, 3 y 8).
  - Escenarios `@unit`, con su título exacto: `An item without a color is shown as default`, `A dropdown has default identifiers`, `A dropdown uses the identifier given by its consumer` y `A dropdown item uses its own identifier`.
  - Otros casos: el trigger conserva su `id` y su `onClick`, que se ejecuta antes, y recibe `type="button"` solo si no define otro; `placement` y `color` inválidos usan el valor por defecto, con `console.warn` solo en desarrollo; una parte fuera de `<Dropdown>` lanza un error; `className` en la raíz, el panel y el ítem; y axe sin violaciones con el menú cerrado y abierto.
  - Verificar: `UNIT_DROPDOWN` y `TEST_BUILD` pasan, los tipos están limpios y en `E2E_DROPDOWN` quedan en GREEN las reglas "Apertura desde el trigger", "Semántica de menú" y "Contenido del ítem", y los dos primeros escenarios de "Foco al abrir".
- [x] 2.7 Escribir los tests de activación (RED) e implementarla: clic, Enter y Espacio pasan por el mismo `onClick`, que devuelve el foco al trigger, cierra y, por último, invoca `onAction` (decisiones 3 y 4).
  - Escenario `@unit`, con su título exacto: `A disabled item ignores Enter and Space`.
  - Otros casos: el orden foco, cierre y acción; un ítem sin `onAction` cierra el menú; y mantener pulsado Enter en el trigger abre el menú sin ejecutar su primer ítem.
  - Verificar: `UNIT_DROPDOWN` y `pnpm --filter "@tatians-react-ui-lib/ui" lint` pasan, y en `E2E_DROPDOWN` quedan en GREEN la regla "Activación de un ítem" y `Clicking a disabled item does nothing`.
- [x] 2.8 Escribir los tests de los cierres (RED) e implementarlos: Escape, Tab y Mayús+Tab en el manejador del panel (decisión 4), y el clic fuera en captura junto con la protección del foco en `mousedown` (decisión 5).
  - Casos: Escape no llega a `document`; Tab con `defaultPrevented` solo cierra; un clic fuera cierra aunque su contenedor detenga la propagación; y el listener de `document` se retira al cerrar y al desmontar.
  - Verificar: `UNIT_DROPDOWN` pasa y en `E2E_DROPDOWN` quedan en GREEN las reglas "Cierre con Escape", "Cierre con un clic fuera" y "Cierre con Tab", la regla "Foco al abrir" completa y `The keyboard still works after clicking a disabled item`, también con `E2E_BROWSER=firefox` y `E2E_BROWSER=webkit`.
- [x] 2.9 Escribir los tests de navegación (RED) e implementar las flechas, Inicio y Fin sobre los ítems accionables leídos del DOM (decisiones 1 y 4). Casos: la vuelta en los extremos, los ítems condicionales o agrupados en un componente del consumidor siguen el orden visible, y sin ítems accionables el foco no se mueve del panel. Verificar: `UNIT_DROPDOWN` pasa y la regla "Navegación entre ítems" queda en GREEN en `E2E_DROPDOWN`.
- [x] 2.10 Escribir los tests de la búsqueda (RED) e implementarla: la función pura en `typeahead.ts` y el texto acumulado en una ref del panel, sin temporizadores (decisión 6).
  - Escenario `@unit` en `Dropdown.test.tsx`, con tiempo simulado y su título exacto: `A pause while typing starts a new search`.
  - Casos de la función en `typeahead.test.ts`: una letra, la misma repetida, varias distintas desde el ítem actual, la vuelta al final, mayúsculas y minúsculas, y sin coincidencia. En el componente: se ignoran las teclas con Ctrl, Alt o Meta, y una etiqueta con marcado se busca por su texto, sin el ícono.
  - Verificar: `pnpm test:component:file src/components/Dropdown` pasa, y en `E2E_DROPDOWN` quedan en GREEN las reglas "Búsqueda por la primera letra" y "Búsqueda por varias letras".
- [x] 2.11 Crear `Dropdown.css` según las decisiones 1 y 7: raíz, panel con una clase por `placement`, ítems con su ícono y su etiqueta, color `danger`, resaltado del 8 % con `color-mix`, contorno interior con `:focus`, opacidad del deshabilitado y fundido de entrada de 150 ms, sin animación bajo `prefers-reduced-motion: reduce`. Verificar:
  - El archivo no contiene colores literales (`#`, `rgb`, `hsl`) y no se ha modificado ningún archivo de `tokens/`.
  - `DROPDOWN_FEATURE` completo queda en GREEN con `E2E_DROPDOWN`.
  - `The menu opens and closes at once with reduced motion` falla si se quita temporalmente el bloque `prefers-reduced-motion`.
- [x] 2.12 Crear `Dropdown.stories.tsx` (`Components/Dropdown`) con stories del uso básico, todos los tipos de ítem (normal, con ícono, deshabilitado y destructivo), los cuatro `placement`, un trigger deshabilitado y una acción que abre un `Modal` de confirmación. Verificar: `pnpm --filter tatians-react-ui-lib-storybook dev` las muestra sin errores de consola y se leen bien en tema claro y oscuro.
- [x] 2.13 Añadir a `apps/storybook/e2e/stories.ts` la story de todos los tipos de ítem, con un `prepare` que abre el menú y `viewport: true`, y generar sus referencias con `pnpm test:visual:update` (necesita Docker en marcha). Hay que commitearlas: un cambio en `apps/storybook` lanza el job `visual` de la PR, que falla sin ellas. Verificar: `git status` muestra en `apps/storybook/e2e/snapshots/` solo dos capturas nuevas, la clara y la oscura, con el menú abierto, y `pnpm test:visual` pasa.
- [x] 2.14 Añadir la entrada de `Dropdown` en `CHANGELOG.md`, en el primer `[Unreleased]` → `Added`: partes, props y valores por defecto, clases BEM, `testId` derivados, teclado, gestión del foco, ruta de la demo, limitaciones conocidas y lo que queda fuera de alcance. Verificar: cada prop, valor por defecto, clase e identificador citados coinciden con `types.ts`, `Dropdown.css` y los componentes.

## 3. Comprobación de integración

- [x] 3.1 Ejecutar la validación completa contra la demo compilada, como en CI: `pnpm build` y `pnpm --filter demo-tatians-react-ui-lib preview --port 5173 --strictPort`. Verificar: pasan `pnpm test`, `pnpm lint`, `TEST_BUILD`, `pnpm --filter demo-tatians-react-ui-lib typecheck:e2e`, `pnpm test:e2e:changed` (debe incluir `dropdown.feature`) y `pnpm test:e2e:regression`.
- [x] 3.2 Repetir `E2E_DROPDOWN` contra la demo compilada con `E2E_BROWSER=firefox` y con `E2E_BROWSER=webkit` (en PowerShell, `$env:E2E_BROWSER = 'firefox'`), porque las PR solo prueban Chromium. Verificar: las 46 ejecuciones pasan en los dos navegadores.

## Workflow follow-up

- Archivar con `node tools/archive-bdd.mjs add-dropdown --prepare`, revisar `changes/add-dropdown/bdd-evidence.json` y ejecutar `node tools/archive-bdd.mjs add-dropdown`, sin sincronizar.
- Cerrar la historia de origen: marcar Dropdown (FR-016) en `changes/EPIC-002-fundation/epic.md` y decidir qué hacer con `changes/STORY-039-dropdown-menus-contextuales/`. Con el Badge, STORY-037 se canceló y se archivó.
- Publicar el cambio en una versión MINOR.
