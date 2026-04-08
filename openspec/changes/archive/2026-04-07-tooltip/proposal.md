## Why

La librería carece de un componente `Tooltip`, lo que obliga a los equipos consumidores a incorporar dependencias externas o implementar soluciones ad-hoc para mostrar texto informativo contextual al hacer hover o focus sobre un elemento. Agregar `Tooltip` como componente nativo cierra esta brecha y mantiene la coherencia visual y de accesibilidad de la librería.

## What Changes

- Se agrega el componente compuesto `Tooltip` en `packages/ui/src/components/Tooltip/`.
- La API pública sigue el patrón compound component: `<Tooltip>`, `<Tooltip.Content>`, `<Tooltip.Trigger>` y `<Tooltip.Arrow>`.
- Se exporta como `import { Tooltip } from '@tatians-react-ui-lib/ui'`.
- Se soportan cuatro posiciones de apertura: `top`, `bottom`, `left`, `right`.
- Se soportan dos modos de activación: `hover` y `focus`.
- El componente acepta `delay` y `closeDelay` en milisegundos para controlar la apertura y cierre.
- Se expone `isDisabled` para deshabilitar el tooltip sin eliminar el trigger del DOM.
- `Tooltip.Content` acepta `showArrow`, `offset` y `placement`.
- Las animaciones de entrada/salida se controlan vía atributos `data-entering` / `data-exiting`.
- Se crean historias de Storybook, tests unitarios con Vitest y spec E2E con Playwright.
- Se añaden las entradas correspondientes en `apps/demo` (Demo, Page, Route, Sidebar).

## Capabilities

### New Capabilities

- `tooltip`: Componente compuesto accesible para mostrar texto informativo contextual al hacer hover o focus. Incluye sub-componentes `Tooltip.Content`, `Tooltip.Trigger` y `Tooltip.Arrow`, soporte de posicionamiento en cuatro ejes, animaciones de entrada/salida y control de delay.

### Modified Capabilities

<!-- No se modifican capacidades existentes -->

## Impact

- **Archivos nuevos:** `packages/ui/src/components/Tooltip/` (Tooltip.tsx, Tooltip.css, Tooltip.test.tsx, Tooltip.stories.tsx, index.ts).
- **Exportaciones:** Se agrega `Tooltip` al barrel `packages/ui/src/index.ts`.
- **CSS:** Nuevas clases BEM `ui-tooltip`, `ui-tooltip__trigger`, `ui-tooltip__content`, `ui-tooltip__arrow` con variables `--ui-*`.
- **Demo app:** Nuevos archivos `TooltipDemo.tsx`, `TooltipPage.tsx`, ruta y entrada en sidebar.
- **E2E:** Nuevo spec `apps/demo/e2e/specs/components/tooltip.spec.ts`.
- **Dependencias externas:** Ninguna (implementación nativa con `useState`, `useRef`, `useEffect` y `useId`).
- **Accesibilidad:** Roles ARIA `tooltip` + `aria-describedby`. Soporte de teclado (Escape cierra). Respeta `prefers-reduced-motion`.
