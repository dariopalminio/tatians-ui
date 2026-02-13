# Implementation Plan: Sistema de Design Tokens y Theming

**Branch**: `feat/003-theming-system` | **Date**: 2026-02-12 | **Spec**: `specs/003-theming-system/spec.md`
**Input**: Feature specification from `/specs/003-theming-system/spec.md`

## Summary

Reemplazar el sistema plano de CSS Variables actual (`styles.css` con ~15 tokens de color/tipografía/radius) por una arquitectura de Design Tokens profesional en dos niveles (primitivo + semántico) cubriendo 5 categorías (color, spacing, typography, radius, shadow), con motor de theming light/dark, API React (`ThemeProvider` + `useTheme`), componente `ThemeToggle`, y migración no-breaking del componente Button existente.

## Technical Context

**Language/Version**: TypeScript 5+ (Strict Mode), React 18.2+
**Primary Dependencies**: React, clsx (ya existente). Cero dependencias nuevas de runtime.
**Storage**: `localStorage` (persistencia de preferencia de tema)
**Testing**: Vitest + React Testing Library (unitarios), Playwright (E2E)
**Target Platform**: Navegadores modernos, Next.js 13.4+ (App Router), Vite
**Project Type**: Monorepo (Turborepo) — `packages/ui` (librería), `apps/demo`, `apps/storybook`
**Performance Goals**: ThemeProvider + useTheme < 3KB gzip, ThemeToggle < 5KB gzip. Cambio de tema < 16ms (un frame).
**Constraints**: CSS Variables nativas. Zero-runtime styling. PROHIBIDO CSS-in-JS. Compatible SSR (sin hydration mismatch).
**Scale/Scope**: ~5 archivos CSS nuevos/modificados, ~4 componentes/hooks React nuevos, ~1 componente migrado (Button).

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principio | Estado | Notas |
|---|---|---|
| **I. Código limpio (DRY, KISS, YAGNI)** | OK | Tokens centralizados eliminan hardcoding. Estructura simple de 2 capas. |
| **II. Estándares de código** | OK | PascalCase para componentes (ThemeProvider, ThemeToggle). BEM para CSS (`ui-theme-toggle`). TypeScript strict. |
| **III. Accessibility-First (WCAG 2.1 AA)** | OK | ThemeToggle con role="switch", aria-checked, aria-label, focus-visible, prefers-reduced-motion. Contraste AA validado. |
| **IV. TypeScript Strict (NON-NEGOTIABLE)** | OK | Tipos exportados: `Theme`, `ThemeMode`, `ThemeProviderProps`, `ThemeToggleProps`, `UseThemeReturn`. Sin `any`. |
| **V. Test Obligatorio** | OK | Vitest + RTL para ThemeProvider/useTheme/ThemeToggle. Playwright E2E para flujo completo. |
| **VI. Testing IDs como API pública** | OK | ThemeToggle genera `data-testid="theme-toggle"` por defecto, sobrescribible con prop `testId`. |
| **VII. CSS plano + Zero-Runtime** | OK | Tokens en CSS Variables nativas. Sin CSS-in-JS. Sin lógica de estilos en JS. BEM para clases. Build incluido en `dist/styles.css`. |
| **VIII. Compatibilidad Next.js** | OK | `"use client"` en ThemeProvider, ThemeToggle, useTheme. Script anti-FOUC documentado para Next.js y Vite. |

## Project Structure

### Documentation (this feature)

```text
specs/003-theming-system/
├── spec.md              # Especificación de requerimientos
└── plan.md              # Este archivo (plan de implementación)
```

Nota: siempre ten en cuenta constitution.md

### Source Code (repository root)

