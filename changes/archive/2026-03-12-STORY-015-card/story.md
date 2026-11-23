---
alwaysApply: false
type: story
id: STORY-015
slug: STORY-015-card
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Card como contenedor de composición
`Card` SHALL ser un componente contenedor que se compone con los sub-componentes `CardHeader`, `CardBody` y `CardFooter`. Cada sub-componente es opcional y aplica sus propios estilos BEM.

#### Scenario: Composición básica con sub-componentes
- **WHEN** se renderiza `<Card><CardHeader>...</CardHeader><CardBody>...</CardBody></Card>`
- **THEN** el DOM refleja la estructura jerárquica con clases BEM correspondientes

### Requirement: Prop isPressable con gestión de estados interactivos
Cuando `isPressable={true}`, `Card` SHALL responder a interacciones del usuario: hover (`isHovered`), focus (`isFocused` y `isFocusVisible`), y press (`isPressed`). El callback `onPress` se llama al hacer clic o pulsar Enter/Space.

#### Scenario: onPress llamado al hacer clic
- **WHEN** `<Card isPressable onPress={handler}>` y el usuario hace clic
- **THEN** se llama `handler`

#### Scenario: Card pressable es navegable por teclado
- **WHEN** `<Card isPressable>` tiene foco y el usuario presiona Enter
- **THEN** se dispara `onPress`

### Requirement: Prop isDisabled
Cuando `isDisabled={true}`, `Card` SHALL aplicar la clase `ui-card--disabled` y no responder a interacciones de clic o teclado.

#### Scenario: Card deshabilitada no dispara onPress
- **WHEN** `<Card isPressable isDisabled onPress={handler}>` recibe un clic
- **THEN** `handler` no se llama

### Requirement: Prop isBlurred para efecto backdrop
Cuando `isBlurred={true}`, `Card` SHALL aplicar un efecto `backdrop-filter: blur` en el fondo. Cuando `isFooterBlurred={true}`, el efecto se aplica solo al `CardFooter`.

#### Scenario: isBlurred aplica blur al card
- **WHEN** se renderiza `<Card isBlurred>`
- **THEN** el card tiene la clase o estilo que aplica backdrop-blur

### Requirement: Prop testId
`Card` SHALL aceptar `testId` con default `ui-card`.

#### Scenario: testId aplicado
- **WHEN** se renderiza `<Card testId="product-card">`
- **THEN** el elemento raíz tiene `data-testid="product-card"`
