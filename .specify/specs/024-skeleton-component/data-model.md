# Data Model: Skeleton Component

## Entity: SkeletonInstance
- Purpose: Unidad visual de carga controlada por estado externo.
- Fields:
  - `isLoaded: boolean` (default `false`)
  - `children?: React.ReactNode`
  - `className?: string`
  - `testId?: string` (default `ui-skeleton`)
- Derived DOM state:
  - `data-loaded: "true" | "false"`
  - `data-testid: string`
- Rendering rules:
  - `isLoaded=false`: render slot base (placeholder animado) y ocultar/restringir contenido.
  - `isLoaded=true`: mostrar contenido (slot content) y detener estado animado.

## Entity: BaseSlot
- Purpose: Capa visual placeholder durante carga.
- Fields:
  - `className` heredada del root para geometria
  - estado visual animado (pulse/shimmer definido en CSS)
- Constraints:
  - Debe existir incluso sin `children`.
  - Debe soportar reduced-motion.

## Entity: ContentSlot
- Purpose: Contenido real envuelto por Skeleton.
- Fields:
  - `children` arbitrarios
- Constraints:
  - Debe ser no visible mientras `isLoaded=false`.
  - Debe quedar visible cuando `isLoaded=true`.

## State Transitions
- `loading -> loaded`: cuando `isLoaded` cambia a `true`; base deja de ser estado principal y content se revela.
- `loaded -> loading`: cuando `isLoaded` vuelve a `false`; se restaura placeholder y se oculta content.
- Transiciones rapidas consecutivas deben reflejar siempre el ultimo valor recibido por props.

## Validation Rules
- `data-loaded` debe coincidir con `isLoaded` en cada render.
- Skeleton sin `children` no debe lanzar errores ni colapsar visualmente.
- Multiples instancias deben operar de forma independiente sin estado compartido.
