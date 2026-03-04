# Feature Specification: Refactor de Layout y Sidebar por Composición

**Feature Branch**: `feat/018-refactor-layout-sidebar`  
**Created**: 2026-03-03  
**Status**: implemented  
**Input**: User description: "Escribe el spec para refactorizar el sistema de layout y sidebar actual en función de implementar la Arquitectura: Composición con Hook + Componentes Específicos indicada en el archivo assets/diagrams/sidebar-modes-overview.md. Esta arquitectura es la base para terminar la implementación del sistema de sidebar descrito en el archivo doc/architecture/layout-system.md."

## Clarifications

### Session 2026-03-03

- Q: ¿Cuál debe ser el comportamiento cuando se recibe un modo de sidebar no reconocido? → A: Fallback seguro a `none` + registrar warning de diagnóstico.
- Q: ¿Qué regla determina el estado final ante acciones rápidas consecutivas de abrir/cerrar? → A: La última acción válida del usuario define el estado final.
- Q: ¿Dónde debe registrarse el warning cuando llega un modo inválido? → A: En consola del navegador y logger interno.
- Q: ¿Qué interacciones disparan el cierre contextual? → A: `Escape` y click fuera.
- Q: ¿Cuál es la política de compatibilidad del refactor? → A: Se permiten breaking changes si mejoran arquitectura.
- Q: ¿El modo `dropdown` se implementa en el feature 018? → A: No; se saca del alcance de 018 y se mueve a un nuevo feature.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Configurar un layout por modo de navegación (Priority: P1)

Como desarrollador de una aplicación, quiero seleccionar un modo de sidebar en una API unificada de layout para obtener el comportamiento esperado de navegación sin reescribir cada pantalla.

**Why this priority**: Es el núcleo del refactor; si esta historia no funciona, no existe base estable para completar el sistema de sidebar.

**Independent Test**: Puede validarse configurando cada modo disponible y comprobando que la estructura general (topbar, navegación lateral/alternativa, contenido y footer) se renderiza y comporta de forma consistente con su propósito.

**Acceptance Scenarios**:

1. **Given** que la aplicación define un modo de navegación válido, **When** se carga el layout, **Then** el sistema muestra la composición correspondiente para ese modo sin romper la estructura global de la página.
2. **Given** que el modo es `none`, **When** se renderiza el layout, **Then** la navegación lateral no ocupa espacio y el contenido principal aprovecha el ancho completo.

---

### User Story 2 - Interactuar con el sidebar según reglas del modo (Priority: P2)

Como usuario final, quiero que abrir/cerrar/expandir la navegación responda de forma coherente según el modo activo, para no enfrentar comportamientos inesperados al moverme por la aplicación.

**Why this priority**: Garantiza una experiencia predecible y usable; evita regresiones de interacción al unificar la lógica de estado.

**Independent Test**: Puede probarse ejecutando interacciones de menú (activar, cerrar, interacción contextual) en cada modo y verificando que sólo se habilitan las acciones permitidas por ese modo.

**Acceptance Scenarios**:

1. **Given** un modo que soporta apertura/cierre, **When** el usuario activa el control de menú, **Then** el estado visible de la navegación cambia correctamente entre abierta y cerrada.
2. **Given** un modo contextual que se cierra por intención de salida, **When** el usuario presiona `Escape` o interactúa fuera del panel, **Then** la navegación se cierra sin afectar el contenido principal.
3. **Given** el modo icon con expansión temporal, **When** el usuario dispara la interacción temporal, **Then** la navegación pasa a estado expandido temporal y luego vuelve al estado compacto cuando finaliza la interacción.

---

### User Story 3 - Extender y mantener el sistema sin romper contratos (Priority: P3)

Como mantenedor de la librería, quiero separar responsabilidades entre orquestación, lógica compartida y componentes específicos para poder evolucionar el sistema (nuevos modos/ajustes) con bajo impacto en lo ya existente.

**Why this priority**: Reduce costo de mantenimiento y acelera futuras iteraciones del sistema de layout.

**Independent Test**: Puede verificarse introduciendo cambios en un modo específico y comprobando que los demás modos mantienen su comportamiento y contrato público.

**Acceptance Scenarios**:

1. **Given** una modificación de comportamiento en un modo específico, **When** se validan los demás modos, **Then** no se observan cambios no intencionados fuera del alcance definido.
2. **Given** que un ajuste arquitectónico requiere cambios de API pública, **When** se publica el refactor, **Then** los cambios de ruptura permitidos se documentan con guía de migración y versión de transición validada.

### Edge Cases

