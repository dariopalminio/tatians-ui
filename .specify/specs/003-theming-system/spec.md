# Feature Specification: Sistema de Design Tokens y Theming

**Feature Branch**: `feat/003-theming-system`
**Created**: 2026-02-12
**Author**: Technical Product Manager
**Status**: implemented

## 1. Contexto y Propósito

La librería ya cuenta con un archivo `styles.css` con variables CSS básicas (colores, tipografía, radios) consumidas por el componente Button. Sin embargo, este sistema es plano, no soporta modo oscuro, no tiene arquitectura de tokens en capas y carece de categorías completas de design tokens.

El objetivo de esta feature es **reemplazar ese sistema inicial por una arquitectura de Design Tokens profesional y un motor de theming** que permita:

1. Tokens organizados en dos niveles (primitivos y semánticos) cubriendo **todas** las dimensiones visuales.
2. Soporte nativo de modo claro/oscuro con detección automática, persistencia y prevención de FOUC.
3. Una API React (`ThemeProvider` + `useTheme`) para que los consumidores controlen el tema.
4. Migración transparente de los componentes existentes (Button) a los nuevos tokens.

**Tecnología base:** CSS Variables nativas. PROHIBIDO CSS-in-JS runtime, preprocesadores para intercambio de temas en runtime.

---

## 2. User Scenarios & Testing *(mandatory)*

### User Story 1 — Design Tokens completos (Priority: P0)

**Como desarrollador de la librería**, quiero un sistema de Design Tokens estructurado en dos niveles (primitivo y semántico) que cubra color, spacing, tipografía y border-radius, para que todos los componentes compartan un vocabulario visual consistente y modificable desde un solo lugar.

**Why this priority**: Es el cimiento sobre el que se construye todo lo demás. Sin tokens formalizados, no se puede construir theming, modo oscuro ni componentes consistentes.

**Independent Test**: Se puede verificar importando `styles.css` y comprobando que las variables CSS existen en `:root`, que los tokens semánticos referencian a los primitivos, y que el componente Button existente sigue funcionando con los nuevos tokens.

**Acceptance Scenarios**:

1. **Given** un proyecto que importa `@tatians-react-ui-lib/ui/styles.css`, **When** inspecciono `:root` en el navegador, **Then** existen tokens primitivos para cada categoría (color, spacing, typography, radius) con el prefijo `--ui-palette-*` y tokens semánticos con prefijo `--ui-{categoría}-*`.
2. **Given** el componente Button existente, **When** se migra a los nuevos tokens semánticos, **Then** su apariencia visual no cambia (regresión visual cero) y sus tests existentes siguen pasando.
3. **Given** un token semántico `--ui-bg-surface`, **When** un desarrollador lo usa en su CSS, **Then** obtiene el color de fondo correcto sin necesidad de conocer el valor hex subyacente.

---

### User Story 2 — Modo oscuro con detección automática (Priority: P0)

**Como desarrollador de aplicaciones**, quiero que la librería detecte automáticamente la preferencia de color del sistema operativo del usuario y aplique el tema correspondiente, para ofrecer una experiencia nativa sin configuración extra.

**Why this priority**: Es el caso de uso más común del theming. El 90% de los usuarios espera que una librería moderna soporte modo oscuro out-of-the-box.

**Independent Test**: Se puede verificar cambiando `prefers-color-scheme` en DevTools y observando que los colores de la UI cambian instantáneamente.

**Acceptance Scenarios**:

1. **Given** un usuario con OS en modo oscuro y sin preferencia manual guardada, **When** carga la aplicación por primera vez, **Then** la UI se renderiza en modo oscuro sin flash blanco (FOUC).
2. **Given** un usuario con la app abierta y sin preferencia manual, **When** cambia la configuración de color del OS en vivo, **Then** la UI reacciona instantáneamente al nuevo modo.
3. **Given** JavaScript deshabilitado, **When** el usuario carga la app, **Then** el tema responde a `prefers-color-scheme` via CSS puro (fallback elegante).

---

### User Story 3 — ThemeProvider y useTheme (Priority: P0)

**Como desarrollador de aplicaciones**, quiero una API React (`ThemeProvider` + `useTheme`) que me permita controlar el tema de la aplicación de forma programática, para poder integrar el toggle de tema en mi UI y persistir la preferencia del usuario.

**Why this priority**: Sin una API React, los consumidores tendrían que manipular `data-theme` y `localStorage` manualmente, lo cual es frágil y no estándar.

