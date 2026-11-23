# Quickstart: CheckboxGroup Component

## Instalación

```bash
pnpm install @heroui/checkbox
```

## Uso básico

```tsx
import { CheckboxGroup, Checkbox } from "@heroui/checkbox";

export default function DemoCheckboxGroup() {
  const [selectedArray, setSelectedArray] = React.useState(["buenos-aires", "sydney"]);
  return (
    <CheckboxGroup
      defaultValue={["buenos-aires", "london"]}
      label="Select cities"
      value={selectedArray}
      onValueChange={setSelectedArray}
      orientation="horizontal"
      isRequired
      color="warning"
      description="Select the cities you want to visit"
      isInvalid={selectedArray.length < 1}
    >
      <Checkbox value="buenos-aires">Buenos Aires</Checkbox>
      <Checkbox value="sydney">Sydney</Checkbox>
      <Checkbox value="san-francisco">San Francisco</Checkbox>
      <Checkbox value="london">London</Checkbox>
      <Checkbox value="tokyo">Tokyo</Checkbox>
    </CheckboxGroup>
  );
}
```

## Props principales
- `defaultValue`: Array de valores seleccionados por defecto
- `value`: Array de valores seleccionados (modo controlado)
- `onValueChange`: Callback para actualizar selección
- `label`: Título del grupo
- `isDisabled`: Deshabilita todo el grupo
- `orientation`: "vertical" (default) o "horizontal"
- `isRequired`: Campo obligatorio
- `isInvalid`: Estado inválido
- `description`: Texto auxiliar
- `color`: Color semántico

## Extensión y personalización
- Puedes pasar cualquier contenido como hijos, pero solo los Checkbox participan en la selección.
- Los estilos pueden extenderse vía `className`.
- Compatible con Next.js, SSR, y dark mode.
