## 1. Preparación y tests fallidos (Red)

- [x] 1.1 Escribir tests fallidos en Vitest para el nuevo comportamiento del Topbar: botón de toggle unificado visible en todos los breakpoints, cambio de icono según estado del Sidebar (MenuBarIcon/CloseIcon), aria-label correcto
- [x] 1.2 Escribir tests fallidos en Vitest para el Sidebar: verificar que NO renderiza `ui-sidebar__header` ni botones internos de apertura/cierre
- [x] 1.3 Escribir tests fallidos en Vitest para el AppLayout: verificar que el Topbar ocupa todo el ancho y el Sidebar queda en la zona inferior del layout

## 2. Reestructuración del CSS de AppLayout

- [x] 2.1 Modificar `AppLayout.css`: eliminar `flex-direction: row` en `.ui-app-layout--has-sider`; el layout siempre es `flex-direction: column`
- [x] 2.2 Añadir clase `.ui-app-layout__body` en `AppLayout.css`: `display: flex; flex-direction: row; flex: 1; overflow: hidden; min-height: 0`
- [x] 2.3 Asegurar que `.ui-topbar` dentro de `.ui-app-layout` tenga `flex-shrink: 0` y `width: 100%` (validar que el CSS ya lo garantiza o añadirlo)

## 3. Modificar AppLayout.tsx para insertar el wrapper `.ui-app-layout__body`

- [x] 3.1 Modificar `AppLayout.tsx` para envolver los hijos que NO son Topbar en un `<div className="ui-app-layout__body">`. Usar `React.Children` para separar el Topbar (detectado por displayName o tipo) del resto, o simplemente envolver todos los hijos en el body y mover el Topbar fuera del body usando composición explícita en la demo
- [x] 3.2 Alternativa preferida: hacer que `AppLayout` renderice directamente `{children}` dentro del `div` raíz (sin cambio en TSX) y resolver el posicionamiento solo en CSS usando selectores directos (`.ui-app-layout > .ui-topbar` y `.ui-app-layout > :not(.ui-topbar)` o un wrapper semántico en la app consumidora)
- [x] 3.3 Decidir e implementar la estrategia de wrapping: si se usa wrapper explícito en AppLayout o en la app demo. Documentar la decisión en el componente

## 4. Modificar el CSS del Sidebar para el nuevo modelo de posicionamiento

- [x] 4.1 Cambiar `height: 100vh` por `height: 100%` en `.ui-sidebar` (el sidebar ahora vive dentro de `.ui-app-layout__body` que tiene la altura disponible)
- [x] 4.2 En `.ui-sidebar--overlay` (modo fixed): cambiar `top: 0` por `top: var(--ui-topbar-height, 64px)` y `height: 100vh` por `height: calc(100vh - var(--ui-topbar-height, 64px))`
- [x] 4.3 En `.ui-sidebar--collapsed` (modo push cerrado, position: fixed): cambiar `top: 0` por `top: var(--ui-topbar-height, 64px)`
- [x] 4.4 En `.ui-sidebar--drawer` (mobile): cambiar `top: 0` por `top: var(--ui-topbar-height, 64px)` y ajustar `height` en consecuencia
- [x] 4.5 En `.ui-sidebar__floating-detector`: cambiar `top: 0` por `top: var(--ui-topbar-height, 64px)` y ajustar `height`
- [x] 4.6 En `@media (max-width: 767px)`: actualizar los modos `push` e `icon` con `top: var(--ui-topbar-height, 64px)` y `height` ajustado
- [x] 4.7 En `.ui-sidebar--icon` (modo icon, height: 100vh): cambiar a `height: 100%`

## 5. Eliminar botones internos del Sidebar

- [x] 5.1 Eliminar de `Sidebar.tsx` el bloque `headerControl` (el `<div className="ui-sidebar__header">` con los botones de apertura/cierre)
- [x] 5.2 Eliminar de `SidebarProps` las props `collapsible`, `collapsed` y `onCollapse` (breaking change)
- [x] 5.3 Eliminar de `Sidebar.tsx` los handlers `handleClose`, `handleOpen` y la lógica de `setCollapsed` que ya no son necesarios con los nuevos props eliminados
- [x] 5.4 Eliminar de `Sidebar.css` los estilos de `.ui-sidebar__header` que ya no se usen (o dejarlos como dead CSS y limpiar en refactor posterior)
- [x] 5.5 Eliminar de `Sidebar.tsx` las importaciones de `Button`, `CloseIcon`, `MenuBarIcon` si ya no se usan

