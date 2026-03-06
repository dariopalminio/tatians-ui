# Phase 1 - Data Model

## Entity: SidebarIconInteractionContext
- Fields:
  - mode: `push | overlay | icon | none`
  - effectiveMode: `push | overlay | icon | none`
  - breakpoint: `desktop | tablet | mobile`
  - enableFloatingMode: `boolean`
  - hoverOpenDelay: `number`
  - hoverCloseDelay: `number`
- Validation Rules:
  - `effectiveMode` se deriva de `mode + breakpoint`.
  - Si `breakpoint` es `tablet` o `mobile` y `mode` es `icon`, `effectiveMode` MUST ser `overlay`.
  - Si `effectiveMode` es `overlay`, floating por hover MUST estar deshabilitado.
  - `hoverOpenDelay` MUST estar entre `150` y `250` ms para cumplir UX objetivo.
  - `hoverCloseDelay` MUST estar entre `300` y `400` ms para cumplir UX objetivo.
- Relationships:
  - 1:1 con `SidebarVisualState` para resolver transiciones.

## Entity: SidebarVisualState
- Fields:
  - sidebarOpen: `boolean` (apertura persistente)
  - sidebarExpanded: `boolean` (expansion temporal/icon)
  - isFloating: `boolean`
  - isVisuallyOpen: `boolean` (derivado)
  - openSource: `explicitClick | temporaryHover | routeSync | programmatic`
- Validation Rules:
  - `isVisuallyOpen = sidebarOpen OR (effectiveMode = icon AND sidebarExpanded)`.
  - Si `openSource = temporaryHover`, `effectiveMode` MUST ser `icon`.
  - En `effectiveMode = overlay`, `sidebarExpanded` no debe activar estado hover temporal.
- State Transitions:
  - `hoverEnter`: solo icon desktop, activa expansion temporal.
  - `hoverLeave`: solo icon desktop, colapso temporal con delay de cierre.
  - `openPersistent`: boton menu activa apertura persistente.
  - `closePersistent`: boton cierre desactiva apertura persistente y limpia temporal.
  - `breakpointRecompute`: recalcula modo efectivo y elimina estados invalidos.

## Entity: NavigationItemState
- Fields:
  - id: `string`
  - route: `string`
  - disabled: `boolean`
  - hovered: `boolean`
  - focused: `boolean`
  - active: `boolean`
  - tooltipVisible: `boolean`
- Validation Rules:
  - `active` MUST derivarse de la ruta actual.
  - `tooltipVisible` MUST ser `true` solo cuando sidebar esta compacto en modo icon.
  - `disabled` implica no navegacion y estilo disabled distinguible.
  - `focus` MUST mantener outline visible en teclado.
- Relationships:
  - N:1 con `SidebarVisualState` para resolver visibilidad de label/tooltip.

## Entity: SidebarPresentationMetrics
- Fields:
  - compactWidth: `string | number`
  - expandedWidth: `string | number`
  - transitionDurationMs: `number`
  - transitionEasing: `string`
  - pushesContent: `boolean`
- Validation Rules:
  - `transitionDurationMs` MUST estar en rango `200-250`.
  - `transitionEasing` MUST ser consistente con tokens/transiciones globales.
  - En expansion temporal de icon, `pushesContent` MUST ser `false`.

## Entity: TopbarControlVisibility
- Fields:
  - showOpenButton: `boolean`
  - showCloseButton: `boolean`
  - visibilitySource: `isVisuallyOpen | breakpoint | mode`
- Validation Rules:
  - En desktop con sidebar visible, boton abrir del topbar MUST ocultarse.
  - En sidebar no visible y modo distinto de `none`, boton abrir MUST mostrarse.
  - No deben coexistir controles contradictorios de abrir/cerrar para el mismo estado visual.