**Independent Test**: Se puede verificar montando `<ThemeProvider>`, llamando a `useTheme().setTheme('dark')` en un test, y comprobando que `document.documentElement` tiene `data-theme="dark"` y `localStorage` contiene la preferencia.

**Acceptance Scenarios**:

1. **Given** una app envuelta en `<ThemeProvider>`, **When** un componente hijo llama a `useTheme()`, **Then** recibe `{ theme, setTheme, toggleTheme }` con tipos TypeScript correctos.
2. **Given** `<ThemeProvider defaultTheme="system">`, **When** el usuario no tiene preferencia guardada, **Then** el tema se resuelve según `prefers-color-scheme` del OS.
3. **Given** `<ThemeProvider enablePersistence={true}>`, **When** el usuario cambia el tema y recarga la página, **Then** el tema persiste vía `localStorage` y no hay FOUC.
4. **Given** dos pestañas abiertas de la misma app, **When** el usuario cambia el tema en una pestaña, **Then** la otra pestaña se sincroniza automáticamente via evento `storage`.

**API esperada del consumer:**

```tsx
// Uso básico — tema automático con persistencia
<ThemeProvider defaultTheme="system" enablePersistence={true}>
  <App />
</ThemeProvider>

// Uso controlado — estado externo (Redux, Zustand, URL)
const [theme, setTheme] = useState<'light' | 'dark'>('light');
<ThemeProvider theme={theme} onThemeChange={setTheme}>
  <App />
</ThemeProvider>

// Hook dentro de cualquier componente hijo
const { theme, setTheme, toggleTheme } = useTheme();
```

---

### User Story 4 — Componente ThemeToggle (Priority: P1)

**Como desarrollador de aplicaciones**, quiero un componente `ThemeToggle` listo para usar que permita a los usuarios finales cambiar entre modo claro y oscuro con un solo clic, sin tener que implementar la lógica de theming desde cero.

**Why this priority**: Es un componente de conveniencia. El ThemeProvider + useTheme (P0) ya permite construir un toggle custom. Este componente ahorra tiempo pero no es bloqueante.

**Independent Test**: Se puede verificar renderizando `<ThemeToggle />` dentro de un `<ThemeProvider>`, haciendo clic, y comprobando que el tema cambia y el ícono visual se actualiza.

**Acceptance Scenarios**:

1. **Given** un `<ThemeToggle />` renderizado en modo claro, **When** el usuario hace clic, **Then** el tema cambia a oscuro, el ícono visual se actualiza, y la preferencia se persiste.
2. **Given** un `<ThemeToggle />`, **When** el usuario navega con teclado (Tab + Enter/Space), **Then** el componente es activable y anuncia el cambio de estado a lectores de pantalla.
3. **Given** un `<ThemeToggle testId="my-toggle" />`, **When** se inspecciona el DOM, **Then** el elemento tiene `data-testid="my-toggle"`.
4. **Given** un `<ThemeToggle />` sin `testId`, **When** se inspecciona el DOM, **Then** el elemento tiene `data-testid="theme-toggle"` por defecto.

---

### User Story 5 — Shadows/Elevation tokens (Priority: P1)

**Como desarrollador de la librería**, quiero tokens de sombra/elevación definidos como variables CSS, para que componentes como modales, dropdowns y cards tengan profundidad visual consistente y adaptable al modo claro/oscuro.

**Why this priority**: No es bloqueante para el sistema base. Los tokens de sombra son necesarios para componentes de capa superior (modales, popovers) que aún no existen en la librería. Puede implementarse después del sistema core.

**Independent Test**: Se puede verificar comprobando que las variables `--ui-shadow-*` existen y cambian de valor entre temas claro y oscuro.

**Acceptance Scenarios**:

1. **Given** el tema claro activo, **When** un componente usa `var(--ui-shadow-md)`, **Then** obtiene una sombra sutil adecuada para fondo claro.
2. **Given** el tema oscuro activo, **When** el mismo componente usa `var(--ui-shadow-md)`, **Then** obtiene una sombra adaptada para fondo oscuro (más difusa o con opacidad diferente).

---

### Edge Cases

- **`localStorage` no disponible:** En modo incógnito o con storage lleno, `localStorage.setItem` puede lanzar excepción. El sistema debe funcionar sin persistencia (fallback a detección de OS).
- **SSR / Hydration mismatch:** Si el servidor renderiza "light" pero el cliente detecta "dark", puede haber mismatch de hidratación. El script anti-FOUC debe resolverlo antes de la hidratación de React.
- **Múltiples ThemeProviders anidados:** Se PROHÍBE. El ThemeProvider debe lanzar error en desarrollo si detecta un provider padre ya existente.
- **Props conflictivas en ThemeToggle:** Si se pasa una prop no válida, el componente debe hacer fallback al comportamiento por defecto sin romperse.
- **Cambio en vivo del OS:** Si el usuario cambia su configuración de OS de claro a oscuro con la app abierta, y no ha establecido una preferencia manual, la app debe reaccionar instantáneamente.
- **JavaScript deshabilitado:** El sistema debe tener un fallback elegante usando `prefers-color-scheme` en CSS puro (sin JS, el tema del OS se respeta).

