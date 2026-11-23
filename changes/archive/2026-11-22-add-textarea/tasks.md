# Tasks

## 1. Tipos y cálculo del auto-resize

- [x] 1.1 Crear `packages/ui/src/components/Textarea/types.ts` con `TextareaSize`, `TextareaProps` (extiende `TextareaHTMLAttributes` omitiendo `rows`/`cols`/`disabled`/`readOnly`/`required`, JSDoc en cada prop con sus defaults; `isRequired` documenta que usa `aria-required` y no `required` nativo) y `TEXTAREA_CSS_CLASSES` (raíz, `__control`, tamaños, `--disabled`, `--readonly`, `--invalid`, `--autosize`); verificar con `pnpm --filter @tatians-react-ui-lib/ui exec tsc --noEmit` sin errores.
- [x] 1.2 Crear `textareaUtils.ts` con `computeTextareaHeight({ scrollHeight, lineHeight, paddingBlock, borderBlock, minRows, maxRows })` → `{ height, overflowY }` y `normalizeRows(minRows, maxRows)` (minRows < 1 → 1, maxRows < minRows → minRows); verificar con `textareaUtils.test.ts` cubriendo: contenido menor que `minRows` (alto mínimo, `hidden`), contenido entre límites, contenido mayor que `maxRows` (tope, `auto`), sin `maxRows` (sin tope) y normalización de valores inválidos.

## 2. Hook `useAutoResize`

- [x] 2.1 Crear `useAutoResize.ts` (layout effect isomórfico) que mide `scrollHeight` y `getComputedStyle` (line-height con fallback `fontSize × 1.5`, padding y border verticales), aplica `computeTextareaHeight` y escribe `style.height`/`style.overflowY`; recalcula al montar, al cambiar `value`/`minRows`/`maxRows`/`enabled`, en cada evento `input` y al cambiar el ancho vía `ResizeObserver` (solo si existe y si el ancho cambió); con `enabled=false` limpia los estilos inline y no escucha eventos. Verificar con `useAutoResize.test.ts` (scrollHeight y getComputedStyle simulados): crece, se detiene en `maxRows` con `overflowY=auto`, decrece al borrar, respeta un valor inicial largo y no toca estilos con `enabled=false`.

## 3. Componente `Textarea`

- [x] 3.1 Implementar `Textarea.tsx` con `forwardRef` según design §1–§4: raíz `div` con `data-testid={testId ?? "ui-textarea"}`, `Label` (`{root}-label`) asociado por `htmlFor`, `<textarea rows={minRows}>` con `data-testid={root}-input`, ids de `useId()` sin `:` (el `id` del consumidor prevalece), `HelperText` con `errorMessage` solo si `isInvalid`, `aria-describedby` al texto visible, `disabled`/`readOnly` nativos, `aria-invalid`/`aria-required` solo cuando son `true`, ref fusionada con la del hook, normalización con `console.warn` fuera de producción; verificar en `Textarea.test.tsx`: escritura multilínea, placeholder, modo controlado (incluido el consumidor que ignora `onChange`), modo no controlado, nombre accesible desde la etiqueta y foco al pulsarla.
- [x] 3.2 Cubrir en `Textarea.test.tsx` los requisitos de ayuda/error y estados: description visible; error sustituye a description con `isInvalid`; error oculto con `isInvalid=false`; `aria-describedby` hacia description, hacia error y ausente sin texto; `aria-invalid`/`aria-required` (presentes y ausentes por defecto); indicador de obligatorio en la etiqueta; disabled y readOnly no emiten `onChange` ni cambian el valor; readOnly es enfocable con Tab y disabled no; Enter dentro de un `<form>` no dispara `submit`; testId por defecto `ui-textarea` y personalizado. Verificar con `cd packages/ui && pnpm vitest run src/components/Textarea`.
- [x] 3.3 Añadir a `Textarea.test.tsx` la integración con el auto-resize (scrollHeight simulado): `minRows` por defecto 3 refleja `rows=3`, `minRows=5` refleja `rows=5`, `disableAutosize` deja el alto inline sin tocar con contenido largo; y auditoría axe sin violaciones en los estados default, disabled, readonly, required e invalid con `errorMessage`. Verificar con el mismo comando de vitest.

## 4. Estilos

