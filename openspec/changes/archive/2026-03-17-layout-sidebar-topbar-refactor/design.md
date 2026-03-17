## Context

El sistema de layout actual usa `flex-direction: row` en `AppLayout` cuando hay Sidebar, colocando el Sidebar como primer hijo en el flujo flex junto a Topbar y Content. Esto hace que el Sidebar arranque desde `top: 0` y se superponga verticalmente con el Topbar. Además, el control de apertura/cierre del Sidebar está repartido: el Sidebar tiene su propia `ui-sidebar__header` con botones (prop `collapsible`), y el Topbar tiene un botón de apertura para desktop y hamburguesa para mobile.

Estado actual del CSS del AppLayout:
```
AppLayout (flex column por defecto)
  └── cuando hay Sidebar: flex ROW → Topbar queda fuera del flujo row
```

En realidad el Topbar se renderiza como primer hijo del AppLayout y acaba en la columna, pero el sidebar usa `height: 100vh` y en modos fixed arranca desde `top: 0`, solapándose con el Topbar.

## Goals / Non-Goals

**Goals:**
- Topbar siempre ocupa todo el ancho horizontal, visible por encima de todo.
- Sidebar siempre comienza visualmente debajo del Topbar (jamás se superpone).
- Toda la lógica de toggle del Sidebar (abrir/cerrar) reside en el Topbar, no en el Sidebar.
- El botón de toggle en Topbar es un switch: muestra icono de menú cuando cerrado, icono de cierre cuando abierto.
- Se mantienen todos los modos del Sidebar: push, overlay, icon, none.
- Se mantiene la lógica de apertura/cierre en LayoutContext sin cambios de API de contexto.

**Non-Goals:**
- No se cambia la API de props de AppLayout, Sidebar (salvo eliminar `collapsible`) ni Topbar.
- No se introduce ninguna dependencia externa nueva.
- No se cambia el sistema de breakpoints ni la lógica de modos de sidebar (`resolveSidebarMode`).
- No se rediseña el estilo visual de Topbar ni Sidebar (colores, tipografía, etc.).

## Decisions

### D1: Nueva arquitectura CSS del AppLayout

**Decisión**: `AppLayout` adopta siempre `flex-direction: column`. Dentro del AppLayout se introduce un wrapper `ui-app-layout__body` con `flex-direction: row` que contiene el Sidebar y el área Content/Footer.

```
AppLayout (flex column, height: 100vh)
  ├── Topbar (flex-shrink: 0, width: 100%)
  └── .ui-app-layout__body (flex row, flex: 1, overflow: hidden)
        ├── Sidebar (height: 100%, no height: 100vh)
        └── Content + Footer (flex: 1, overflow-y: auto)
```

**Alternativa descartada**: Mantener el layout row y usar `margin-top` / `padding-top` en el Sidebar igual al alto del Topbar. Descartada porque requiere sincronizar una variable CSS de altura del Topbar con el Sidebar de forma frágil, y porque el Topbar en modo sticky ya tiene su propio z-index.

**Alternativa descartada**: Usar `position: sticky` en el Topbar con `top: 0`. No resuelve el problema estructural de que el Sidebar arranca en `top: 0` en modos fixed.

### D2: El wrapper `.ui-app-layout__body` lo crea AppLayout, no el consumidor

**Decisión**: `AppLayout.tsx` renderiza el wrapper interno automáticamente. Los hijos `Topbar`, `Sidebar`, `Content`, `Footer` se colocan directamente como hijos del AppLayout igual que hoy, y el componente detecta cuál es el Topbar para colocarlo fuera del body (o simplemente todos los hijos van dentro del body wrapper, y el Topbar en CSS ocupa `width: 100%` en el primer nivel column).

**Decisión simplificada**: El wrapper `ui-app-layout__body` se aplica en CSS. El AppLayout sigue renderizando `{children}` directamente. En CSS, `Topbar` (`ui-topbar`) como primer hijo directo del AppLayout ocupa full width, y el resto de hijos forman la fila. Esto se logra con:

```css
.ui-app-layout--has-sider {
  display: flex;
  flex-direction: column;
}
.ui-app-layout--has-sider > .ui-topbar {
  flex-shrink: 0;
  width: 100%;
}
.ui-app-layout--has-sider > :not(.ui-topbar) {
  /* Estos hijos forman la fila */
}
```

