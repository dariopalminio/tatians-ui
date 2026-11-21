# Design

## Context

La motivación y el alcance están en `proposal.md` (secciones Why y What Changes). Los requisitos están en `specs/number-input/spec.md`. Este documento solo explica cómo se construye el componente.

Estado actual que condiciona el enfoque:

- **`Input`** (`packages/ui/src/components/Input/`) ya resuelve las variantes `outline`/`filled`/`flushed`/`unstyled` y los tamaños `sm`/`md`/`lg` con clases BEM exportadas en `INPUT_CSS_CLASSES`.
  - Las alturas reales salen de `--ui-input-height-sm/md/lg` en `Input.css`: 32, 40 y 48 px. El JSDoc de `InputSize` dice 36/44/52, pero es documentación desactualizada; manda el CSS.
  - Su slot `rightIcon` no sirve para el stepper: es un `<span>` con `pointer-events: none`, así que no admite botones.
- **`Label`** ya pinta el asterisco de requerido y los estados `isDisabled`/`isInvalid`. **`HelperText`** ya pinta el texto de error con `role="alert"` y `aria-live="polite"`. Ninguno de los dos acepta `data-testid` para elementos internos, y `HelperText` no tiene prop `testId`.
- **Patrón controlado/no controlado**: `Switch` usa `isControlled = prop !== undefined` más un `useState` interno. Los ids salen de `useId()` sin los `:` (`uid.replace(/:/g, "")`), porque esos dos puntos no son válidos en selectores.
- **Peer dependency React `^18.2.0`**: el `ref` se reenvía con `forwardRef` sobre una función con nombre, como en `Input`. `ref` como prop (React 19) no está disponible.
- **Tests** con Vitest + happy-dom + Testing Library + `vitest-axe`. El helper es `axe` de `packages/ui/vitest.setup.ts`. happy-dom no evalúa media queries.
- **E2E** con Cucumber + Playwright en `apps/react-demo/test/e2e/`:
  - un Page Object por página, por ejemplo `LabelPage.ts`;
  - los steps genéricos de elemento viven en `link.steps.ts`;
  - cada feature necesita un tag de dominio y al menos un escenario `@smoke`.

## Goals / Non-Goals

**Goals:**

- Un componente `NumberInput` autocontenido en `packages/ui/src/components/NumberInput/` que reutiliza el sistema visual de `Input` sin duplicar su CSS.
- Toda la lógica numérica (parseo, formato, precisión, *clamp*, paso) en funciones puras con su propio test unitario. La parte de React solo orquesta estado y eventos.
- Estado mínimo: el valor confirmado y un borrador de texto mientras se edita. Nada de efectos para sincronizar estado derivado, ni temporizadores.
- `data-testid` estables en el raíz y en cada parte interactiva, para que los Page Objects no dependan de clases CSS.

**Non-Goals:**

- Ajustar el valor a la rejilla de `step` (el *snapping* que hace React Aria). El paso se suma al valor actual tal cual.
- Teclas Home/End, Shift+Flecha y aceleración del paso.
- Envío nativo de formularios con el valor numérico crudo, por ejemplo un `<input type="hidden">`. Es integración de formularios, fuera de alcance.
- Props `radius`, `leftIcon`/`rightIcon` e `isLoading` de `Input`.
- Corregir el JSDoc de alturas de `InputSize`.

## Decisions

### D1. Componer las clases de `Input` en lugar de envolver el componente `Input`

El contenedor del control lleva las clases de `INPUT_CSS_CLASSES`: `ROOT`, la variante, el tamaño, `RADIUS_MD`, `INVALID` y `DISABLED`. El `<input>` lleva `FIELD`. Además se importa `../Input/Input.css`, y los botones del stepper van dentro del mismo contenedor.

