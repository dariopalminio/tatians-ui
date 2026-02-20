# Data Model: Divider Component

## Entidad principal: Divider
- Props principales:
  - orientation: "horizontal" | "vertical" (default: "horizontal")
  - as: string (default: "hr")
  - className?: string
  - style?: React.CSSProperties
  - testId?: string (default: "ui-divider")
- Relaciones:
  - No tiene hijos ni dependencias directas.
- Validaciones:
  - orientation debe ser "horizontal" o "vertical"
  - as debe ser un elemento HTML válido
- Estado:
  - Stateless (sin estado interno)