---

## 3. Requisitos Funcionales (Functional Requirements)

### FR-01: Arquitectura de Tokens en Dos Niveles

El sistema debe implementar una arquitectura de doble capa para las variables CSS:

1. **Nivel Primitivo (Palette Tokens):** Valores base que definen la escala cruda.
   - *Restricción:* No se deben usar directamente en componentes UI.
   - *Nomenclatura:* `--ui-palette-{nombre}-{escala}`
   - *Ejemplo:* `--ui-palette-brand-500`, `--ui-palette-neutral-100`

2. **Nivel Semántico (Alias Tokens):** Referencia a los tokens primitivos según su función.
   - *Uso:* Estos son los **únicos** tokens permitidos dentro de los componentes.
   - *Nomenclatura:* `--ui-{categoría}-{propósito}`
   - *Ejemplo:* `--ui-bg-surface`, `--ui-fg-default`, `--ui-border-subtle`

### FR-02: Categorías de Design Tokens

El sistema DEBE definir tokens en las siguientes categorías:

#### FR-02a: Color Tokens (P0)

Tokens semánticos mínimos requeridos por categoría:

| Categoría | Tokens semánticos requeridos | Descripción |
|---|---|---|
| **Background (bg)** | `surface`, `surface-raised`, `muted`, `primary`, `danger` | Fondos de página, tarjetas, modales, elementos destacados |
| **Foreground (fg)** | `default`, `muted`, `on-primary`, `on-danger`, `link` | Texto principal, secundario, sobre colores de acción |
| **Border** | `default`, `subtle`, `focus`, `danger` | Bordes de elementos, estados de foco |
| **Action** | `primary`, `primary-hover`, `primary-active`, `secondary`, `secondary-hover`, `secondary-active`, `danger`, `danger-hover`, `danger-active` | Colores de elementos interactivos |
| **Status** | `success`, `warning`, `error`, `info` | Indicadores de estado |

Escalas primitivas requeridas: `brand`, `neutral`, `error`, `success`, `warning`.

#### FR-02b: Spacing Tokens (P0)

Escala de spacing basada en un sistema consistente (ej. múltiplos de 4px o escala geométrica).

| Token | Propósito |
|---|---|
| `--ui-space-xs` | Padding interno mínimo, gaps compactos |
| `--ui-space-sm` | Padding de botones small, separación entre ícono y texto |
| `--ui-space-md` | Padding estándar de componentes |
| `--ui-space-lg` | Separación entre secciones, padding de cards |
| `--ui-space-xl` | Separación entre bloques principales |

*Nota: Los valores concretos (4px, 8px, etc.) se definirán durante la fase de implementación.*

#### FR-02c: Typography Tokens (P0)

| Token | Propósito |
|---|---|
| `--ui-font-family` | Familia tipográfica base del sistema |
| `--ui-font-family-mono` | Familia tipográfica monoespaciada (code) |
| `--ui-font-size-xs` | Texto auxiliar, badges, captions |
| `--ui-font-size-sm` | Labels, texto secundario |
| `--ui-font-size-md` | Texto base de componentes |
| `--ui-font-size-lg` | Títulos de sección, headings pequeños |
| `--ui-font-size-xl` | Headings principales |
| `--ui-font-weight-normal` | Peso base |
| `--ui-font-weight-medium` | Énfasis moderado |
| `--ui-font-weight-bold` | Headings, énfasis fuerte |
| `--ui-line-height-tight` | Headings, texto compacto |
| `--ui-line-height-normal` | Texto base |
| `--ui-line-height-relaxed` | Texto de lectura, párrafos |

#### FR-02d: Border Radius Tokens (P0)

| Token | Propósito |
|---|---|
| `--ui-radius-none` | Sin redondeo (0) |
| `--ui-radius-sm` | Redondeo sutil (badges, chips) |
| `--ui-radius-md` | Redondeo estándar (botones, inputs) |
| `--ui-radius-lg` | Redondeo pronunciado (cards, modales) |
| `--ui-radius-full` | Circular (avatares, pills) |

