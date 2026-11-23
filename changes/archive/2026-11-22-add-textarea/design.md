# Design

## Context

Motivación y alcance: ver `proposal.md`. Requisitos: ver `specs/textarea/spec.md`.

Estado actual relevante:

- `NumberInput` (`packages/ui/src/components/NumberInput/`) es el precedente más cercano de campo compuesto: raíz `div` en columna, `Label` + control + `HelperText`, ids derivados de `useId()` sin `:`, `errorMessage` mostrado solo con `isInvalid`, `aria-describedby` apuntando al texto de ayuda visible y `data-testid` derivados de la raíz (`{testId}-input`, `{testId}-label`). Los Page Objects E2E ya dependen de esa convención.
- `Label` y `HelperText` viven en `components/Input/` y se reutilizan tal cual. `HelperText` con `isError` emite `role="alert"` + `aria-live="polite"`.
- Las clases `.ui-input--*` de `Input.css` fijan `height` por tamaño (`--ui-input-height-*`) e `inline-flex`; no sirven para un control multilínea de alto variable.
- El estado inválido de `Input` solo cambia el color del borde (`--ui-border-danger`), lo que no satisface el requisito "Estado inválido" de no depender solo del color.
- Tokens disponibles: `--ui-border-default`, `--ui-border-focus`, `--ui-border-danger`, `--ui-status-error`, `--ui-bg-surface-raised`, `--ui-bg-muted`, `--ui-fg-default`, `--ui-fg-muted`, `--ui-radius-md`, `--ui-space-xs`, `--ui-font-size-{sm,md,lg}`, `--ui-line-height-normal`. No existe `--ui-color-danger`.
- Los tests unitarios corren en happy-dom, que no hace layout: `scrollHeight`, `clientHeight` y el `line-height` computado no reflejan contenido real.

## Goals / Non-Goals

**Goals:**
- Un `Textarea` autocontenido (CSS propio) que comparta lenguaje visual con `Input` (borde, foco, radio, fondo) sin heredar su alto fijo.
- Auto-resize determinista y testeable sin layout real: la aritmética del alto separada del acceso al DOM.
- Mismas convenciones de ids, testIds y ayuda/error que `NumberInput`, para que consumidores y Page Objects no aprendan un patrón nuevo.

**Non-Goals:**
- Refactorizar `Input`/`Label`/`HelperText` o extraer un "FormField" genérico. Se reutilizan sin cambios.
- Animar el cambio de alto (ni siquiera sin `prefers-reduced-motion`).
- Validación nativa del navegador (atributo `required`, `:invalid`).

## Decisions

### 1. Componente autocontenido con `forwardRef`, reutilizando `Label` y `HelperText`
`Textarea` es una función envuelta en `forwardRef<HTMLTextAreaElement, TextareaProps>` (como `Input` y `NumberInput`; no `React.FC`). Estructura:

```
div.ui-textarea[.ui-textarea--{size}][.--disabled][.--readonly][.--invalid]  data-testid={root}
├── Label htmlFor={controlId} isRequired isDisabled isInvalid       testId={root}-label   (si label)
├── textarea.ui-textarea__control id={controlId} rows={minRows} …   data-testid={root}-input
└── HelperText id={helperId} isError={showError}                    (si hay texto visible)
```

- `showError = isInvalid && Boolean(errorMessage)`; `helperText = showError ? errorMessage : description`; `aria-describedby={helperText ? helperId : undefined}`. Idéntico a `NumberInput`.
- Ids: `useId().replace(/:/g, "")` → `textarea-{uid}`; `id` del consumidor tiene prioridad para el control.
- testId raíz: `testId ?? "ui-textarea"`. Partes: `{root}-input`, `{root}-label`.
- *Alternativa descartada*: reutilizar las clases `.ui-input` en el control (como hace `NumberInput`). Arrastra `height` fija, `align-items: center` y `padding` horizontal-only; anularlos costaría más que un CSS propio y acoplaría `Textarea` a cambios futuros de `Input.css`.

