# Data Model: Code Component

## Entity: CodeComponent
- Purpose: Representar fragmentos de código en línea con estilo consistente.
- Fields:
  - `children?: React.ReactNode`
  - `radius?: "none" | "sm" | "md" | "lg" | "full"` (default `md`)
  - `className?: string`
  - `testId?: string` (default `ui-code-inline`)
- Derived DOM state:
  - `data-testid: string`
  - `data-radius: string` (opcional para trazabilidad visual en tests)
- Rendering rules:
  - Renderiza contenido en elemento inline semántico (`<code>`).
  - Si `children` está vacío, mantiene estructura visual válida sin errores.

## Entity: CodeDemoEntry
- Purpose: Entrada de navegación para descubrir componente Code en demo.
- Fields:
  - `key: "code"`
  - `href: "/code"`
  - `label: "Code"`
  - `startContent: Icon`
- Constraints:
  - Debe quedar bajo sección Components del menú.

## Entity: CodeDemoPage
- Purpose: Página dedicada de demostración del componente.
- Fields:
  - `routePath: "/code"`
  - `demoComponent: CodeDemo`
  - `examples: inline usage + radius variants`
- Constraints:
  - Navegable desde menú en <= 2 clics.

## Validation Rules
- `radius` por defecto debe ser consistente con token de diseño definido.
- Al menos 3 configuraciones de radius (default + 2 personalizadas) deben mostrar resultado estable.
- Múltiples instancias de Code en la misma línea deben mantener espaciado/lectura adecuada.
- Contenido con caracteres especiales se muestra literal y legible.
