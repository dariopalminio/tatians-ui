# Tatians React UI Library Constitution

## Descripción general del proyecto

### Visión

Tatians React UI Library es una librería de componentes React moderna, accesible y personalizable, diseñada como punto de partida para una librería de componentes para aplicaciones web de nivel empresarial.

El proyecto utiliza las mejores prácticas actuales en desarrollo frontend, incluyendo configuración de monorepo, testing automatizado y documentación con Storybook.

La librería busca habilitar el desarrollo rápido de aplicaciones web sin invertir tanto esfuerzo en desarrollo UI.

### Metáfora y productos semejantes
Esta librería es como HeroUI, más simple. Se inspira en productos tipo "React UI library" como HeroUI, Ant Design (antd), Material UI (MUI), Chakra UI.

### Características
- Interfaz de usuario de clase empresarial diseñada para aplicaciones web.
- Un conjunto de componentes React de alta calidad listos para usar.
- Escrito en TypeScript con tipos estáticos predecibles.
- Paquete completo de recursos de diseño y herramientas de desarrollo.
- Potente personalización del tema en cada detalle.
- Diseño moderno.
- Navegadores modernos.
- Soporta renderizado del lado del servidor.


## Principios rectores (Core Principles)

### I. Principios generales de código limpio y robusto
- Diseñe software robusto con alta cohesión y bajo acoplamiento.
- Utilice el principio DRY, evitando repetir código sin motivo.
- Utilice el principio KISS, manteniendo el código los más sencillo posible.
- Utilice el principio YAGNI, eliminando lo innecesario.
- Escriba código "legible" para humanos antes que conciso o complicado.
- Evitar el Hard-Coded, utilizar constantes (o variables) con nombre en lugar de valores predefinidos.
- Utilice nombres significativos y descriptivos.
- Utilice comentarios con moderación y, cuando lo haga, que sean significativos. 
- Escriba funciones cortas que solo hagan una cosa (alta cohesión).
- Encapsular condicionales anidados en funciones.
- Refactorizar continuamente para la mejora de código continua.

### II. El código debe seguir estándares de código
Siga los estándares establecidos de escritura de código:
- Los nombres de los componentes de React UI deben ser PascalCase.
- Todos los demás archivos auxiliares (Archivos que no pertenecen a componentes y Hooks) deben ser CamelCase. 
- Los archivos CSS deben tener el mismo nombre que el componente PascalCase.
- El CSS global, que se aplica a todos los componentes, debe ubicarse en global.css y debe nombrarse CamelCase.
- Los nombres de clase CSS deben usar una convención de nomenclatura estándar (se usa KebabCase, ya que es la utilizada por la mayoría de las clases del framework CSS) o cualquier práctica estándar.
- Está prohibido el CSS-in-JS en runtime (el más común es pasar objetos/funciones inline, que está prohibido).
- Está prohibido el anti-patrón de re-render.
- Componentes como funciones, no React.FC.
- El CSS debe seguir la convención de nomenclatura BEM.
- Estructura de directorios por componente.
- Uso de TypeScript: No Negociable. Props tipadas explícitamente (interface/type).
- Event handlers: inline sin tipar; extraídos con tipo explícito.
- React 19: Server/Client boundaries claros. Props serializables.
- Rendimiento: No memo/useCallback por defecto. Constantes fuera del componente.
- Componentes con data-testid para tests, no selectores de clase frágiles.
- Siga estándares de código JavaScript ("Google JavaScript Style Guide") para JavaScript y tenga en cuenta:
* Use camelCase para los nombres de variables y funciones.
* Use snake_case para las propiedades de los objetos.
* Indentar con dos espacios.
* Coloque llaves de apertura en la misma línea que la declaración de la función o clase.

### III. Accessibility-First (WCAG 2.1 AA)
Todos los componentes DEBEN cumplir con estándares WCAG 2.1 AA como mínimo.
Requisitos obligatorios:
- Navegación completa por teclado
- Gestión correcta del foco (focus management)
- Atributos ARIA semánticamente correctos
- Soporte para movimiento reducido (prefers-reduced-motion)
- Testing de accesibilidad en cada feature nueva

**Rationale**: La accesibilidad no es característica opcional. Los componentes deben funcionar para todos los usuarios, independientemente de sus capacidades.

### IV. TypeScript Strict Mode (NON-NEGOTIABLE)
Todos los archivos TypeScript DEBEN compilar con `strict: true` en tsconfig.json.
Reglas obligatorias:
- Tipos explícitos para parámetros de función
- Sin uso de `any`
- Exportar tipos `Props` para cada componente público
- JSDoc para APIs públicas
- Implicit returns must be typed

**Rationale**: Type safety previene bugs en tiempo de compilación, mejora DX y permite refactorización segura.

### V. Test Obligatorio
El testing es mandatorio para componentes nuevos y cambios de comportamiento.
Requisitos:
- Tests unitarios ANTES de implementación (red-green-refactor)
- Mínimo coverage: 60% por componente
- Tests deben validar accesibilidad (accessibility testing)
- E2E tests para workflows críticos
- Vitest para pruebas unitarias, Playwright para E2E

**Rationale**: Tests mantienen código confiable, documentan comportamiento esperado, aseguran compatibilidad.

### VI. Testing IDs como API pública
Los test IDs (para E2E Testing) son parte del contrato del componente.
- Los componentes deben incluir un "data-testid" en su html generado (en el DOM).
- Componente genera "data-testid" por defecto basado en variant.
- Usuario puede sobrescribir "data-testid" si necesita mediante propiedad llamada "testId".

