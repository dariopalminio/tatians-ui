---
alwaysApply: false
type: story
id: STORY-004
slug: STORY-004-input
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Input con forwardRef y tipos HTML
`Input` SHALL implementar `React.forwardRef` para exponer el elemento `<input>` subyacente. Acepta la prop `type` con todos los tipos HTML válidos (text, password, email, number, etc.), siendo 'text' el valor por defecto.

#### Scenario: Ref expuesto al padre
- **WHEN** se pasa un ref a `<Input>`
- **THEN** el ref apunta al elemento `<input>` del DOM

### Requirement: Prop variant con 5 estilos visuales
`Input` SHALL aceptar `variant`: 'outline', 'flat', 'bordered', 'underlined', 'faded'. El valor por defecto SHALL ser 'outline'. Cada variante aplica la clase BEM `ui-input--{variant}`.

#### Scenario: Variante underlined aplica clase correcta
- **WHEN** se renderiza `<Input variant="underlined">`
- **THEN** el wrapper tiene la clase `ui-input--underlined`

### Requirement: Props size y radius
`Input` SHALL aceptar `size`: 'sm', 'md', 'lg' (default: 'md') y `radius`: 'none', 'sm', 'md', 'lg', 'full' (default: 'md'). Aplican clases BEM correspondientes.

#### Scenario: Size lg aplicado
- **WHEN** se renderiza `<Input size="lg">`
- **THEN** el wrapper tiene la clase `ui-input--lg`

### Requirement: Iconos izquierda y derecha
`Input` SHALL aceptar props `leftIcon` y `rightIcon` de tipo `ReactNode`. Cuando se proporcionan, se renderizan dentro del wrapper del input con clases `ui-input__left-icon` y `ui-input__right-icon`. El padding del input se ajusta automáticamente.

#### Scenario: Icono izquierdo renderizado
- **WHEN** se renderiza `<Input leftIcon={<SearchIcon />}>`
- **THEN** el elemento con clase `ui-input__left-icon` contiene el icono

### Requirement: Toggle de visibilidad para tipo password
Cuando `type="password"`, `Input` SHALL renderizar automáticamente un botón de toggle que alterna entre mostrar y ocultar la contraseña. El estado interno `showPassword` controla si el `type` del `<input>` es 'password' o 'text'.

#### Scenario: Toggle revela la contraseña
- **WHEN** `type="password"` y el usuario hace clic en el botón de toggle
- **THEN** el elemento `<input>` cambia su tipo a 'text' mostrando la contraseña

#### Scenario: Toggle oculta la contraseña nuevamente
- **WHEN** la contraseña está visible y el usuario hace clic en el toggle
- **THEN** el tipo vuelve a 'password'

### Requirement: Estado isLoading con spinner
Cuando `isLoading={true}`, `Input` SHALL mostrar un spinner en el área del icono derecho y deshabilitar la interacción del usuario.

#### Scenario: Spinner visible durante carga
- **WHEN** se renderiza `<Input isLoading>`
- **THEN** aparece un indicador de carga en el input

### Requirement: Estado isInvalid para validación
Cuando `isInvalid={true}`, `Input` SHALL aplicar la clase `ui-input--invalid` y usar tokens de color de error (`--ui-border-danger`) para el borde.

#### Scenario: Estilo de error visible
- **WHEN** se renderiza `<Input isInvalid>`
- **THEN** el wrapper tiene la clase `ui-input--invalid`

### Requirement: Prop testId como API pública
`Input` SHALL aceptar la prop `testId`. Si no se provee, el valor por defecto SHALL ser `ui-input`. El `testId` se aplica como `data-testid` en el elemento `<input>`.

#### Scenario: testId por defecto
- **WHEN** se renderiza `<Input>` sin testId
- **THEN** el elemento `<input>` tiene `data-testid="ui-input"`
