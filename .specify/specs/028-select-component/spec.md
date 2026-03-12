# Feature Specification: Select Component

**Feature Branch**: `feat/028-select-component`  
**Created**: 2026-03-10  
**Status**: Completed  
**Input**: User description: "Nuevo componente Select con soporte estatico/dinamico, seleccion simple y multiple, API controlada y componentes relacionados Select, SelectSection y SelectItem."

## Clarifications

### Session 2026-03-10

- Q: Al cambiar `selectionMode` de `multiple` a `single`, que opcion debe conservarse? -> A: Conservar la primera clave seleccionada segun orden de seleccion.
- Q: Cuando cambian opciones dinamicas, como se reconcilian `selectedKeys` invalidas? -> A: Filtrar automaticamente `selectedKeys` y conservar solo claves existentes.
- Q: Que tipo devuelve `onSelectionChange` segun modo de seleccion? -> A: `string` en `single` y `Set<string>` en `multiple`.
- Q: Como conviven `label` y `placeholder`? -> A: Mostrar `label` siempre y usar `placeholder` solo cuando no hay seleccion.
- Q: Como se manejan claves duplicadas en opciones? -> A: Detectar duplicados y lanzar error de desarrollo (fail-fast).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Seleccionar opcion en formulario (Priority: P1)

Como usuario final, quiero elegir una o varias opciones desde un campo desplegable para completar formularios con claridad y sin errores.

**Why this priority**: Es el flujo principal del componente y habilita la mayoria de casos de uso funcionales del producto.

**Independent Test**: Puede probarse creando una pantalla con un `Select` simple y otro multiple, verificando apertura/cierre, seleccion y visualizacion de valores.

**Acceptance Scenarios**:

1. **Given** un `Select` en modo simple con opciones, **When** el usuario selecciona una opcion, **Then** solo esa opcion queda seleccionada y visible como valor actual.
2. **Given** un `Select` en modo multiple, **When** el usuario selecciona varias opciones, **Then** todas quedan seleccionadas y se reflejan en el estado expuesto del componente.
3. **Given** un `Select` con `placeholder`, **When** no hay seleccion, **Then** el campo muestra el placeholder y no un valor residual.

---

### User Story 2 - Consumir opciones estaticas y dinamicas (Priority: P2)

Como desarrollador, quiero usar el mismo componente con listas conocidas o listas que cambian en el tiempo para no duplicar patrones de seleccion.

**Why this priority**: Permite reutilizacion en formularios simples y en flujos conectados a datos externos.

**Independent Test**: Puede probarse con dos ejemplos: lista fija en memoria y lista que cambia tras carga/asincronia, validando render y seleccion persistente.

**Acceptance Scenarios**:

1. **Given** un `Select` con opciones estaticas, **When** el componente se renderiza, **Then** todas las opciones disponibles se muestran correctamente en el desplegable.
2. **Given** un `Select` con opciones dinamicas, **When** llega una nueva lista de opciones, **Then** el desplegable refleja la nueva lista sin romper la interaccion.
3. **Given** un valor seleccionado valido y una actualizacion de opciones que conserva ese valor, **When** la lista se actualiza, **Then** la seleccion se mantiene.

---

### User Story 3 - Controlar estado de seleccion y apertura externamente (Priority: P3)

Como desarrollador, quiero controlar `selectedKeys` y `isOpen` desde estado externo para integrar Select con logica de negocio y acciones externas.

**Why this priority**: Habilita integraciones avanzadas y consistencia con el patron controlled component de la libreria.

**Independent Test**: Puede probarse con una vista que actualiza `selectedKeys` e `isOpen` desde controles externos, verificando sincronizacion bidireccional.

**Acceptance Scenarios**:

1. **Given** un `Select` controlado por `selectedKeys`, **When** el estado externo cambia, **Then** el valor visible del componente se actualiza en la UI.
2. **Given** un `Select` controlado por `isOpen`, **When** el usuario o un boton externo abre/cierra, **Then** `onOpenChange` refleja el nuevo estado y la UI queda sincronizada.

---

### Edge Cases

