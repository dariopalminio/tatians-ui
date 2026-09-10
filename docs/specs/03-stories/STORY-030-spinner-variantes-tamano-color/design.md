---
alwaysApply: false
type: design
id: STORY-030
slug: STORY-030-spinner-variantes-tamano-color-design
title: "Design: Spinner — variantes de tamaño y color"
story: STORY-030
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-030-spinner-variantes-tamano-color
---

<!-- Referencias -->
[[STORY-030-spinner-variantes-tamano-color]]

## Context

El proyecto requiere un componente `<Spinner>` que indique estados de carga de forma visualmente consistente y accesible. Actualmente la librería cuenta con `Skeleton` para placeholders de layout, pero no tiene un indicador de carga circular animado. El componente debe integrarse en el sistema de tokens semánticos `--ui-*` existente y seguir los mismos patrones estructurales de componentes como `Skeleton` y `Alert` (funciones puras, CSS BEM, sin CSS-in-JS).

Referencia de patrones existentes inspeccionados:
- `Skeleton`: función pura stateless, BEM `ui-skeleton / ui-skeleton--loading`, `data-testid`, sin children visuales de contenido propio
- `Alert`: función pura con props de color (`default | primary | secondary | warning | danger | success`), tokens semánticos `--ui-alert-{color}-*`, validación en dev con `console.warn`

<!-- satisface: AC-1, AC-2, AC-3, AC-4, AC-5 -->

---

## Goals / Non-Goals

**Goals:**
- Proveer un componente `<Spinner>` stateless con prop `size` (`sm | md | lg`) y prop `color` (`default | primary | secondary | warning | danger | success`) // satisface: AC-3, AC-4
- Renderizar `role="status"` y `aria-label` accesible por defecto ("Cargando") // satisface: AC-1
- Animación 100% CSS (`@keyframes`) — cero dependencias JavaScript de runtime // satisface: AC-5 (criterio no funcional de performance)
- Clase BEM raíz `ui-spinner`; modificadores `ui-spinner--{size}` y `ui-spinner--{color}` // satisface: AC-3, AC-4
- Prop `className` para extensibilidad por el consumidor // satisface: AC-2
- Prop `testId` con default `"ui-spinner"` (Testing IDs como API pública)
- Integración en `apps/react-demo` (SpinnerDemo + SpinnerPage + Route + SidebarDemo)
- Story en Storybook (`Spinner.stories.tsx`)

**Non-Goals:**
- No acepta `children` — es un indicador visual puro
- No gestiona estado de carga propio — el consumidor controla cuándo mostrarlo
- No implementa variantes de trazo, velocidad ni dirección (fuera de alcance de esta historia)

---

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `Spinner` | crear | `packages/ui/src/components/Spinner/Spinner.tsx` | AC-1, AC-3, AC-4 |
| `Spinner.css` | crear | `packages/ui/src/components/Spinner/Spinner.css` | AC-3, AC-4, AC-5 |
| `Spinner/index.ts` | crear | `packages/ui/src/components/Spinner/index.ts` | — |
| `Spinner.stories.tsx` | crear | `packages/ui/src/components/Spinner/Spinner.stories.tsx` | requerimiento Storybook |
| `Spinner.test.tsx` | crear | `packages/ui/src/components/Spinner/Spinner.test.tsx` | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar `Spinner` y `SpinnerProps` | — |
| `SpinnerDemo.tsx` | crear | `apps/react-demo/src/components/SpinnerDemo.tsx` | requerimiento demo |
| `SpinnerPage.tsx` | crear | `apps/react-demo/src/pages/SpinnerPage.tsx` | requerimiento demo |
| `App.tsx` | modificar | `apps/react-demo/src/App.tsx` — añadir `<Route>` | requerimiento demo |
| `SidebarDemo.tsx` | modificar | `apps/react-demo/src/components/SidebarDemo.tsx` — añadir entrada | requerimiento demo |

---

## Interfaces

### `SpinnerProps`

```ts
// satisface: AC-1, AC-2, AC-3, AC-4
export type SpinnerSize  = "sm" | "md" | "lg";
export type SpinnerColor = "default" | "primary" | "secondary" | "warning" | "danger" | "success";

export interface SpinnerProps {
  /** Variante de tamaño. Default: "md". // satisface: AC-3 */
  size?: SpinnerSize;
  /** Variante de color. Default: "default". // satisface: AC-4 */
  color?: SpinnerColor;
  /** Etiqueta accesible para lectores de pantalla. Default: "Cargando". // satisface: AC-1 */
  ariaLabel?: string;
  /** Clases CSS adicionales aplicadas al elemento raíz. // satisface: AC-2 */
  className?: string;
  /** data-testid personalizable. Default: "ui-spinner". */
  testId?: string;
}
```

Valores inválidos en `size` o `color` producen **error de compilación TypeScript** en strict mode (tipos literales de unión), sin necesidad de validación en runtime. // satisface: criterio no funcional de tipado.

---

## CSS — Estructura BEM y Tokens

### Clases BEM

```
ui-spinner                    — elemento raíz (SVG o div circular)
ui-spinner--sm                — tamaño pequeño  // satisface: AC-3
ui-spinner--md                — tamaño mediano  // satisface: AC-3
ui-spinner--lg                — tamaño grande   // satisface: AC-3
ui-spinner--default           — color por contexto CSS (currentColor)  // satisface: AC-4
ui-spinner--primary           — color primary del sistema  // satisface: AC-4
ui-spinner--secondary         — color secondary del sistema  // satisface: AC-4
ui-spinner--warning           — color warning del sistema  // satisface: AC-4
ui-spinner--danger            — color danger del sistema  // satisface: AC-4
ui-spinner--success           — color success del sistema  // satisface: AC-4
```

