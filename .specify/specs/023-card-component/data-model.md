# Data Model: Card Component

## Entity: Card
- Purpose: Contenedor principal reusable para contenido mixto (texto, media, acciones) con estados visuales e interactivos.
- Fields:
  - `isBlurred: boolean` (default `false`)
  - `isFooterBlurred: boolean` (default `false`)
  - `isPressable: boolean` (default `false`)
  - `isDisabled: boolean` (default `false`)
  - `onPress?: () => void`
  - `testId?: string` (default `ui-card`)
  - `className?: string`
  - `children?: React.ReactNode`
- Derived state:
  - `hover: boolean`
  - `focus: boolean`
  - `focusVisible: boolean`
  - `pressed: boolean`
- DOM mapping:
  - Root element expone `data-hover`, `data-focus`, `data-focus-visible`, `data-disabled`, `data-pressed`.

## Entity: CardHeader
- Purpose: Slot superior para titulo, metadata, avatar u otros bloques de contexto.
- Fields:
  - `children: React.ReactNode`
  - `className?: string`

## Entity: CardBody
- Purpose: Slot central para contenido principal.
- Fields:
  - `children: React.ReactNode`
  - `className?: string`

## Entity: CardFooter
- Purpose: Slot inferior para acciones, CTA o resumen.
- Fields:
  - `children: React.ReactNode`
  - `className?: string`
  - `isBlurred` derivado desde Card via clase contextual del contenedor.

## Entity: CardInteractionState
- Purpose: Modelo observable para testing y estilos condicionales.
- States:
  - `idle`
  - `hovered`
  - `focused`
  - `focus-visible`
  - `pressed`
  - `disabled`
- Transitions:
  - `idle -> hovered` on mouse enter (si no disabled)
  - `hovered -> pressed` on pointer down
  - `focused -> pressed` on Enter/Space
  - `* -> disabled` cuando `isDisabled=true`
  - `pressed -> focused|hovered|idle` en keyup/pointerup/blur

## Validation Rules
- `onPress` debe ejecutarse solo cuando `isPressable=true` y `isDisabled=false`.
- `isFooterBlurred=true` sin `CardFooter` no produce error ni side-effects.
- Data attributes deben coexistir en estados combinados (ej. hover + focus-visible + pressed).
- El componente mantiene comportamiento correcto con contenido mixto en slots.
