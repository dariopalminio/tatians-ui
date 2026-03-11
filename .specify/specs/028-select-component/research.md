# Research: Select Component

## Decision: Controlled-first API with explicit mode contracts
- **Decision**: Definir `Select` como componente con soporte controlado (`selectedKeys`, `onSelectionChange`) y no controlado (`defaultSelectedKeys`), respetando contratos distintos por modo: `string` en `single` y `Set<string>` en `multiple`.
- **Rationale**: Alinea el comportamiento con requisitos FR-008, FR-020 y permite integraciones de formulario sin ambiguedad.
- **Alternatives considered**:
  - Devolver siempre `Set<string>`: descartado por ergonomia pobre en modo simple.
  - Devolver siempre `string[]`: descartado por menor semantica y mas transformaciones en consumidores.

## Decision: Selection reconciliation on dynamic options is automatic filtering
- **Decision**: Ante cambios de opciones dinamicas, filtrar automaticamente seleccion y conservar solo keys vigentes.
- **Rationale**: Cumple FR-019 y evita estado invalido silencioso en UI/control externo.
- **Alternatives considered**:
  - Limpiar todo el estado de seleccion: descartado por UX agresiva.
  - Mantener keys inexistentes: descartado por inconsistencia funcional.

## Decision: Mode transition multiple -> single keeps first selection
- **Decision**: Si `selectionMode` cambia de `multiple` a `single`, conservar solo la primera key segun orden de seleccion.
- **Rationale**: Cumple FR-018 y establece regla determinista para evitar perdida total o comportamiento no predecible.
- **Alternatives considered**:
  - Conservar ultima seleccion: descartado por menor trazabilidad del estado inicial.
  - Limpiar seleccion completa: descartado por impacto UX innecesario.

## Decision: Duplicate option keys fail-fast in development
- **Decision**: Detectar keys duplicadas y lanzar error explicito en desarrollo.
- **Rationale**: Cumple FR-022 y evita estados ambiguos de seleccion/rendereo.
- **Alternatives considered**:
  - Ignorar duplicados: descartado por ocultar errores de datos.
  - Resolver por primera/ultima ocurrencia: descartado por comportamiento implicito y fragil.

## Decision: Accessibility baseline as part of core behavior
- **Decision**: Implementar navegacion por teclado, foco visible y semantica ARIA apropiada para trigger/listbox/options en todos los modos.
- **Rationale**: Cumple FR-016 y constitucion WCAG 2.1 AA.
- **Alternatives considered**:
  - Tratar accesibilidad como capa posterior: descartado por riesgo de retrabajo y deuda tecnica.

## Decision: No new runtime dependencies in packages/ui
- **Decision**: Implementar logica de seleccion/apertura con React + utilidades internas, sin dependencias adicionales runtime.
- **Rationale**: Cumple constitucion ZED y reduce riesgos de bundle/mantenimiento.
- **Alternatives considered**:
  - Usar libreria externa de select/listbox: descartado por restriccion constitucional y acoplamiento.
