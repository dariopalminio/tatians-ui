# Research: Botón AI-friendly (copiable por CLI)

## Decisiones técnicas clave

### 1. Estructura AI-friendly y copiable
- Inspiración: HeroUI, Assistant UI, shadcn/ui.
- Patrón: Cada componente se organiza en su propia carpeta con archivos predecibles (Button.tsx, Button.css, Button.stories.tsx, Button.test.tsx, index.ts).
- Comentarios estratégicos para IA: Se agregan marcas como `// AI: modifica aquí para cambiar X`.
- Boilerplate CLI: El comando `npx tatians-ui add button` genera la estructura editable en `./components/ui/button/`.

**Alternativas consideradas:**
- Estructura monolítica (descartada: menos flexible para IA y humanos).
- Generación dinámica de archivos (descartada: menos transparente para el usuario).

### 2. Zero External Dependencies (ZED)
- Se evita cualquier dependencia externa en runtime, salvo excepciones justificadas (ej. focus-trap-react para accesibilidad avanzada).

**Alternativas consideradas:**
- Uso de utilidades como lodash, clsx (descartado: rompe ZED y aumenta bundle size).

### 3. Styling: CSS plano + variables CSS
- Se usa CSS plano, variables CSS y convención BEM simplificada (`.ui-button`, `.ui-button--primary`, etc.).
- Prohibido CSS-in-JS y valores hardcodeados.

**Alternativas consideradas:**
- CSS-in-JS (descartado: rompe performance y ZED).
- Tailwind (descartado para el core, pero se puede usar en apps consumidoras).

### 4. Accesibilidad
- Cumplimiento estricto de WCAG 2.1 AA.
- Navegación por teclado, focus management, ARIA roles, testing con axe-core.

**Alternativas consideradas:**
- Accesibilidad parcial (descartado: no cumple constitución).

### 5. Testing
- Unit testing con Vitest, E2E con Playwright, accesibilidad con axe-core.
- data-testid como API pública.

**Alternativas consideradas:**
- Testing manual (descartado: no cumple constitución).

### 6. Compatibilidad Next.js y React
- React 18.2+, Next.js 13.4+ (App Router), dual export ESM/CJS, tipos d.ts.

**Alternativas consideradas:**
- Compatibilidad solo con React (descartado: Next.js es estándar de facto).

### 7. Experiencia CLI
- El CLI debe fusionar archivos si el destino existe, nunca sobrescribir sin aviso.
- Mensajes claros para el usuario.

**Alternativas consideradas:**
- Sobrescribir o abortar (descartado: menos seguro y menos flexible).

## Resumen
Todas las decisiones están alineadas con la constitución y mejores prácticas de librerías UI modernas y AI-friendly.