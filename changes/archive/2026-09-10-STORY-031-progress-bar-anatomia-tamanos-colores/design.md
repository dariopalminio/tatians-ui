---
alwaysApply: false
type: design
id: STORY-031
slug: STORY-031-progress-bar-anatomia-tamanos-colores-design
title: "Design: ProgressBar — anatomía compuesta, tamaños y colores"
story: STORY-031
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-031-progress-bar-anatomia-tamanos-colores
---

<!-- Referencias -->
[[STORY-031-progress-bar-anatomia-tamanos-colores]]

## Context

Se requiere un componente `<ProgressBar>` con anatomía compuesta para comunicar el avance de operaciones determinadas. La librería ya tiene `Switch` con patrón compound component (`Object.assign` + sub-componentes vía dot notation) y `Alert` con variantes de color; ambos son la referencia directa para este diseño. El componente `Label` existente (`packages/ui/src/components/Input/Label.tsx`) se reutiliza sin modificación para el caso con etiqueta visible.

Esta historia cubre únicamente el modo determinado (value 0–100, minValue=0, maxValue=100 fijos). El modo indeterminado y escala personalizada son STORY-032.

<!-- satisface: AC-1, AC-2, AC-3 -->

---

## Goals / Non-Goals

**Goals:**
- Componente `<ProgressBar>` con sub-componentes `Track`, `Fill`, `Output` vía dot notation // satisface: AC-1
- Prop `value` (0–100), `size` (`sm | md | lg`), `color` (`default | primary | secondary | warning | danger | success`) // satisface: AC-1, AC-3
- ARIA: `role="progressbar"`, `aria-valuenow`, `aria-valuemin="0"`, `aria-valuemax="100"`, `aria-label` / `aria-labelledby` // satisface: AC-1, AC-2
- Relleno (Fill) con ancho calculado en CSS variable o inline style a partir de `value` // satisface: AC-1, AC-2
- Output formatea el valor como porcentaje con `Intl.NumberFormat` // satisface: AC-1
- Animación de relleno con transición CSS — cero runtime JS // criterio no funcional
- Integración en `apps/react-demo` y Storybook

**Non-Goals:**
- Modo indeterminado (`isIndeterminate`) → STORY-032
- Escala personalizada (`minValue`, `maxValue`, `formatOptions`) → STORY-032
- Patrón render prop (`children` como función) → STORY-032

---

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `ProgressBar` (root) | crear | `packages/ui/src/components/ProgressBar/ProgressBar.tsx` | AC-1, AC-2, AC-3 |
| `ProgressBarTrack` | crear | `packages/ui/src/components/ProgressBar/ProgressBarTrack.tsx` | AC-1, AC-2 |
| `ProgressBarFill` | crear | `packages/ui/src/components/ProgressBar/ProgressBarFill.tsx` | AC-1, AC-2 |
| `ProgressBarOutput` | crear | `packages/ui/src/components/ProgressBar/ProgressBarOutput.tsx` | AC-1 |
| `ProgressBarContext` | crear | `packages/ui/src/components/ProgressBar/ProgressBarContext.tsx` | AC-1, AC-2, AC-3 |
| `types.ts` | crear | `packages/ui/src/components/ProgressBar/types.ts` | — |
| `ProgressBar.css` | crear | `packages/ui/src/components/ProgressBar/ProgressBar.css` | AC-3, criterios no funcionales |
| `ProgressBar/index.ts` | crear | `packages/ui/src/components/ProgressBar/index.ts` | — |
| `ProgressBar.stories.tsx` | crear | `packages/ui/src/components/ProgressBar/ProgressBar.stories.tsx` | requerimiento Storybook |
| `ProgressBar.test.tsx` | crear | `packages/ui/src/components/ProgressBar/ProgressBar.test.tsx` | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar `ProgressBar` y `ProgressBarProps` | — |
| `ProgressBarDemo.tsx` | crear | `apps/react-demo/src/components/ProgressBarDemo.tsx` | requerimiento demo |
| `ProgressBarPage.tsx` | crear | `apps/react-demo/src/pages/ProgressBarPage.tsx` | requerimiento demo |
| `App.tsx` | modificar | `apps/react-demo/src/App.tsx` — añadir `<Route path="/progress-bar">` | requerimiento demo |
| `SidebarDemo.tsx` | modificar | `apps/react-demo/src/components/SidebarDemo.tsx` — añadir entrada | requerimiento demo |

