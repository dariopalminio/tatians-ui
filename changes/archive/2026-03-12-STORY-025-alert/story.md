---
alwaysApply: false
type: story
id: STORY-025
slug: STORY-025-alert
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Alert declarativo con role semántico
`Alert` SHALL renderizar un elemento con `role="alert"` para que los lectores de pantalla anuncien el mensaje automáticamente. Es un componente stateless; no gestiona su propia visibilidad.

#### Scenario: Atributo role="alert" en el DOM
- **WHEN** se renderiza `<Alert title="Error de red">`
- **THEN** el elemento raíz tiene `role="alert"`

### Requirement: Prop color con 6 variantes semánticas
`Alert` SHALL aceptar `color`: 'default', 'primary', 'secondary', 'success', 'warning', 'danger'. Cada color aplica la clase BEM `ui-alert--{color}` y usa tokens semánticos de color correspondientes.

#### Scenario: Alert de éxito usa tokens de success
- **WHEN** se renderiza `<Alert color="success">`
- **THEN** la clase `ui-alert--success` está presente

### Requirement: Prop variant con 4 estilos
`Alert` SHALL aceptar `variant`: 'solid', 'flat', 'faded', 'bordered' (default: 'flat'). Define el estilo visual del fondo y borde.

#### Scenario: Variante flat por defecto
- **WHEN** se renderiza `<Alert>` sin variant
- **THEN** tiene la clase `ui-alert--flat`

### Requirement: Icono automático por semántica de color
Cuando no se provee la prop `icon`, `Alert` SHALL renderizar automáticamente un icono SVG apropiado para el color: ✓ para 'success', ⚠ para 'warning', ✗ para 'danger', ℹ para 'default'/'primary'/'secondary'.

#### Scenario: Icono de warning generado automáticamente
- **WHEN** se renderiza `<Alert color="warning">` sin prop icon
- **THEN** aparece un icono de advertencia en el alert

#### Scenario: Icono custom sobreescribe el automático
- **WHEN** se pasa `icon={<MyCustomIcon />}` al Alert
- **THEN** aparece MyCustomIcon en lugar del icono automático

### Requirement: Props title y description
`Alert` SHALL aceptar `title` (string) para el encabezado principal y `description` (string) para el texto secundario. Ambas son opcionales; el componente funciona sin ellas si se proveen `children`.

#### Scenario: Title y description renderizados
- **WHEN** se renderiza `<Alert title="Éxito" description="Datos guardados">`
- **THEN** aparecen ambos textos en el DOM

### Requirement: Cierre con onClose e isClosable
Cuando `isClosable={true}`, `Alert` SHALL renderizar un botón de cierre. Al hacer clic, se llama el callback `onClose`. La visibilidad del alert es responsabilidad del padre.

#### Scenario: Botón de cierre visible con isClosable
- **WHEN** se renderiza `<Alert isClosable onClose={handler}>`
- **THEN** hay un botón de cierre visible

#### Scenario: onClose llamado al hacer clic
- **WHEN** el usuario hace clic en el botón de cierre
- **THEN** se llama el callback `onClose`

### Requirement: Prop radius
`Alert` SHALL aceptar `radius`: 'none', 'sm', 'md', 'lg', 'full' (default: 'md').

#### Scenario: Radius aplicado
- **WHEN** se renderiza `<Alert radius="lg">`
- **THEN** tiene la clase `ui-alert--radius-lg`

### Requirement: Prop testId
`Alert` SHALL aceptar `testId` con default `ui-alert`.

#### Scenario: testId aplicado
- **WHEN** se renderiza `<Alert testId="network-error">`
- **THEN** el elemento raíz tiene `data-testid="network-error"`
