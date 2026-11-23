---
alwaysApply: false
type: story
id: STORY-022
slug: STORY-022-radio-group
status: COMPLETED
substatus: DONE
parent: EPIC-002-foundation
created: 2026-04-15
---

## ADDED Requirements

### Requirement: Renderizado base del grupo
El componente `RadioGroup` SHALL renderizar un contenedor con `role="radiogroup"`. Cuando se provee la prop `label`, SHALL usar un `<fieldset>` con `<legend>`. Sin `label`, SHALL usar `<div role="radiogroup">` con `aria-label` si se provee.

#### Scenario: Renderizado con label usando fieldset
- **WHEN** se monta `<RadioGroup label="Género"><Radio value="m">M</Radio></RadioGroup>`
- **THEN** el DOM SHALL contener un `<fieldset>` y un `<legend>` con el texto "Género"

#### Scenario: Renderizado sin label
- **WHEN** se monta `<RadioGroup>` sin la prop `label`
- **THEN** el elemento raíz SHALL tener `role="radiogroup"` y NO SHALL ser un `<fieldset>`

#### Scenario: testId por defecto
- **WHEN** se monta `<RadioGroup>` sin `testId`
- **THEN** el elemento raíz SHALL tener `data-testid="ui-radio-group"`

#### Scenario: testId personalizado
- **WHEN** se monta `<RadioGroup testId="my-group">`
- **THEN** el elemento raíz SHALL tener `data-testid="my-group"`

---

### Requirement: Selección exclusiva - modo controlado
Cuando se provee `value`, el `RadioGroup` SHALL comportarse como controlado: exactamente el `Radio` cuyo `value` coincide con el del grupo SHALL estar seleccionado.

#### Scenario: Radio con value igual al del grupo aparece seleccionado
- **WHEN** se monta con `value="b"` y tres radios con values `a`, `b`, `c`
- **THEN** únicamente el `Radio` con `value="b"` SHALL tener su input con `checked=true`

#### Scenario: Cambio de value externo actualiza selección
- **WHEN** el padre re-renderiza con `value="c"`
- **THEN** el `Radio` con `value="c"` SHALL estar seleccionado y el anterior SHALL estar deseleccionado

---

### Requirement: Selección exclusiva - modo no controlado
Cuando se provee `defaultValue` sin `value`, el `RadioGroup` SHALL gestionar el estado internamente, garantizando que solo un radio esté seleccionado a la vez.

#### Scenario: defaultValue inicializa la selección
- **WHEN** se monta con `defaultValue="a"` y tres radios
- **THEN** el `Radio` con `value="a"` SHALL estar seleccionado inicialmente

#### Scenario: Click en radio no seleccionado actualiza selección interna
- **WHEN** el usuario hace click en el `Radio` con `value="b"` (que no estaba seleccionado)
- **THEN** el `Radio` con `value="b"` SHALL estar seleccionado y el anterior SHALL estar deseleccionado

---

### Requirement: Callback onChange del grupo
El `RadioGroup` SHALL llamar `onChange` con el nuevo valor string cuando la selección cambia.

#### Scenario: onChange recibe el valor del radio seleccionado
- **WHEN** el usuario selecciona el radio con `value="c"`
- **THEN** SHALL llamarse `onChange("c")`

---

### Requirement: Herencia de isDisabled a hijos Radio
Cuando el grupo tiene `isDisabled={true}`, todos los `Radio` hijos SHALL comportarse como deshabilitados.

#### Scenario: Todos los radios deshabilitados cuando el grupo lo está
- **WHEN** se monta `<RadioGroup isDisabled>` con tres radios
- **THEN** todos los `<input type="radio">` hijos SHALL tener el atributo `disabled`

#### Scenario: Radio local sobreescribe isDisabled del grupo
- **WHEN** el grupo tiene `isDisabled={true}` pero un Radio hijo tiene `isDisabled={false}`
- **THEN** ese Radio específico NO SHALL estar deshabilitado

---

### Requirement: Herencia de isReadOnly a hijos Radio
Cuando el grupo tiene `isReadOnly={true}`, ningún `Radio` hijo SHALL permitir cambios de selección.

#### Scenario: Grupo readonly bloquea cambios
- **WHEN** `<RadioGroup isReadOnly>` y el usuario hace click en un radio no seleccionado
- **THEN** la selección NO SHALL cambiar y `onChange` NO SHALL ser llamado

---

### Requirement: Herencia de isInvalid a hijos Radio
Cuando el grupo tiene `isInvalid={true}`, todos los `Radio` hijos SHALL mostrar el estado de error.

