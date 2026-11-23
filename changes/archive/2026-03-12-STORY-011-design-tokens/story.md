---
alwaysApply: false
type: story
id: STORY-011
slug: STORY-011-design-tokens
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Sistema de tokens de dos niveles
El sistema de diseño SHALL usar exactamente dos niveles de tokens CSS: **Primitivos** (`--ui-palette-{color}-{scale}`) que definen la paleta de colores raw, y **Semánticos** (`--ui-{category}-{purpose}`) que mapean los primitivos a intenciones de uso. Los componentes MUST usar únicamente tokens semánticos.

#### Scenario: Componente usa token semántico
- **WHEN** un componente necesita el color de fondo primario
- **THEN** usa `var(--ui-bg-primary)` y nunca `var(--ui-palette-brand-500)` directamente

#### Scenario: Token primitivo no aparece en componente
- **WHEN** se inspecciona el CSS de cualquier componente en `packages/ui/src/components`
- **THEN** no existe ninguna referencia a `--ui-palette-*`

### Requirement: Paleta de colores primitivos
Los tokens primitivos SHALL cubrir las siguientes paletas: brand (violet), neutral (slate), error (rojo), success (verde), warning (amber). Cada paleta SHALL tener escala: 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950. El prefijo SHALL ser `--ui-palette-{color}-{scale}`.

#### Scenario: Token primitivo de color brand existe
- **WHEN** se carga `primitives.css`
- **THEN** están definidas variables desde `--ui-palette-brand-50` hasta `--ui-palette-brand-950`

### Requirement: Tokens semánticos de luz y oscuridad
Los tokens semánticos SHALL definirse en `semantic-light.css` (`:root` y `[data-theme="light"]`) y en `semantic-dark.css` (`[data-theme="dark"]`). Las categorías SHALL incluir: backgrounds (`--ui-bg-*`), foreground/texto (`--ui-fg-*`), bordes (`--ui-border-*`), acciones (`--ui-action-{color}[-hover|-active]`), estatus (`--ui-status-*`), y alertas (`--ui-alert-*`).

#### Scenario: Cambio de tema actualiza tokens semánticos
- **WHEN** se aplica `data-theme="dark"` en `<html>`
- **THEN** todos los tokens `--ui-bg-*`, `--ui-fg-*` y `--ui-action-*` adoptan los valores de tema oscuro sin recargar la página

### Requirement: Tokens de espaciado y grilla de 4 puntos
El sistema de espaciado SHALL usar grilla de 4 puntos con tokens: `--ui-space-xs` (4px), `--ui-space-sm` (8px), `--ui-space-md` (16px), `--ui-space-lg` (24px), `--ui-space-xl` (32px). Los componentes SHALL usar estos tokens para padding, gap y margin.

#### Scenario: Token de espaciado disponible
- **WHEN** se importa `styles.css` de la librería
- **THEN** la variable `--ui-space-md` resuelve a `1rem` (16px)

### Requirement: Tokens de layout
Los tokens de layout SHALL definir: `--ui-sidebar-width` (240px), `--ui-sidebar-width-collapsed` (64px), `--ui-topbar-height` (64px), `--ui-footer-height` (48px), y niveles de z-index para sidebar (90), topbar (100), backdrop (250), floating-sidebar (300), drawer (400).

#### Scenario: Sidebar respeta token de ancho
- **WHEN** el sidebar está expandido
- **THEN** su ancho corresponde al valor de `--ui-sidebar-width`

### Requirement: Tokens de tipografía
Los tokens de tipografía SHALL definir: font-family (system-ui stack y monospace), tamaños de fuente (xs=12px, sm=14px, md=16px, lg=20px, xl=24px), pesos (normal=400, medium=500, bold=700) y line-heights (tight=1.25, normal=1.5, relaxed=1.75) bajo el prefijo `--ui-`.

#### Scenario: Font-size token disponible
- **WHEN** se carga `styles.css`
- **THEN** `--ui-font-size-md` resuelve a `1rem` (16px)
