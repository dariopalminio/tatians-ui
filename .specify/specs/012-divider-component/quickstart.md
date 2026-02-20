# Quickstart: Divider Component

```tsx
import { Divider } from "@tatians-react-ui-lib/ui";

export default function Example() {
  return (
    <>
      <div>Sección 1</div>
      <Divider className="my-4" />
      <div>Sección 2</div>
      <Divider orientation="vertical" style={{ height: 40 }} />
      <div>Columna 2</div>
      <Divider as="div" className="custom-divider" />
    </>
  );
}
```

- Por defecto, renderiza un <hr> horizontal.
- Cambia la orientación con la prop `orientation`.
- Personaliza el elemento base con la prop `as`.
- Usa `className` y CSS tokens para estilos.
- Accesible por defecto (role="separator", aria-orientation).
