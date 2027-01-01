# Tatians UI - Library Constitution

> Esta es la constitución completa y la que prevalece. [docs/policies/constitution.md](../../docs/policies/constitution.md) resume los mismos principios, con la misma numeración, y añade el stack técnico y las convenciones de trabajo.

## 📜 Purpose

Este documento sirve como fuente de la verdad (**single source of truth (SSOT)**) tanto para **agentes de IA** como para **desarrolladores humanos** que trabajan en este proyecto.

### For AI Agents 🤖

- **Read this first** before any task
- **Follow these rules** for all code generation and file operations
- **Reference this document** when unsure about conventions
- **Do not override** these rules unless explicitly instructed

### Para desarrolladores 👨‍💻

- **Comprende los estándares** antes de contribuir
- **Sigue estas pautas** para mantener la coherencia
- **Actualiza este documento** cuando cambien las reglas
- **Consúltalo** durante las revisiones de código

## Descripción general del proyecto

### Visión

Tatians React UI Library es una librería de componentes React moderna y una librería bimodal AI-friendly, accesible y personalizable, diseñada como punto de partida para una librería de componentes para aplicaciones web de nivel empresarial y amigable con la IA.

El proyecto utiliza las mejores prácticas actuales en desarrollo frontend, incluyendo configuración de monorepo, testing automatizado y documentación con Storybook.

La librería busca habilitar el desarrollo rápido de aplicaciones web (React y Next.js) sin invertir tanto esfuerzo en desarrollo UI y facilitar el desarrollo asistido con IA.

### Metáfora y productos semejantes
Esta librería es como HeroUI, más simple pero completa. Se inspira en productos tipo "React UI library" como: HeroUI, Ant Design (antd), Material UI (MUI) y Chakra UI.

### Características
- Interfaz de usuario de clase empresarial diseñada para aplicaciones web.
- Un conjunto de componentes React de alta calidad listos para usar.
- Escrito en TypeScript con tipos estáticos predecibles.
- Paquete completo de recursos de diseño y herramientas de desarrollo.
- Potente personalización del tema en cada detalle.
- Soporte nativo de modo claro/oscuro con detección automática del sistema operativo.
- Diseño moderno.
- Navegadores modernos.
- Soporta renderizado del lado del servidor.

## Principios rectores (Core Principles)

### I. Principios generales de código limpio y robusto (Clean and robust code principles)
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
- Aplicar el principio Fail Fast (o "Fallar Rápido") usando Guard Clauses (Cláusulas de Guarda) en secuencias de if.

### II. El código debe seguir estándares de código (Respect coding standards)
Siga los estándares establecidos de escritura de código:
- Los nombres de los componentes de React UI deben ser PascalCase.
- Todos los demás archivos auxiliares (Archivos que no pertenecen a componentes y Hooks) deben ser CamelCase.
- Los archivos CSS deben tener el mismo nombre que el componente PascalCase.
- El CSS de tokens y variables del design system se agrega en `styles.css` como entry point público del paquete (`dist/styles.css`). Los tokens se organizan en archivos modulares bajo `tokens/` y se importan vía `@import` en `styles.css`.
- Los nombres de clase CSS deben usar una convención de nomenclatura estándar (se usa KebabCase, ya que es la utilizada por la mayoría de las clases del framework CSS) o cualquier práctica estándar.
- PROHIBIDO CSS-in-JS con runtime en componentes de la librería (`packages/ui`). Esto incluye styled-components, emotion, y objetos de estilo inline en componentes publicados. Las aplicaciones consumidoras (`apps/*`) no están sujetas a esta restricción.
- Está prohibido el anti-patrón de re-render.
- Componentes como funciones, no React.FC.
- El CSS debe seguir la convención de nomenclatura BEM.
- Estructura de directorios por componente.
- Uso de TypeScript: No Negociable. Props tipadas explícitamente (interface/type).
- Event handlers: inline sin tipar; extraídos con tipo explícito.
- React 18.2+: Server/Client boundaries claros. Props serializables.
- Rendimiento: No memo/useCallback por defecto en componentes de UI. Constantes fuera del componente. Excepción: Context providers DEBEN usar `useMemo` en su value y `useCallback` en funciones expuestas para evitar re-renders innecesarios del árbol de componentes.
- Use camelCase para los nombres de variables, funciones y propiedades de objetos/props.
- Indentar con dos espacios.
- Coloque llaves de apertura en la misma línea que la declaración de la función o clase.
- Los componentes debe seguir el patrón "Extensible Styles", "Stateless components" and "controlled component".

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

