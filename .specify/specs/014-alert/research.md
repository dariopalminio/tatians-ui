# Research: Alert Component

**Feature Branch**: `014-alert`
**Created**: February 19, 2026

## Decision: Zero External Dependencies (ZED)
- **Rationale**: Mantener el componente Alert sin dependencias externas en runtime garantiza bundle mínimo, control total y compatibilidad.
- **Alternatives considered**: Uso de librerías de notificaciones (react-toastify, notistack) rechazado por tamaño y dependencias.

## Decision: Tokens semánticos para color y variantes
- **Rationale**: Usar tokens CSS semánticos permite theming, accesibilidad y consistencia visual.
- **Alternatives considered**: Hardcodear colores o usar tokens primitivos rechazado por falta de flexibilidad y desacoplamiento.

## Decision: Slots y custom styles
- **Rationale**: Permitir slots y clases personalizadas habilita extensibilidad y adaptación a diferentes contextos.
- **Alternatives considered**: Estructura rígida sin slots rechazada por falta de flexibilidad.

## Decision: Accesibilidad (role="alert", aria-label, data attributes)
- **Rationale**: Cumplir WCAG 2.2 AA y asegurar compatibilidad con tecnologías asistivas.
- **Alternatives considered**: Omitir atributos ARIA o data attributes rechazado por impacto negativo en accesibilidad y testabilidad.

## Decision: Control de visibilidad y eventos
- **Rationale**: Props isVisible, onVisibleChange y onClose permiten control total y testabilidad.
- **Alternatives considered**: Componente no controlado o sin eventos rechazado por falta de flexibilidad y control.

## Decision: Icono acorde a variante
- **Rationale**: El icono visual refuerza el significado de la alerta y mejora la UX.
- **Alternatives considered**: Icono genérico o sin icono rechazado por menor claridad visual.

## Decision: Demo app, página dedicada y entrada en menú lateral
- **Rationale**: Cumplir constitución, facilitar prueba, documentación y validación visual.
- **Alternatives considered**: Omitir demo o entrada en menú rechazada por menor visibilidad y validación.

---

Todos los puntos de clarificación y decisiones técnicas están resueltos. El componente Alert puede avanzar a diseño y contratos.