```text
packages/ui/src/
├── tokens/                          # NUEVO — Design Tokens CSS
│   ├── primitives.css               # Palette tokens (brand, neutral, error, success, warning)
│   ├── semantic-light.css           # Semantic tokens para tema claro
│   ├── semantic-dark.css            # Semantic tokens para tema oscuro
│   ├── spacing.css                  # Spacing tokens (xs → xl)
│   ├── typography.css               # Font family, size, weight, line-height
│   ├── radius.css                   # Border radius tokens
│   └── shadows.css                  # Shadow/elevation tokens (P1)
│
├── components/
│   ├── Button/                      # EXISTENTE — Migrar a tokens semánticos
│   │   ├── Button.tsx
│   │   ├── Button.css               # Migrar var(--ui-color-*) → var(--ui-action-*)
│   │   ├── Button.stories.tsx
│   │   ├── Button.test.tsx
│   │   └── index.ts
│   │
│   ├── ThemeProvider/               # NUEVO — Motor de theming React
│   │   ├── ThemeProvider.tsx         # Context provider + lógica de resolución de tema
│   │   ├── ThemeProvider.test.tsx    # Tests unitarios
│   │   ├── ThemeProvider.stories.tsx # Storybook docs
│   │   ├── useTheme.ts              # Hook público
│   │   ├── theme-script.ts          # Script anti-FOUC (exportado como string)
│   │   ├── types.ts                 # Theme, ThemeMode, ThemeProviderProps, UseThemeReturn
│   │   └── index.ts                 # "use client" + re-exports
│   │
│   └── ThemeToggle/                 # NUEVO (P1) — Componente visual de toggle
│       ├── ThemeToggle.tsx
│       ├── ThemeToggle.css
│       ├── ThemeToggle.test.tsx
│       ├── ThemeToggle.stories.tsx
│       └── index.ts                 # "use client" + re-exports
│
├── styles.css                       # MODIFICAR — Punto de entrada que importa todos los tokens
└── index.ts                         # MODIFICAR — Agregar exports de ThemeProvider, useTheme, ThemeToggle, tipos

apps/demo/src/
├── main.tsx                         # MODIFICAR — Envolver en ThemeProvider
├── main.css                         # MODIFICAR — Eliminar overrides, usar nuevo sistema
└── App.tsx                          # MODIFICAR — Agregar ThemeToggle, demo de tokens
```

**Structure Decision**: Se usa la estructura de monorepo existente. Los tokens se separan en `tokens/` para organización pero se agregan a través de `styles.css` como único punto de entrada CSS. Los componentes de theming siguen la convención existente de directorio por componente.

---

## Phase 0: Design Tokens CSS (P0 — Cimiento)

Todo el sistema se construye sobre esta base. No tiene dependencia de React.

### 0.1 Definir paleta de color primitiva

**Archivo**: `packages/ui/src/tokens/primitives.css`

Definir escalas de 50 a 950 para cada familia de color:

| Familia | Base de referencia | Uso |
|---|---|---|
| `brand` | Violeta `#7F51D6` como ~500 | Color primario de identidad |
| `neutral` | Grises balanceados | Texto, fondos, bordes |
| `error` | Rojo | Estados de error/danger |
| `success` | Verde | Confirmación, éxito |
| `warning` | Ámbar/naranja | Advertencias |

```css
/* Ejemplo de estructura (valores concretos a definir en implementación) */
:root {
  /* Brand — Violeta */
  --ui-palette-brand-50: /* lightest */;
  --ui-palette-brand-100: ...;
  --ui-palette-brand-200: ...;
  --ui-palette-brand-300: ...;
  --ui-palette-brand-400: ...;
  --ui-palette-brand-500: /* ~#7F51D6 — referencia base */;
  --ui-palette-brand-600: ...;
  --ui-palette-brand-700: ...;
  --ui-palette-brand-800: ...;
  --ui-palette-brand-900: ...;
  --ui-palette-brand-950: /* darkest */;

  /* Neutral, Error, Success, Warning — misma estructura */
}
```

**Criterio de validación**: Cada par de colores usado en texto/fondo debe cumplir ratio WCAG AA (4.5:1 texto normal, 3:1 texto grande/UI).

### 0.2 Definir tokens semánticos de color (light + dark)

**Archivos**: `tokens/semantic-light.css`, `tokens/semantic-dark.css`

Mapeo semántico que reasigna tokens primitivos según el tema:

