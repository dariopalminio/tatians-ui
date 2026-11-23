---
alwaysApply: false
type: story
id: STORY-002
slug: STORY-002-button
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Componente Button stateless
`Button` SHALL ser una función React sin estado interno (stateless) que renderiza un elemento `<button>` semántico. Acepta todas las props nativas de `<button>` además de las props específicas de la librería. El estado visual (hover, focus, active) MUST manejarse exclusivamente con CSS.

#### Scenario: Renderizado semántico
- **WHEN** se renderiza `<Button>Guardar</Button>`
- **THEN** el DOM contiene un elemento `<button>` con el texto "Guardar"

### Requirement: Prop color con 6 variantes
`Button` SHALL aceptar la prop `color` con valores: 'default', 'primary', 'secondary', 'success', 'warning', 'danger'. El valor por defecto SHALL ser 'primary'. Cada color aplica la clase BEM `ui-button--{color}`.

#### Scenario: Color primary por defecto
- **WHEN** se renderiza `<Button>` sin prop color
- **THEN** el elemento tiene la clase `ui-button--primary`

#### Scenario: Color danger aplicado
- **WHEN** se renderiza `<Button color="danger">`
- **THEN** el elemento tiene la clase `ui-button--danger`

### Requirement: Prop size con 3 variantes
`Button` SHALL aceptar la prop `size` con valores: 'sm', 'md', 'lg'. El valor por defecto SHALL ser 'md'. Cada tamaño aplica la clase BEM `ui-button--{size}` y corresponde a una altura específica: sm=32px, md=40px, lg=48px.

#### Scenario: Tamaño lg aplicado
- **WHEN** se renderiza `<Button size="lg">`
- **THEN** el elemento tiene la clase `ui-button--lg`

### Requirement: Prop radius con 5 variantes
`Button` SHALL aceptar la prop `radius` con valores: 'none', 'sm', 'md', 'lg', 'full'. El valor por defecto SHALL ser 'md'.

#### Scenario: Radius full produce botón tipo pill
- **WHEN** se renderiza `<Button radius="full">`
- **THEN** el elemento tiene la clase `ui-button--radius-full`

### Requirement: Prop appearance con 2 variantes
`Button` SHALL aceptar la prop `appearance` con valores: 'solid', 'transparent'. El valor por defecto SHALL ser 'solid'. La apariencia 'transparent' elimina el fondo y muestra solo el texto/borde.

#### Scenario: Apariencia solid por defecto
- **WHEN** se renderiza `<Button>` sin prop appearance
- **THEN** el elemento tiene la clase `ui-button--solid`

### Requirement: Prop isDisabled para estado deshabilitado
Cuando `isDisabled={true}`, el Button SHALL renderizar con `disabled` en el elemento `<button>`, la clase `ui-button--disabled`, y `aria-disabled="true"`. El botón no SHALL responder a eventos de clic.

#### Scenario: Botón deshabilitado no responde a clic
- **WHEN** se renderiza `<Button isDisabled>` y el usuario hace clic
- **THEN** el evento onClick no se dispara

#### Scenario: Atributos ARIA de deshabilitado
- **WHEN** se renderiza `<Button isDisabled>`
- **THEN** el elemento tiene el atributo `disabled` y `aria-disabled="true"`

### Requirement: Prop isIconOnly para modo icono
Cuando `isIconOnly={true}`, el Button SHALL mantener dimensiones iguales en alto y ancho (mínimo 44×44px para accesibilidad táctil) y aplicar la clase `ui-button--icon-only`.

#### Scenario: Botón icon-only tiene dimensiones cuadradas
- **WHEN** se renderiza `<Button isIconOnly>`
- **THEN** el elemento aplica la clase `ui-button--icon-only` y el área táctil es ≥ 44×44px

### Requirement: Prop testId como API pública
`Button` SHALL aceptar la prop `testId`. Si no se provee, el valor por defecto SHALL ser `ui-button-{color}` (ej. `ui-button-primary`). El `testId` se aplica como atributo `data-testid` en el elemento raíz.

#### Scenario: testId por defecto
- **WHEN** se renderiza `<Button color="success">` sin testId
- **THEN** el elemento tiene `data-testid="ui-button-success"`

#### Scenario: testId personalizado
- **WHEN** se renderiza `<Button testId="my-submit-btn">`
- **THEN** el elemento tiene `data-testid="my-submit-btn"`

### Requirement: Accesibilidad por teclado
El Button SHALL ser accesible por teclado: navegable con Tab, activable con Enter y Space, con focus visible según `:focus-visible`. Los estilos de focus MUST respetar `prefers-reduced-motion`.

#### Scenario: Activación con teclado
- **WHEN** el botón tiene foco y el usuario presiona Enter o Space
- **THEN** se dispara el evento onClick
