## Why

El componente `Radio` ya existe en la librería, pero carece de un contenedor coordinador. Sin `RadioGroup`, los desarrolladores deben gestionar manualmente el estado de selección mutua, propagar `name`, `isDisabled`, `isInvalid` a cada `Radio` por separado y construir el layout desde cero. Agregar `RadioGroup` ahora completa el patrón establecido con `Checkbox`/`CheckboxGroup`, provee accesibilidad WCAG correcta para radio buttons en grupo (`role="radiogroup"`, navegación por flechas) y permite la integración limpia con React Hook Form y Formik mediante una única prop `onChange(value: string)`.

## What Changes

- **Nuevo componente `RadioGroup`**: contenedor que coordina múltiples `Radio` a través de un contexto React (`RadioGroupContext`).
- **Contexto `RadioGroupContext`**: provee `value`, `onChange`, `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired`, `name`, `orientation`, `variant` a todos los `Radio` hijos.
- **Actualización de `Radio`**: el componente existente debe consumir `RadioGroupContext` cuando esté disponible, combinando props de contexto con props locales (las locales tienen precedencia).
- **Props del grupo**: `value` / `defaultValue`, `onChange`, `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired`, `name`, `orientation` (`"vertical"` | `"horizontal"`), `variant` (`"primary"` | `"secondary"`), `label`, `description`, `errorMessage`, `render`, `children` (nodo o render prop).
- **Accesibilidad**: `role="radiogroup"`, `aria-label`/`aria-labelledby`, `<fieldset>`/`<legend>` semántico, navegación por flechas (↑/↓, ←/→).
- **Estilos**: Plain CSS con tokens semánticos `--ui-*`, layout flex para orientación horizontal/vertical, slots `base`, `label`, `description`, `errorMessage`.
- **Exports**: `RadioGroup`, `RadioGroupContext`, `RadioGroupContextValue`, `RadioGroupProps` añadidos al `index.ts` público.
- **Demo y Storybook**: página de demo en `apps/demo`, stories en `apps/storybook`.

## Capabilities

### New Capabilities

- `radio-group`: Componente `RadioGroup` con contexto compartido, estado controlado/no controlado, herencia de props a hijos `Radio`, accesibilidad ARIA completa y layout flexible horizontal/vertical.

### Modified Capabilities

- `radio`: El componente `Radio` existente debe leer `RadioGroupContext` cuando esté disponible y combinar esas props con las propias. Se modifica el comportamiento (no la interfaz pública), por lo que se trata de un cambio de implementación interno.

## Impact

- **`packages/ui/src/components/RadioGroup/`**: directorio nuevo con `RadioGroup.tsx`, `RadioGroup.css`, `RadioGroupContext.tsx`, `RadioGroup.stories.tsx`, `RadioGroup.test.tsx`, `index.ts`, `types.ts`.
- **`packages/ui/src/components/Radio/Radio.tsx`**: se añade consumo de `RadioGroupContext`; las props locales mantienen precedencia.
- **`packages/ui/src/index.ts`**: se agregan los exports de `RadioGroup` y tipos relacionados.
- **`apps/demo/src/`**: nueva página `RadioGroupPage.tsx`, demo `RadioGroupDemo.tsx`, ruta en `App.tsx` y entrada en `DemoSidebar.tsx`.
- **Sin cambios breaking** en la API pública de `Radio` — la modificación es retrocompatible.
- **Sin nuevas dependencias externas** — solo React Context nativo.
