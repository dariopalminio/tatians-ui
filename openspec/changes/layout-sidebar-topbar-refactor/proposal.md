## Why

El sistema de layout actual tiene el control de apertura/cierre del Sidebar distribuido entre el propio Sidebar (botón de cierre en su cabecera) y el Topbar (botón de apertura en desktop, hamburguesa en mobile), lo que genera inconsistencia visual y lógica duplicada. Además, el Sidebar arranca desde `top: 0` superponiéndose verticalmente con el Topbar. Se necesita unificar el control del Sidebar en el Topbar y corregir el posicionamiento para que el Sidebar siempre quede debajo del Topbar.

## What Changes

- **Eliminar** el botón de cierre y el botón de apertura del Sidebar (`ui-sidebar__header` y prop `collapsible`). El Sidebar ya no gestiona su propia apertura/cierre.
- **Modificar** el CSS del Sidebar para que no arranque desde `top: 0` sino desde la altura del Topbar. En el nuevo modelo estructural, el Sidebar siempre queda debajo del Topbar porque el layout cambia de arquitectura.
- **Modificar** la arquitectura CSS de `AppLayout`: el layout pasa a `flex-direction: column` siempre (Topbar arriba, zona inferior como row con Sidebar + Content).
- **Modificar** el Topbar para mostrar siempre un botón de toggle (switch open/close) cuando hay Sidebar, en todos los breakpoints y modos. El botón muestra icono de apertura o cierre según el estado actual.
- **Mantener** toda la lógica de modos del Sidebar (push, overlay, icon, none) y la lógica de apertura/cierre en el contexto.
- **Actualizar** la app demo para reflejar la nueva estructura.

## Capabilities

### New Capabilities

- `topbar-sidebar-toggle`: Botón de toggle en el Topbar que actúa como switch (abre si está cerrado, cierra si está abierto), mostrando el icono correspondiente al estado. Aplica en todos los breakpoints cuando existe Sidebar.

### Modified Capabilities

- `layout-system`: Cambia la arquitectura CSS del layout. El Topbar ocupa siempre todo el ancho superior. Debajo hay una zona row con Sidebar (a la izquierda) y Content/Footer (a la derecha). El Sidebar ya no tiene altura 100vh desde top: 0, sino que ocupa la altura disponible bajo el Topbar.

## Impact

- **`packages/ui/src/layout/AppLayout/AppLayout.css`**: Reestructuración del modelo flex (columna principal, fila interna).
- **`packages/ui/src/layout/AppLayout/AppLayout.tsx`**: Posible adición de wrapper interno para la zona row (Sidebar + contenido).
- **`packages/ui/src/layout/Sidebar/Sidebar.tsx`**: Eliminación de `headerControl` / prop `collapsible` / lógica de botones internos.
- **`packages/ui/src/layout/Sidebar/Sidebar.css`**: Ajuste de altura y posicionamiento (`height: 100%` en lugar de `100vh`, corrección de `top` en modos fixed/overlay).
- **`packages/ui/src/layout/Topbar/Topbar.tsx`**: Toggle unificado (reemplaza hamburguesa + botón open + botón close del Sidebar).
- **`apps/demo/src/`**: Actualizar demos y páginas que usen `collapsible` en Sidebar.
- **Tests**: Actualizar tests de Sidebar y Topbar para reflejar los nuevos contratos.
