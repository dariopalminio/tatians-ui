---
alwaysApply: false
type: story
id: STORY-010
slug: STORY-010-modal
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Modal con portal y control de apertura
`Modal` SHALL renderizarse fuera del DOM principal mediante un React portal. Las props `isOpen` (boolean, requerida) y `onOpenChange` (callback, requerida) controlan su visibilidad. El componente MUST ser controlado: no gestiona su propio estado de apertura.

#### Scenario: Modal visible cuando isOpen es true
- **WHEN** se pasa `isOpen={true}` al Modal
- **THEN** el overlay y el contenido del modal son visibles en el DOM

#### Scenario: Modal oculto cuando isOpen es false
- **WHEN** se pasa `isOpen={false}`
- **THEN** el modal no está en el DOM (o está oculto sin ocupar espacio visual)

### Requirement: Cierre por Escape y clic fuera
Cuando `isDismissable={true}` (default), el Modal SHALL cerrarse cuando el usuario presiona Escape o hace clic en el backdrop. Cuando `isDismissable={false}`, solo cierra mediante código. `isKeyboardDismissDisabled={true}` deshabilita específicamente el cierre con Escape.

#### Scenario: Cierre con Escape
- **WHEN** el Modal está abierto y el usuario presiona Escape
- **THEN** se llama `onOpenChange(false)`

#### Scenario: Cierre por clic en backdrop
- **WHEN** el usuario hace clic fuera del contenido del modal
- **THEN** se llama `onOpenChange(false)`

#### Scenario: isDismissable false previene cierre
- **WHEN** `isDismissable={false}` y el usuario presiona Escape
- **THEN** `onOpenChange` NO se llama

### Requirement: Focus trap dentro del modal
Mientras el Modal está abierto, el foco del teclado SHALL quedar atrapado dentro de su contenido (usando `focus-trap-react`). Al abrir, el foco SHALL moverse al primer elemento enfocable. Al cerrar, el foco SHALL regresar al elemento que lo tenía antes de abrir.

#### Scenario: Foco atrapado en modal abierto
- **WHEN** el Modal está abierto y el usuario presiona Tab
- **THEN** el foco cicla únicamente entre los elementos dentro del modal

### Requirement: Prop size con 5 variantes
`Modal` SHALL aceptar `size`: 'sm', 'md', 'lg', 'xl', 'full' (default: 'md'). Cada tamaño define el ancho máximo del panel de contenido.

#### Scenario: Modal full ocupa toda la pantalla
- **WHEN** se renderiza `<Modal size="full" isOpen>`
- **THEN** el panel de contenido ocupa el 100% del viewport

### Requirement: Prop placement con 3 posiciones
`Modal` SHALL aceptar `placement`: 'auto', 'top', 'center', 'bottom' (default: 'auto'). Define la posición vertical del panel.

#### Scenario: Placement center posiciona el modal
- **WHEN** se renderiza `<Modal placement="center" isOpen>`
- **THEN** el panel de contenido está centrado verticalmente

### Requirement: Prop scrollBehavior
`Modal` SHALL aceptar `scrollBehavior`: 'inside', 'outside' (default: 'outside'). 'inside' hace scroll dentro del body del modal. 'outside' hace scroll en el overlay.

#### Scenario: scrollBehavior inside
- **WHEN** el contenido del modal excede la altura y `scrollBehavior="inside"`
- **THEN** el scroll ocurre dentro del área del modal, no en la página

### Requirement: Prop backdrop con 3 variantes
`Modal` SHALL aceptar `backdrop`: 'transparent', 'blur', 'opaque' (default: 'opaque'). Define el estilo del overlay detrás del modal.

#### Scenario: Backdrop blur aplica efecto
- **WHEN** se renderiza `<Modal backdrop="blur" isOpen>`
- **THEN** el overlay tiene el filtro CSS backdrop-filter: blur aplicado

### Requirement: Sub-componentes de composición
El contenido del Modal SHALL componerse con: `ModalContent` (wrapper principal), `ModalHeader`, `ModalBody`, `ModalFooter`. Cada sub-componente aplica sus propios estilos BEM.

#### Scenario: ModalHeader y ModalFooter renderizan en posiciones correctas
- **WHEN** se usa la composición estándar de sub-componentes
- **THEN** ModalHeader está en la parte superior, ModalBody en el centro, ModalFooter en la inferior

### Requirement: Hook useDisclosure
El hook `useDisclosure()` SHALL retornar `{ isOpen, onOpen, onClose, onOpenChange }` para facilitar la gestión del estado del Modal.

#### Scenario: onOpen y onClose funcionan como esperado
- **WHEN** se llama `onOpen()` desde useDisclosure
- **THEN** `isOpen` cambia a `true`

### Requirement: Prop testId
`Modal` SHALL aceptar `testId` con default `ui-modal`.

#### Scenario: testId aplicado al overlay
- **WHEN** se renderiza `<Modal testId="my-modal" isOpen>`
- **THEN** el elemento de overlay o contenido tiene `data-testid="my-modal"`