#### FR-02e: Shadow/Elevation Tokens (P1 — puede implementarse después)

| Token | Propósito |
|---|---|
| `--ui-shadow-sm` | Elevación sutil (botones hover, cards flat) |
| `--ui-shadow-md` | Elevación media (dropdowns, popovers) |
| `--ui-shadow-lg` | Elevación alta (modales, drawers) |

*Los valores de sombra DEBEN adaptarse entre tema claro y oscuro (en modo oscuro las sombras suelen ser más difusas o de menor opacidad).*

### FR-03: Implementación de Modo Oscuro (Dark Mode)

- El sistema debe utilizar la media query `prefers-color-scheme` para la detección automática.
- El cambio de tema debe **reasignar los valores de los Tokens Semánticos**, no crear nuevas variables.
- Mecanismo CSS: `:root` / `[data-theme="light"]` para claro, `[data-theme="dark"]` para oscuro.
- `--ui-bg-surface` apunta a un color claro en `light` y a un color oscuro en `dark`.

### FR-04: Persistencia y Control Manual

- El atributo `data-theme` en `<html>` controla el tema activo.
- La preferencia manual del usuario se guarda en `localStorage`.
- **Prioridad de resolución:**
  1. Preferencia guardada en `localStorage`.
  2. Preferencia del Sistema Operativo (`prefers-color-scheme`).
  3. Tema por defecto (`light`).

### FR-05: Prevención de FOUC (Flash of Unstyled Content)

- Se debe inyectar un script inline de detección de tema en el `<head>` del HTML, **antes** de que se renderice cualquier contenido visual.
- Este script lee `localStorage` y/o `prefers-color-scheme` y aplica `data-theme` al `<html>` de forma síncrona.
- El ThemeProvider debe documentar cómo integrar este script en Next.js y Vite.

### FR-06: ThemeProvider Component (P0)

- Componente React que provee contexto de theming a toda la aplicación.
- Debe incluir directiva `"use client"` para compatibilidad con Next.js App Router.
- **Props requeridas:**

| Prop | Tipo | Default | Descripción |
|---|---|---|---|
| `defaultTheme` | `'light' \| 'dark' \| 'system'` | `'system'` | Tema inicial (no controlado) |
| `theme` | `'light' \| 'dark'` | — | Tema controlado externamente |
| `onThemeChange` | `(theme: 'light' \| 'dark') => void` | — | Callback al cambiar tema |
| `enablePersistence` | `boolean` | `true` | Persiste en localStorage |
| `children` | `ReactNode` | — | Contenido de la aplicación |

### FR-07: useTheme Hook (P0)

- Hook que permite a los componentes hijos acceder y controlar el tema.
- **Retorno:**

| Propiedad | Tipo | Descripción |
|---|---|---|
| `theme` | `'light' \| 'dark'` | Tema actualmente resuelto |
| `setTheme` | `(theme: 'light' \| 'dark') => void` | Establece un tema específico |
| `toggleTheme` | `() => void` | Alterna entre claro y oscuro |

- Si se llama fuera de un `ThemeProvider`, debe lanzar un error descriptivo en desarrollo.

### FR-08: ThemeToggle Component (P1)

- Componente visual para que el usuario final cambie entre temas.
- **Props requeridas:**

| Prop | Tipo | Default | Descripción |
|---|---|---|---|
| `testId` | `string` | `'theme-toggle'` | Atributo `data-testid` |
| `onThemeChange` | `(theme: 'light' \| 'dark') => void` | — | Callback adicional al cambiar |

- **Accesibilidad:**
  - Atributos: `role="switch"`, `aria-checked`, `aria-label`.
  - Navegable por teclado (Tab, Enter/Space).
  - Contraste WCAG AA mínimo 4.5:1.
  - Soporte para `prefers-reduced-motion`.

### FR-09: Migración del componente Button

- El componente Button (spec 002) debe migrarse para consumir los nuevos tokens semánticos.
- La migración NO debe alterar la API pública del Button ni su apariencia visual.
- Los tests existentes del Button deben seguir pasando sin modificación.

### FR-10: Convención de Nomenclatura CSS

| Nivel | Formato | Ejemplo |
|---|---|---|
| Primitivo | `--ui-palette-{color}-{scale}` | `--ui-palette-brand-500` |
| Semántico | `--ui-{categoría}-{propósito}` | `--ui-bg-surface`, `--ui-fg-default` |
| Componente | `--ui-{componente}-{propiedad}-{estado?}` | `--ui-button-bg-hover` |
| Spacing | `--ui-space-{size}` | `--ui-space-md` |
| Typography | `--ui-font-{propiedad}` | `--ui-font-size-md` |
| Radius | `--ui-radius-{size}` | `--ui-radius-md` |
| Shadow | `--ui-shadow-{size}` | `--ui-shadow-md` |

