## Context

La librería `@tatians-react-ui-lib/ui` implementa componentes sin dependencias externas de UI, usando plain CSS + CSS Variables y TypeScript estricto. El componente `Tooltip` debe seguir el mismo patrón compound component usado por `Checkbox` y los componentes de layout, y debe ser compatible con Next.js App Router (directiva `"use client"`).

El posicionamiento del tooltip es la decisión técnica más relevante: se puede implementar con CSS puro (position relativa/absoluta), con `useFloating` (Floating UI) o con lógica nativa. Dado el principio ZED (Zero External Dependencies), se descarta Floating UI y se opta por posicionamiento nativo con CSS.

## Goals / Non-Goals

**Goals:**
- Compound component API: `<Tooltip>`, `<Tooltip.Content>`, `<Tooltip.Trigger>`, `<Tooltip.Arrow>`.
- Posicionamiento en cuatro ejes: `top`, `bottom`, `left`, `right`.
- Activación por `hover` y `focus`.
- Control de `delay` y `closeDelay` en ms.
- Prop `isDisabled` para deshabilitar sin desmontar.
- Animaciones de entrada/salida vía `data-entering` / `data-exiting`.
- WCAG 2.1 AA: `role="tooltip"`, `aria-describedby`, cierre con `Escape`.
- Respeta `prefers-reduced-motion`.
- `testId` prop con valor por defecto `ui-tooltip`.

**Non-Goals:**
- Posicionamiento dinámico con detección de colisión (flip automático).
- Tooltips con contenido interactivo (eso sería un Popover).
- Uso de Floating UI u otras dependencias externas.
- Animaciones complejas más allá de fade + translate.

## Decisions

### 1. Compound component con Context

**Decisión:** Usar React Context para comunicar estado entre `Tooltip` (raíz), `Tooltip.Trigger` y `Tooltip.Content`.

**Alternativa descartada:** Props drilling directo. Se descarta porque requeriría que el consumidor conecte manualmente los IDs y event handlers entre trigger y content.

**Rationale:** El Context interno permite una API declarativa limpia sin exponer estado interno al consumidor. El mismo patrón ya se usa en `Checkbox` y en los componentes de layout.

### 2. Posicionamiento con CSS nativo (position: absolute)

**Decisión:** El `Tooltip.Content` usa `position: absolute` relativo al wrapper del trigger. La posición se controla con clases BEM y CSS variables de offset.

**Alternativa descartada:** `position: fixed` + cálculo de coordenadas con `getBoundingClientRect`. Se descarta porque agrega complejidad de scroll y resize que requeriría un `ResizeObserver`, acercándose a duplicar Floating UI.

**Rationale:** Para tooltips simples sin detección de colisión, `position: absolute` es suficiente, predecible y no requiere código extra. El wrapper del trigger tiene `position: relative` para crear el contexto de posicionamiento.

### 3. Animaciones con `data-entering` / `data-exiting`

**Decisión:** El componente aplica `data-entering` al montar el content y `data-exiting` antes de desmontarlo. El CSS define las transiciones en esos selectores.

**Alternativa descartada:** `opacity` con display/visibility toggle sin desmontar. Se descarta porque mantener el nodo en el DOM cuando está oculto complica la accesibilidad (elementos `role="tooltip"` ocultos con `aria-describedby` activo pueden generar confusión en lectores de pantalla).

**Rationale:** Montar/desmontar garantiza que el tooltip no exista en el DOM cuando está cerrado. Las clases `data-entering`/`data-exiting` permiten animaciones CSS sin necesidad de `react-transition-group`.

### 4. `useId` para conectar trigger y content

**Decisión:** Usar `React.useId()` para generar el ID del tooltip content y asignarlo vía `aria-describedby` al trigger.

**Rationale:** `useId` es estable entre servidor y cliente (SSR-safe), evita colisiones y no requiere un contador manual.

### 5. Delay con `setTimeout`

**Decisión:** El delay de apertura y cierre se implementa con `setTimeout` / `clearTimeout` en los event handlers del trigger.

**Rationale:** Solución nativa, simple y sin dependencias. Compatible con el principio ZED.

## Risks / Trade-offs

- **Sin detección de colisión:** Si el trigger está cerca del borde de la ventana, el tooltip puede quedar parcialmente fuera del viewport. → Mitigación: documentar que el consumidor debe elegir el `placement` adecuado al contexto. Se puede añadir flip automático en una iteración futura.
- **Posición absoluta dentro del stacking context:** Si el ancestro del trigger tiene `overflow: hidden` o `transform`, el tooltip puede quedar cortado. → Mitigación: documentar la limitación. En ese caso el consumidor puede usar `Tooltip.Trigger` con un wrapper externo.
- **Sin soporte de `touch`:** La activación por hover no funciona en dispositivos táctiles. → Mitigación: el modo `trigger="focus"` sí funciona con tap. Documentar que para mobile se recomienda `focus` o exponer el contenido de otra forma.