#### Scenario: isInvalid propagado a los radios hijos
- **WHEN** se monta `<RadioGroup isInvalid>` con tres radios
- **THEN** todos los radios hijos SHALL tener el atributo `data-invalid`

#### Scenario: Mensaje de error visible cuando isInvalid
- **WHEN** se monta `<RadioGroup isInvalid errorMessage="Seleccioná una opción">`
- **THEN** el DOM SHALL contener el texto "Seleccioná una opción" en un elemento de error

---

### Requirement: Herencia de name a hijos Radio
Cuando el grupo tiene `name`, todos los `Radio` hijos SHALL tener el mismo atributo `name` en su input nativo.

#### Scenario: name del grupo propagado a inputs nativos
- **WHEN** se monta `<RadioGroup name="plan">` con tres radios
- **THEN** todos los `<input type="radio">` hijos SHALL tener `name="plan"`

---

### Requirement: Orientación del layout
La prop `orientation` SHALL controlar el layout de los radios hijos.

#### Scenario: Orientación vertical por defecto
- **WHEN** se monta `<RadioGroup>` sin `orientation`
- **THEN** el wrapper de radios SHALL tener la clase `ui-radio-group__wrapper--vertical` o equivalente flex-column

#### Scenario: Orientación horizontal
- **WHEN** se monta `<RadioGroup orientation="horizontal">`
- **THEN** el wrapper SHALL tener la clase `ui-radio-group__wrapper--horizontal` o equivalente flex-row

---

### Requirement: Navegación por teclado con flechas
Dentro del `RadioGroup`, las teclas de flecha SHALL mover la selección entre los radios habilitados.

#### Scenario: Flecha abajo selecciona el siguiente radio (orientación vertical)
- **WHEN** el foco está en el primer radio y el usuario presiona ArrowDown
- **THEN** el segundo radio SHALL recibir foco y ser seleccionado

#### Scenario: Flecha arriba selecciona el radio anterior
- **WHEN** el foco está en el segundo radio y el usuario presiona ArrowUp
- **THEN** el primer radio SHALL recibir foco y ser seleccionado

#### Scenario: Navegación circular al llegar al último
- **WHEN** el foco está en el último radio y el usuario presiona ArrowDown
- **THEN** el primer radio SHALL recibir foco y ser seleccionado (comportamiento circular)

#### Scenario: Las flechas no actúan sobre radios deshabilitados
- **WHEN** el radio siguiente está deshabilitado y el usuario presiona ArrowDown
- **THEN** el foco SHALL saltar al próximo radio habilitado

---

### Requirement: Accesibilidad ARIA del grupo
El `RadioGroup` SHALL cumplir los estándares ARIA para grupos de radio buttons.

#### Scenario: role radiogroup en el contenedor
- **WHEN** se monta sin label
- **THEN** el elemento raíz SHALL tener `role="radiogroup"`

#### Scenario: aria-labelledby apunta al legend/label
- **WHEN** se monta con `label="Plan"`
- **THEN** el `<fieldset>` SHALL tener `aria-labelledby` apuntando al id del `<legend>`

#### Scenario: aria-required cuando isRequired
- **WHEN** se monta con `isRequired={true}`
- **THEN** el contenedor SHALL tener `aria-required="true"`

#### Scenario: aria-disabled cuando isDisabled
- **WHEN** se monta con `isDisabled={true}`
- **THEN** el contenedor SHALL tener `aria-disabled="true"`

---

### Requirement: Texto de descripción del grupo
Cuando se provee `description`, SHALL renderizarse debajo de los radios y estar vinculado con `aria-describedby`.

#### Scenario: Descripción visible
- **WHEN** se monta con `description="Elegí el plan que mejor se adapte a tus necesidades."`
- **THEN** el DOM SHALL contener ese texto en un elemento con id vinculado al contenedor vía `aria-describedby`

---

### Requirement: Render prop en children
Cuando `children` es una función, SHALL invocarse con el valor del contexto del grupo.

#### Scenario: children como función recibe el contexto
- **WHEN** se monta `<RadioGroup value="a">{(ctx) => <span>{ctx.value}</span>}</RadioGroup>`
- **THEN** el DOM SHALL renderizar el span con el texto `"a"`

---

### Requirement: Tokens semánticos y dark mode
Los estilos del `RadioGroup` SHALL usar exclusivamente tokens semánticos `--ui-*`.

#### Scenario: Estilos adaptativos al dark mode
- **WHEN** el `<html>` tiene `data-theme="dark"`
- **THEN** el `RadioGroup` SHALL mostrar el esquema de colores oscuro sin clases adicionales