- [x] 4.1 Crear `Textarea.css` según design §6 (solo tokens `--ui-*`, BEM): control con borde/fondo/texto/radio/line-height por token, tamaños `sm`/`md`/`lg`, foco con `--ui-border-focus`, inválido con `--ui-border-danger` + `box-shadow` inset de 1 px, disabled, readonly, `resize: none` con auto-resize y `vertical` sin él, `prefers-reduced-motion` y `prefers-contrast: high`; importarlo desde `Textarea.tsx`. Verificar que `rg -n "#[0-9a-fA-F]{3,8}\b|rgb\(|hsl\(" packages/ui/src/components/Textarea/Textarea.css` no devuelve nada y añadir a `Textarea.test.tsx` un caso que compruebe las clases de tamaño (`md` por defecto, `lg`) y de estado en la raíz.

## 5. API pública y Storybook

- [x] 5.1 Crear `components/Textarea/index.ts` con `"use client"` que reexporta `Textarea`, `TEXTAREA_CSS_CLASSES`, `TextareaProps` y `TextareaSize`, y añadirlos a `packages/ui/src/index.ts` junto a `NumberInput`; verificar con `pnpm --filter @tatians-react-ui-lib/ui build` que `dist/index.js`, `dist/index.cjs` y `dist/index.d.ts` exportan `Textarea` (`rg -n "Textarea" packages/ui/dist/index.d.ts`) y que `dist/styles.css` contiene `.ui-textarea`.
- [x] 5.2 Crear `Textarea.stories.tsx` con stories Default, WithDescription, Sizes (sm/md/lg), Disabled, ReadOnly, Required, Invalid con `errorMessage`, AutoResize (`minRows`/`maxRows`) y DisableAutosize, con JSDoc/`argTypes` documentando las props; verificar que `cd apps/storybook && pnpm build` compila sin errores y las stories aparecen bajo `Components/Textarea`.

## 6. App demo

- [x] 6.1 Crear `apps/react-demo/src/components/TextareaDemo.tsx` con ejemplos de testId estable: default controlado con label + description y un indicador del último valor emitido (`textarea-comment`, `textarea-comment-last-change`), disabled (`textarea-notes-disabled`), readonly (`textarea-notes-readonly`), requerido e inválido con `errorMessage` que se corrige al escribir (`textarea-message`), tamaños, y auto-resize con `minRows=3`/`maxRows=6` (`textarea-autosize`); crear `apps/react-demo/src/pages/TextareaPage.tsx` con `h1` "Textarea" e introducción, siguiendo `NumberInputPage.tsx`.
- [x] 6.2 Registrar `<Route path="textarea" element={<TextareaPage />} />` en `apps/react-demo/src/App.tsx` y la entrada `{ key: 'textarea', href: '/textarea', label: 'Textarea', … }` con un icono existente en `apps/react-demo/src/layout/DemoSidebar.tsx`; verificar con `pnpm dev` que `/textarea` muestra los ejemplos y que la sidebar navega a la página, y que `cd apps/react-demo && pnpm exec tsc --noEmit` no da errores.

## 7. E2E

- [x] 7.1 Crear el Page Object `apps/react-demo/test/e2e/pages/TextareaPage.ts` (locators `root`, `field` = `{testId}-input`, `label`, `lastChange`; acciones `goto`, `typeLines`, `tryToType`; lecturas de valor, atributos y alto en líneas) sin `this.page` en los steps; verificar con `cd apps/react-demo && pnpm typecheck:e2e`.
- [x] 7.2 Crear `features/components/textarea.feature` (`@textarea`) con los escenarios de la historia: controlado multilínea con label y ayuda vinculada (`@smoke`), inválido + requerido con error vinculado y description oculta, Scenario Outline disabled/readonly que no acepta cambios y expone el atributo, y crecimiento del alto hasta `maxRows` con desplazamiento; crear `step_definitions/components/textarea.steps.ts` reutilizando los steps genéricos existentes (atributo de elemento, navegación por sidebar). Verificar con `cd apps/react-demo && pnpm lint:e2e && pnpm typecheck:e2e` y, con la demo en marcha, `pnpm test:e2e -- --tags "@textarea"` en verde.

## 8. Verificación integral

- [x] 8.1 Ejecutar desde la raíz `pnpm lint`, `pnpm test` y `pnpm build` y confirmar que todo pasa sin regresiones en otros componentes.
- [x] 8.2 Comprobar manualmente en la demo, en tema claro y oscuro, que los colores del Textarea cambian con el tema, que el foco es visible al navegar con Tab y que con `prefers-reduced-motion: reduce` (emulado en DevTools) el cambio de alto y de estado no se anima.

## Workflow follow-up

- Actualizar el estado de STORY-034 en `docs/specs/03-stories/STORY-034-textarea-texto-multilinea/` y reconciliar su `design.md` (menciona `SidebarDemo.tsx` y otros tokens) con este diseño.
- Archivar el cambio con `sa-archive` una vez revisado, para crear `specs/textarea/spec.md`.
