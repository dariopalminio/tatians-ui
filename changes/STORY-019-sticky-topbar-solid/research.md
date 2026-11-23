# Research: Sticky Transparent-to-Solid Topbar

## Decision: Scroll-driven visual state with deterministic threshold
- **Decision**: Modelar estado de topbar con una maquina minima de 2 estados (`transparent`, `solid`) activada por `scrollY >= threshold`.
- **Rationale**: Cumple FR-001/FR-002/FR-010 con una regla simple y predecible que evita condiciones ambiguas.
- **Alternatives considered**:
  - Multiples rangos de opacidad progresiva: descartado por complejidad innecesaria para el alcance.
  - Detectar solo direccion del scroll: descartado porque no garantiza estado estable al volver al inicio.

## Decision: Sticky behavior remains opt-in and layout-compatible
- **Decision**: Mantener `sticky` configurable y agregar control explicito para modo transparente/solido sin forzar posicion fija global.
- **Rationale**: Respeta FR-003/FR-009 y evita romper consumidores actuales de `Topbar`.
- **Alternatives considered**:
  - Hacer sticky obligatorio: descartado por incompatibilidad con layouts existentes.
  - Resolver sticky solo desde `AppLayout`: descartado porque `Topbar` ya expone la API primaria.

## Decision: Stable height and anti-flicker transition
- **Decision**: Mantener altura constante entre estados y aplicar transicion CSS acotada a propiedades visuales (background/border/shadow) con guardas de hysteresis simple en el umbral.
- **Rationale**: Cumple FR-005/FR-006 y edge case de cruces rapidos de umbral sin saltos.
- **Alternatives considered**:
  - Animar `height` o `padding`: descartado por riesgo de layout shift.
  - Sin hysteresis: descartado por mayor probabilidad de parpadeo cerca del umbral.

## Decision: Sidebar fixed-top compatibility through existing layout layers
- **Decision**: Alinear `z-index`, offsets y comportamiento sticky de Sidebar/Topbar usando tokens de layout existentes (`--ui-z-index-*`) sin hardcode.
- **Rationale**: Cumple FR-004 y preserva consistencia entre modos `push/overlay/icon/none`.
- **Alternatives considered**:
  - Valores fijos por componente: descartado por deuda tecnica y fragilidad cross-layout.

## Decision: Accessibility and reduced-motion as first-class behavior
- **Decision**: Soportar `prefers-reduced-motion` para minimizar animaciones y preservar legibilidad/contraste en ambos estados.
- **Rationale**: Alinea constitucion WCAG y evita degradacion UX en usuarios sensibles al movimiento.
- **Alternatives considered**:
  - Mantener misma animacion para todos: descartado por incumplimiento de accesibilidad.