### VI. Testing IDs como API pública (ID Test as a Public API)
Los test IDs (para E2E Testing) son parte del contrato del componente y deben considerarse seguir las siguientes reglas:
- Los componentes DEBEN incluir un "data-testid" en su html generado (en el DOM).
- Todo componente interactivo DEBE poder recibir optativamente un string de data-testid mediante la prop llamada testId.
- Usuario puede sobrescribir "data-testid" si necesita mediante propiedad llamada testId.
- Si el usuario no pasa testId, el componente DEBE generar "data-testid" por defecto basado en variant o en algún valor único o que identifique a la instancia del componente.
- Se DEBE evitar colisiones, sin duplicados ni ambiguedades en el DOM (ej. "ui-button-primary", "ui-button-secondary", “settings-button-save”, etc.).
- El consumidor del componente debe proveer un "testId" con el patrón siguiente: <scope|domain|feature|component>-<element>-<key|name|action>. Por ejemplo: “settings-button-save”.
- Se DEBE evitar el uso de clases CSS y no se debe usar usar texto visible si puede cambiar por i18n o por cambios de diseño, ya que esto puede romper los tests.
- Pregúntate: "Si un QA lee este testid en 6 meses, ¿entenderá qué representa sin abrir el código?"; Si la respuesta es sí entonces vas bien.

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

### VIII. Compatibilidad con Next.js (Next.js compatibility)
Todos los componentes DEBEN ser compatibles con Next.js 13.4+ (App Router).
Requisitos:
- Directiva `"use client"` en componentes interactivos
- Peer dependency: React 18.2.0+
- Dual export: ESM (`.js`) + CommonJS (`.cjs`)
- Tipos TypeScript completos (`.d.ts`, `.d.cts`)
- No uso de APIs exclusivas del servidor en componentes

**Rationale**: Maximiza alcance de la librería. Next.js es framework JavaScript dominante. Compatibilidad es requisito profesional.

### IX. Design Token Architecture
El sistema visual de la librería se basa en una arquitectura de Design Tokens en dos niveles implementada con CSS Variables nativas.

#### Niveles obligatorios
1. **Primitivo (Palette Tokens):** Valores base que definen escalas de color crudas.
   - Nomenclatura: `--ui-palette-{color}-{scale}` (ej. `--ui-palette-brand-500`)
   - PROHIBIDO usar directamente en componentes UI.
2. **Semántico (Alias Tokens):** Referencia a primitivos según su función visual.
   - Nomenclatura: `--ui-{categoría}-{propósito}` (ej. `--ui-bg-surface`, `--ui-fg-default`, `--ui-action-primary`)
   - Estos son los ÚNICOS tokens permitidos dentro de los componentes.

#### Categorías de tokens requeridas
- **Color:** Background (bg), Foreground (fg), Border, Action, Status
- **Spacing:** Escala basada en sistema de 4-point grid (`--ui-space-xs` a `--ui-space-xl`)
- **Typography:** Font family, sizes, weights, line-heights (`--ui-font-*`, `--ui-line-height-*`)
- **Border Radius:** Escala de redondeo (`--ui-radius-none` a `--ui-radius-full`)
- **Shadow/Elevation:** Sombras adaptativas por tema (`--ui-shadow-sm` a `--ui-shadow-lg`)

#### Prefijo obligatorio
Todas las CSS Variables del design system DEBEN usar el prefijo `--ui-`.

#### Organización de archivos
Los tokens se organizan en archivos modulares bajo `packages/ui/src/tokens/` y se agregan mediante `@import` en `styles.css`, que actúa como único entry point público.

**Rationale**: Desacopla definición visual del consumo. Permite cambiar paletas completas sin tocar componentes. Habilita theming (light/dark) reasignando tokens semánticos.

### X. Idioma: Español para nosotros, inglés para el mundo
- Specs e Historias de Usuario en español (para el equipo).
- En los `.feature`, el nombre y el texto normativo de cada `Rule:` van en español. Los escenarios y los pasos van en inglés, para reutilizar los pasos existentes.
- Código y props en inglés (siguiendo estándares de código y comunidad)
- Documentación técnica en inglés
- La librería NO debe implementar i18n. Los textos visibles (UI Strings) deben ser provistos por el consumidor como props.