```css
/* semantic-light.css */
:root, [data-theme="light"] {
  /* Background */
  --ui-bg-surface:        var(--ui-palette-neutral-50);
  --ui-bg-surface-raised: var(--ui-palette-neutral-100);
  --ui-bg-muted:          var(--ui-palette-neutral-200);
  --ui-bg-primary:        var(--ui-palette-brand-500);
  --ui-bg-danger:         var(--ui-palette-error-500);

  /* Foreground */
  --ui-fg-default:        var(--ui-palette-neutral-900);
  --ui-fg-muted:          var(--ui-palette-neutral-500);
  --ui-fg-on-primary:     var(--ui-palette-neutral-50);
  --ui-fg-on-danger:      var(--ui-palette-neutral-50);
  --ui-fg-link:           var(--ui-palette-brand-600);

  /* Border */
  --ui-border-default:    var(--ui-palette-neutral-200);
  --ui-border-subtle:     var(--ui-palette-neutral-100);
  --ui-border-focus:      var(--ui-palette-brand-500);
  --ui-border-danger:     var(--ui-palette-error-500);

  /* Action */
  --ui-action-primary:         var(--ui-palette-brand-500);
  --ui-action-primary-hover:   var(--ui-palette-brand-600);
  --ui-action-primary-active:  var(--ui-palette-brand-700);
  --ui-action-secondary:       var(--ui-palette-neutral-500);
  --ui-action-secondary-hover: var(--ui-palette-neutral-600);
  --ui-action-secondary-active:var(--ui-palette-neutral-700);
  --ui-action-danger:          var(--ui-palette-error-500);
  --ui-action-danger-hover:    var(--ui-palette-error-600);
  --ui-action-danger-active:   var(--ui-palette-error-700);

  /* Status */
  --ui-status-success:    var(--ui-palette-success-500);
  --ui-status-warning:    var(--ui-palette-warning-500);
  --ui-status-error:      var(--ui-palette-error-500);
  --ui-status-info:       var(--ui-palette-brand-400);
}

/* semantic-dark.css — Misma estructura, valores invertidos */
[data-theme="dark"] {
  --ui-bg-surface:        var(--ui-palette-neutral-900);
  --ui-bg-surface-raised: var(--ui-palette-neutral-800);
  /* ... etc. */
}
```

**Fallback CSS-only para `prefers-color-scheme`:**

```css
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    /* Mismos valores que [data-theme="dark"] */
  }
}
```

Esto garantiza que sin JavaScript, el tema responda al OS.

### 0.3 Definir tokens de spacing

**Archivo**: `packages/ui/src/tokens/spacing.css`

Escala basada en múltiplos de 4px (sistema de 4-point grid):

```css
:root {
  --ui-space-xs:  4px;   /* 0.25rem */
  --ui-space-sm:  8px;   /* 0.5rem  */
  --ui-space-md:  16px;  /* 1rem    */
  --ui-space-lg:  24px;  /* 1.5rem  */
  --ui-space-xl:  32px;  /* 2rem    */
}
```

### 0.4 Definir tokens de tipografía

**Archivo**: `packages/ui/src/tokens/typography.css`

```css
:root {
  /* Family */
  --ui-font-family:      system-ui, -apple-system, sans-serif;
  --ui-font-family-mono: ui-monospace, 'Cascadia Code', 'Fira Code', monospace;

  /* Size — escala modular */
  --ui-font-size-xs:  0.75rem;   /* 12px */
  --ui-font-size-sm:  0.875rem;  /* 14px */
  --ui-font-size-md:  1rem;      /* 16px */
  --ui-font-size-lg:  1.25rem;   /* 20px */
  --ui-font-size-xl:  1.5rem;    /* 24px */

  /* Weight */
  --ui-font-weight-normal: 400;
  --ui-font-weight-medium: 500;
  --ui-font-weight-bold:   700;

  /* Line height */
  --ui-line-height-tight:   1.25;
  --ui-line-height-normal:  1.5;
  --ui-line-height-relaxed: 1.75;
}
```

### 0.5 Definir tokens de border-radius

**Archivo**: `packages/ui/src/tokens/radius.css`

```css
:root {
  --ui-radius-none: 0;
  --ui-radius-sm:   4px;
  --ui-radius-md:   8px;
  --ui-radius-lg:   12px;
  --ui-radius-full: 9999px;
}
```

### 0.6 Refactorizar `styles.css` como agregador

**Archivo**: `packages/ui/src/styles.css`

Reemplazar el contenido actual por imports:

```css
/* ==========================================================================
   Design Tokens — Entry Point
   Importa todos los tokens en el orden correcto.
   ========================================================================== */

@import "./tokens/primitives.css";
@import "./tokens/semantic-light.css";
@import "./tokens/semantic-dark.css";
@import "./tokens/spacing.css";
@import "./tokens/typography.css";
@import "./tokens/radius.css";
/* @import "./tokens/shadows.css";  ← P1, descomentar cuando se implemente */
```