- **Por qué**: la spec exige la misma altura y el mismo estilo que `Input` en cada tamaño y variante. Compartiendo las clases, la igualdad se cumple por construcción y no hay CSS duplicado que pueda divergir. `INPUT_CSS_CLASSES` ya es API pública, así que el acoplamiento es con un contrato exportado.
- **Alternativas descartadas**:
  - *Renderizar `<Input>` y meter el stepper en `rightIcon`*: ese slot no recibe eventos de puntero, y además añadiría un segundo `data-testid` (`generated-ui-input-*`) en un nodo intermedio.
  - *Añadir un slot interactivo a `Input`*: la propuesta deja `Input` sin cambios.
  - *Copiar los estilos en `NumberInput.css`*: duplicación con riesgo de divergencia.

### D2. `<input type="text" inputMode="decimal" role="spinbutton">`

- **Por qué**: `type="number"` trae sus propios spinners y su propio comportamiento con la rueda, que varía entre navegadores. Tampoco permite mostrar texto formateado como "1.50", y devuelve `""` cuando el texto es inválido, lo que impediría distinguir "vacío" de "no numérico". Con `type="text"` el componente controla el texto y la semántica. `inputMode="decimal"` saca el teclado numérico en móvil.
- Se añaden `autoComplete="off"`, `autoCorrect="off"` y `spellCheck={false}`.

### D3. Modelo de valor: `number | null`, con un borrador de texto separado

- El valor confirmado es `number | null`, donde `null` significa campo vacío. Esto cierra el supuesto 7 de la propuesta:
  - borrar todo el texto y desenfocar confirma `null`;
  - se emite `onChange(null)` si antes había un valor;
  - `aria-valuenow` se omite.

  El consumidor que no quiera admitir el vacío lo marca con `isInvalid`, normalmente junto con `isRequired`.
- La firma es `onChange?: (value: number | null) => void`. `value` y `defaultValue` también son `number | null`.
- Mientras se edita existe un borrador `draft: string | null`. Fuera de edición vale `null`, y el texto mostrado se deriva del valor confirmado formateado. Así, un cambio externo de `value` en modo controlado se refleja sin efectos de sincronización.
- Al desenfocar:
  - texto vacío: se confirma `null`;
  - texto no numérico: se descarta y se restaura el texto del último valor válido, sin `onChange`;
  - número válido: se redondea, se le aplica *clamp* y se confirma.

  Solo se emite `onChange` si el valor confirmado difiere del anterior.
- **Alternativa descartada**: `NaN` como vacío, como hace React Aria. Es menos explícito en TypeScript strict y obliga a comprobar `Number.isNaN` en lugar de `=== null`.

### D4. Sin filtrar teclas; se valida al confirmar

El borrador acepta cualquier texto, y la validación ocurre al desenfocar.

- **Por qué**: con filtrado, reemplazar el texto por "abc" tras vaciar el campo dejaría `""`. Eso se confirmaría como `null` y contradiría el escenario *Texto no numérico al desenfocar*. La spec deja el filtrado como opcional.
- Gramática aceptada: `^-?\d+([.,]\d*)?$|^-?[.,]\d+$`, con espacios recortados en los extremos. Se acepta `,` como separador decimal porque el texto mostrado nunca lleva separador de miles, así que no hay ambigüedad. El texto mostrado siempre usa `.`.

### D5. Lógica numérica en `numberInputUtils.ts`, funciones puras

| Función | Responsabilidad |
|---|---|
| `parseNumberText(text)` | `number \| null \| "invalid"` según D3/D4 |
| `clampValue(n, min?, max?)` | *clamp* a los límites definidos |
| `countDecimals(n)` | dígitos decimales significativos, incluida la notación exponencial |
| `roundTo(n, digits)` | redondeo decimal sin artefactos de coma flotante |
| `stepFrom(current, direction, size, {min, max, maxFractionDigits})` | campo vacío: `min ?? 0` al subir y `max ?? 0` al bajar; si no, `current ± size`; en ambos casos redondeado y con *clamp* |
| `formatNumber(n, formatOptions?)` | el texto mostrado |