---

## Interfaces

### Context de composición (`ProgressBarContext`)

```ts
// Contexto interno compartido entre sub-componentes
export interface ProgressBarContextValue {
  value: number;        // 0–100
  size: ProgressBarSize;
  color: ProgressBarColor;
  trackId?: string;     // para aria-labelledby desde Output
}
```

### `ProgressBarProps` (componente raíz)

```ts
// satisface: AC-1, AC-2, AC-3
export type ProgressBarSize  = "sm" | "md" | "lg";
export type ProgressBarColor = "default" | "primary" | "secondary" | "warning" | "danger" | "success";

export interface ProgressBarProps {
  /** Valor de progreso 0–100. Requerido. // satisface: AC-1 */
  value: number;
  /** Variante de tamaño. Default: "md". // satisface: AC-3 */
  size?: ProgressBarSize;
  /** Variante de color. Default: "primary". // satisface: AC-1 */
  color?: ProgressBarColor;
  /** Etiqueta accesible cuando no hay Label visible. // satisface: AC-2 */
  "aria-label"?: string;
  /** ID del elemento Label para aria-labelledby. // satisface: AC-1 */
  "aria-labelledby"?: string;
  /** Clases CSS adicionales en el elemento raíz. */
  className?: string;
  /** data-testid personalizable. Default: "ui-progress-bar". */
  testId?: string;
  /** Sub-componentes Track/Fill/Output como children. */
  children?: React.ReactNode;
}
```

### Sub-componentes (props mínimas)

```ts
// ProgressBar.Track — contenedor del carril
interface ProgressBarTrackProps { className?: string; children?: React.ReactNode; }

// ProgressBar.Fill — barra de relleno, ancho calculado desde context
interface ProgressBarFillProps { className?: string; }

// ProgressBar.Output — muestra el porcentaje formateado
interface ProgressBarOutputProps { className?: string; }
```

Los valores inválidos para `size` y `color` producen error de compilación TypeScript (tipos literales de unión). // criterio no funcional de tipado.

---

## CSS — Estructura BEM y Tokens

### Clases BEM

```
ui-progress-bar                     — elemento raíz (div con role="progressbar")
ui-progress-bar--sm                 — tamaño pequeño  // satisface: AC-3
ui-progress-bar--md                 — tamaño mediano
ui-progress-bar--lg                 — tamaño grande
ui-progress-bar--default            — color default
ui-progress-bar--primary            — color primary   // satisface: AC-1
ui-progress-bar--secondary          — color secondary
ui-progress-bar--warning            — color warning
ui-progress-bar--danger             — color danger
ui-progress-bar--success            — color success
ui-progress-bar__track              — carril de fondo (div)
ui-progress-bar__fill               — barra de relleno (div)
ui-progress-bar__output             — texto del porcentaje (output o span)
```

### Tokens de componente

```css
/* Colores del fill — mapeados a tokens semánticos existentes */
--ui-progress-bar-fill-default:   var(--ui-action-default);
--ui-progress-bar-fill-primary:   var(--ui-action-primary);
--ui-progress-bar-fill-secondary: var(--ui-action-secondary);
--ui-progress-bar-fill-warning:   var(--ui-action-warning);
--ui-progress-bar-fill-danger:    var(--ui-action-danger);
--ui-progress-bar-fill-success:   var(--ui-action-success);

/* Alturas del track por tamaño */
--ui-progress-bar-height-sm: 4px;
--ui-progress-bar-height-md: 8px;
--ui-progress-bar-height-lg: 12px;

/* Track background */
--ui-progress-bar-track-bg: var(--ui-bg-muted);
```

### Ancho del Fill

El Fill recibe el ancho vía CSS custom property inline en el elemento raíz:

```
style="--ui-progress-bar-value: 60%"
```

El `.ui-progress-bar__fill` usa `width: var(--ui-progress-bar-value, 0%)` con `transition: width 300ms ease`.

Esto evita inline styles directos en el fill y centraliza el dato en el root.

---

## Flujos Clave

### Flujo 1: Anatomía completa con Label y Output (AC-1)

