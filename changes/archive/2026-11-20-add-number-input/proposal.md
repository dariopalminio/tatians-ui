# Proposal

## Why

La librería no tiene un control para valores numéricos: hoy un consumidor que necesita una cantidad de producto en el carrito tiene que usar `Input` de texto y validar a mano límites, pasos y formato. Esto lleva a errores como cantidades fuera de stock o texto no numérico, y a una accesibilidad inconsistente. Un `NumberInput` con stepper y límites resuelve el caso de la historia STORY-035 ("Number Input: entrada numérica validada con stepper para cantidades de producto") y sigue el patrón ARIA `spinbutton`.

## What Changes

- Nuevo componente público `NumberInput` en `@tatians-react-ui-lib/ui`, con sus tipos exportados.
- Stepper con botones "+"/"-" que aplican `step` (por defecto 1). Flecha Arriba/Abajo y la rueda del mouse aplican el mismo paso, la rueda solo mientras el campo tiene foco. PageUp/PageDown aplican un paso mayor solo cuando el consumidor lo configura.
- Límites `min`/`max` con *clamp*: un valor fuera de rango se ajusta al límite. El botón del stepper correspondiente se deshabilita al alcanzar el límite.
- Entrada tecleada: el valor se confirma al desenfocar. Un texto no numérico se descarta y se restaura el último valor válido.
- Decimales vía `formatOptions` (`minimumFractionDigits` / `maximumFractionDigits`).
- Modo controlado (`value` + `onChange`) y no controlado (`defaultValue`).
- Etiquetado y estados: `label`, `description`, `errorMessage`, `isDisabled`, `isReadOnly`, `isInvalid` e `isRequired`.
- Variantes visuales: `size` (`sm`/`md`/`lg`), `variant` del sistema de `Input` y `hideStepper`.
- Accesibilidad WCAG 2.1 AA: `role="spinbutton"`, `aria-valuemin/max/now`, `aria-invalid`, `aria-describedby`, soporte de `prefers-reduced-motion` y auditoría axe sin violaciones.
- `data-testid` por defecto `ui-number-input-{variant}`, sobrescribible con `testId`.
- No hay cambios incompatibles: es un componente aditivo y no modifica `Input`, `Label` ni `HelperText`.

### Supuestos registrados

Estos puntos no los fija la historia. Se adoptan para cerrar el comportamiento observable y pueden revisarse:

1. **`variant`**: reutiliza los valores de `InputVariant` (`outline` | `filled` | `flushed` | `unstyled`), con `outline` por defecto. Así el test id por defecto es `ui-number-input-outline`.
2. **`isInvalid` lo controla el consumidor**: el componente no se marca inválido solo al hacer *clamp*. `errorMessage` se muestra únicamente cuando `isInvalid` es `true`; en ese caso reemplaza a `description`.
3. **`onChange` solo se emite si el valor confirmado cambia**: teclear 15 con `value=10` y `max=10` confirma 10, así que no se emite `onChange`.
4. **Paso desde un campo vacío**: incrementar fija `min` (o 0 si no hay `min`). Decrementar fija `max` (o 0 si no hay `max`). Es el comportamiento de React Aria NumberField.
5. **PageUp/PageDown**: solo actúan si el consumidor configura un paso mayor. Sin esa configuración no cambian el valor. El nombre y el valor por defecto de esa opción se cierran en `design.md`. Las opciones avanzadas de paso grande siguen fuera de alcance.
6. **Rueda del mouse**: sin foco en el campo, la rueda no altera el valor y la página hace scroll con normalidad.
7. **Campo vaciado** (borrar todo el texto y desenfocar): cómo se representa "sin valor" se decide en `design.md`. Esta spec solo fija el tratamiento del texto no numérico.

### Fuera de alcance

- Formato de moneda o porcentaje e internacionalización de separadores (`Intl.NumberFormat` extendido).
- *Long-press* para auto-incremento continuo.
- Integración con validación de formularios externa y errores asíncronos (por ejemplo, stock en tiempo real).
- Configuración avanzada de pasos grandes con PageUp/PageDown y `step` decimal complejo.

## Capabilities

### New Capabilities

- `number-input`: control de entrada numérica con stepper. Cubre la aplicación de paso, los límites con *clamp*, el formato decimal, los modos controlado y no controlado, el etiquetado y los estados, las variantes visuales, la accesibilidad `spinbutton` y los identificadores de testing.

### Modified Capabilities

Ninguna. El proyecto aún no tiene specs principales.

## Impact

- **Código nuevo**: `packages/ui/src/components/NumberInput/` con la estructura obligatoria: componente, CSS BEM `ui-number-input*`, stories, tests e `index.ts` con `"use client"`.
- **API pública**: exportaciones nuevas en `packages/ui/src/index.ts` (`NumberInput` y sus tipos). Es aditivo.
- **Dependencias**: ninguna nueva en runtime (cumple la constitución).
- **Tokens**: usa los tokens semánticos `--ui-*` existentes. Si hicieran falta tokens nuevos, se resuelve en el diseño.
- **Demo y E2E**: `NumberInputDemo`, `NumberInputPage`, la ruta `/number-input` en `App.tsx`, una entrada en `DemoSidebar.tsx` y la feature Gherkin con su Page Object en `apps/react-demo/test/e2e/`.
- **Storybook**: stories del componente nuevo.
