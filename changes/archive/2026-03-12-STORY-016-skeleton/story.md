---
alwaysApply: false
type: story
id: STORY-016
slug: STORY-016-skeleton
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Skeleton como placeholder de carga animado
`Skeleton` SHALL renderizar una animación de shimmer/pulse como placeholder mientras el contenido no está disponible. Cuando `isLoaded={false}` (default), muestra la animación. Cuando `isLoaded={true}`, revela el contenido hijo con una transición suave.

#### Scenario: Animación visible cuando isLoaded es false
- **WHEN** se renderiza `<Skeleton isLoaded={false}>Contenido</Skeleton>`
- **THEN** la animación placeholder es visible y el contenido está oculto

#### Scenario: Contenido visible cuando isLoaded es true
- **WHEN** se renderiza `<Skeleton isLoaded={true}>Contenido</Skeleton>`
- **THEN** el texto "Contenido" es visible y la animación no está presente

### Requirement: Props className y style para dimensiones
`Skeleton` SHALL aceptar `className` y `style` para que el consumidor defina el tamaño del placeholder (width, height). Sin estas props, el skeleton adapta su tamaño al contenido hijo.

#### Scenario: Dimensiones custom vía style
- **WHEN** se renderiza `<Skeleton style={{ width: 200, height: 20 }}>`
- **THEN** el placeholder tiene las dimensiones especificadas

### Requirement: Prop testId
`Skeleton` SHALL aceptar `testId` con default `ui-skeleton`.

#### Scenario: testId por defecto
- **WHEN** se renderiza `<Skeleton>` sin testId
- **THEN** el elemento tiene `data-testid="ui-skeleton"`
