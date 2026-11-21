# Tasks

## 1. Estructura y tipos públicos

- [x] 1.1 Crear `packages/ui/src/components/NumberInput/types.ts` con `NumberInputProps` (JSDoc en cada prop, firmas `number | null` de D3), los alias `NumberInputSize` / `NumberInputVariant`, `NumberInputFormatOptions` y `NUMBER_INPUT_CSS_CLASSES` (D12). Se verifica con `cd packages/ui && pnpm type-check`, sin errores.
- [x] 1.2 Crear `packages/ui/src/components/NumberInput/index.ts` con la directiva `"use client"` y la re-exportación de tipos y constantes, siguiendo el patrón de `components/Switch/index.ts`. Se verifica con `pnpm type-check`, sin errores.

## 2. Lógica numérica pura

- [x] 2.1 Implementar `numberInputUtils.ts`:
  - `parseNumberText`, con la gramática de D4: acepta `.` y `,` y devuelve `null` para vacío y `"invalid"` para texto no numérico;
  - `clampValue`;
  - `countDecimals`, que también cubre la notación exponencial;
  - `roundTo`.

  Se verifica con `numberInputUtils.test.ts`, que cubre vacío, espacios, signo negativo, `"1,5"`, `"abc"`, `"1.2.3"`, límites ausentes y `min > max`.
- [x] 2.2 Implementar `stepFrom`, con paso desde vacío (`min ?? 0` / `max ?? 0`), precisión `max(decimales)`, redondeo a `maximumFractionDigits` y *clamp*. Se verifica con tests unitarios que reproducen 0.2 + 0.1 = 0.3, 1.5 + 0.25 = 1.75, 9 + 5 con `max=10` = 10 y 2 − 5 con `min=1` = 1.
- [x] 2.3 Implementar `formatNumber` (D5): `String()` sin opciones e `Intl.NumberFormat("en-US", { useGrouping: false, … })` con opciones, más la corrección de `minimumFractionDigits > maximumFractionDigits` (D14). Se verifica con tests unitarios: 1.5 con 2/2 da `"1.50"`, 0.3 con max 1 da `"0.3"`, y opciones invertidas no lanzan `RangeError`.

## 3. Hook de estado `useNumberInput`

- [x] 3.1 Implementar `useNumberInput.ts` con el estado controlado/no controlado (patrón de `Switch`) y el borrador `draft` (D3). Se verifica con `useNumberInput.test.ts` (`renderHook`):
  - en modo controlado, el valor siempre refleja el prop y se emite `onChange` sin cambiar el valor;
  - en modo no controlado, arranca en `defaultValue` o en `null`.
- [x] 3.2 Implementar `increment`/`decrement`, que resuelven el borrador antes del paso (D6), y `commit` al desenfocar (vacío confirma `null`; inválido restaura; válido redondea y aplica *clamp*; `onChange` solo si cambia). Se verifica con tests del hook, entre ellos:
  - `value=10`, `max=10` y teclear 15 no emite `onChange`;
  - teclear 0 con `min=1` emite 1;
  - `"abc"` restaura sin emitir;
  - borrar todo emite `null`.
- [x] 3.3 Implementar `canIncrement`/`canDecrement` (D6), la validación de props inválidas con `console.warn` en desarrollo (D14) y los no-op con `isDisabled` / `isReadOnly`. Se verifica con tests del hook:
  - en el límite, el flag correspondiente es `false`;
  - con `step=0` se usa 1 y se avisa;
  - con `isReadOnly`, las operaciones no emiten `onChange`.

## 4. Render, estilos y accesibilidad estática

- [x] 4.1 Implementar `NumberInput.tsx` (`forwardRef` sobre una función con nombre) con el raíz, el `Label` opcional, el contenedor con las clases de `INPUT_CSS_CLASSES` (D1), el `<input type="text" inputMode="decimal">` (D2), el stepper con SVG inline (D9) y el `HelperText` único (D10). Se verifica con tests de componente:
  - el control lleva `ui-input`, `ui-input--{variant}` y `ui-input--{size}`;
  - `ref` apunta al `<input>`;
  - con `hideStepper` no hay botones.
