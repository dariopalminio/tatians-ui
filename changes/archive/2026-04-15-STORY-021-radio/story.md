---
alwaysApply: false
type: story
id: STORY-021
slug: STORY-021-radio
status: COMPLETED
substatus: DONE
parent: EPIC-002-foundation
created: 2026-04-15
---

## ADDED Requirements

### Requirement: Renderizado base del componente
El componente `Radio` SHALL renderizar un contenedor raíz con clase BEM `ui-radio`, un input nativo oculto de tipo `radio`, un elemento visual de control circular y un wrapper de etiqueta con el texto provisto via `children`.

#### Scenario: Renderizado mínimo con children
- **WHEN** se monta `<Radio value="opt1">Opción 1</Radio>`
- **THEN** el DOM SHALL contener un elemento con `data-testid="ui-radio"`, un `<input type="radio">` oculto y el texto "Opción 1"

#### Scenario: Prop testId personalizado
- **WHEN** se monta `<Radio value="x" testId="my-radio">Label</Radio>`
- **THEN** el elemento raíz SHALL tener `data-testid="my-radio"`

---

### Requirement: Modo controlado con isSelected
Cuando se provee la prop `isSelected`, el componente SHALL comportarse como un input controlado: su estado de selección refleja exclusivamente el valor de `isSelected`.

#### Scenario: isSelected true
- **WHEN** se monta con `isSelected={true}`
- **THEN** el `<input>` SHALL tener `checked={true}` y el elemento raíz SHALL tener el atributo `data-selected`

#### Scenario: isSelected false
- **WHEN** se monta con `isSelected={false}`
- **THEN** el `<input>` SHALL tener `checked={false}` y el atributo `data-selected` SHALL estar ausente

#### Scenario: Cambio de isSelected externo
- **WHEN** `isSelected` cambia de `false` a `true` en el padre
- **THEN** el componente SHALL reflejar el nuevo estado sin estado interno propio

---

### Requirement: Modo no controlado con defaultSelected
Cuando se provee `defaultSelected` sin `isSelected`, el componente SHALL gestionar su propio estado interno inicializado con `defaultSelected`.

#### Scenario: defaultSelected true
- **WHEN** se monta con `defaultSelected={true}` (sin `isSelected`)
- **THEN** el radio SHALL renderizarse inicialmente seleccionado

#### Scenario: Toggle en modo no controlado
- **WHEN** el usuario hace click sobre el radio en modo no controlado
- **THEN** el estado interno SHALL cambiar y el radio SHALL reflejar el nuevo estado

---

### Requirement: Callback onChange y onValueChange
El componente SHALL disparar los callbacks de cambio al interactuar con el radio.

#### Scenario: onChange nativo al seleccionar
- **WHEN** el usuario hace click sobre un radio no seleccionado
- **THEN** SHALL llamarse `onChange` con el `ChangeEvent<HTMLInputElement>` nativo

#### Scenario: onValueChange al cambiar estado
- **WHEN** el estado de selección cambia (tanto controlado como no controlado)
- **THEN** SHALL llamarse `onValueChange(true)` al seleccionar y `onValueChange(false)` al deseleccionar

---

### Requirement: Estado isDisabled
Cuando `isDisabled={true}`, el componente SHALL deshabilitar toda interacción y aplicar estilos visuales de deshabilitado.

#### Scenario: Input deshabilitado
- **WHEN** se monta con `isDisabled={true}`
- **THEN** el `<input>` SHALL tener el atributo `disabled` y el elemento raíz SHALL tener `data-disabled`

#### Scenario: Sin eventos en estado disabled
- **WHEN** el usuario hace click sobre un radio con `isDisabled={true}`
- **THEN** los callbacks `onChange` y `onValueChange` NO SHALL ser llamados

#### Scenario: Clase BEM de disabled
- **WHEN** se monta con `isDisabled={true}`
- **THEN** el elemento raíz SHALL tener la clase `ui-radio--disabled`

---

### Requirement: Estado isReadOnly
Cuando `isReadOnly={true}`, el componente SHALL ser enfocable pero no modificable.

#### Scenario: aria-readonly en modo readonly
- **WHEN** se monta con `isReadOnly={true}`
- **THEN** el elemento raíz SHALL tener `aria-readonly="true"` y el atributo `data-readonly`