**Validación**: El build de `tsup` debe resolver los `@import` y generar un único `dist/styles.css`.

---

## Phase 1: Migración del componente Button (P0 — Regresión Cero)

Migrar el Button para que use tokens semánticos sin alterar su apariencia visual ni su API pública.

### 1.1 Migrar `Button.css` a tokens semánticos

**Cambios en** `packages/ui/src/components/Button/Button.css`:

| Antes (token flat) | Después (token semántico) |
|---|---|
| `var(--ui-color-primary)` | `var(--ui-action-primary)` |
| `var(--ui-color-primary-hover)` | `var(--ui-action-primary-hover)` |
| `var(--ui-color-primary-active)` | `var(--ui-action-primary-active)` |
| `var(--ui-color-on-primary)` | `var(--ui-fg-on-primary)` |
| `var(--ui-color-secondary)` | `var(--ui-action-secondary)` |
| `var(--ui-color-secondary-hover)` | `var(--ui-action-secondary-hover)` |
| `var(--ui-color-secondary-active)` | `var(--ui-action-secondary-active)` |
| `var(--ui-color-on-secondary)` | `var(--ui-fg-on-primary)` |
| `var(--ui-color-danger)` | `var(--ui-action-danger)` |
| `var(--ui-color-danger-hover)` | `var(--ui-action-danger-hover)` |
| `var(--ui-color-danger-active)` | `var(--ui-action-danger-active)` |
| `var(--ui-color-on-danger)` | `var(--ui-fg-on-danger)` |
| `var(--ui-color-focus-ring)` | `var(--ui-border-focus)` |
| `var(--ui-font-size-sm)` | `var(--ui-font-size-sm)` (sin cambio) |
| `var(--ui-radius-sm)` | `var(--ui-radius-sm)` (sin cambio) |

Migrar spacing hardcodeado a tokens:

| Antes | Después |
|---|---|
| `padding: 0.25rem 0.5rem` (sm) | `padding: var(--ui-space-xs) var(--ui-space-sm)` |
| `padding: 0.5rem 1rem` (md) | `padding: var(--ui-space-sm) var(--ui-space-md)` |
| `padding: 0.75rem 1.5rem` (lg) | `padding: calc(var(--ui-space-sm) + var(--ui-space-xs)) var(--ui-space-lg)` |

**Nota**: `Button.tsx` NO se modifica. La migración es puramente CSS.

### 1.2 Validar regresión

- Ejecutar todos los tests existentes del Button (`vitest`, `playwright`).
- Verificar visualmente en `apps/demo` que los botones se ven idénticos.
- Los colores concretos deben coincidir con los actuales de la demo (violeta `#7c3aed`).

---

## Phase 2: ThemeProvider + useTheme (P0 — API React)

### 2.1 Definir tipos TypeScript

**Archivo**: `packages/ui/src/components/ThemeProvider/types.ts`

```typescript
/** Resolved visual theme */
export type Theme = 'light' | 'dark';

/** User-facing theme option (includes 'system' for auto-detection) */
export type ThemeMode = 'light' | 'dark' | 'system';

export interface ThemeProviderProps {
  /** Initial theme for uncontrolled mode. @default 'system' */
  defaultTheme?: ThemeMode;
  /** Controlled theme value (overrides defaultTheme). */
  theme?: Theme;
  /** Callback when theme changes. */
  onThemeChange?: (theme: Theme) => void;
  /** Persist preference to localStorage. @default true */
  enablePersistence?: boolean;
  /** Application content. */
  children: React.ReactNode;
}

export interface UseThemeReturn {
  /** Currently resolved theme ('light' | 'dark'). */
  theme: Theme;
  /** Set a specific theme. */
  setTheme: (theme: Theme) => void;
  /** Toggle between light and dark. */
  toggleTheme: () => void;
}
```

### 2.2 Implementar ThemeProvider

**Archivo**: `packages/ui/src/components/ThemeProvider/ThemeProvider.tsx`

Responsabilidades:
1. Crear React Context con valor `UseThemeReturn`.
2. Resolver tema inicial: `localStorage` > `prefers-color-scheme` > `'light'`.
3. Aplicar `data-theme` al `document.documentElement`.
4. Escuchar `prefers-color-scheme` changes via `matchMedia`.
5. Escuchar `storage` events para sincronización entre pestañas.
6. En modo controlado (`theme` prop), delegar estado al padre.
7. Detección de ThemeProvider anidado: si el Context ya tiene valor, lanzar error en `process.env.NODE_ENV !== 'production'`.