## 6. Modificar el Topbar para el toggle unificado

- [x] 6.1 Reemplazar la lógica `showHamburger` + `showOpenButton` en `Topbar.tsx` por una única variable `showToggle = hasSider && sidebarMode !== 'none'`
- [x] 6.2 Importar `CloseIcon` en `Topbar.tsx`
- [x] 6.3 Renderizar el botón de toggle con: icono `MenuBarIcon` cuando `!sidebarOpen`, icono `CloseIcon` cuando `sidebarOpen`; `aria-label` dinámico ("Open sidebar" / "Close sidebar"); `aria-expanded={sidebarOpen}`; `data-testid="sidebar-toggle-btn"`; `onClick={toggleSidebar}`
- [x] 6.4 Eliminar el handler `handleOpenSidebar` y el renderizado separado del botón de apertura desktop; unificar en el nuevo toggle
- [x] 6.5 Actualizar el `data-testid` del botón hamburguesa mobile (si queda) o eliminar el botón hamburguesa separado al unificar

## 7. Actualizar tests unitarios

- [x] 7.1 Actualizar `Sidebar.test.tsx`: eliminar casos que esperan `sidebar-close-btn` y `sidebar-icon-open-btn`; añadir caso que verifica que el Sidebar no renderiza ningún botón interno
- [x] 7.2 Actualizar `Topbar.test.tsx`: eliminar casos de `sidebar-mobile-toggle` separado y `sidebar-toggle-open` separado; añadir casos para `sidebar-toggle-btn` unificado, cambio de icono y aria-label según estado
- [x] 7.3 Actualizar `AppLayout.test.tsx` si hay tests de layout que verifiquen estructura DOM (flex row/column)
- [x] 7.4 Ejecutar suite completa de tests unitarios y confirmar que pasan (`cd packages/ui && pnpm test`)

## 8. Actualizar la app demo

- [x] 8.1 Buscar todos los usos de `collapsible` en `apps/demo/src/` y eliminar la prop
- [x] 8.2 Actualizar el uso de `collapsed` y `onCollapse` en demos si existen; migrar al uso de `useLayoutContext` o al nuevo toggle del Topbar
- [x] 8.3 Verificar que las páginas de demo (AppLayoutPage, SidebarPage, TopbarPage) muestran correctamente el nuevo layout con el Sidebar debajo del Topbar
- [x] 8.4 Actualizar `SidebarDemo.tsx` en la demo si renderiza botones de control del Sidebar
- [x] 8.5 Ejecutar la app demo y verificar visualmente el comportamiento en los cuatro modos (push, overlay, icon, none) en desktop, tablet y mobile

## 9. Actualizar Storybook

- [x] 9.1 Actualizar `Sidebar.stories.tsx`: eliminar story que demuestra `collapsible`; añadir nota de migración en el story de layout
- [x] 9.2 Actualizar `Topbar.stories.tsx`: añadir story que demuestra el toggle unificado con cambio de icono
- [x] 9.3 Actualizar `AppLayout.stories.tsx` / `LayoutSystem.stories.tsx` para mostrar la nueva estructura visual

## 10. Accesibilidad y calidad

- [x] 10.1 Verificar con axe-core (o en la demo con las DevTools) que el botón de toggle del Topbar tiene atributos ARIA correctos (`aria-expanded`, `aria-label`, `aria-controls` apuntando al Sidebar)
- [x] 10.2 Verificar que el foco sigue funcionando correctamente en el FocusTrap del Sidebar en modo overlay y mobile drawer tras los cambios
- [x] 10.3 Ejecutar tests E2E de layout con Playwright (`cd apps/demo && pnpm test:e2e`) y corregir specs rotos

## 11. Documentación y cierre

- [x] 11.1 Actualizar `CHANGELOG.md` con el breaking change: eliminación de `collapsible`, `collapsed` y `onCollapse` en Sidebar; nueva lógica de toggle en Topbar
- [x] 11.2 Verificar el checklist de Definition of Done de la Constitución: compliance TypeScript, tests ≥60% cobertura, stories actualizados, demo funcional, tokens correctos