#### Scenario: Sin cambio de estado en modo readonly
- **WHEN** el usuario hace click sobre un radio con `isReadOnly={true}`
- **THEN** el estado SHALL permanecer igual y los callbacks NO SHALL ser llamados

---

### Requirement: Estado isInvalid
Cuando `isInvalid={true}`, el componente SHALL mostrar estilos de error y exponer el atributo de datos correspondiente.

#### Scenario: Data attribute de invalid
- **WHEN** se monta con `isInvalid={true}`
- **THEN** el elemento raíz SHALL tener el atributo `data-invalid`

#### Scenario: Clase BEM de invalid
- **WHEN** se monta con `isInvalid={true}`
- **THEN** el elemento raíz SHALL tener la clase `ui-radio--invalid`

#### Scenario: aria-invalid en el input
- **WHEN** se monta con `isInvalid={true}`
- **THEN** el `<input>` SHALL tener `aria-invalid="true"`

---

### Requirement: Accesibilidad ARIA
El componente SHALL cumplir los estándares ARIA para radio buttons (WCAG 2.1 AA).

#### Scenario: role radio
- **WHEN** se monta el componente
- **THEN** el `<input>` SHALL tener `role="radio"` implícito (tipo radio nativo)

#### Scenario: aria-checked sincronizado
- **WHEN** el radio está seleccionado (`isSelected={true}` o estado interno true)
- **THEN** el `<input>` SHALL tener `aria-checked="true"`

#### Scenario: Focusable con teclado
- **WHEN** el usuario usa Tab para navegar
- **THEN** el `<input>` SHALL recibir foco y SHALL ser visible con el indicator de foco (`data-focus-visible`)

---

### Requirement: Data attributes de estado interactivo
El elemento raíz SHALL exponer data attributes para facilitar el estilado condicional externo.

#### Scenario: data-hover al pasar el mouse
- **WHEN** el cursor entra en el área del componente
- **THEN** el elemento raíz SHALL tener `data-hover`; al salir SHALL desaparecer

#### Scenario: data-focus al recibir foco
- **WHEN** el `<input>` recibe foco (por cualquier medio)
- **THEN** el elemento raíz SHALL tener `data-focus`

#### Scenario: data-focus-visible al navegar por teclado
- **WHEN** el `<input>` recibe foco vía teclado
- **THEN** el elemento raíz SHALL tener `data-focus-visible`; con foco por mouse NO SHALL aparecer

#### Scenario: data-pressed al hacer click
- **WHEN** el usuario presiona el botón del mouse sobre el componente
- **THEN** el elemento raíz SHALL tener `data-pressed` durante la presión y desaparecer al soltar

---

### Requirement: Sistema de slots con classNames
El componente SHALL aceptar una prop `classNames` de tipo `Partial<Record<RadioSlot, string>>` para añadir clases CSS personalizadas por slot.

#### Scenario: Clase personalizada en slot base
- **WHEN** se monta con `classNames={{ base: "custom-base" }}`
- **THEN** el elemento raíz SHALL incluir la clase `custom-base` junto a las clases BEM base

#### Scenario: Clase personalizada en slot control
- **WHEN** se monta con `classNames={{ control: "ring-2" }}`
- **THEN** el elemento visual circular SHALL incluir la clase `ring-2`

---

### Requirement: Prop name para agrupación HTML
El componente SHALL aceptar la prop `name` y propagarla al `<input>` nativo para soportar la semántica de grupo de formularios HTML.

#### Scenario: name en el input nativo
- **WHEN** se monta con `name="gender"`
- **THEN** el `<input>` SHALL tener `name="gender"`

---

### Requirement: Prop value
El componente SHALL aceptar la prop `value` y propagarla al `<input>` nativo.

#### Scenario: value en el input nativo
- **WHEN** se monta con `value="male"`
- **THEN** el `<input>` SHALL tener `value="male"`

---

### Requirement: Tokens semánticos y dark mode
Los estilos del componente SHALL usar exclusivamente tokens semánticos `--ui-*` y adaptarse automáticamente al dark mode vía `data-theme="dark"`.

#### Scenario: Estilos en light mode
- **WHEN** el `<html>` no tiene `data-theme="dark"`
- **THEN** el componente SHALL mostrar el esquema de colores claro usando tokens semánticos

#### Scenario: Estilos en dark mode
- **WHEN** el `<html>` tiene `data-theme="dark"`
- **THEN** el componente SHALL mostrar el esquema de colores oscuro sin necesidad de clases adicionales