- Cambio de `selectionMode` en runtime con seleccion previa incompatible (de `multiple` a `single`): se conserva solo la primera clave seleccionada segun orden de seleccion.
- `defaultSelectedKeys` con claves que no existen en la lista de opciones.
- Lista dinamica vacia temporalmente despues de haber tenido opciones.
- Opciones con claves duplicadas: el componente falla en desarrollo con error explicito (fail-fast).
- Opciones con claves faltantes o vacias.
- Placeholder y descripcion coexistiendo con label largo o truncado.
- Control externo de `isOpen` mientras el componente intenta cambiar estado por interaccion del usuario.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST exponer tres componentes publicos relacionados: `Select`, `SelectSection` y `SelectItem`.
- **FR-002**: `Select` MUST soportar dos modos de seleccion: simple por defecto y multiple cuando `selectionMode="multiple"`.
- **FR-003**: En modo simple, el usuario MUST poder tener solo una opcion seleccionada a la vez.
- **FR-004**: En modo multiple, el usuario MUST poder seleccionar y deseleccionar multiples opciones.
- **FR-005**: `Select` MUST soportar uso con opciones estaticas definidas en tiempo de render.
- **FR-006**: `Select` MUST soportar uso con opciones dinamicas que cambian en el tiempo.
- **FR-007**: El componente MUST aceptar `defaultSelectedKeys` para inicializacion no controlada.
- **FR-008**: El componente MUST permitir patron controlado mediante `selectedKeys` y `onSelectionChange`.
- **FR-009**: El componente MUST permitir control de apertura mediante `isOpen` y `onOpenChange`.
- **FR-010**: El componente MUST exponer y renderizar correctamente las propiedades de presentacion: `label`, `placeholder`, `size`, `color`, `variant`, `radius`, `description`.
- **FR-011**: `variant` MUST aceptar exactamente los valores `flat`, `bordered`, `underlined` y `faded`.
- **FR-012**: `SelectSection` MUST permitir agrupar opciones bajo una seccion visible para el usuario.
- **FR-013**: `SelectItem` MUST representar una opcion seleccionable con clave estable y etiqueta visible.
- **FR-014**: El componente MUST mantener comportamiento consistente de seleccion cuando la fuente de opciones se actualiza dinamicamente.
- **FR-015**: El componente MUST mostrar estado vacio claro cuando no existan opciones disponibles.
- **FR-016**: El componente MUST permitir interaccion por teclado y lector de pantalla en apertura, navegacion y seleccion.
- **FR-017**: El componente MUST publicar ejemplos funcionales en la demo para los escenarios estatico, dinamico, modo multiple y control de apertura.
- **FR-018**: Si `selectionMode` cambia de `multiple` a `single`, el componente MUST conservar solo la primera clave seleccionada segun el orden de seleccion y descartar las demas.
- **FR-019**: Cuando el conjunto de opciones cambie dinamicamente, el componente MUST filtrar automaticamente la seleccion y conservar solo claves que sigan existiendo en la lista actual.
- **FR-020**: `onSelectionChange` MUST devolver `string` cuando `selectionMode` sea `single` y `Set<string>` cuando `selectionMode` sea `multiple`.
- **FR-021**: Si `label` esta definido, el componente MUST mostrarlo siempre como etiqueta del campo y usar `placeholder` solo cuando no exista una seleccion activa.
- **FR-022**: El componente MUST detectar claves duplicadas en opciones y lanzar un error de desarrollo explicito para prevenir estados ambiguos.

### Key Entities *(include if feature involves data)*

- **SelectOption**: Opcion seleccionable con clave unica, etiqueta visible y estado de disponibilidad.
- **SelectSectionGroup**: Agrupador logico y visual de multiples `SelectOption`.
- **SelectionState**: Estado actual de claves seleccionadas (una o multiples segun modo).
- **OpenState**: Estado de apertura/cierre del desplegable controlado internamente o externamente.

### Assumptions

- Las claves de opciones son unicas dentro de cada `Select`.
- `defaultSelectedKeys` solo se usa como valor inicial en modo no controlado.
- Si `selectedKeys` esta definido, el consumidor es responsable de mantener sincronizado el estado.
- Si opciones seleccionadas desaparecen por actualizacion dinamica, el componente conserva solo selecciones validas.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de los escenarios P1 (seleccion simple y multiple) se completan correctamente en pruebas E2E y unitarias definidas para el componente.
- **SC-002**: Al menos 3 escenarios de consumo (estatico, dinamico y controlado) pueden implementarse usando solo API publica sin workarounds.
- **SC-003**: 95% de los usuarios de prueba completan una seleccion en menos de 10 segundos en modo simple y en menos de 20 segundos en modo multiple.
- **SC-004**: El componente mantiene sincronia de estado (seleccion y apertura) en el 100% de pruebas de control externo.
- **SC-005**: No se reportan bloqueos de accesibilidad critica en navegacion por teclado y anuncios de estado en pruebas de accesibilidad del componente.