### VII. CSS plano + Zero-Runtime Styling
El styling del Design System DEBE implementarse exclusivamente con CSS plano, variables CSS y convención explícita de clases.
Principios:
- El sistema de estilos NO introduce lógica ni dependencias en runtime.
- Los componentes NO gestionan estilos dinámicos vía JS.
- El contrato visual se define en CSS, no en el código del componente.
Restricciones obligatorias
- PROHIBIDO CSS-in-JS con runtime (no styled-components, emotion, stitches, vanilla-extract, etc.)
- PROHIBIDO hardcodear colores, spacing, radius o tokens visuales en componentes
- OBLIGATORIO usar CSS Variables para: colores, tipografía, spacing, estados (hover, active, disabled)
- OBLIGATORIO usar convención de clases tipo BEM simplificado: ui-button, ui-button--primary, ui-button--secondary, ui-button--disabled, ui-input, ui-input--error, ui-input--focused, etcétera.
- OBLIGATORIO que cada componente exponga su CSS como parte del build público.
- El paquete UI DEBE exportar un único punto de entrada de estilos que agrega todos los CSS de los componentes: dist/styles.css

**Rationale**: Minimiza bundle size, maximiza performance, facilita theming, compatible con Next.js App Router.

### VIII. Compatibilidad con Next.js
Todos los componentes DEBEN ser compatibles con Next.js 13.4+ (App Router).
Requisitos:
- Directiva `"use client"` en componentes interactivos
- Peer dependency: React 18.2.0+
- Dual export: ESM (`.mjs`) + CommonJS (`.cjs`)
- Tipos TypeScript completos (`.d.ts`)
- No uso de APIs exclusivas del servidor en componentes

**Rationale**: Maximiza alcance de la librería. Next.js es framework JavaScript dominante. Compatibilidad es requisito profesional.

## Estándares de estructura (Structural Standards)

### Monorepo Architecture (Turborepo)
El proyecto organiza dependencias y builds mediante Turborepo:
- Workspace raíz: orchestración y configuración compartida
- `packages/ui/`: librería de componentes pública
- `apps/demo/`: aplicación de demostración (Vite)
- `apps/storybook/`: documentación interactiva (Storybook 7.6+)

Cada workspace tiene su propio package.json, tsconfig.json, scripts.

### Component Structure Standardized
Cada componente DEBE seguir esta estructura:

    components/ComponentName/
    ├── ComponentName.tsx          # Lógica + tipos
    ├── ComponentName.css          # Estilos
    ├── ComponentName.stories.tsx  # Storybook docs
    ├── ComponentName.test.tsx     # Vitest tests
    └── index.ts                   # Exportación con "use client"

No se permiten variaciones.

### Versioning & Release Management
Semver aplicado estrictamente:
- MAJOR: Cambios incompatibles en API de componentes, eliminación de componentes
- MINOR: Nuevos componentes, nuevas props (backward-compatible)
- PATCH: Bug fixes, documentación, refactoring sin cambios de API

Build output generado por tsup:
- ESM: `dist/index.mjs` (forma preferida de bundlers modernos)
- CJS: `dist/index.cjs` (compatibilidad legacy)
- Types: `dist/index.d.ts` (TypeScript declarations)

## Development Workflow

### Code Quality Gates
Todos los PRs DEBEN pasar:
1. **Linting**: ESLint + Prettier (configuración compartida en root)
2. **Type Checking**: TypeScript strict mode
3. **Tests**: Mínimo 60% coverage en paquetes/ui
4. **Accessibility**: axe-core o similar en tests
5. **Storybook**: Nuevos componentes deben tener historias documentadas

### Local Development

    pnpm dev      # Inicia demo + storybook en modo watch
    pnpm build    # Compila todo (cachea con Turborepo)
    pnpm test     # Ejecuta Vitest en packages/ui
    pnpm lint     # ESLint + Prettier check
    pnpm clean    # Reset de builds

### Documentation Requirements
- Cada componente debe tener historias en Storybook (`.stories.tsx`)
- Props deben estar documentadas con JSDoc
- Cambios breaking deben documentarse en CHANGELOG (futura)
- README.md debe reflejar estado actual

## Governance

### Amendment Process
Cambios a esta Constitución requieren:
1. Justificación clara en PR (por qué el cambio)
2. Impacto en plantillas de spec, plan, tasks (si aplica)
3. Bump de versión según cambio:
   - MAJOR: Eliminación de principio(s)
   - MINOR: Principio(s) nuevo(s) o expansión significativa
   - PATCH: Clarificaciones, correcciones
4. Documentación de fecha de enmienda

### Compliance Validation
Todo PR que agregue componentes nuevos debe verificar:
- ✅ Cumple todos los principios (Test, TypeScript Strict, etc.)
- ✅ Estructura de archivo sigue estándar
- ✅ Tests pasan (mínimo 60% coverage)
- ✅ Accesibilidad verificada (WCAG 2.1 AA)
- ✅ Compatible con Next.js (directiva "use client" presente)
- ✅ Documentado en Storybook
- ✅ El componente tiene su demostración implementada en /apps/demo

Esta Constitución supersede cualquier otra guía de desarrollo. En caso de conflicto, los Principios aplican.

**Version**: 1.0.0 | **Ratified**: 2026-02-10 | **Last Amended**: 2026-02-11