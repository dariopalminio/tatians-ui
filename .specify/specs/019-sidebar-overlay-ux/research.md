# Phase 0 — Research

## Decision 1: Separar apertura explícita de visibilidad temporal
- Decision: Modelar dos estados complementarios: apertura explícita (sidebarOpen) y visibilidad temporal (sidebarExpanded/isFloating en icon mode), con derivación canónica isVisuallyOpen.
- Rationale: El problema principal de UX en overlay nace por mezclar señales de visibilidad y apertura; separar intenciones evita inconsistencias en controles, backdrop y cierres contextuales.
- Alternatives considered: Mantener solo isOpen como fuente única; rechazado porque no representa correctamente la visibilidad temporal del modo icon.

## Decision 2: Bloquear floating en overlay a nivel de regla base
- Decision: Hacer que enableActualFloating sea false cuando effectiveMode sea overlay, incluso si enableFloatingMode está activo.
- Rationale: Overlay es un patrón modal/contextual con activación explícita; abrir por hover contradice el comportamiento esperado en UX moderna.
- Alternatives considered: Permitir floating opcional en overlay vía flag; rechazado por ambigüedad UX y mayor riesgo de activación accidental.

## Decision 3: Unificar visibilidad de controles topbar/sidebar por estado visual
- Decision: Topbar y Sidebar deben depender de isVisuallyOpen para decidir cuándo mostrar botón ☰ o ✕.
- Rationale: El usuario percibe estado visual, no estado interno; la UI debe reflejar exactamente lo visible en pantalla.
- Alternatives considered: Seguir usando sidebarOpen para topbar; rechazado porque falla en casos de visibilidad temporal o transición.

## Decision 4: Cierre contextual consistente con estado visual
- Decision: Escape y click en backdrop/click fuera deben cerrar cuando isVisuallyOpen sea true.
- Rationale: Desde la perspectiva del usuario, cualquier sidebar visible debe responder a mecanismos de cierre universales.
- Alternatives considered: Limitar cierre contextual a sidebarOpen; rechazado por comportamiento incoherente en estados de visibilidad no explícita.

## Decision 5: Backdrop exclusivo de apertura explícita en overlay
- Decision: showFloatingBackdrop solo se activa cuando sidebarOpen es true en overlay.
- Rationale: El backdrop comunica modalidad y bloqueo contextual; no debe aparecer en visibilidad temporal de icon mode.
- Alternatives considered: Mostrar backdrop con cualquier visibilidad; rechazado por exceso visual y pérdida de significado semántico del overlay.

## Decision 6: Contrato de pruebas E2E por comportamiento observable
- Decision: Validar en E2E tres flujos críticos: apertura por clic, cierre múltiple, hover deshabilitado.
- Rationale: Son los flujos de mayor impacto en UX y concentran las regresiones detectadas.
- Alternatives considered: Solo pruebas unitarias de hook; rechazado porque no cubren layering visual ni comportamiento real de interacción.

## Decision 7: Mantener alcance acotado (P0/P1) sin refactor estructural
- Decision: Implementar cambios en reglas y estados existentes sin migrar todavía eventos al hook ni limpiar logs de diagnóstico.
- Rationale: Reduce riesgo, permite entrega rápida de valor y preserva foco en UX crítica de overlay.
- Alternatives considered: Refactor completo de arquitectura de eventos en esta feature; rechazado por expansión de alcance y mayor tiempo de entrega.
