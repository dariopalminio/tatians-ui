## MODIFIED Requirements

### Requirement: AppLayout como contenedor raíz
`AppLayout` SHALL ser el componente raíz del sistema de layout. Usa siempre `flex-direction: column`. Proporciona `LayoutContext` a todos sus descendientes. Cuando `hasSider={true}`, el Topbar ocupa todo el ancho en la parte superior, y la zona inferior (`ui-app-layout__body`) usa `flex-direction: row` para alojar el Sidebar y el área Content/Footer en paralelo.

#### Scenario: Layout sin sidebar es columna

- **WHEN** se renderiza `<AppLayout>` sin hasSider
- **THEN** el contenedor usa flex-direction: column

#### Scenario: Layout con sidebar mantiene topbar a todo el ancho

- **WHEN** se renderiza `<AppLayout hasSider>`
- **THEN** el Topbar ocupa todo el ancho horizontal y el Sidebar queda debajo del Topbar, nunca superponiéndose verticalmente con él

#### Scenario: Zona body con sidebar usa flex row

- **WHEN** se renderiza `<AppLayout hasSider>` con Topbar, Sidebar, y Content como hijos
- **THEN** la zona inferior al Topbar (`ui-app-layout__body`) usa flex-direction: row, con el Sidebar a la izquierda y el Content a la derecha

### Requirement: Topbar con toggle unificado del Sidebar
`Topbar` SHALL aceptar `sticky` (boolean, default: false) para hacer sticky el header. Cuando hay sidebar (`hasSider=true`) y `sidebarMode !== 'none'`, el Topbar SHALL renderizar un botón de toggle que llama `toggleSidebar()`, visible en todos los breakpoints (mobile, tablet, desktop). El botón muestra `MenuBarIcon` cuando el Sidebar está cerrado y `CloseIcon` cuando está abierto.

#### Scenario: Botón toggle visible en todos los breakpoints con sidebar

- **WHEN** `hasSider=true`, `sidebarMode !== 'none'` y el viewport es mobile, tablet o desktop
- **THEN** el Topbar muestra el botón de toggle con `data-testid="sidebar-toggle-btn"`

#### Scenario: Topbar sticky al hacer scroll

- **WHEN** `<Topbar sticky>` y el usuario hace scroll hacia abajo
- **THEN** el topbar permanece fijo en la parte superior del viewport

## REMOVED Requirements

### Requirement: Sidebar con botón de cierre interno
**Reason**: El control de apertura/cierre del Sidebar se centraliza en el Topbar. Tener botones de cierre en el propio Sidebar genera lógica duplicada y es inconsistente con la nueva arquitectura donde el Topbar es el único punto de control del toggle.
**Migration**: Eliminar el uso de la prop `collapsible` en el componente `Sidebar`. La prop `collapsed` y `onCollapse` también se eliminan. Para controlar el Sidebar, usar el botón de toggle del Topbar o `useLayoutContext().toggleSidebar()` directamente.
