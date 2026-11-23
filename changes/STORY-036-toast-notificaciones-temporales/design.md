---
alwaysApply: false
type: design
id: STORY-036
slug: STORY-036-toast-notificaciones-temporales-design
title: "Design: Toast — notificaciones temporales de feedback"
story: STORY-036
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-036-toast-notificaciones-temporales
---

[[STORY-036-toast-notificaciones-temporales]]

## Context

Esta historia cubre el componente de presentación base del Toast. No incluye sistema de provider/cola global (historia futura). El Toast es un componente controlado: el consumer gestiona su visibilidad con `isVisible` + `onClose`. Se inspira en el patrón `Alert` existente pero agrega auto-dismiss, pausa en hover/foco y animación de entrada/salida. // satisface: AC-1, AC-2.

## Goals / Non-Goals

**Goals:**
- Variantes semánticas: `success`, `error`, `warning`, `info`, `default` con ícono por defecto // satisface: AC-1
- Auto-dismiss configurable (`timeout` en ms); opción de desactivar (`timeout=0` o `autoDismiss=false`) // satisface: AC-1, AC-2
- Cierre manual con botón X (`aria-label`) // satisface: AC-2
- Pausa de timer al hover/foco; reanuda al salir // criterio no funcional
- ARIA: `role="status"` / `aria-live="polite"` para success/info/warning; `role="alert"` / `aria-live="assertive"` para error // criterio no funcional
- Animación CSS de entrada/salida con respeto a `prefers-reduced-motion` // criterio no funcional
- `data-testid="ui-toast-{variant}"` por defecto; prop `testId`

**Non-Goals:**
- Sistema provider/cola, posicionamiento del contenedor, apilado, acción embebida, barra de progreso del timeout.

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `Toast` | crear | `packages/ui/src/components/Toast/Toast.tsx` | AC-1, AC-2 |
| `useToastTimer` (hook) | crear | `packages/ui/src/components/Toast/useToastTimer.ts` | AC-1, AC-2, criterios no funcionales |
| `types.ts` | crear | `packages/ui/src/components/Toast/types.ts` | — |
| `Toast.css` | crear | `packages/ui/src/components/Toast/Toast.css` | criterios no funcionales |
| `Toast/index.ts` | crear | `packages/ui/src/components/Toast/index.ts` | — |
| `Toast.stories.tsx` | crear | Storybook | Storybook |
| `Toast.test.tsx` | crear | Vitest | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar Toast, ToastProps | — |
| `ToastDemo.tsx` | crear | `apps/react-demo/src/components/` | demo |
| `ToastPage.tsx` | crear | `apps/react-demo/src/pages/` | demo |
| `App.tsx` | modificar | `<Route path="/toast">` | demo |
| `SidebarDemo.tsx` | modificar | entrada Toast | demo |

## Interfaces

```ts
export type ToastVariant = "success" | "error" | "warning" | "info" | "default";

export interface ToastProps {
  variant?: ToastVariant;     // default: "default"
  title?: string;
  description?: string;
  isVisible?: boolean;         // controlled: default true
  onClose?: () => void;
  timeout?: number;            // ms; 0 = no auto-dismiss; default: 5000
  className?: string;
  testId?: string;
}
```

## ARIA por variante

```
success / info / warning → role="status" + aria-live="polite"
error                    → role="alert"  + aria-live="assertive"
```

## Flujos Clave

### Flujo 1: Toast de éxito con auto-dismiss (AC-1)
```
Toast variant="success" timeout=3000
→ useToastTimer inicia setTimeout(onClose, 3000)
→ Hover sobre Toast → pausa timer
→ Mouse leave → reanuda timer
→ Tras 3000ms → onClose() invocado → consumer oculta Toast
```

### Flujo 2: Toast de error con cierre manual (AC-2)
```
Toast variant="error" timeout=0 (sin auto-dismiss)
→ role="alert" aria-live="assertive"
→ Clic en botón X → onClose() invocado
→ Otros toasts del DOM no se ven afectados (componente independiente)
```

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Timer | `useToastTimer` hook con `setTimeout`/`clearTimeout` | CSS animation-end event | Hook da control explícito de pausa/reanudación en hover |
| Pausa | `onMouseEnter`/`onMouseLeave` + `onFocus`/`onBlur` | Solo hover | El story especifica "hover o foco" |
| Animación | CSS keyframes + `prefers-reduced-motion` | JS animation | Consistencia con Skeleton; cero runtime JS |

## Risks / Trade-offs

- El consumer gestiona la visibilidad: si no implementa `onClose`, el Toast no desaparece aunque expire el timer.
- Sin provider: múltiples Toasts deben ser instanciados manualmente por el consumer.

## Open Questions

Sin preguntas abiertas.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | Toast visible con ícono y textos de variante | CT | AC-1 |
| 2 | onClose invocado tras timeout | CT con fake timers | AC-1 |
| 3 | Clic en X → onClose invocado | CT | AC-2 |
| 4 | role/aria-live correctos por variante | CT + axe | criterios no funcionales |

## Registro de Cambios (CR)

Sin CRs detectados.
