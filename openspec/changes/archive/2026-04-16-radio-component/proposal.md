## Why

La librería UI carece de un componente `Radio` independiente. Los desarrolladores frontend necesitan una opción de selección mutuamente excluyente que pueda integrarse de forma autónoma en formularios, sin estar atada a un componente `RadioGroup` padre. Incorporarlo ahora completa el conjunto de inputs básicos (junto con `Input`, `Checkbox` y `Select`), consolidando la librería como una solución de formularios completa.

## What Changes

- **Nuevo componente `Radio`**: componente controlado y no controlado que representa una opción seleccionable única dentro de un grupo.
- **Props de control**: `isSelected`, `defaultSelected`, `onChange` (nativo), `onValueChange` (tipado).
- **Estados de comportamiento**: `isDisabled`, `isReadOnly`, `isInvalid`.
- **Accesibilidad ARIA completa**: `role="radio"`, `aria-checked`, navegación por teclado con teclas de flecha dentro de un grupo.
- **Sistema de slots**: `base`, `wrapper`, `hiddenInput`, `labelWrapper`, `label`, `control`, `description` — permite personalización estructural sin romper estilos base.
- **Data attributes**: `data-selected`, `data-pressed`, `data-invalid`, `data-readonly`, `data-hover`, `data-focus`, `data-focus-visible`.
- **Estilos**: Plain CSS con tokens semánticos `--ui-*` y clases BEM (`ui-radio`, `ui-radio--disabled`, etc.).
- **Documentación y tests**: Storybook stories, Vitest unit tests (≥ 60 % coverage), página de demo en `apps/demo`.
- **Exports**: el componente se agrega al `index.ts` público de `packages/ui`.

## Capabilities

### New Capabilities

- `radio`: Componente `Radio` independiente con soporte de modo controlado/no controlado, estados de interacción, accesibilidad ARIA, sistema de slots y data attributes para estilado condicional.

### Modified Capabilities

<!-- Sin cambios en specs existentes -->

## Impact

- **`packages/ui/src/components/Radio/`**: directorio nuevo con `Radio.tsx`, `Radio.css`, `Radio.stories.tsx`, `Radio.test.tsx`, `index.ts`.
- **`packages/ui/src/index.ts`**: se agrega el export `Radio`.
- **`apps/demo/src/`**: nueva página `RadioPage.tsx`, demo `RadioDemo.tsx`, ruta en `App.tsx` y entrada en `SidebarDemo.tsx`.
- **Sin nuevas dependencias externas**: implementación con React 18 y CSS puro, sin librerías de terceros.
- **Sin cambios breaking** en la API pública existente.