### 2. API de props: interfaz explícita + pass-through nativo
```ts
export type TextareaSize = "sm" | "md" | "lg";

export interface TextareaProps
  extends Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    "rows" | "cols" | "disabled" | "readOnly" | "required"
  > {
  label?: ReactNode;
  description?: ReactNode;
  errorMessage?: ReactNode;
  size?: TextareaSize;          // "md"
  minRows?: number;             // 3
  maxRows?: number;             // sin límite
  disableAutosize?: boolean;    // false
  isRequired?: boolean;         // false
  isDisabled?: boolean;         // false
  isReadOnly?: boolean;         // false
  isInvalid?: boolean;          // false
  testId?: string;
}
```
- `value`, `defaultValue`, `onChange`, `placeholder`, `name`, `maxLength`, `onBlur`, `aria-label`… llegan por el pass-through al `<textarea>`; `className` se aplica a la raíz.
- Se omiten `disabled`/`readOnly`/`required` nativos para que haya una sola fuente de verdad (`is*`), y `rows`/`cols` porque los gobierna `minRows`.
- `label`/`description`/`errorMessage` como `ReactNode` (no `string`) para permitir enlaces o énfasis; coherente con `Label`/`HelperText`, que ya aceptan `ReactNode`.
- `size`, `minRows` y `maxRows` inválidos (tamaño desconocido, `minRows < 1`, `maxRows < minRows`) se normalizan (`"md"`, `1`, `maxRows = minRows`) con `console.warn` fuera de producción, como hace `NumberInput` con `size`/`variant`.

### 3. Controlado / no controlado delegado al `<textarea>` nativo
`value` y `defaultValue` se pasan directos al elemento; React ya implementa ambos modos. No hay hook de estado propio. *Alternativa descartada*: un `useControllableState` interno; duplica lo que React hace y obliga a reemitir eventos sintéticos.

### 4. Semántica de estados
| Prop | Control | Raíz |
|---|---|---|
| `isDisabled` | `disabled` nativo | `ui-textarea--disabled` |
| `isReadOnly` | `readOnly` nativo (rol implícito ya expone `aria-readonly`) | `ui-textarea--readonly` |
| `isInvalid` | `aria-invalid="true"` (omitido si `false`) | `ui-textarea--invalid` |
| `isRequired` | `aria-required="true"` (omitido si `false`) | — (el asterisco lo pinta `Label`) |

- **`aria-required` en lugar de `required` nativo**: el `required` nativo dispara la burbuja de validación del navegador en el submit y compite con la validación del consumidor (`isInvalid` + `errorMessage`). Mismo criterio que `NumberInput`.
- Enter dentro de un `<textarea>` nunca envía el formulario de forma nativa: no hace falta manejar `onKeyDown`.

### 5. Auto-resize: `rows` nativo + hook `useAutoResize` + función pura de cálculo
- **Alto base sin JS**: `rows={minRows}` en el `<textarea>`. Garantiza el alto mínimo en SSR, antes de hidratar y con `disableAutosize`.
- **Cálculo puro** (`textareaUtils.ts`): `computeTextareaHeight({ scrollHeight, lineHeight, paddingBlock, borderBlock, minRows, maxRows }) → { height, overflowY }`. `min = minRows·lineHeight + padding + border`; `max = maxRows·lineHeight + padding + border` (o `Infinity`); `height = clamp(scrollHeight + border, min, max)`; `overflowY = contentHeight > max ? "auto" : "hidden"`. Testeable con números, sin DOM.
- **Hook `useAutoResize(ref, { minRows, maxRows, enabled, value })`**: en `useIsomorphicLayoutEffect` (layout effect en cliente, no-op en servidor) pone `style.height = "auto"`, lee `scrollHeight` y `getComputedStyle` (line-height, padding, border), aplica `computeTextareaHeight` y escribe `style.height` / `style.overflowY`. Se ejecuta:
  - al montar y cuando cambian `value`, `minRows`, `maxRows` o `enabled` (cubre el valor inicial largo y el modo controlado);
  - en cada evento `input` del control (cubre el modo no controlado);
  - cuando cambia el ancho del control vía `ResizeObserver` (el texto re-envuelve), solo si `ResizeObserver` existe.
- **Line-height `normal`**: si el computado no es numérico, se usa `fontSize × 1.5` (coincide con `--ui-line-height-normal`, que el CSS fija explícitamente en el control, por lo que el fallback solo actúa ante overrides del consumidor).
- **`disableAutosize`**: el hook no hace nada y limpia `style.height`/`overflowY` si se desactiva en caliente; el alto queda en `rows={minRows}` y el contenido excedente se desplaza (`overflow-y: auto`).
- **Sin animación de alto**: el alto cambia de inmediato siempre, así que `prefers-reduced-motion` se cumple por construcción; además, el CSS desactiva las transiciones de borde/sombra bajo `prefers-reduced-motion: reduce`.
- *Alternativa descartada*: CSS `field-sizing: content` con `min-height`/`max-height` en unidades `lh`. Es la solución ideal a futuro, pero su soporte no es uniforme en los navegadores objetivo; queda como mejora progresiva posible sin cambiar la API.
- *Alternativa descartada*: `useEffect` en lugar de layout effect; produce un salto visible del alto tras el primer paint con valores iniciales largos.

