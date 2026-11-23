---
alwaysApply: false
type: design
id: STORY-037
slug: STORY-037-badge-indicadores-contadores-design
title: "Design: Badge — indicadores y contadores superpuestos"
story: STORY-037
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-037-badge-indicadores-contadores
---

[[STORY-037-badge-indicadores-contadores]]

## Context

El Badge es un componente wrapper que posiciona un indicador (contador o punto) sobre su hijo usando `position: absolute` relativo al contenedor (`position: relative`). Si no hay hijo, el indicador se renderiza de forma independiente. El patrón de colores es el mismo que `Alert` (6 colores semánticos). // satisface: AC-1, AC-2, AC-3.

## Goals / Non-Goals

**Goals:**
- `content` (número o texto), `isDot` (indicador sin contenido), `maxCount` con sufijo "+" // satisface: AC-1, AC-2
- Colores: `primary`, `secondary`, `success`, `warning`, `danger`, `default` // satisface: AC-1, AC-3
- `variant`: `solid`, `flat`, `faded` // satisface: AC-3
- `placement`: `top-right` (default), `top-left`, `bottom-right`, `bottom-left` // satisface: AC-3
- `shape`: `circle` (default), `rectangle`
- `isInvisible`: oculta indicador sin desmontar hijo
- ARIA: `aria-label` en el indicador para lectores de pantalla // criterio no funcional
- `data-testid="ui-badge"` por defecto; prop `testId`

**Non-Goals:**
- Animación de aparición/cambio, `showOutline` configurable, tamaños múltiples, badges arrastrables.

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `Badge` | crear | `packages/ui/src/components/Badge/Badge.tsx` | AC-1, AC-2, AC-3 |
| `types.ts` | crear | `packages/ui/src/components/Badge/types.ts` | — |
| `Badge.css` | crear | `packages/ui/src/components/Badge/Badge.css` | AC-3, criterios no funcionales |
| `Badge/index.ts` | crear | `packages/ui/src/components/Badge/index.ts` | — |
| `Badge.stories.tsx` | crear | Storybook | Storybook |
| `Badge.test.tsx` | crear | Vitest | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar Badge, BadgeProps | — |
| `BadgeDemo.tsx` | crear | `apps/react-demo/src/components/` | demo |
| `BadgePage.tsx` | crear | `apps/react-demo/src/pages/` | demo |
| `App.tsx` | modificar | `<Route path="/badge">` | demo |
| `SidebarDemo.tsx` | modificar | entrada | demo |

## Interfaces

```ts
export type BadgeColor     = "primary" | "secondary" | "success" | "warning" | "danger" | "default";
export type BadgeVariant   = "solid" | "flat" | "faded";
export type BadgePlacement = "top-right" | "top-left" | "bottom-right" | "bottom-left";
export type BadgeShape     = "circle" | "rectangle";

export interface BadgeProps {
  content?: string | number;
  isDot?: boolean;             // default: false
  maxCount?: number;           // default: 99
  color?: BadgeColor;          // default: "default"
  variant?: BadgeVariant;      // default: "solid"
  placement?: BadgePlacement;  // default: "top-right"
  shape?: BadgeShape;          // default: "circle"
  isInvisible?: boolean;       // default: false
  className?: string;
  testId?: string;
  children?: React.ReactNode;
}
```

## CSS — BEM y Posicionamiento

```
ui-badge                          — contenedor wrapper (position: relative)
ui-badge__indicator               — el indicador (position: absolute)
ui-badge__indicator--circle/rect  — forma
ui-badge__indicator--top-right/top-left/bottom-right/bottom-left — placement
ui-badge__indicator--primary/success/warning/danger/secondary/default
ui-badge__indicator--solid/flat/faded
ui-badge__indicator--dot          — modo punto (sin número)
ui-badge__indicator--invisible    — oculto (opacity:0 o display:none)
```

Tokens: `--ui-action-primary/secondary/success/warning/danger`, `--ui-palette-neutral-*`.

## Flujos Clave

### Flujo 1: Contador superpuesto (AC-1)
```
<Badge content="5" color="danger">
  <BellIcon />
</Badge>
→ <div class="ui-badge" style="position:relative">
    <BellIcon />
    <span class="ui-badge__indicator ui-badge__indicator--danger ui-badge__indicator--top-right"
          aria-label="5 notificaciones">5</span>
  </div>
```

### Flujo 2: maxCount + isDot (AC-2)
```
content="120" maxCount=99 → indicador muestra "99+"
isDot=true (sin content)  → indicador es punto sin texto; aria-label de estado
```

### Flujo 3: color + placement (AC-3)
```
<Badge content="3" color="primary" placement="top-right" />
→ clase: "ui-badge__indicator--primary ui-badge__indicator--top-right"
```

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Posicionamiento | CSS `position: absolute` en el indicador | CSS Grid o Transform | Más simple; patrón estándar para badges |
| ARIA del indicador | `aria-label` en el span del indicador | `aria-live` global | El badge es estático; no es notificación en tiempo real (eso es Toast) |
| maxCount | Prop con sufijo "+" | Truncar sin sufijo | "+99" comunica que hay más; patrón estándar (HeroUI, MUI) |

## Risks / Trade-offs

- El consumidor debe controlar el `aria-label` si usa un ícono sin texto descriptivo como hijo — documentar en JSDoc.

## Open Questions

Sin preguntas abiertas.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | content="5" → indicador "5" visible con color danger | CT | AC-1 |
| 2 | content="120" maxCount=99 → "99+" | CT | AC-2 |
| 3 | isDot=true → punto sin texto | CT | AC-2 |
| 4 | color + placement → clases correctas | CT parametrizado | AC-3 |

## Registro de Cambios (CR)

Sin CRs detectados.
