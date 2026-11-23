---
alwaysApply: false
type: story
id: STORY-017
slug: STORY-017-code
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Modo inline para fragmentos de código
Cuando `Code` se usa sin la prop `filename` ni `code`, SHALL renderizar un `<code>` inline dentro del flujo de texto con estilos monoespacio y fondo distintivo.

#### Scenario: Código inline renderizado
- **WHEN** se renderiza `<Code>const x = 1</Code>`
- **THEN** aparece un elemento `<code>` en el DOM con texto monoespaciado

### Requirement: Modo block para bloques de código
Cuando se proveen `filename` y/o `code`, `Code` SHALL renderizar un bloque de código estilo ventana macOS con: header con el nombre de archivo, área de código formateado en monoespaciado.

#### Scenario: Modo block con filename
- **WHEN** se renderiza `<Code filename="app.tsx" code="const x = 1;">`
- **THEN** aparece un panel con el header mostrando "app.tsx" y el código formateado debajo

#### Scenario: Modo block sin filename
- **WHEN** se provee solo la prop `code` sin `filename`
- **THEN** aparece el área de código sin header de filename

### Requirement: Prop radius
`Code` SHALL aceptar `radius`: 'none', 'sm', 'md', 'lg', 'full' (default: 'md'). Define el border-radius del contenedor.

#### Scenario: Radius aplicado al contenedor
- **WHEN** se renderiza `<Code radius="none">`
- **THEN** el contenedor tiene la clase `ui-code--radius-none`

### Requirement: Prop testId
`Code` SHALL aceptar `testId` con default `ui-code`.

#### Scenario: testId aplicado
- **WHEN** se renderiza `<Code testId="snippet-1">`
- **THEN** el elemento raíz tiene `data-testid="snippet-1"`