### XI. Zero External Dependencies (ZED)
La librería DEBE mantenerse libre de dependencias externas en runtime para garantizar:
- Bundle size mínimo
- Control total sobre el código
- Compatibilidad garantizada
- Facilidad de mantenimiento
- Zero riesgo de breaking changes upstream
- No se usarán librerías UI externas (como Material UI, Ant Design, etc.) ni librerías de utilidades (como lodash) en el código de los componentes. Las aplicaciones consumidoras (`apps/*`) no están sujetas a esta restricción.
- Excepciones a ZED: se permiten excepciones muy ountuales como  `focus-trap-react` que es implementación de trap focus accesible probada en todos los navegadores y donde la complejidad de keyboard events supera el beneficio de implementación propia (tamaño ~2.5KB).

### XII. Versionamiento de código y gestión de releases (coding versioning and release management)
- Semver aplicado estrictamente: MAJOR, MINOR, PATCH
- Los branches y commits deben seguir la convención "Conventional Commits" (https://www.conventionalcommits.org/en/v1.0.0/). El commit contiene los siguientes elementos estructurales para comunicar la intención a los consumidores de tu librería:
   - fix: un commit de tipo fix corrige un bug en tu código base (esto se correlaciona con PATCH en Versionado Semántico).
   - feat: un commit de tipo feat introduce una nueva funcionalidad a la código base (esto se correlaciona con MINOR en Versionado Semántico).
   - BREAKING CHANGE: un commit que tiene un pie de página BREAKING CHANGE:, o añade un ! después del tipo/ámbito, introduce un cambio disruptivo en la API (correlacionándose con MAJOR en Versionado Semántico). Un BREAKING CHANGE puede ser parte de commits de cualquier tipo.
   - Se permiten otros tipos además de fix: y feat:. Por ejemplo, @commitlint/config-conventional (basado en la convención de Angular) recomienda build:, chore:, ci:, docs:, style:, refactor:, perf:, test:, entre otros.
   - Se pueden proporcionar otros pies de página además de BREAKING CHANGE: <descripción> que siguen una convención similar al formato git trailer.
   - La especificación de Conventional Commits no exige tipos adicionales, y estos no tienen un efecto implícito en el Versionado Semántico (a menos que incluyan un BREAKING CHANGE). Se puede proporcionar un scope (ámbito) al tipo de un commit para aportar información contextual adicional, y se escribe entre paréntesis, ej., feat(parser): add ability to parse arrays.
- Las ramas de github siguen el estándar "Conventional Branch" (https://conventional-branch.github.io/). Se soportan los siguientes prefijos:
    - `main` es la rama principal.
    - Si se usa rama de desarrollo se llamará 'develop'
    - epic/: rama de integración de una épica; las ramas feat/ salen de ella y vuelven a ella (e.g., epic/fundation)
    - feat: para nuevas features (e.g., feature/100-add-login-page, feat/101-add-login-page)
    - bugfix/ (or fix/): For bug fixes (e.g., bugfix/fix-header-bug, fix/header-bug)
    - hotfix/: For urgent fixes (e.g., hotfix/security-patch)
    - release/: For branches preparing a release (e.g., release/v1.2.0)
    - chore/: For non-code tasks like dependency, docs updates (e.g., chore/update-dependencies)

### XIII. Librería bimodal AI-friendly (AI-friendly bimodal library)

Esta librería, además de ser manejada y consumida como una librería tradicional por desarrolladores humanos, estará diseñada para ser consumida y extendida por agentes de IA. Esto significa que los componentes y la arquitectura DEBEN ser fácilmente entendibles y manipulables tanto por humanos como por IA. Para ser "AI-friendly", la librería seguirá estos principios adicionales:
- **Utilizar un espacio de nombres superficial (Shallow Namespace):** Los componentes y archivos DEBEN tener nombres claros y predecibles, evitando anidamientos profundos o convenciones de nombres complejas que puedan confundir a los agentes de IA. La funcionalidad de la librería DEBE ser accesible directamente desde el import raíz (por ejemplo, from my_library import feature) en lugar de estar enterrada en submódulos anidados.
- **Proporcionar anotaciones de tipo completas:** El código de la librería DEBE incluir anotaciones de tipo completas y explícitas, lo que facilita a los agentes de IA entender las interfaces, tipos de datos y contratos de función. Todas las funciones y métodos públicos deben incluir "type hints" detallados. Estas anotaciones actúan como documentación integrada que ayuda a los modelos de IA a comprender las entradas y salidas esperadas, lo que disminuye los errores en el código que la IA genera al interactuar con la librería.
- **Escribir excelente documentación en línea:** El código DEBE incluir comentarios claros y concisos que expliquen la funcionalidad, el propósito y los casos de uso de cada componente y función. Además, se deben proporcionar ejemplos de uso en los comentarios para ilustrar cómo se espera que se utilicen las funciones.
- **Crear documentación clara y sin ambigüedades:** La documentación de la librería DEBE ser clara, concisa y sin ambigüedades, utilizando un lenguaje sencillo y directo. Se DEBE evitar el uso de jerga técnica innecesaria y explicar claramente los términos específicos del dominio. La documentación DEBE incluir ejemplos de código que demuestren cómo usar cada función o componente, así como casos de uso comunes.
- **Sistema de copiado vía CLI:** Los componentes tendrán la posibilidad de ser copiados (componentes copiables) a través de la CLI de la librería (npx tatians-ui add {componente}) para generar un boilerplate con la estructura de archivos y código base, que luego el usuario puede editar.
- **Comentarios estratégicos para IA:** Se DEBE incluir, cuando sea necesario, comentarios específicos dentro del código (por ejemplo, marcados con AI:) para indicar a los asistentes dónde realizar cambios, cómo modificar la API o qué archivos editar para cambiar estilos.
- **Arquitectura manipulable:** La estructura de archivos y la organización del código DEBEN ser predecibles y consistentes, siguiendo patrones estándar que los agentes de IA puedan aprender y anticipar. Esto incluye la ubicación de los componentes, estilos, tests y documentación dentro de la estructura del proyecto.

Nos inspiramos en librerías semejantes como HeroUI (librería UI) y Assistant UI (librería especializada en chat) que también ofrecen componentes copiables a través de CLI, lo que facilita la personalización y extensión de la librería por parte de los usuarios.

#### Diseñado para IA

* **Código explícito:** La IA puede leer y modificar directamente
* **Comentarios estratégicos:** Marcas "// AI: modifica aquí para cambiar X"
* **Estructura predecible:** Mismo patrón en todos los componentes

### XIV. Test First y especificaciones vivas ejecutables

Todo comportamiento de negocio nuevo o modificado accesible desde una interfaz de usuario MUST contar con cobertura E2E mediante escenarios ejecutables expresados en Gherkin, derivados de los escenarios y criterios de aceptación de la specification correspondiente.

Los escenarios MUST definirse antes de implementar el comportamiento que verifican y MUST mantenerse actualizados como parte del mismo incremento. La automatización MUST demostrar, cuando sea técnicamente aplicable, que el comportamiento esperado no se satisface antes de su implementación (RED) y que se satisface después de ella (GREEN).

Los escenarios MUST describir comportamientos observables en lenguaje del dominio, mantenerse independientes de los detalles de implementación y constituir documentación viva del comportamiento del producto.

La cobertura MUST contemplar los flujos exitosos, alternativos, errores y casos límite pertinentes al alcance. Cada escenario MUST clasificarse por dominio, capacidad y tipo de escenario, conforme a los guardrails aplicables. Los escenarios E2E y `@manual` MUST indicar además su nivel de ejecución (`@smoke`, `@sanity` o `@regression`). Los escenarios `@api`, `@unit` y `@build` MUST NOT llevarlo, porque sus pruebas se ejecutan independientemente de esos filtros.

MUST mantenerse trazabilidad entre los requisitos funcionales, criterios de aceptación y escenarios ejecutables. Los escenarios existentes MUST reutilizarse o actualizarse cuando representen el mismo comportamiento, evitando duplicaciones.

Una implementación MUST NOT considerarse completa mientras falten los escenarios automatizados aplicables o existan fallos de comportamiento sin resolver. Los escenarios pendientes, manuales o no ejecutados MUST NOT presentarse como evidencia de verificación exitosa.

El `.feature` MUST ser la única fuente de verdad de cada capacidad con interfaz de usuario. MUST contener todos sus requisitos, uno por `Rule:` con su texto normativo, y todos sus escenarios. Un escenario que no se verifica en el navegador MUST indicar su nivel con `@api`, `@unit`, `@build` o `@manual`. Cada escenario automatizado de integración, unidad o build MUST tener un test con su mismo nombre. Los requisitos MUST NOT duplicarse en otro documento permanente. El `spec.md` de un cambio es una propuesta temporal.

Las pruebas E2E complementan y no sustituyen las pruebas unitarias, de componentes, integración, contratos u otras verificaciones pertinentes.

### XV. Theming y Dark Mode
La librería soporta modo claro y oscuro de forma nativa.

#### Mecanismo
- El tema activo se controla mediante el atributo `data-theme` en `<html>` (`"light"` o `"dark"`).
- El cambio de tema reasigna los valores de los **tokens semánticos**, no crea nuevas variables.
- Fallback CSS-only: `@media (prefers-color-scheme: dark)` con selector `:root:not([data-theme])` para cuando JavaScript está deshabilitado.

#### API React
- **`<ThemeProvider>`**: Componente que provee contexto de theming a la aplicación. Soporta modo no controlado (`defaultTheme="system"`) y controlado (`theme={value}`).
- **`useTheme()`**: Hook que retorna `{ theme, setTheme, toggleTheme }`.
- **`themeScript`**: String con script inline anti-FOUC para inyectar en `<head>` antes del render.

#### Prioridad de resolución de tema
1. Preferencia guardada en `localStorage` (`ui-theme-preference`)
2. Preferencia del Sistema Operativo (`prefers-color-scheme`)
3. Tema por defecto (`light`)

#### Prevención de FOUC
Las aplicaciones que consumen la librería DEBEN inyectar el script anti-FOUC en el `<head>` del HTML para evitar flash blanco en modo oscuro.

**Rationale**: El soporte de dark mode es expectativa estándar de librerías UI modernas. La arquitectura basada en CSS Variables permite el cambio de tema sin JS runtime en el styling.

## Estándares de estructura (Structural Standards)

### Monorepo Architecture (Turborepo)
El proyecto organiza dependencias y builds mediante Turborepo:
- Workspace raíz: orchestración y configuración compartida
- `packages/ui/`: librería de componentes pública
- `apps/react-demo/`: aplicación de demostración (Vite)
- `apps/storybook/`: documentación interactiva (Storybook 7.6+)

Cada workspace tiene su propio package.json, tsconfig.json, scripts.

### Component Structure Standardized

Cada componente DEBE seguir esta estructura base:

```
    components/ComponentName/
    ├── ComponentName.tsx          # Componente principal
    ├── ComponentName.css          # Estilos (si aplica)
    ├── ComponentName.stories.tsx  # Storybook docs
    ├── ComponentName.test.tsx     # Vitest tests
    └── index.ts                   # Exportación con "use client"
```

Para componentes complejos (con hooks, tipos extensos o utilidades asociadas), se permiten archivos adicionales:

```
    components/ComponentName/
    ├── ComponentName.tsx          # Componente principal
    ├── ComponentName.css          # Estilos (si aplica)
    ├── ComponentName.stories.tsx  # Storybook docs
    ├── ComponentName.test.tsx     # Vitest tests
    ├── types.ts                   # Tipos exportables (opcional)
    ├── use*.ts                    # Hooks relacionados (opcional)
    ├── *.ts                       # Utilidades asociadas (opcional)
    └── index.ts                   # Exportación con "use client"
```

Para componentes simples, los tipos pueden vivir dentro del `.tsx` principal. Los archivos adicionales se justifican cuando mejoran la legibilidad y la reutilización.

Para hooks de la librería que no están acoplados a un componente específico, se pueden organizar en una carpeta `hooks/` dentro de `packages/ui/src/`.

Si el hook es exclusivo del layout o componente y no se usa en otros componentes, debería vivir dentro de la carpeta específica del layout o componente, no en hooks/ global.

components/: Componentes pequeños y reutilizables (Button, Input, Icon)
layout/: Componentes que definen la arquitectura de la página (AppLayout, Sidebar)
hooks/: Lógica reutilizable

### 🧠 AI-Friendly Templates System

Para copiado de componentes se adopta la estrategia de **archivos físicos** + **string replacement ligero**.

#### 📁 Filosofía

Los templates de componentes utilizan **archivos físicos** (`.tsx`, `.css`, `.test.tsx`) en lugar de strings embebidos en código o Handlebars. Esto garantiza:

- ✅ **Syntax highlighting** nativo en el IDE
- ✅ **Type checking** durante el desarrollo de templates
- ✅ **Legibilidad por IA** (el código es TypeScript/CSS real, no texto con interpolación)
- ✅ **Cero dependencias** (sin motores de templates como Handlebars)
- ✅ **Alineación con shadcn/ui** (estándar de la industria)

#### 📂 Estructura de Templates

```
packages/cli/src/templates/component-name/
├── {{componentName}}.tsx.template      ← Archivo TypeScript real
├── {{componentName}}.css.template       ← CSS real
├── {{componentName}}.test.tsx.template  ← Test real
└── index.ts.template                    ← Barrel export real
```

### Demostración en la demo app

Garantizar que todos los componentes de la librería tengan una demostración funcional y accesible en la aplicación demo, facilitando su prueba, documentación y validación visual.

Cada componente nuevo ComponentName DEBE tener una demostración implementada en `apps/react-demo/src/components/`, una página dedicada en `apps/react-demo/src/pages/` para mostrar su uso y una entrada 'Route' en apps/react-demo/src/App.tsx.

```
apps/react-demo/src/
├── components/
│   └── ComponentNameDemo.tsx      # Componente de demostración
│   └── SidebarDemo.tsx # Entrada en menú lateral
├── pages/
│   ├── ComponentNamePage.tsx # Página de demostración
├── App.tsx              # Rutas y menú lateral
```

Requisitos:
* Cada componente tiene una entrada única en el menú lateral (una entrada 'Route' en `apps/react-demo/src/App.tsx`) que apunta a su página de demostración.
* El label de la entrada en el menú lateral debe ser el nombre del componente (ej. "Button", "Input").
* El path debe ser /{nombre-componente} en minúsculas
* Incluye un icon representativo (puede ser emoji o icono de la librería)
* La página muestra y referencia al componente correspondiente

### Versioning & Release Management
Semver aplicado estrictamente:
- MAJOR: Cambios incompatibles en API de componentes, eliminación de componentes
- MINOR: Nuevos componentes, nuevas props (backward-compatible)
- PATCH: Bug fixes, documentación, refactoring sin cambios de API

Build output generado por tsup:
- ESM: `dist/index.js` (forma preferida de bundlers modernos)
- CJS: `dist/index.cjs` (compatibilidad legacy)
- Types: `dist/index.d.ts` + `dist/index.d.cts` (TypeScript declarations)
- Styles: `dist/styles.css` (todos los tokens y estilos de componentes)

### Feature directory structure (as defined in constitution) for Spec Driven Development
```
.specify/specs/{{ID}}-{{name}}/
├── spec.md # Requirements and user stories
├── plan.md # Technical plan
├── tasks.md # Breakdown of tasks
├── research.md # Technical research
└── contracts/ # TypeScript interfaces
├── ComponentProps.ts
└── ComponentClasses.ts
```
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
    pnpm lint     # Spec viva (lint:spec) + ESLint de packages/ui y de la suite E2E
    pnpm clean    # Reset de builds

### Documentation Requirements
- Cada componente debe tener historias en Storybook (`.stories.tsx`)
- Props deben estar documentadas con JSDoc
- Todos los cambios notables deben documentarse en `CHANGELOG.md` siguiendo [Keep a Changelog](https://keepachangelog.com/)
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
5. Trasladar el cambio a `docs/policies/constitution.md`, con la misma versión

### Compliance Validation (Definition of Done)
Todo PR que agregue componentes nuevos debe verificar:
- ✅ Cumple todos los principios (Test, TypeScript Strict, etc.)
- ✅ Estructura de archivo sigue estándar
- ✅ Tests pasan (mínimo 60% coverage)
- ✅ Accesibilidad verificada (WCAG 2.1 AA)
- ✅ Compatible con Next.js (directiva "use client" presente)
- ✅ Los componentes DEBEN permitir la extensión de estilos sin perder su apariencia base ("Extensible Styles").
- ✅ Los componentes DEBEN ser stateless por defecto ("Stateless components"), dejando el manejo del estado al consumidor.
- ✅ Los componentes DEBEN implementar el patrón "controlled component" de React, dando control total al consumidor.
- ✅ Documentado en Storybook
- ✅ El componente tiene su demostración implementada en /apps/react-demo
- ✅ Usa exclusivamente tokens semánticos (nunca primitivos ni valores hardcodeados)
- ✅ Todas las propiedades visuales usan tokens CSS (`--ui-*`)
- ✅ Documentado en Storybook
- ✅ Ejemplos de uso en la demo app (`apps/react-demo/src/App.tsx`)
- ✅ Los componentes están exportados desde `packages/ui/src/index.ts` 
- ✅ Los componentes respetan el Sistema de Design Tokens y Theming
- ✅ Los componentes siguen la convención de clases BEM simplificada (`.ui-component`)
- ✅ Los componentes son responsive (se adaptan a diferentes viewports)
- ✅ README.md actualizado (si aplica al componente)

Esta Constitución supersede cualquier otra guía de desarrollo. En caso de conflicto, los Principios aplican.

**Version**: 1.2.2 | **Ratified**: 2026-02-10 | **Last Amended**: 2027-01-01