### Tokens semánticos a usar (siguiendo patrón de Alert)

```
--ui-spinner-color-default:   currentColor
--ui-spinner-color-primary:   var(--ui-action-primary)
--ui-spinner-color-secondary: var(--ui-action-secondary)
--ui-spinner-color-warning:   var(--ui-action-warning)
--ui-spinner-color-danger:    var(--ui-action-danger)
--ui-spinner-color-success:   var(--ui-action-success)

--ui-spinner-size-sm:  16px
--ui-spinner-size-md:  24px
--ui-spinner-size-lg:  40px
```

Los tokens de color se definen en `Spinner.css` como component-level tokens mapeados a primitivos semánticos. **No se usan valores hardcodeados** de color ni tamaño.

### Keyframe de animación

```css
@keyframes ui-spinner-rotate {
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
}
```

Soporte para `prefers-reduced-motion: reduce` — animación detenida o reemplazada por estado estático.
// satisface: AC-1 (accesibilidad WCAG 2.1 AA)

### Implementación visual

El spinner se implementa como un **SVG con trazo circular** (no como un `div` con `border`), patrón utilizado en HeroUI/Ant Design para mayor control de trazo. Alternativa: `div` con `border-top` coloreado y `border-radius: 50%`.

Decisión tomada en sección Decisions.

---

## Flujos Clave

### Flujo 1: Renderizado con props por defecto (AC-1)

```
Consumer renderiza <Spinner />
  → size="md" (default), color="default" (default)
  → elemento raíz: role="status", aria-label="Cargando", data-testid="ui-spinner"
  → clases: "ui-spinner ui-spinner--md ui-spinner--default"
  → animación: ui-spinner-rotate continuo
```

### Flujo 2: Prop className adicional (AC-2)

```
Consumer renderiza <Spinner className="custom-loader" />
  → clases en root: "ui-spinner ui-spinner--md ui-spinner--default custom-loader"
  → estilos BEM internos no alterados
```

### Flujo 3: Variante de tamaño (AC-3)

```
<Spinner size="sm" /> → clase "ui-spinner--sm" → dimensión: var(--ui-spinner-size-sm)
<Spinner size="md" /> → clase "ui-spinner--md" → dimensión: var(--ui-spinner-size-md)
<Spinner size="lg" /> → clase "ui-spinner--lg" → dimensión: var(--ui-spinner-size-lg)
```

### Flujo 4: Variante de color (AC-4)

```
<Spinner color="primary" /> → clase "ui-spinner--primary" → color: var(--ui-spinner-color-primary)
... (análogo para cada color)
```

---

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Elemento HTML base | `<span>` con SVG interno | `<div>` con CSS circular vía `border-top` | SVG permite control preciso de `stroke-dasharray` para futuras mejoras; `<span>` es inline por defecto, apropiado para uso embebido en texto | // satisface: AC-1, AC-3 |
| Animación | CSS `@keyframes` puro | CSS animation con `animation-play-state`, WAAPI, Framer Motion | CSS puro cumple requisito de performance (cero runtime JS); compatible con SSR y Next.js App Router | // satisface: AC-5 |
| Tipado de props | Tipos literales de unión TypeScript (`SpinnerSize`, `SpinnerColor`) | Validación en runtime + `any` | Error en compilación cumple el criterio no funcional; sin overhead de runtime; patrón consistente con `Alert` (que también usa VALID_COLORS pero este componente no lo necesita por union types) |
| Tokens de color | Component-level tokens mapeados a `--ui-action-*` | Usar `--ui-action-*` directamente | Indirección permite ajustar tokens spinner independientemente del sistema de action; patrón coherente con `Skeleton` y `Alert` |
| `aria-label` personalizable | Prop `ariaLabel?: string` con default `"Cargando"` | Solo `aria-label` fijo | Permite i18n por el consumidor; valor por defecto cubre el caso más común | // satisface: AC-1 |

---

## Risks / Trade-offs

- `<span>` como raíz puede requerir `display: block` o `inline-block` para que los tamaños funcionen correctamente — se debe especificar en CSS.
- `currentColor` para `color="default"` depende del color heredado del ancestro; si el contenedor no tiene color definido, el resultado puede ser inesperado. Documentar en JSDoc.
- La animación CSS no puede ser pausada desde JavaScript sin clases adicionales o inline styles — no es requerimiento actual (se registra como punto de extensión futuro).

---

## Open Questions

Sin preguntas abiertas — todas las decisiones resueltas en este documento.

---

## Contratos de Verificación

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | Renderiza con `role="status"` y `aria-label="Cargando"` por defecto | Unit test con `@testing-library/react` + axe-core | AC-1 |
| 2 | `className` adicional aparece en elemento raíz sin alterar estilos BEM | Unit test — `toHaveClass` | AC-2 |
| 3 | `size="sm|md|lg"` → clase `ui-spinner--{size}` | Unit test parametrizado (3 casos) | AC-3 |
| 4 | `color="default|primary|..."` → clase `ui-spinner--{color}` | Unit test parametrizado (6 casos) | AC-4 |
| 5 | `data-testid="ui-spinner"` por defecto; acepta `testId` custom | Unit test | API pública |
| 6 | Componente visible en Storybook con todas las variantes | Inspección manual en `apps/storybook` | Requerimiento Storybook |
| 7 | Componente visible en `apps/react-demo` con ruta `/spinner` | Inspección manual + E2E smoke | Requerimiento demo |

---

## Registro de Cambios (CR)

Sin CRs detectados.
