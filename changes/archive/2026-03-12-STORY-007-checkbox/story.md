---
alwaysApply: false
type: story
id: STORY-007
slug: STORY-007-checkbox
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Checkbox como componente controlado
`Checkbox` SHALL aceptar `isSelected` (boolean, default: false) y `onValueChange` (callback que recibe el nuevo boolean). También puede operar en modo no controlado con `defaultSelected`. La prop `value` (string) actúa como identificador único dentro de un grupo.

#### Scenario: Checkbox controlado refleja isSelected
- **WHEN** se renderiza `<Checkbox isSelected={true}>`
- **THEN** el input subyacente está marcado (`checked`)

#### Scenario: onValueChange se dispara al hacer clic
- **WHEN** el usuario hace clic en un Checkbox no seleccionado
- **THEN** se llama `onValueChange(true)`

### Requirement: Props size, color y radius
`Checkbox` SHALL aceptar `size`: 'sm', 'md', 'lg' (default: 'md'), `color`: 'default', 'primary', 'secondary', 'success', 'warning', 'danger' (default: 'primary'), y `radius`: 'none', 'sm', 'md', 'lg', 'full' (default: 'md'). Aplican clases BEM correspondientes.

#### Scenario: Color y tamaño aplicados
- **WHEN** se renderiza `<Checkbox color="success" size="lg">`
- **THEN** el wrapper tiene las clases `ui-checkbox--success` y `ui-checkbox--lg`

### Requirement: Prop lineThrough para texto tachado
Cuando `lineThrough={true}` y el checkbox está seleccionado, el texto del label SHALL aparecer tachado mediante la clase `ui-checkbox__label--line-through`.

#### Scenario: Texto tachado al seleccionar
- **WHEN** `<Checkbox lineThrough isSelected>` se renderiza
- **THEN** el label tiene la clase que aplica `text-decoration: line-through`

### Requirement: Estado isDisabled
Cuando `isDisabled={true}`, el Checkbox SHALL renderizar deshabilitado: el `<input>` tiene `disabled`, el wrapper tiene `ui-checkbox--disabled`, y no responde a interacción del usuario.

#### Scenario: Checkbox deshabilitado no responde a clic
- **WHEN** el usuario hace clic en `<Checkbox isDisabled>`
- **THEN** `onValueChange` no se llama

### Requirement: Integración con CheckboxGroup vía contexto
Cuando `Checkbox` se renderiza dentro de `CheckboxGroup`, SHALL consumir `CheckboxGroupContext` para: obtener el color/size del grupo si no se especifican localmente, saber si está deshabilitado globalmente, y notificar cambios de selección al grupo.

#### Scenario: Checkbox hereda color del grupo
- **WHEN** `<CheckboxGroup color="danger">` contiene `<Checkbox value="a">`
- **THEN** el Checkbox usa el color 'danger' del contexto

### Requirement: Accesibilidad y testId
`Checkbox` SHALL renderizar un `<input type="checkbox">` semántico con `aria-label` (de la prop `ariaLabel`) o label visible. Acepta `testId` con default `ui-checkbox`.

#### Scenario: Atributo aria-label en accesibilidad
- **WHEN** se renderiza `<Checkbox ariaLabel="Acepto términos">`
- **THEN** el input tiene `aria-label="Acepto términos"`

---

## ADDED Requirements (CheckboxGroup)

### Requirement: CheckboxGroup como proveedor de contexto
`CheckboxGroup` SHALL renderizar un `CheckboxGroupContext.Provider` que proporciona a todos los `Checkbox` hijos: la lista de valores seleccionados, el color global, el size global, el estado `isDisabled` global, y la función para notificar cambios de selección.

#### Scenario: Grupo coordina selección múltiple
- **WHEN** el usuario selecciona varios Checkbox dentro de un CheckboxGroup
- **THEN** `onValueChange` del grupo recibe un array con todos los values seleccionados

### Requirement: API controlada y no controlada del grupo
`CheckboxGroup` SHALL aceptar `value` + `onValueChange` para modo controlado, y `defaultValue` para modo no controlado.

#### Scenario: Modo controlado actualiza selección
- **WHEN** el padre pasa `value={['a', 'b']}` al CheckboxGroup
- **THEN** los Checkbox con value 'a' y 'b' aparecen seleccionados

### Requirement: Orientación del grupo
`CheckboxGroup` SHALL aceptar `orientation`: 'vertical' (default) | 'horizontal', que define la dirección del flex container.

#### Scenario: Orientación horizontal
- **WHEN** se renderiza `<CheckboxGroup orientation="horizontal">`
- **THEN** los checkboxes se alinean en fila horizontal
