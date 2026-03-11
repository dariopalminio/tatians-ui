# Research: Link Component

## Decision: Polymorphic API via `as` with anchor-by-default contract
- **Decision**: Exponer `as` para inyectar host externo (router link) manteniendo `a` como fallback por defecto.
- **Rationale**: Permite reutilizacion transversal en apps con React Router, Next Link wrappers u hosts propios sin acoplar `packages/ui` a un router concreto (cumple ZED).
- **Alternatives considered**:
  - Integracion fija con un router especifico: descartado por acoplamiento y dependencia runtime.
  - Sin polimorfismo: descartado por no cumplir FR-007/FR-008.

## Decision: External-link hardening when `isExternal=true`
- **Decision**: Normalizar comportamiento externo a nueva pestana con `target="_blank"` y `rel="noopener noreferrer"`.
- **Rationale**: Evita riesgos de `window.opener` y alinea seguridad basica de enlaces externos en librerias UI.
- **Alternatives considered**:
  - Solo `target="_blank"`: descartado por riesgo de seguridad.
  - Delegar 100% al consumidor: descartado por inconsistencia de comportamiento.

## Decision: Disabled state precedence over navigation intent
- **Decision**: Si `isDisabled=true`, bloquear activacion por click/keyboard aunque exista `href` o `isExternal=true`.
- **Rationale**: Coherencia UX y cumplimiento de edge case de especificacion; el estado deshabilitado debe prevalecer siempre.
- **Alternatives considered**:
  - Permitir navegacion con `isExternal`: descartado por contradiccion semantica.
  - Eliminar `href` en runtime sin estados accesibles: descartado por perdida de claridad en testeo.

## Decision: Underline behavior modeled as explicit variant set
- **Decision**: Definir `underline` como union finita: `none | hover | always | active | focus`.
- **Rationale**: Hace el contrato predecible para testing visual y evita estados ambiguos.
- **Alternatives considered**:
  - Boolean simple: descartado por no cubrir requisitos funcionales.
  - String libre: descartado por falta de type safety.

## Decision: Accessibility baseline for interactive text links
- **Decision**: Mantener semantica nativa de enlace, focus visible por teclado y soporte de reduced motion en cualquier animacion/transicion visual de `isBlock`.
- **Rationale**: Cumple WCAG 2.1 AA y constitucion (Accessibility-First).
- **Alternatives considered**:
  - Reemplazar por `button` en modo disabled: descartado por romper semantica base de hipervinculo.
  - Quitar estilos de focus: descartado por violacion de accesibilidad.
