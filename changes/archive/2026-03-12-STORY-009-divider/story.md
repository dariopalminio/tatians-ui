---
alwaysApply: false
type: story
id: STORY-009
slug: STORY-009-divider
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Divider semántico horizontal y vertical
`Divider` SHALL renderizar un separador semántico con `role="separator"`. La prop `orientation`: 'horizontal' (default) | 'vertical' define la dirección. Horizontal renderiza una línea de ancho completo; vertical renderiza una línea de altura completa (requiere que el padre tenga altura definida).

#### Scenario: Divider horizontal renderizado por defecto
- **WHEN** se renderiza `<Divider>` sin props
- **THEN** el elemento tiene `role="separator"` y la clase `ui-divider--horizontal`

#### Scenario: Divider vertical renderizado
- **WHEN** se renderiza `<Divider orientation="vertical">`
- **THEN** el elemento tiene la clase `ui-divider--vertical`

### Requirement: Prop as para renderizado polimórfico
`Divider` SHALL aceptar la prop `as` para cambiar el elemento raíz (default: `<hr>`).

#### Scenario: Renderizado como div
- **WHEN** se renderiza `<Divider as="div">`
- **THEN** el elemento raíz es un `<div>` en lugar de `<hr>`

### Requirement: Prop testId
`Divider` SHALL aceptar `testId` con default `ui-divider`.

#### Scenario: testId aplicado
- **WHEN** se renderiza `<Divider testId="section-separator">`
- **THEN** el elemento tiene `data-testid="section-separator"`