```
Consumer renderiza:
  <ProgressBar value={60} color="primary">
    <ProgressBar.Track>
      <ProgressBar.Fill />
    </ProgressBar.Track>
    <ProgressBar.Output />
  </ProgressBar>
  
→ ProgressBarRoot:
    - calcula clamp(value, 0, 100) = 60
    - aplica estilo inline: --ui-progress-bar-value: 60%
    - renderiza: role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"
    - clases: "ui-progress-bar ui-progress-bar--md ui-progress-bar--primary"
    - provee contexto: { value: 60, size: "md", color: "primary" }

→ ProgressBarTrack: div.ui-progress-bar__track
→ ProgressBarFill:  div.ui-progress-bar__fill (width: var(--ui-progress-bar-value))
→ ProgressBarOutput: <output>.ui-progress-bar__output → "60%"
```

### Flujo 2: Sin Label visible, con aria-label (AC-2)

```
<ProgressBar value={40} aria-label="Descarga en progreso" />
→ role="progressbar" aria-label="Descarga en progreso" aria-valuenow="40"
→ Fill ocupa 40% del track
→ sin texto de etiqueta visible
```

### Flujo 3: Variantes de tamaño (AC-3)

```
<ProgressBar value={50} size="sm" /> → clase "ui-progress-bar--sm" → height: var(--ui-progress-bar-height-sm)
<ProgressBar value={50} size="md" /> → clase "ui-progress-bar--md" → height: var(--ui-progress-bar-height-md)
<ProgressBar value={50} size="lg" /> → clase "ui-progress-bar--lg" → height: var(--ui-progress-bar-height-lg)
```

---

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Patrón compound | `Object.assign` + dot notation (como Switch) | Componentes separados sin dot notation | Consistencia con patrón establecido en Switch; API expresiva y discoverable | // satisface: AC-1 |
| Ancho de fill | CSS variable inline en root (`--ui-progress-bar-value`) | `style={{ width: "X%" }}` directo en Fill | El root centraliza el dato; el fill es stateless y no necesita recibir el value como prop | // satisface: AC-1 |
| Elemento Output | `<output>` HTML semántico | `<span>` genérico | `<output>` es el elemento HTML correcto para valores calculados; accesible por definición | // satisface: AC-1 |
| Contexto de composición | React Context (como Switch/SwitchContext) | Props drilling hasta fill/output | Patrón establecido en Switch; los sub-componentes no necesitan props explícitas del consumer |
| Clamping de value | `Math.max(0, Math.min(100, value))` en el root | Sin clamping | Previene desbordamiento visual y ARIA inválido; el consumer puede pasar valores fuera de rango |

---

## Risks / Trade-offs

- El patrón compound requiere que el consumer ensamblee los sub-componentes. Si el consumer no incluye `<Track>` ni `<Fill>`, el componente renderiza el root vacío sin error visual — documentar en JSDoc.
- `Intl.NumberFormat` para el Output introduce dependencia de la locale del navegador. El formato predeterminado (`{ style: "percent" }` con value/100 o simplemente `${Math.round(value)}%`) debe definirse claramente. Para simplicidad en esta historia: `${Math.round(value)}%` sin Intl.
- La transición CSS `width: 300ms` puede no activarse en SSR si el valor inicial es el final — trade-off aceptable (no es requerimiento de esta historia).

---

## Open Questions

Sin preguntas abiertas — todas las decisiones resueltas en este documento.

---

## Contratos de Verificación

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | Fill ocupa X% del track cuando value=X | Unit test con `@testing-library/react` — verificar style inline | AC-1, AC-2 |
| 2 | Output muestra "X%" cuando value=X | Unit test — `getByText("60%")` | AC-1 |
| 3 | role="progressbar", aria-valuenow/min/max correctos | Unit test + axe-core | AC-1, AC-2 |
| 4 | size="sm|md|lg" → clase `ui-progress-bar--{size}` | Unit test parametrizado | AC-3 |
| 5 | color="default|primary|..." → clase `ui-progress-bar--{color}` | Unit test parametrizado | AC-1, AC-3 |
| 6 | aria-label sin Label visible | Unit test — getByRole("progressbar", { name: "..." }) | AC-2 |
| 7 | Componente visible en Storybook con todas las variantes | Inspección manual | Requerimiento Storybook |
| 8 | Componente visible en apps/react-demo ruta `/progress-bar` | Inspección manual + E2E | Requerimiento demo |

---

## Registro de Cambios (CR)

Sin CRs detectados.
