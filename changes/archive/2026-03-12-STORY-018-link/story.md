---
alwaysApply: false
type: story
id: STORY-018
slug: STORY-018-link
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Link polimórfico con prop as
`Link` SHALL renderizar por defecto como `<a>`. La prop `as` permite inyectar cualquier componente de router (ej. React Router `Link`) manteniendo los estilos y comportamientos de la librería. Cuando se usa `as`, el componente inyectado recibe `href` y demás props como el `<a>` nativo.

#### Scenario: Renderizado como <a> por defecto
- **WHEN** se renderiza `<Link href="/home">Inicio</Link>` sin prop as
- **THEN** el DOM contiene un `<a href="/home">Inicio</a>`

#### Scenario: Renderizado con router externo
- **WHEN** se renderiza `<Link as={RouterLink} href="/home">Inicio</Link>`
- **THEN** se renderiza `RouterLink` con la prop `href="/home"`

### Requirement: Prop isExternal para enlaces externos
Cuando `isExternal={true}`, `Link` SHALL añadir `target="_blank"` y `rel="noopener noreferrer"` al elemento `<a>`, y opcionalmente renderizar un icono de enlace externo.

#### Scenario: Atributos de seguridad en link externo
- **WHEN** se renderiza `<Link isExternal href="https://example.com">`
- **THEN** el elemento tiene `target="_blank"` y `rel="noopener noreferrer"`

### Requirement: Prop showAnchorIcon
Cuando `showAnchorIcon={true}`, `Link` SHALL renderizar un icono de enlace externo junto al texto.

#### Scenario: Icono de enlace externo visible
- **WHEN** se renderiza `<Link showAnchorIcon>`
- **THEN** aparece un icono de ancla/externo junto al texto del link

### Requirement: Props isBlock e isDisabled
`isBlock={true}` hace que el link ocupe el ancho completo del contenedor (display: block). `isDisabled={true}` previene la navegación y aplica estilos de deshabilitado.

#### Scenario: Link deshabilitado no navega
- **WHEN** `<Link isDisabled href="/page">` recibe un clic
- **THEN** la navegación no ocurre

### Requirement: Props color, size y underline
`Link` SHALL aceptar `color`: 'foreground', 'primary', 'secondary', 'success', 'warning', 'danger' (default: 'primary'), `size`: 'sm', 'md', 'lg' (default: 'md'), y `underline`: 'none', 'hover', 'always', 'active', 'focus' (default: 'hover').

#### Scenario: Underline hover aplicado
- **WHEN** se renderiza `<Link>` sin prop underline
- **THEN** el subrayado aparece solo al hacer hover

### Requirement: Prop testId
`Link` SHALL aceptar `testId` con default `ui-link`.

#### Scenario: testId aplicado
- **WHEN** se renderiza `<Link testId="nav-home">`
- **THEN** el elemento tiene `data-testid="nav-home"`