**Key localStorage**: `ui-theme-preference`

### 2.3 Implementar useTheme hook

**Archivo**: `packages/ui/src/components/ThemeProvider/useTheme.ts`

- Llama a `useContext(ThemeContext)`.
- Si el context es `null`, lanza error: `"useTheme must be used within a <ThemeProvider>"`.
- Retorna `{ theme, setTheme, toggleTheme }`.

### 2.4 Implementar script anti-FOUC

**Archivo**: `packages/ui/src/components/ThemeProvider/theme-script.ts`

Exportar una string o función que genera el script inline para inyectar en `<head>`:

```typescript
/**
 * Inline script to prevent FOUC. Inject in <head> before any content.
 * Reads localStorage and prefers-color-scheme, sets data-theme on <html>.
 */
export const themeScript = `
  (function() {
    try {
      var stored = localStorage.getItem('ui-theme-preference');
      if (stored === 'dark' || stored === 'light') {
        document.documentElement.setAttribute('data-theme', stored);
        return;
      }
    } catch(e) {}
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  })();
`;
```

### 2.5 Export desde index.ts

**Archivo**: `packages/ui/src/components/ThemeProvider/index.ts`

```typescript
"use client";
export { ThemeProvider } from './ThemeProvider';
export { useTheme } from './useTheme';
export { themeScript } from './theme-script';
export type { Theme, ThemeMode, ThemeProviderProps, UseThemeReturn } from './types';
```

**Archivo**: `packages/ui/src/index.ts` — agregar:

```typescript
export {
  ThemeProvider,
  useTheme,
  themeScript,
  type Theme,
  type ThemeMode,
  type ThemeProviderProps,
  type UseThemeReturn,
} from "./components/ThemeProvider";
```

---

## Phase 3: ThemeToggle Component (P1)

### 3.1 Implementar ThemeToggle

**Archivo**: `packages/ui/src/components/ThemeToggle/ThemeToggle.tsx`

Responsabilidades:
- Llama a `useTheme()` para obtener estado y acciones.
- Renderiza un `<button>` con `role="switch"`, `aria-checked={theme === 'dark'}`, `aria-label="Toggle color theme"`.
- Muestra icono de sol (light) y luna (dark) — iconos como SVG inline, sin dependencias.
- Al hacer clic, llama a `toggleTheme()` y opcionalmente `onThemeChange`.
- Genera `data-testid` por defecto `"theme-toggle"`, sobrescribible con prop `testId`.

### 3.2 Estilos del ThemeToggle

**Archivo**: `packages/ui/src/components/ThemeToggle/ThemeToggle.css`

- Clase base: `.ui-theme-toggle` (BEM).
- Estados: `--active`, `:hover`, `:focus-visible`.
- Usa tokens semánticos para colores.
- Soporte `prefers-reduced-motion`.
- Transición suave entre iconos (respetando reduced motion).

### 3.3 Storybook stories

**Archivo**: `packages/ui/src/components/ThemeToggle/ThemeToggle.stories.tsx`

- Story: Default (dentro de ThemeProvider).
- Story: Con callback `onThemeChange`.
- Story: Con `testId` custom.

---

## Phase 4: Shadow/Elevation Tokens (P1)

### 4.1 Definir tokens de sombra

**Archivo**: `packages/ui/src/tokens/shadows.css`

```css
:root, [data-theme="light"] {
  --ui-shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05);
  --ui-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
  --ui-shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
}

[data-theme="dark"] {
  --ui-shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.2);
  --ui-shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.3), 0 2px 4px -2px rgb(0 0 0 / 0.3);
  --ui-shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.4), 0 4px 6px -4px rgb(0 0 0 / 0.4);
}
```

Descomentar import en `styles.css` cuando se implemente.

---

## Phase 5: Integración Demo App + Storybook

### 5.1 Actualizar demo app

**Archivo**: `apps/demo/src/main.tsx` — Envolver en ThemeProvider:

```tsx
import { ThemeProvider } from '@tatians-react-ui-lib/ui';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider defaultTheme="system">
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
```

