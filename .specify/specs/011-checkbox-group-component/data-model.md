# Data Model: CheckboxGroup

## Entities

### CheckboxGroup
- `defaultValue: string[]` — valores seleccionados por defecto
- `value: string[]` — valores seleccionados (modo controlado)
- `onValueChange: (value: string[]) => void` — callback para actualizar selección
- `label: string` — título del grupo
- `isDisabled: boolean` — deshabilita todo el grupo
- `orientation: "vertical" | "horizontal"` — disposición visual
- `isRequired: boolean` — campo obligatorio
- `isInvalid: boolean` — estado inválido
- `description: string` — texto auxiliar
- `color: "default" | "primary" | "secondary" | "success" | "warning" | "danger"` — color semántico
- `children: React.ReactNode` — contenido del grupo
- `className: string` — extensión de estilos
- `testId: string` — test ID para E2E

### Checkbox (spec 010)
- `value: string` — valor único
- `isSelected: boolean` — seleccionado
- `isDisabled: boolean` — deshabilitado
- `color: string` — color semántico
- `onValueChange: (selected: boolean) => void` — callback
- `children: React.ReactNode` — contenido
- `className: string` — extensión de estilos
- `testId: string` — test ID

## Relationships
- CheckboxGroup coordina el estado de todos los Checkbox hijos mediante React Context.
- Los Checkbox hijos reciben estado y callbacks del grupo.
- Solo los Checkbox participan en la lógica de selección; otros hijos se renderizan pero se ignoran.
