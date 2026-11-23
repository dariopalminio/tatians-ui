---
alwaysApply: false
type: story
id: STORY-020
slug: STORY-020-select
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Select con selección simple y múltiple
`Select` SHALL aceptar `selectionMode`: 'single' | 'multiple' (default: 'single'). En modo 'single', `selectedKeys` es un string. En modo 'multiple', `selectedKeys` es un `Set<string>`. `onSelectionChange` recibe el mismo tipo que `selectedKeys`. El cambio de single→multiple mantiene la primera clave del estado anterior.

#### Scenario: Selección single retorna string
- **WHEN** el usuario selecciona "opción-a" en modo 'single'
- **THEN** `onSelectionChange` recibe el string `"opción-a"`

#### Scenario: Selección múltiple retorna Set
- **WHEN** el usuario selecciona "a" y "b" en modo 'multiple'
- **THEN** `onSelectionChange` recibe `new Set(["a", "b"])`

### Requirement: API controlada y no controlada
`Select` SHALL funcionar en modo controlado (`selectedKeys` + `onSelectionChange`) y no controlado (`defaultSelectedKeys`). En modo controlado, el componente refleja exactamente el valor de `selectedKeys`.

#### Scenario: Modo controlado refleja selectedKeys
- **WHEN** el padre pasa `selectedKeys="opción-b"` en modo single
- **THEN** la opción "opción-b" aparece seleccionada

### Requirement: Control de apertura del dropdown
`Select` SHALL aceptar `isOpen` (boolean) + `onOpenChange` (callback) para control del estado de apertura. Sin estas props, el componente gestiona su propio estado.

#### Scenario: Apertura controlada
- **WHEN** el padre pasa `isOpen={true}`
- **THEN** el dropdown aparece abierto independientemente de la interacción del usuario

### Requirement: Composición con SelectItem y SelectSection
El contenido del Select SHALL componerse usando los componentes hijos `SelectItem` y `SelectSection`. `SelectItem` requiere la prop `key` (string) y muestra `children` como label. `SelectSection` agrupa items con un título. La validación de keys duplicadas MUST lanzar error en desarrollo.

#### Scenario: Opciones renderizadas como SelectItem
- **WHEN** el Select contiene `<SelectItem key="a">Opción A</SelectItem>`
- **THEN** aparece "Opción A" en el dropdown

#### Scenario: Error por keys duplicadas en desarrollo
- **WHEN** dos SelectItem tienen el mismo `key`
- **THEN** se lanza un error descriptivo en modo desarrollo

### Requirement: Reconciliación automática de selección
Cuando las opciones disponibles cambian y la selección actual ya no existe entre ellas, `Select` SHALL eliminar automáticamente de la selección las keys que no correspondan a ninguna opción disponible.

#### Scenario: Selección huérfana se limpia
- **WHEN** la opción seleccionada desaparece de los children
- **THEN** `onSelectionChange` se llama con la selección depurada

### Requirement: Navegación por teclado completa
El dropdown SHALL responder a: ArrowDown/ArrowUp (mover foco entre opciones), Enter (seleccionar opción enfocada o abrir dropdown), Escape (cerrar dropdown), Tab (cerrar y mover foco al siguiente elemento).

#### Scenario: ArrowDown mueve el foco
- **WHEN** el dropdown está abierto y el usuario presiona ArrowDown
- **THEN** el foco visual se mueve a la siguiente opción

#### Scenario: Escape cierra el dropdown
- **WHEN** el dropdown está abierto y el usuario presiona Escape
- **THEN** el dropdown se cierra y el foco vuelve al trigger

### Requirement: ARIA completa para accesibilidad
El trigger SHALL tener `role="combobox"` y `aria-expanded`. El listbox SHALL tener `role="listbox"` y `aria-label`. Cada opción SHALL tener `role="option"`, `aria-selected`, y `aria-disabled` según corresponda.

#### Scenario: Atributos ARIA del listbox
- **WHEN** el dropdown está abierto
- **THEN** el contenedor de opciones tiene `role="listbox"`

### Requirement: Props visuales: variant, size, color, radius
`Select` SHALL aceptar `variant`: 'flat', 'bordered', 'underlined', 'faded' (default: 'bordered'), `size`: 'sm', 'md', 'lg' (default: 'md'), `color`: 'default' + 5 semánticos (default: 'default'), `radius`: 'none', 'sm', 'md', 'lg', 'full' (default: 'md').

#### Scenario: Variante bordered por defecto
- **WHEN** se renderiza `<Select>` sin prop variant
- **THEN** el trigger tiene la clase `ui-select--bordered`

### Requirement: Props de validación y estado
`Select` SHALL aceptar `isDisabled`, `isInvalid`, `isRequired`. `isInvalid` aplica estilos de error. `isRequired` añade el atributo `required` al elemento semántico.

#### Scenario: isInvalid muestra estilos de error
- **WHEN** se renderiza `<Select isInvalid>`
- **THEN** el trigger tiene la clase `ui-select--invalid`

### Requirement: Prop testId como API pública
`Select` SHALL aceptar `testId` con default `ui-select`.

#### Scenario: testId aplicado al trigger
- **WHEN** se renderiza `<Select testId="my-select">`
- **THEN** el elemento trigger tiene `data-testid="my-select"`