- **Precisión**: el resultado de un paso se redondea a `max(countDecimals(current), countDecimals(size))`, y luego a `maximumFractionDigits` si está definido. Así 0.2 + 0.1 da 0.3. El valor confirmado se redondea con la misma regla, para que lo que recibe `onChange` coincida con lo mostrado (1.75, no 1.7499999).
- **Formato**:
  - sin `formatOptions`: `String(value)`;
  - con `formatOptions`: `new Intl.NumberFormat("en-US", { useGrouping: false, minimumFractionDigits, maximumFractionDigits })`, memoizado.

  La locale fija y sin agrupación mantiene fuera de alcance la internacionalización de separadores. `formatOptions` se tipa como `Pick<Intl.NumberFormatOptions, "minimumFractionDigits" | "maximumFractionDigits">`.
- **Por qué funciones puras**: los casos límite (vacío, límites, decimales) se prueban de forma exhaustiva sin renderizar.

### D6. Hook `useNumberInput`

Encapsula:

- el estado controlado/no controlado, con el patrón de `Switch`;
- el borrador;
- `increment` y `decrement`, que primero resuelven el borrador: si es un número válido, el paso parte de él; si no, parte del valor confirmado;
- `commit` al desenfocar;
- `canIncrement` y `canDecrement`. `canIncrement` es `false` si `isDisabled`, `isReadOnly` o `value >= max` con `value` distinto de `null`; `canDecrement` es simétrico.

El componente solo traduce eventos del DOM a esas operaciones. Cuando `isDisabled` o `isReadOnly` están activos, todas las operaciones son no-op.

### D7. Teclado

`onKeyDown` del `<input>`:

| Tecla | Efecto |
|---|---|
| `ArrowUp` / `ArrowDown` | `preventDefault()` (evita mover el cursor) y paso de `±step` |
| `PageUp` / `PageDown` | solo si está definida la prop `largeStep`: `preventDefault()` y paso de `±largeStep`; si no, no se toca el evento |

`largeStep` no tiene valor por defecto. Esto cierra el supuesto 5: sin configuración, PageUp/PageDown no hacen nada. El nombre coincide con el de Base UI NumberField. La alternativa `pageStep` se descartó por ser menos habitual.

### D8. Rueda: listener nativo no pasivo, activo solo con foco

React registra `wheel` como pasivo, así que un `onWheel` no puede llamar a `preventDefault()` y la página haría scroll mientras cambia el valor. Por eso se registra `addEventListener("wheel", handler, { passive: false })` sobre el `<input>` en un `useEffect`.

El handler sale sin hacer nada en estos casos:

- el `<input>` no es `document.activeElement`;
- el componente está deshabilitado o es de solo lectura;
- `ctrlKey` está activo (zoom con pellizco).

En el resto de casos llama a `preventDefault()` y aplica `deltaY < 0 ? +step : -step`. Para evitar volver a registrar el listener, el handler lee las operaciones actuales desde una ref.

### D9. Botones del stepper

Cada botón es `<button type="button" tabIndex={-1} aria-controls={inputId}>`. Llevan `aria-label` con los valores por defecto `"Increment"` y `"Decrement"`, sobrescribibles con `incrementAriaLabel` y `decrementAriaLabel`. Los iconos +/− son SVG inline con `aria-hidden="true"` y `focusable="false"`. Se usan `disabled={!canIncrement}` y `disabled={!canDecrement}`.

- **Fuera del orden de tabulación**: es el patrón APG de spinbutton y el de React Aria, porque las flechas del campo ya cubren la función. La spec solo pide que todo se pueda hacer con teclado.
- **Pulsar un botón no roba el foco**: `onMouseDown` llama a `preventDefault()`. El `onClick` resuelve el borrador antes del paso (D6).
- Los textos por defecto van en inglés, como el resto de la familia `Input` (`"Show password"`, `"Loading"`, `aria-label="required"`).
- Orden visual: `[valor … − +]`, ambos al final del control, con un área táctil mínima de 24×24 px (WCAG 2.2, criterio 2.5.8).
- Con `hideStepper` los botones no se renderizan; el teclado y la rueda siguen activos.

