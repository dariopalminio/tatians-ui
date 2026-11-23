---
alwaysApply: false
type: story
id: STORY-006
slug: STORY-006-layout-system
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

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

### Requirement: Cuatro modos de sidebar
`AppLayout` SHALL aceptar `sidebarMode`: 'push' (default) | 'overlay' | 'icon' | 'none'. El modo define cómo el sidebar interactúa con el contenido:
- **push**: el sidebar empuja el contenido al abrirse.
- **overlay**: el sidebar flota sobre el contenido con backdrop.
- **icon**: el sidebar permanece colapsado a iconos, expandible al hover.
- **none**: el sidebar no se muestra.

#### Scenario: Modo push empuja el contenido
- **WHEN** `sidebarMode="push"` y el sidebar está abierto
- **THEN** el área de Content se desplaza lateralmente para dar espacio al sidebar

#### Scenario: Modo overlay no empuja el contenido
- **WHEN** `sidebarMode="overlay"` y el sidebar está abierto
- **THEN** el sidebar flota sobre el Content sin moverlo

#### Scenario: Modo none oculta el sidebar
- **WHEN** `sidebarMode="none"`
- **THEN** el Sidebar no es visible en ningún estado

### Requirement: Responsiveness con breakpoints automáticos
`AppLayout` SHALL detectar el viewport y exponer el breakpoint actual a través del contexto: mobile (<768px), tablet (768-1023px), desktop (≥1024px). En mobile, el sidebar SHALL comportarse siempre como drawer (overlay con backdrop), independientemente del `sidebarMode`.

#### Scenario: Sidebar como drawer en mobile
- **WHEN** el viewport es <768px y el sidebar está abierto
- **THEN** el sidebar aparece como drawer encima del contenido con backdrop

#### Scenario: Breakpoint actualizado al redimensionar
- **WHEN** el viewport cambia de desktop a tablet
- **THEN** `useLayoutContext().breakpoint` retorna 'tablet'

### Requirement: useLayoutContext hook
El hook `useLayoutContext()` SHALL retornar: `sidebarOpen`, `sidebarExpanded`, `isVisuallyOpen`, `toggleSidebar`, `closeSidebar`, `openSidebar`, `closeSidebarContextual`, `sidebarMode`, `breakpoint`, `hasSider`, `siderCollapsed`, `setSiderCollapsed`. MUST lanzar error si se usa fuera de AppLayout.

#### Scenario: toggleSidebar cambia estado
- **WHEN** `useLayoutContext().toggleSidebar()` se llama con sidebar cerrado
- **THEN** `sidebarOpen` cambia a `true`

### Requirement: Sidebar con hover-floating en modo icon
Cuando `sidebarMode="icon"`, el Sidebar SHALL expandirse al pasar el cursor (hover) y colapsarse al retirarlo. Los delays son configurables: `hoverOpenDelay` (default: 150ms), `hoverCloseDelay` (default: 300ms). Este comportamiento es controlable con `enableFloatingMode`.

#### Scenario: Sidebar se expande al hover en modo icon
- **WHEN** `sidebarMode="icon"` y el cursor entra en el sidebar
- **THEN** después de `hoverOpenDelay` el sidebar se expande visualmente

#### Scenario: Sidebar se colapsa al salir en modo icon
- **WHEN** el cursor sale del sidebar expandido en hover
- **THEN** después de `hoverCloseDelay` el sidebar vuelve al tamaño de iconos

### Requirement: Sidebar focus trap en mobile drawer
Cuando el sidebar se abre como drawer en mobile (overlay automático), el foco SHALL quedar atrapado dentro mediante `focus-trap-react`. Al cerrarse, el foco regresa al elemento previo.

#### Scenario: Focus atrapado en drawer móvil
- **WHEN** el drawer está abierto en mobile y el usuario presiona Tab
- **THEN** el foco cicla dentro del sidebar

### Requirement: Sidebar con animaciones respetando motion preferences
Las animaciones del sidebar (apertura, cierre, expansión) SHALL durar 300ms con easing cubic-bezier. Cuando `prefers-reduced-motion: reduce` está activo, las animaciones SHALL ser instantáneas.

#### Scenario: Sin animación con reduced-motion
- **WHEN** el sistema tiene prefers-reduced-motion: reduce y el sidebar se abre
- **THEN** la transición es instantánea sin animación

### Requirement: Topbar con toggle unificado del Sidebar
`Topbar` SHALL aceptar `sticky` (boolean, default: false) para hacer sticky el header. Cuando hay sidebar (`hasSider=true`) y `sidebarMode !== 'none'`, el Topbar SHALL renderizar un botón de toggle que llama `toggleSidebar()`, visible en todos los breakpoints (mobile, tablet, desktop). El botón muestra `MenuBarIcon` cuando el Sidebar está cerrado y `CloseIcon` cuando está abierto.

#### Scenario: Botón toggle visible en todos los breakpoints con sidebar

- **WHEN** `hasSider=true`, `sidebarMode !== 'none'` y el viewport es mobile, tablet o desktop
- **THEN** el Topbar muestra el botón de toggle con `data-testid="sidebar-toggle-btn"`

#### Scenario: Topbar sticky al hacer scroll

- **WHEN** `<Topbar sticky>` y el usuario hace scroll hacia abajo
- **THEN** el topbar permanece fijo en la parte superior del viewport

### Requirement: Topbar con transición transparente→sólida al scroll
Cuando `transparentToSolid={true}`, `Topbar` SHALL iniciar con fondo transparente y transicionar a fondo sólido cuando el scroll supera `scrollThreshold` (default: 16px). Incluye `scrollHysteresis` (default: 4px) para evitar parpadeo al borde del umbral.

#### Scenario: Topbar sólido tras scroll
- **WHEN** `transparentToSolid` y el scroll supera 16px
- **THEN** el Topbar aplica el fondo sólido (clase o estilo de superficie activa)

#### Scenario: Hysteresis previene parpadeo
- **WHEN** el scroll oscila entre 14px y 18px
- **THEN** el Topbar no alterna rápidamente entre transparente y sólido

### Requirement: Content con padding semántico
`Content` SHALL aceptar `padding`: 'none'|'xs'|'sm'|'md'|'lg'|'xl' o números 0-5. El área de content ocupa el espacio disponible (flex: 1) y permite scroll independiente.

#### Scenario: Padding md aplicado
- **WHEN** `<Content padding="md">`
- **THEN** el área de contenido tiene padding usando `var(--ui-space-md)`

### Requirement: Footer con altura configurable
`Footer` SHALL aceptar `height` (default: 48px) para altura fija. Se posiciona al final del layout.

#### Scenario: Footer renderizado con altura default
- **WHEN** se renderiza `<Footer>`
- **THEN** el elemento tiene una altura de 48px

### Requirement: Override de dimensiones del sidebar
`AppLayout` y `Sidebar` SHALL aceptar `sidebarWidth` y `sidebarMiniWidth` para sobreescribir los valores token por defecto. Se aplican como CSS custom properties inline.

#### Scenario: Ancho custom aplicado
- **WHEN** `<AppLayout sidebarWidth={320}>`
- **THEN** el sidebar expandido mide 320px de ancho

### Requirement: Prop testId en todos los componentes de layout
AppLayout, Sidebar, Topbar, Content y Footer SHALL aceptar `testId` como prop.

#### Scenario: testId en AppLayout
- **WHEN** `<AppLayout testId="main-layout">`
- **THEN** el elemento raíz tiene `data-testid="main-layout"`
