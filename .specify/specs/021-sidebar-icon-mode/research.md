# Phase 0 - Research

## Decision 1: Definir estado visual canonico para modo icon
- Decision: Usar `isVisuallyOpen` como fuente de verdad observable (combinando apertura explicita y expansion temporal), manteniendo la distincion interna entre `sidebarOpen` y `sidebarExpanded`.
- Rationale: Permite sincronizar visibilidad de controles (`Topbar`/`Sidebar`) con lo que realmente ve la persona usuaria y evita inconsistencias entre estado interno y estado visual.
- Alternatives considered: Basarse solo en `sidebarOpen`; rechazado porque no representa la expansion temporal por hover.

## Decision 2: Expansion temporal por hover con ventanas anti-flicker
- Decision: Mantener delays configurables con defaults `hoverOpenDelay=150ms` y `hoverCloseDelay=300ms`, validando rango objetivo de spec (apertura 150-250ms, cierre 300-400ms).
- Rationale: Delays asimetricos estabilizan la interaccion al entrar/salir rapidamente del rail icon-only.
- Alternatives considered: Apertura/cierre inmediatos (0ms); rechazado por alto riesgo de parpadeo y cierre accidental.

## Decision 3: Expansion persistente separada de la temporal
- Decision: El click en boton de menu debe activar apertura persistente (pin), mientras que hover conserva naturaleza temporal y se revierte al salir del area.
- Rationale: Separa intencion explicita vs exploracion por hover, mejorando predictibilidad.
- Alternatives considered: Reusar la misma bandera para ambos casos; rechazado por estados ambiguos y reglas de cierre confusas.

## Decision 4: Tooltip obligatorio solo en estado compacto
- Decision: En modo icon compacto, los items de navegacion muestran tooltip con el label; en expandido (temporal o persistente), tooltip oculto.
- Rationale: Preserva descubribilidad sin duplicar texto cuando la etiqueta ya es visible.
- Alternatives considered: Tooltip siempre activo; rechazado por ruido visual y problemas de accesibilidad en hover/focus.

## Decision 5: Estado activo y jerarquia visual en item
- Decision: Unificar reglas visuales para `active`, `hover`, `focus`, `disabled` en los items del sidebar, manteniendo indicador lateral para item activo.
- Rationale: El estado activo debe seguir siendo inequívoco incluso en modo compacto.
- Alternatives considered: Solo cambio de color de icono para activo; rechazado por baja contrastividad en escenarios combinados (active+hover/focus).

## Decision 6: Comportamiento responsivo deterministico
- Decision: Resolver modo efectivo por breakpoint: `icon -> overlay` en tablet/mobile; deshabilitar expansion temporal por hover fuera de desktop.
- Rationale: Hover no es patron confiable en interaccion tactil.
- Alternatives considered: Mantener icon en tablet; rechazado por UX tactil inconsistente y mayor complejidad de interaccion.

## Decision 7: Floating expand sin empujar contenido
- Decision: La expansion temporal del rail icono se renderiza como overlay/floating sobre el contenido, sin modificar layout flow principal.
- Rationale: Cumple FR-010 y evita desplazamientos perceptibles del contenido al explorar menu.
- Alternatives considered: Expandir ancho en flujo normal (push); rechazado por salto de layout y degradacion de lectura.

## Decision 8: Cobertura de pruebas por capas
- Decision: Validar comportamiento con Vitest (estado/clases/visibilidad controles) y Playwright (flujos completos por breakpoint).
- Rationale: Unit tests capturan reglas de estado; E2E confirma integracion real de interacciones y rutas.
- Alternatives considered: Solo unit tests; rechazado porque no verifica UX responsiva ni transiciones observables end-to-end.