**Archivo**: `apps/demo/src/main.css` — Eliminar overrides de `:root`. El nuevo sistema de tokens reemplaza los valores.

**Archivo**: `apps/demo/src/App.tsx` — Agregar sección de demo de ThemeToggle y muestras de tokens.

**Archivo**: `apps/demo/index.html` — Agregar script anti-FOUC en `<head>`.

### 5.2 Actualizar Storybook

- Storybook preview ya importa `@tatians-react-ui-lib/ui/styles.css` — los nuevos tokens se cargan automáticamente.
- Agregar decorator global con `ThemeProvider` en `apps/storybook/.storybook/preview.ts`.
- Agregar stories para ThemeProvider y ThemeToggle.

---

## Phase 6: Testing

### 6.1 Tests unitarios (Vitest + RTL)

| Test | Archivo | Validación |
|---|---|---|
| ThemeProvider renderiza children | `ThemeProvider.test.tsx` | Children se renderiza correctamente |
| useTheme retorna valores correctos | `ThemeProvider.test.tsx` | `{ theme, setTheme, toggleTheme }` con tipos correctos |
| useTheme fuera de Provider lanza error | `ThemeProvider.test.tsx` | Error descriptivo en desarrollo |
| setTheme('dark') actualiza data-theme | `ThemeProvider.test.tsx` | `document.documentElement.dataset.theme === 'dark'` |
| toggleTheme alterna tema | `ThemeProvider.test.tsx` | light → dark → light |
| enablePersistence escribe localStorage | `ThemeProvider.test.tsx` | `localStorage.getItem('ui-theme-preference')` tiene valor |
| ThemeToggle cambia tema al hacer clic | `ThemeToggle.test.tsx` | Tema alterna, aria-checked se actualiza |
| ThemeToggle accesibilidad | `ThemeToggle.test.tsx` | role="switch", aria-checked, aria-label presentes |
| ThemeToggle testId default y custom | `ThemeToggle.test.tsx` | `data-testid` correcto |
| Button tests existentes siguen pasando | `Button.test.tsx` | Sin modificaciones a los tests |

### 6.2 Tests E2E (Playwright)

| Test | Validación |
|---|---|
| Carga en modo light por defecto | Página carga sin flash, data-theme="light" |
| Carga respetando preferencia de OS | Emular prefers-color-scheme: dark, validar data-theme="dark" |
| ThemeToggle cambia tema | Clic → colores cambian, data-theme actualizado |
| Persistencia entre recargas | Cambiar tema → recargar → tema persiste |
| Sin FOUC en modo oscuro | Recargar con tema dark guardado → no hay flash blanco |
| Button se ve correctamente en ambos temas | Captura visual en light y dark |

---

## Orden de Implementación (Dependency Graph)

```
Phase 0: Design Tokens CSS
   ├── 0.1 primitives.css
   ├── 0.2 semantic-light.css + semantic-dark.css
   ├── 0.3 spacing.css
   ├── 0.4 typography.css
   ├── 0.5 radius.css
   └── 0.6 styles.css (agregador)
         │
Phase 1: Migración Button ←── depende de Phase 0
         │
Phase 2: ThemeProvider + useTheme ←── depende de Phase 0
   ├── 2.1 types.ts
   ├── 2.2 ThemeProvider.tsx
   ├── 2.3 useTheme.ts
   ├── 2.4 theme-script.ts
   └── 2.5 index.ts + exports
         │
Phase 3: ThemeToggle ←── depende de Phase 2
         │
Phase 4: Shadows (P1) ←── independiente, puede hacerse en paralelo con Phase 3
         │
Phase 5: Demo + Storybook ←── depende de Phase 2 y 3
         │
Phase 6: Testing ←── en paralelo con cada phase (TDD)
```

**Nota**: Phase 1 y Phase 2 pueden ejecutarse en paralelo ya que son independientes (uno es CSS puro, otro es React). Phase 6 (testing) se ejecuta progresivamente junto a cada phase, no al final.

## Complexity Tracking

No hay violaciones a la constitución que requieran justificación. La complejidad se mantiene mínima:

- Zero nuevas dependencias de runtime.
- Archivos CSS separados por claridad pero se agregan en un único `dist/styles.css`.
- ThemeProvider es el único componente con estado; ThemeToggle y Button siguen siendo stateless (delegan a useTheme).