- [x] 4.2 Aplicar los atributos ARIA y de estado de D11 y los ids de D10. Se verifica con tests de los requisitos *Semántica de spinbutton*, *Etiqueta y descripción*, *Mensaje de error en estado inválido*, *Asociación accesible de los textos de ayuda*, *Estado requerido* y *Nombre accesible de los botones del stepper*, uno por escenario de la spec.
- [x] 4.3 Aplicar los `data-testid` de D13. Se verifica con tests del requisito *Identificadores de testing*: `ui-number-input-outline` por defecto, `ui-number-input-filled` con esa variante, y un `testId` personalizado se propaga a `-input`, `-increment`, `-decrement` y `-label`.
- [x] 4.4 Crear `NumberInput.css` con las clases BEM propias de D12, solo tokens semánticos `--ui-*`, `tabular-nums`, un área táctil mínima de 24×24 px en los botones y el bloque `@media (prefers-reduced-motion: reduce)`. Importarlo junto con `../Input/Input.css` en el componente. Se verifica con `pnpm build`: `dist/styles.css` debe contener `.ui-number-input` y el bloque de movimiento reducido. Además, `grep` no debe encontrar `--ui-palette-` en `NumberInput.css`.
- [x] 4.5 Añadir la auditoría axe de los estados por defecto, deshabilitado, solo lectura, requerido e inválido con `errorMessage`. Se verifica con los tests del requisito *Auditoría de accesibilidad sin violaciones*, con `toHaveNoViolations` en los cinco estados.

## 5. Interacción

- [x] 5.1 Conectar los botones del stepper: `onClick` llama a `increment`/`decrement`, `onMouseDown` llama a `preventDefault`, `disabled` sale de `can*`, `tabIndex={-1}` y `aria-controls` (D9). Se verifica con tests de los requisitos *Incremento y decremento con el stepper* (incluido AC-1: 1 → 3 → 2 con `onChange`), *Paso desde un campo vacío*, *Clamp de los pasos a los límites* y *Deshabilitar el stepper en los límites*.
- [x] 5.2 Conectar el teclado de D7: flechas con `step` y PageUp/PageDown solo con `largeStep`. Se verifica con tests de los requisitos *Paso con las flechas del teclado*, *Paso mayor con PageUp y PageDown* y *Ocultar el stepper* (la flecha sigue funcionando sin botones).
- [x] 5.3 Conectar la rueda con el listener nativo no pasivo y la guarda de foco, de deshabilitado/solo lectura y de `ctrlKey` (D8). Se verifica con tests del requisito *Paso con la rueda del mouse* (`fireEvent.wheel` con y sin foco) y con un test de que el listener se elimina al desmontar.
- [x] 5.4 Conectar `onChange` del `<input>` al borrador y `onBlur` a `commit`. Se verifica con tests de los requisitos *Confirmación y clamp del valor tecleado* (incluido AC-2: teclear 15 con `max=10` da 10, con "+" deshabilitado y `errorMessage` visible si `isInvalid`), *Descarte de entrada no numérica* y *Formato decimal*.
- [x] 5.5 Comprobar el comportamiento de estado e inmediatez. Se verifica con tests de los requisitos *Modo controlado*, *Modo no controlado*, *Estado deshabilitado* (Tab no enfoca), *Estado de solo lectura*, *Navegación por teclado* (`userEvent.tab()`) y *Respuesta inmediata*, este último con aserciones síncronas tras cada clic y sin `waitFor`. `cd packages/ui && pnpm vitest run src/components/NumberInput` debe pasar en verde.

## 6. API pública, documentación y Storybook

