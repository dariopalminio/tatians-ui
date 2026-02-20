# Data Model: Button AI-friendly

## Entidades principales

### Button (Componente)
- **Props**:
  - `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' (default: 'primary')
  - `size`: 'sm' | 'md' | 'lg' (default: 'md')
  - `disabled`: boolean
  - `loading`: boolean
  - `children`: React.ReactNode
  - `onClick`: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
  - `type`: 'button' | 'submit' | 'reset' (default: 'button')
  - `testId`: string (opcional, para testing)
- **State**: Stateless (el estado lo controla el consumidor)
- **Extensibilidad**: Permite pasar className y style para estilos adicionales

## Relaciones
- El componente Button es autocontenible y no depende de otras entidades para su funcionamiento básico.

## Validaciones
- Props requeridas: `children`
- Validación de tipos estricta (TypeScript strict)
- Si `disabled` o `loading` es true, el botón no debe disparar onClick
