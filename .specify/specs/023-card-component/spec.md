# Feature Specification: Card Component for UI Library

**Feature Branch**: `feat/023-card-component`  
**Created**: 2026-03-08  
**Status**: Completed  
**Input**: User description: "Quiero implementar el componente Card en la libreria, moverlo desde la demo, exponerlo en la API publica con subcomponentes, soporte de blur, modo presionable y atributos de estado."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Consumir Card desde la libreria (Priority: P1)

Como desarrollador consumidor de la libreria, quiero usar `Card` con `CardHeader`, `CardBody` y `CardFooter` desde la API publica para construir tarjetas sin depender de componentes locales de la demo.

**Why this priority**: Es el valor principal del feature: centralizar el componente en la libreria y habilitar reutilizacion inmediata.

**Independent Test**: Puede validarse importando `Card` desde la libreria en una pantalla de ejemplo y renderizando header/body/footer con contenido visible.

**Acceptance Scenarios**:

1. **Given** una aplicacion que consume la libreria, **When** importa `Card` desde la API publica, **Then** puede renderizar una tarjeta funcional sin usar el componente local de demo.
2. **Given** una tarjeta con `CardHeader`, `CardBody` y `CardFooter`, **When** se renderiza, **Then** cada slot muestra correctamente sus `children`.

---

### User Story 2 - Usar variantes visuales de blur (Priority: P2)

Como diseñador o desarrollador, quiero activar desenfoque en la tarjeta y en su pie de pagina para lograr composiciones visuales sobre fondos complejos.

**Why this priority**: Mejora la capacidad de personalizacion visual del componente en escenarios de UI moderna.

**Independent Test**: Puede validarse renderizando tarjetas con `isBlurred` y `isFooterBlurred`, y verificando estados visuales diferenciados en base y footer.

**Acceptance Scenarios**:

1. **Given** una tarjeta con `isBlurred` habilitado, **When** se renderiza, **Then** el contenedor base refleja el estado de desenfoque.
2. **Given** una tarjeta con `isFooterBlurred` habilitado y footer presente, **When** se renderiza, **Then** el pie de pagina refleja el estado de desenfoque sin afectar el body.

---

### User Story 3 - Usar Card como accion primaria (Priority: P3)

Como desarrollador, quiero que la tarjeta pueda operar en modo presionable para usarla como accion principal con estados de interaccion y evento de presion.

**Why this priority**: Permite patrones de UX comunes (card-clickable) y mejora la versatilidad del componente.

**Independent Test**: Puede validarse renderizando una tarjeta presionable, interactuando con mouse/teclado y verificando evento y atributos de estado.

**Acceptance Scenarios**:

1. **Given** una tarjeta con `isPressable`, **When** el usuario la activa, **Then** se dispara `onPress` exactamente una vez por activacion.
2. **Given** una tarjeta presionable, **When** recibe hover/focus/press/disabled, **Then** expone los data attributes de estado esperados.

---

### Edge Cases

- Que ocurre si se declara `isFooterBlurred` pero no existe `CardFooter`: no debe fallar ni generar efectos colaterales.
- Que ocurre si `isPressable` esta activo pero `onPress` no fue provisto: la tarjeta debe mantener semantica interactiva sin error en runtime.
- Que ocurre cuando la tarjeta esta deshabilitada: no debe disparar accion y debe reflejar estado con `data-disabled`.
- Que ocurre con combinaciones de estado (hover + focus-visible + pressed): los atributos deben coexistir de forma consistente.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La libreria DEBE exponer `Card` en su API publica para consumo directo por aplicaciones externas.
- **FR-002**: `Card` DEBE soportar slots `base`, `header`, `body` y `footer` mediante los subcomponentes `CardHeader`, `CardBody` y `CardFooter`.
- **FR-003**: `CardHeader`, `CardBody` y `CardFooter` DEBEN aceptar y renderizar `children` arbitrarios.
- **FR-004**: `Card` DEBE soportar `isBlurred` para aplicar comportamiento visual de tarjeta desenfocada en el contenedor base.
- **FR-005**: `Card` DEBE soportar `isFooterBlurred` para aplicar comportamiento visual desenfocado especificamente en el pie de pagina.
- **FR-006**: `Card` DEBE soportar `isPressable` para operar como accion primaria interactiva.
- **FR-007**: Cuando `isPressable` este activo, `Card` DEBE permitir manejar interaccion a traves de `onPress`.
- **FR-008**: El elemento base de `Card` DEBE exponer `data-hover`, `data-focus`, `data-focus-visible`, `data-disabled` y `data-pressed` de acuerdo con su estado de interaccion.
- **FR-009**: La implementacion DEBE permitir migrar el ejemplo existente de demo para consumir `Card` desde la libreria sin perdida funcional basica.
- **FR-010**: La tarjeta DEBE mantener compatibilidad con contenido mixto (texto, imagenes y acciones) en un unico tema de presentacion.

### Key Entities *(include if feature involves data)*

- **Card**: Contenedor principal de contenido tematico; atributos clave: `isBlurred`, `isPressable`, `isFooterBlurred`, `isDisabled`, `onPress`.
- **CardHeader**: Slot superior para titulos/metadata; atributo clave: `children`.
- **CardBody**: Slot central para contenido principal (texto/media); atributo clave: `children`.
- **CardFooter**: Slot inferior para acciones o resumen; atributo clave: `children`.
- **Card Interaction State**: Conjunto de estados observables en data attributes (`hover`, `focus`, `focus-visible`, `disabled`, `pressed`).

## Assumptions

- El componente de referencia existente en la demo representa el comportamiento esperado para la migracion inicial.
- La API publica de la libreria mantendra convenciones de importacion actuales para componentes y subcomponentes.
- El modo presionable prioriza accesibilidad e interaccion por mouse/teclado sin requerir dependencias runtime adicionales.
- El feature cubre migracion de uso en demo y no incluye rediseno visual mayor fuera del alcance funcional descrito.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de los escenarios de render basico de Card (base/header/body/footer) en demo se muestran correctamente al consumir desde la libreria.
- **SC-002**: El 100% de las interacciones de tarjeta presionable verificadas en pruebas dispara accion esperada y refleja estado interactivo en data attributes.
- **SC-003**: La migracion de Card en la demo no introduce regresiones visibles en los flujos existentes de la seccion donde se usa la tarjeta.
- **SC-004**: Un consumidor puede aplicar tema por defecto o personalizado de la libreria sobre Card sin requerir aliases de tokens locales.