### 6. CSS: BEM, tokens semánticos, estado inválido no solo cromático
- Raíz `.ui-textarea`: `flex` en columna, `width: 100%`.
- Control `.ui-textarea__control`: `display: block; width: 100%; box-sizing: border-box; border: 1px solid var(--ui-border-default); border-radius: var(--ui-radius-md); background: var(--ui-bg-surface-raised); color: var(--ui-fg-default); line-height: var(--ui-line-height-normal); font: inherit`. Placeholder en `--ui-fg-muted`.
- Tamaños (modificador en la raíz): `sm` → `--ui-font-size-sm` y padding `2×/2×` `--ui-space-xs`; `md` → `--ui-font-size-md`, `2×/3×`; `lg` → `--ui-font-size-lg`, `3×/4×`. Mismos rellenos horizontales que `Input`.
- Foco: `:focus-visible` (y `:focus` para ratón, como `Input`) con borde `--ui-border-focus` + halo `color-mix(… --ui-border-focus 10%)`; `outline: 2px solid transparent` para modo de alto contraste.
- **Inválido**: borde `--ui-border-danger` **más** `box-shadow: inset 0 0 0 1px var(--ui-border-danger)` (borde visual de 2 px sin desplazar el layout). El cambio de grosor + el mensaje de error textual cubren "no depender solo del color" (WCAG 1.4.1). Combinado con foco, se suman halo y borde doble.
- Deshabilitado: `opacity: 0.5; cursor: not-allowed` (igual que `Input`). Solo lectura: fondo `--ui-bg-muted`, `cursor: default`, sin halo de hover.
- `resize: none` con auto-resize (el ajuste manual pelearía con el cálculo); `resize: vertical` con `disableAutosize`.
- `@media (prefers-reduced-motion: reduce)`: `transition: none`. `@media (prefers-contrast: high)`: borde 2 px, como `Input`.
- El texto del error usa `--ui-status-error` vía `HelperText` (sin cambios).

### 7. Exportación y empaquetado
`components/Textarea/index.ts` con `"use client"` reexporta `Textarea`, `TEXTAREA_CSS_CLASSES` y los tipos `TextareaProps`, `TextareaSize`. `packages/ui/src/index.ts` los añade junto a `NumberInput`. tsup ya genera ESM + CJS + d.ts; el CSS se importa desde el componente como en el resto de la librería, de modo que entra en `dist/styles.css`.

### 8. Pruebas
- **Unitarias (Vitest + Testing Library + happy-dom + axe)**: `textareaUtils.test.ts` cubre el clamp min/max/sin max y `overflowY`; `useAutoResize`/`Textarea.test.tsx` simula layout con `Object.defineProperty(HTMLTextAreaElement.prototype, "scrollHeight", …)` y un `getComputedStyle` espiado. `Textarea.test.tsx` cubre cada requisito de la spec (modos, label, ayuda/error, ARIA, estados, tamaños, testIds) y axe en los cinco estados.
- **E2E (Cucumber + Playwright)**: `textarea.feature` con los tres escenarios de la historia (controlado con ayuda, inválido+requerido, disabled/readonly como Scenario Outline) más crecimiento real del alto, que happy-dom no puede verificar. Page Object `TextareaPage` usando `{testId}-input`.

## Risks / Trade-offs

- [happy-dom no hace layout; los tests del auto-resize podrían pasar con una medición rota] → la aritmética vive en una función pura con tests propios, y el crecimiento/tope real se verifica en E2E con un navegador real.
- [`ResizeObserver` dispara en cada cambio de ancho y el handler fuerza un reflow] → el handler solo recalcula si el ancho cambió respecto a la última medición.
- [Fallback de `line-height: normal` impreciso con fuentes del consumidor] → el CSS fija `line-height` explícito; el fallback solo aplica ante overrides externos.
- [`aria-required` sin `required` nativo: los formularios no bloquean el submit por sí solos] → es deliberado y coherente con `NumberInput`; se documenta en el JSDoc de `isRequired`.
- [`role="alert"` en `HelperText` anuncia el error al montarlo inválido] → comportamiento ya aceptado en `NumberInput`; no se cambia aquí.
- [`resize: vertical` con `disableAutosize` permite al usuario cambiar el alto] → el requisito exige que el alto no dependa del contenido, no que el usuario no pueda redimensionar; si producto lo prefiere fijo, es un cambio de una línea de CSS.