- Cuando se recibe un modo de sidebar no reconocido, el sistema cae de forma segura a `none` y registra un warning de diagnóstico sin bloquear la navegación principal.
- ¿Cómo se comporta el layout cuando el estado inicial y las interacciones de usuario entran en conflicto? Debe prevalecer una regla determinística de estado para evitar parpadeos o estados ambiguos.
- Si el usuario dispara acciones rápidas consecutivas de abrir/cerrar, prevalece la última acción válida del usuario como estado final.
- ¿Qué ocurre cuando una vista no incluye elementos opcionales de navegación? El layout debe mantener estructura usable sin errores visuales críticos.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST ofrecer una única entrada de layout que orqueste topbar, navegación, contenido y footer bajo un contrato coherente para todos los modos soportados.
- **FR-002**: El sistema MUST soportar explícitamente los modos de navegación `none`, `push`, `overlay` e `icon` con comportamientos diferenciados y verificables.
- **FR-003**: El sistema MUST separar la lógica de estado de navegación de la representación visual para permitir evolución independiente de comportamiento y presentación.
- **FR-004**: Los usuarios MUST poder abrir y cerrar la navegación en todos los modos donde aplique, mediante un mecanismo de interacción consistente.
- **FR-005**: El sistema MUST aplicar cierre contextual únicamente en los modos que lo requieren, evitando cierres inesperados en modos no contextuales.
- **FR-006**: El sistema MUST soportar expansión temporal de navegación únicamente para el modo `icon`.
- **FR-007**: El sistema MAY introducir breaking changes en el contrato público del layout cuando exista mejora arquitectónica justificada, siempre que incluya guía de migración y ruta de transición verificable (siempre se busca simplicidad para el consumidor).
- **FR-008**: El sistema MUST garantizar que cada modo pueda validarse de forma independiente, con criterios de aceptación claros por flujo principal.
- **FR-009**: El sistema MUST mantener una experiencia de navegación estable cuando el sidebar no está presente (`none`) o está oculto por estado.
- **FR-010**: El sistema MUST establecer reglas de transición de estado determinísticas para evitar ambigüedad en interacciones concurrentes o rápidas.
- **FR-011**: El sistema MUST resolver cualquier modo de navegación no reconocido aplicando fallback a `none` y emitiendo un warning de diagnóstico observable.
- **FR-012**: El sistema MUST resolver ráfagas de acciones abrir/cerrar aplicando la regla "última acción válida gana" como estado final observable.
- **FR-013**: El warning de modo no reconocido MUST emitirse en consola del navegador y en el logger interno de la librería.
- **FR-014**: El cierre contextual en modos que lo requieren MUST activarse tanto por tecla `Escape` como por interacción fuera del panel.
- **FR-015**: El modo `dropdown` MUST quedar fuera de alcance para este feature y planificarse como un feature independiente con su propio spec.

### Key Entities *(include if feature involves data)*

- **Layout Configuration**: Define el modo de navegación activo y opciones de comportamiento del layout.
- **Sidebar Interaction State**: Representa el estado observable de navegación (abierto/cerrado y, cuando corresponda, expansión temporal).
- **Mode Behavior Rules**: Conjunto de reglas funcionales que determinan qué interacciones son válidas por modo y cómo cambian el estado.
- **Layout Composition Contract**: Acuerdo funcional entre la aplicación consumidora y el sistema de layout para componer navegación y contenido sin romper compatibilidad.

## Assumptions

- El alcance de este feature es refactorizar la arquitectura del sistema actual, no rediseñar la apariencia visual de los componentes.
- Para esta iteración, el alcance funcional incluye únicamente los modos `none`, `push`, `overlay` e `icon`.
- Se permiten cambios de ruptura del contrato público cuando entreguen mejora arquitectónica clara y estén acompañados de una guía de migración explícita.
- Las validaciones de comportamiento se enfocan en flujos de usuario y consistencia funcional entre modos.

## Out of Scope

- Implementación del modo `dropdown` en el sistema de layout/sidebar.
- Nuevos componentes visuales específicos para `dropdown` en este feature.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de los modos soportados (`none`, `push`, `overlay`, `icon`) pueden activarse desde la API de layout y renderizan una composición funcional completa sin errores bloqueantes.
- **SC-002**: Al menos el 95% de los flujos de interacción críticos definidos por modo (abrir/cerrar y comportamientos contextuales) se completan exitosamente en pruebas de aceptación de punta a punta.
- **SC-003**: El tiempo de incorporación de un nuevo modo de navegación equivalente se reduce al menos un 30% respecto al baseline del sistema previo, medido por esfuerzo de implementación validado por el equipo.
- **SC-004**: El 100% de los breaking changes introducidos quedan documentados con pasos de migración reproducibles y validados en al menos una demo consumidora.
