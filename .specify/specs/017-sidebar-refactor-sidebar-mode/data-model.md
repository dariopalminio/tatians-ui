# Data Model - 017 Sidebar Mode Naming Refactor

## Entity: SidebarMode

**Description**: Enumeración canónica de modos soportados por AppLayout en el contrato público.

### Fields
- `value` (string, required): uno de `push`, `overlay`, `icon`, `none`.
- `legacyEquivalent` (string, optional): referencia histórica para trazabilidad (`persistent`, `floating`, `mini`, `none`).

### Validation Rules
- Debe coincidir exactamente con un literal permitido.
- Literales con espacios (`" push "`) o casing alterno (`"PUSH"`) son inválidos.
- Literales legacy (`persistent`, `floating`, `mini`) son inválidos en el contrato vigente.

### State Transitions
- N/A (valor declarativo).

---

## Entity: LayoutConfiguration

**Description**: Configuración funcional del layout que controla comportamiento de sidebar y su representación en componentes consumidores.

### Fields
- `sidebarMode` (SidebarMode, required en estado interno): modo canónico activo.
- `sidebarDefaultOpen` (boolean, optional): estado inicial de apertura.
- `isMobile` (boolean, derived): condición de viewport.
- `sidebarOpen` (boolean, stateful): estado visual de sidebar.

### Validation Rules
- `sidebarMode` se normaliza en el borde público de `AppLayout`.
- Si el valor de entrada es inválido en runtime no tipado, se fuerza `sidebarMode = none`.

### State Transitions
- `input.sidebarMode` válido → `state.sidebarMode = input.sidebarMode`.
- `input.sidebarMode` inválido → `state.sidebarMode = none`.

---

## Entity: ModeMigrationMap

**Description**: Tabla de mapeo de nomenclatura legacy a nomenclatura nueva para soporte de refactor en fuentes y pruebas.

### Fields
- `persistent -> push`
- `floating -> overlay`
- `mini -> icon`
- `none -> none`

### Validation Rules
- Mapeo 1:1, sin aliases adicionales.
- No se permiten mappings ambiguos o muchos-a-uno.

### State Transitions
- N/A (tabla estática de referencia para migración).

---

## Relationships

- `LayoutConfiguration.sidebarMode` referencia `SidebarMode.value`.
- `ModeMigrationMap` transforma literales legacy en valores válidos de `SidebarMode` durante actividad de migración (no en contrato final de consumo).