### D10. Etiquetado y textos de ayuda reutilizando `Label` y `HelperText`

- `label` se renderiza con `<Label htmlFor={inputId} isRequired isDisabled isInvalid testId={`${rootTestId}-label`}>`. El `testId` explícito evita varios `ui-label` duplicados en una misma página.
- El texto de ayuda es uno solo, con `id={helperId}`:
  - si `isInvalid` y `errorMessage`: `<HelperText isError>{errorMessage}</HelperText>`;
  - si no, si hay `description`: `<HelperText>{description}</HelperText>`.

  `aria-describedby={helperId}` solo se pone cuando existe un texto de ayuda.
- Si `isInvalid` es `true` pero no hay `errorMessage`, se sigue mostrando `description`, porque no hay nada que lo reemplace.
- Sin `label`, el consumidor debe pasar `aria-label` o `aria-labelledby`, que se reenvían al `<input>`. La auditoría axe lo detecta si falta.
- Los ids salen de `useId()` sin `:`, con el formato `number-input-{uid}`, más los sufijos `-label` y `-helper`. La prop `id` reemplaza el id del `<input>`.

### D11. Atributos ARIA y de estado del `<input>`

| Atributo | Valor |
|---|---|
| `role` | `"spinbutton"` |
| `aria-valuemin` / `aria-valuemax` | solo si `min` / `max` están definidos |
| `aria-valuenow` | el valor confirmado, o se omite si es `null` |
| `aria-invalid` | `true` cuando `isInvalid` |
| `aria-required` | `true` cuando `isRequired` |
| `aria-readonly` + `readOnly` | cuando `isReadOnly` |
| `disabled` | cuando `isDisabled` |

- No se usa el atributo nativo `required`, para no activar la validación del navegador; eso es integración de formularios, fuera de alcance.
- Un `value` controlado fuera de rango (por ejemplo, 11 con `max=10`) se muestra tal cual. El componente nunca corrige un valor que le impone el consumidor; marcarlo con `isInvalid` es decisión del consumidor (supuesto 2).

### D12. API pública y BEM

Exportado desde `index.ts` con `"use client"` y desde `packages/ui/src/index.ts`:

- `NumberInput`
- `NumberInputProps`
- `NumberInputSize` (alias de `InputSize`)
- `NumberInputVariant` (alias de `InputVariant`)
- `NumberInputFormatOptions`
- `NUMBER_INPUT_CSS_CLASSES`

Props, todas opcionales:

| Grupo | Props |
|---|---|
| Valor | `value`, `defaultValue`, `onChange` |
| Límites y paso | `min`, `max`, `step` (por defecto 1), `largeStep` |
| Formato | `formatOptions` |
| Textos | `label`, `description`, `errorMessage` |
| Estados | `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired` |
| Apariencia | `size` (por defecto `md`), `variant` (por defecto `outline`), `hideStepper` |
| Botones | `incrementAriaLabel`, `decrementAriaLabel` |
| DOM y testing | `id`, `name`, `placeholder`, `className`, `aria-label`, `aria-labelledby`, `testId` |

`ref` apunta al `<input>`.

Clases propias:

- raíz: `ui-number-input`, con los modificadores `--{size}`, `--{variant}`, `--disabled`, `--readonly` e `--invalid`;
- elementos: `__control` (junto a las clases de `Input`), `__field`, `__stepper`, y `__button` con los modificadores `--increment` / `--decrement`.

El CSS solo usa tokens semánticos `--ui-*` que ya usa `Input.css`, sin tokens nuevos. Incluye `font-variant-numeric: tabular-nums` en el campo y un bloque `@media (prefers-reduced-motion: reduce)` que anula `transition` y `animation` en todos los elementos del componente.

### D13. `data-testid`

| Elemento | `data-testid` |
|---|---|
| Raíz | `testId ?? \`ui-number-input-${variant}\`` (la spec) |
| Campo | `{raíz}-input` |
| Botón de incremento | `{raíz}-increment` |
| Botón de decremento | `{raíz}-decrement` |
| Etiqueta | `{raíz}-label` (D10) |

