---
alwaysApply: false
type: story
id: STORY-024
slug: STORY-024-topbar-sidebar-toggle
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-17
---

## ADDED Requirements

### Requirement: Topbar muestra botón de toggle del Sidebar

El Topbar SHALL mostrar un botón de toggle del Sidebar cuando `hasSider` es true y `sidebarMode !== 'none'`. Este botón estará visible en todos los breakpoints (mobile, tablet, desktop). El botón actúa como switch: llama a `toggleSidebar()` del LayoutContext en cada click.

#### Scenario: Botón de toggle visible cuando hay Sidebar

- **WHEN** el AppLayout tiene `hasSider={true}` y `sidebarMode` es `push`, `overlay` o `icon`
- **THEN** el Topbar muestra el botón de toggle con `data-testid="sidebar-toggle-btn"`

#### Scenario: Botón de toggle no visible sin Sidebar

- **WHEN** el AppLayout tiene `hasSider={false}` o `sidebarMode === 'none'`
- **THEN** el Topbar no muestra ningún botón de toggle

### Requirement: Botón de toggle cambia icono según estado del Sidebar

El botón de toggle SHALL mostrar un icono diferente según si el Sidebar está abierto o cerrado. Cuando el Sidebar está cerrado (`!sidebarOpen`), muestra `MenuBarIcon`. Cuando el Sidebar está abierto (`sidebarOpen`), muestra `CloseIcon`.

#### Scenario: Icono de apertura cuando el Sidebar está cerrado

- **WHEN** el Sidebar está cerrado (`sidebarOpen === false`)
- **THEN** el botón de toggle muestra `MenuBarIcon` y tiene `aria-label="Open sidebar"`

#### Scenario: Icono de cierre cuando el Sidebar está abierto

- **WHEN** el Sidebar está abierto (`sidebarOpen === true`)
- **THEN** el botón de toggle muestra `CloseIcon` y tiene `aria-label="Close sidebar"`

#### Scenario: `aria-expanded` refleja el estado actual

- **WHEN** el Topbar renderiza el botón de toggle
- **THEN** el atributo `aria-expanded` del botón es `true` cuando el Sidebar está abierto y `false` cuando está cerrado

### Requirement: El toggle llama a toggleSidebar del LayoutContext

Al hacer click en el botón de toggle, el Topbar SHALL llamar a `toggleSidebar()` del LayoutContext, que gestiona la apertura/cierre en todos los modos.

#### Scenario: Click en toggle cuando Sidebar está cerrado lo abre

- **WHEN** el usuario hace click en el botón de toggle y el Sidebar está cerrado
- **THEN** el Sidebar pasa a estado abierto

#### Scenario: Click en toggle cuando Sidebar está abierto lo cierra

- **WHEN** el usuario hace click en el botón de toggle y el Sidebar está abierto
- **THEN** el Sidebar pasa a estado cerrado