**Modos:**
- Modo claro: `:root` o `[data-theme="light"]`
- Modo oscuro: `[data-theme="dark"]`

---

## 4. Restricciones de Diseño (Design Constraints)

### Paleta de color corporativa

- El **color base primario** de la librería debe ser violeta/púrpura.
- Referencia de identidad: `#7F51D6` (violeta principal). Los valores concretos para cada escala y token se definirán durante la fase de plan/implementación, cumpliendo WCAG AA.
- El agente de implementación debe proponer una paleta completa (escalas de 50 a 900 para brand, neutral, error, success, warning) que sea moderna, accesible y estéticamente agradable.

### Tecnología

- OBLIGATORIO: CSS Variables nativas.
- PROHIBIDO: CSS-in-JS runtime (styled-components, emotion, etc.).
- PROHIBIDO: Preprocesadores para lógica de intercambio de temas en runtime.
- PROHIBIDO: Hardcodear colores, spacing, radius o tokens visuales en componentes.
- OBLIGATORIO: Convención de clases BEM para componentes de theming.
- OBLIGATORIO: Los tokens CSS se exportan como parte del build público en `dist/styles.css`.

### Valores concretos diferidos

Los valores hexadecimales/HSL/RGB concretos para cada token **no se definen en este spec**. Se definirán durante la fase de `/plan` o `/implement`, donde se propondrá una paleta completa que cumpla con los ratios de contraste WCAG AA.

---

## 5. Compatibilidad y Restricciones Técnicas

- **Next.js:** Componentes interactivos (ThemeProvider, ThemeToggle) DEBEN incluir `"use client"`.
- **SSR:** El script anti-FOUC debe funcionar tanto en Next.js como en Vite. El ThemeProvider no debe causar hydration mismatch.
- **TypeScript Strict:** Todos los tipos deben exportarse: `Theme`, `ThemeMode`, `ThemeProviderProps`, `ThemeToggleProps`, `UseThemeReturn`.
- **Build output:** Tokens CSS incluidos en `dist/styles.css`. Componentes y tipos en `dist/index.mjs`, `dist/index.cjs`, `dist/index.d.ts`.
- **Bundle size:** ThemeToggle < 5KB gzipped. ThemeProvider + useTheme < 3KB gzipped.

---

## 6. Out of Scope (Fuera de Alcance)

Explícitamente NO se incluye en esta feature:

- Múltiples temas custom (solo light/dark).
- Editor visual de temas.
- Temas por ruta o por componente (el tema es global).
- Tokens de animación/motion.
- Tokens de z-index.
- Sincronización con librerías de estado externas (Redux, Zustand) — se resuelve con el modo controlado del ThemeProvider.

---

## 7. Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-01**: Existen tokens CSS primitivos y semánticos para las 5 categorías (color, spacing, typography, radius, shadow) con la nomenclatura `--ui-*` definida.
- **SC-02**: Cambiar `data-theme` en `<html>` cambia instantáneamente todos los colores de la interfaz sin recargar.
- **SC-03**: Al recargar la página en modo oscuro, no hay flash blanco visible (FOUC).
- **SC-04**: Los componentes usan exclusivamente tokens semánticos (`var(--ui-bg-surface)`), nunca valores fijos ni tokens primitivos.
- **SC-05**: Los colores elegidos cumplen con ratio de contraste WCAG AA (4.5:1 para texto, 3:1 para elementos UI).
- **SC-06**: El componente Button existente funciona idénticamente con los nuevos tokens (regresión visual cero, tests pasando).
- **SC-07**: `useTheme()` retorna tipos TypeScript correctos y funciona dentro de `ThemeProvider`.
- **SC-08**: La preferencia de tema persiste entre recargas vía `localStorage`.
- **SC-09**: Tests unitarios (Vitest + RTL) y E2E (Playwright) cubren: cambio de tema, persistencia, detección de OS, sincronización entre pestañas.
- **SC-10**: Storybook documenta el sistema de tokens (visual) y los componentes ThemeProvider/ThemeToggle.
- **SC-11**: Tipos exportados: `Theme`, `ThemeMode`, `ThemeProviderProps`, `ThemeToggleProps`, `UseThemeReturn`.
- **SC-12**: Todos los componentes de theming tienen `data-testid` (ThemeToggle: `"theme-toggle"` por defecto, sobrescribible via prop `testId`).