- [x] 6.1 Exportar `NumberInput`, sus tipos y `NUMBER_INPUT_CSS_CLASSES` desde `packages/ui/src/index.ts`. Se verifica con `pnpm build`: `dist/index.d.ts` debe declarar `NumberInput` y `NumberInputProps`.
- [x] 6.2 Escribir el JSDoc público del componente con ejemplos de carrito (controlado, con `null` tratado como inválido) y de decimales con `formatOptions`. Se verifica revisando que `dist/index.d.ts` conserva los bloques JSDoc y con `pnpm lint` sin errores.
- [x] 6.3 Crear `NumberInput.stories.tsx` (`title: "Components/NumberInput"`) con historias para: por defecto, cantidad de carrito controlada, decimales, `largeStep`, tamaños, variantes, estados y `hideStepper`. Se verifica con `cd apps/storybook && pnpm dev`: las historias aparecen y se pueden manejar con teclado y ratón.
- [x] 6.4 Añadir la entrada de `NumberInput` en `CHANGELOG.md`, bajo `[Unreleased]` → `### Added`, con el formato de las entradas existentes (props, clases BEM, accesibilidad, ruta del demo y lo que queda fuera de alcance). Se verifica revisando que la entrada lista todas las props de D12.

## 7. Demo app

- [x] 7.1 Crear `apps/react-demo/src/components/NumberInputDemo.tsx` con secciones equivalentes a las historias. Cada ejemplo lleva un `testId` estable, y el ejemplo controlado de carrito marca `isInvalid` con `errorMessage="Cantidad máxima: 10"` al llegar a `max`. Se verifica con `pnpm lint` sin errores.
- [x] 7.2 Crear `apps/react-demo/src/pages/NumberInputPage.tsx` (encabezado `h1` "NumberInput"), añadir `<Route path="number-input" …>` en `App.tsx` y la entrada `number-input` en el grupo "Data Entries" de `DemoSidebar.tsx`. Se verifica con `pnpm dev` y la página `http://localhost:5173/number-input` renderizada y accesible desde la barra lateral.
- [x] 7.3 Añadir en la página un `Input` de referencia por tamaño junto a un `NumberInput` del mismo tamaño, cada uno con su `testId`, para la comparación de alturas en E2E. Se verifica visualmente en `/number-input`: las alturas coinciden.

## 8. E2E

- [x] 8.1 Crear el Page Object `apps/react-demo/test/e2e/pages/NumberInputPage.ts` con `goto()`, localizadores por `testId` (campo, botones, etiqueta), el texto de ayuda localizado por `aria-describedby`, acciones (pulsar, teclear y desenfocar, tecla, rueda) y lecturas de altura y de `transition-duration`. Sin `expect()`. Se verifica con `cd apps/react-demo && pnpm lint:e2e && pnpm typecheck:e2e`, sin errores.
- [x] 8.2 Crear `features/components/number-input.feature` (tag `@number-input`) con un escenario `@smoke` para AC-1, uno `@sanity` para AC-2 y varios `@regression` para teclado, rueda, alturas iguales a las de `Input` y `prefers-reduced-motion` emulado. Los escenarios deben ser declarativos y reutilizar los steps genéricos de `link.steps.ts`. Se verifica con `cucumber-js --dry-run`: ningún step queda indefinido ni ambiguo.
- [x] 8.3 Crear `step_definitions/components/number-input.steps.ts`, que delega en el Page Object (sin `this.page` en `Given`/`When` y sin funciones flecha). Se verifica con `pnpm lint:e2e` y con `cd apps/react-demo && pnpm test:e2e:single test/e2e/features/components/number-input.feature` en verde, con el demo servido en `:5173`.

## 9. Verificación integral

- [x] 9.1 Ejecutar desde la raíz `pnpm lint`, `pnpm test` y `pnpm build`, y comprobar que los tres pasan sin errores ni regresiones en otros componentes.
- [x] 9.2 Ejecutar `pnpm test:e2e:smoke` con el demo servido y comprobar que la suite smoke completa sigue en verde con el escenario nuevo incluido.
- [x] 9.3 Ejecutar `specagile validate "add-number-input" --strict` y comprobar que el cambio sigue siendo válido.

## Workflow follow-up

- Archivar el cambio con `sa-archive` cuando se cumplan los requisitos de revisión del proyecto, y verificar que `specs/number-input/spec.md` queda creado en los specs principales.