Los ids derivados se forman a partir del id del raíz ya resuelto. Así un consumidor con `testId="cart-quantity"` obtiene `cart-quantity-increment`, que cumple el formato `{scope}-{element}-{action}`.

El texto de ayuda no lleva `testId`, porque `HelperText` no lo acepta. Los Page Objects lo localizan por el `aria-describedby` del campo.

### D14. Props inválidas

Siguiendo el patrón de `Spinner`, con `console.warn` solo cuando `process.env.NODE_ENV !== "production"`:

| Caso | Comportamiento |
|---|---|
| `step` ≤ 0 o no finito | se usa 1 |
| `largeStep` ≤ 0 o no finito | se ignora |
| `min > max` | se avisa, y el *clamp* da prioridad a `max` |
| `minimumFractionDigits > maximumFractionDigits` | se usa `maximumFractionDigits = minimumFractionDigits`, para evitar el `RangeError` de `Intl` |

### D15. Estrategia de verificación

| Nivel | Qué cubre |
|---|---|
| Unit (`numberInputUtils.test.ts`) | cada función de D5, incluidos los casos límite |
| Componente (`NumberInput.test.tsx`) | un bloque `describe` por requisito de la spec, con un test por escenario, usando `userEvent`, `fireEvent.wheel` y `axe` en los cinco estados que pide la spec |
| E2E (`number-input.feature`) | flujos de navegador que happy-dom no puede verificar |

En E2E, con tag de dominio `@number-input`:

- `@smoke`: AC-1, incrementar y decrementar.
- `@sanity`: AC-2, *clamp* al teclear 15, "+" deshabilitado y `errorMessage` visible en el ejemplo controlado.
- `@regression`:
  - teclado y rueda reales;
  - altura igual a la de un `Input` del mismo tamaño, comparando sus *bounding boxes*;
  - `prefers-reduced-motion` emulado con `page.emulateMedia`, comprobando `transition-duration: 0s`.

La "respuesta inmediata" se comprueba con aserciones síncronas tras cada interacción, sin temporizadores falsos ni `waitFor`.

## Risks / Trade-offs

- [Acoplamiento a las clases internas de `Input`] Un cambio en `Input.css` (por ejemplo en el padding) afecta también a `NumberInput`. → Es el comportamiento buscado: la spec pide paridad visual. Los tests de componente comprueban que el control lleva las clases de `INPUT_CSS_CLASSES`, y el E2E compara alturas.
- [El listener nativo de rueda queda fuera del sistema de eventos de React] → Se registra y elimina en un único `useEffect` ligado al nodo del `<input>`, y el handler lee el estado actual desde una ref. Un test de componente comprueba que sin foco la rueda no hace nada.
- [Botones fuera del orden de Tab] Un usuario de teclado no puede enfocarlos. → Es intencionado (APG): Flecha Arriba/Abajo dan la misma función desde el campo, y los botones tienen nombre accesible y `aria-controls` para lectores de pantalla.
- [El *clamp* al desenfocar puede sorprender] Teclear 15 y ver 10. → El *clamp* es inmediato y visible al salir del campo. El consumidor puede reforzarlo con `isInvalid` y `errorMessage` (lo hace el ejemplo del demo).
- [El campo vacío confirma `null`] Un consumidor que espera siempre un `number` tiene que contemplar `null`. → El tipo de `onChange` lo hace explícito en TypeScript strict, y el JSDoc lo documenta con un ejemplo de carrito que trata `null` como inválido.
- [Locale fija `en-US` en el formato] Los usuarios hispanohablantes ven "1.50" y no "1,50". → La internacionalización de separadores está fuera de alcance. Al teclear se acepta `,` como decimal (D4) para no penalizar la escritura.

## Migration Plan

Cambio aditivo, sin migración: solo hay un componente y exportaciones nuevas. Para revertirlo basta con deshacer el commit o PR; ningún componente existente cambia de comportamiento.