Sin embargo, este enfoque es frágil si el Topbar no es hijo directo. La solución más robusta es que `AppLayout` envuelva explícitamente sus hijos en un `div.ui-app-layout__body`.

**Decisión final**: `AppLayout.tsx` separa el Topbar del resto usando `React.Children` o simplemente renderiza un `<div className="ui-app-layout__body">` que envuelve todo excepto el Topbar. **Pero esto requiere que AppLayout sepa cuál hijo es el Topbar** — acoplamiento indeseable.

**Decisión más simple y desacoplada**: Añadir un componente wrapper `<LayoutBody>` (o usar un `<div>` semántico en la demo app) que el usuario coloca explícitamente en su JSX. Pero esto cambia el API de uso.

**Decisión adoptada**: AppLayout sigue renderizando `{children}` directo. El cambio estructural se hace en CSS usando el selector `:not(.ui-topbar)` para los hijos que forman la fila, y en el Sidebar se reemplaza `height: 100vh` por `height: 100%` ya que ahora está en un contenedor que tiene la altura correcta. Para modos `fixed`/`overlay`, el `top` del Sidebar se fija a `var(--ui-topbar-height, 64px)` en lugar de `0`.

### D3: Botón de toggle en Topbar como switch

**Decisión**: El `Topbar` muestra un botón de toggle cuando `hasSider && sidebarMode !== 'none'` (reemplaza la lógica actual de `showHamburger` + `showOpenButton`). El botón usa `toggleSidebar()` siempre. El icono cambia: `MenuBarIcon` cuando el sidebar está cerrado, `CloseIcon` cuando está abierto.

Para el modo `icon` (mini rail), el toggle abre/cierra el sidebar normalmente. El rail siempre es visible (icono comprimido), pero el toggle en Topbar puede expandirlo o colapsarlo al modo drawer.

### D4: Eliminar `collapsible` del Sidebar

**Decisión**: Se elimina la prop `collapsible` y el renderizado de `headerControl` (el `ui-sidebar__header`). El CSS asociado a `ui-sidebar__header` se puede mantener pero queda sin usar, o se elimina. La interfaz `SidebarProps` elimina `collapsible`, `collapsed` y `onCollapse` **BREAKING** ya que estos props transferían responsabilidad al Sidebar.

**IMPORTANTE**: `collapsed` y `onCollapse` son breaking changes. Se documenta la migración.

**Alternativa descartada**: Mantener `collapsible` como deprecated. Añade complejidad sin valor ya que la lógica pasa a Topbar.

## Risks / Trade-offs

- **[Breaking change en SidebarProps]** → La eliminación de `collapsible`, `collapsed`, y `onCollapse` rompe consumidores existentes. Mitigación: documentar en CHANGELOG y proporcionar guía de migración clara (mover el control al Topbar o usar LayoutContext directamente).
- **[Sidebar en modo overlay/fixed con top calculado]** → Si el Topbar tiene altura custom, el `top` fijo del Sidebar debe coincidir. Mitigación: usar la variable CSS `--ui-topbar-height` que ya existe, y documentar que el consumidor debe definirla si cambia la altura del Topbar.
- **[Tests existentes fallan]** → Los tests de Sidebar esperan botones de cierre (`sidebar-close-btn`, `sidebar-icon-open-btn`). Los tests del Topbar esperan lógica separada. Mitigación: actualizar todos los tests afectados como parte del cambio.
- **[Demo app usa `collapsible`]** → Las páginas de demo que usen `collapsible={true}` se romperán. Mitigación: actualizar demos como tarea explícita.

## Migration Plan

1. Actualizar `packages/ui` (Sidebar, Topbar, AppLayout CSS) — sin publicar.
2. Actualizar `apps/demo` para usar nueva estructura.
3. Actualizar stories de Storybook.
4. Actualizar tests unitarios y E2E.
5. Marcar `collapsible`, `collapsed`, `onCollapse` en Sidebar como eliminados en el CHANGELOG.

Rollback: revertir rama `feat/layout-sidebar-topbar-refactor` sin impacto en `master`.

## Open Questions

- ¿El modo `icon` (mini rail) debe mantener el rail siempre visible independientemente del estado del toggle del Topbar, o el toggle puede ocultar completamente el rail? (Asumo: el toggle oculta el rail en modo icon → comportamiento como push).
- ¿El Topbar siempre muestra el botón de toggle, o solo cuando `hasSider`? (Asumido: solo cuando `hasSider && sidebarMode !== 'none'`).
