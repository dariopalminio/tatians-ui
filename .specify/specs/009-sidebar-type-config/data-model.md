# Data Model: 009-sidebar-type-config

**Feature**: Configuración de Tipo de Apertura del Sidebar  
**Date**: 2026-02-17  
**Status**: Complete

## Entidades

### SidebarOpenType

Tipo union que define cómo se abre el sidebar al hacer clic en "Open sidebar".

| Valor | Descripción | Comportamiento al clic |
|-------|-------------|----------------------|
| `'push'` | Modo predeterminado (actual) | Sidebar se expande desplazando contenido (`position: relative`) |
| `'float'` | Modo flotante fijo | Sidebar se abre flotando sobre contenido (`position: fixed`) sin desplazar nada |

**Default**: `'push'`  
**Alcance**: Solo aplica al clic en desktop. No afecta hover ni mobile.

### Estado del Sidebar (extendido)

| Estado | `collapsed` | `isFloating` | `isFloatingPinned` | Descripción |
|--------|-------------|-------------|-------------------|-------------|
| Colapsado | `true` | `false` | `false` | Sidebar minimal/oculto |
| Expandido Push | `false` | `false` | `false` | Sidebar expandido desplazando contenido |
| Floating Hover | `true` | `true` | `false` | Sidebar flotante temporal por hover — se cierra al salir mouse |
| Floating Pinned | `true` | * | `true` | Sidebar flotante fijo por clic — NO se cierra con mouse leave |
| Mobile Drawer Open | `false` | `false` | `false` | Drawer móvil abierto |

**Transiciones de estado válidas:**

```
Colapsado ──(hover)──▸ Floating Hover ──(mouse leave)──▸ Colapsado
Colapsado ──(clic push)──▸ Expandido Push ──(close btn)──▸ Colapsado
Colapsado ──(clic float)──▸ Floating Pinned ──(close/esc/backdrop/nav)──▸ Colapsado
Floating Hover ──(clic push)──▸ Expandido Push
Floating Hover ──(clic float)──▸ Floating Pinned
Floating Pinned ──(close btn/backdrop/esc/nav click)──▸ Colapsado
```

### LayoutContext (campos nuevos)

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `sidebarOpenType` | `'push' \| 'float'` | Tipo de apertura configurado, propagado desde Sidebar |
| `setSidebarOpenType` | `(type: 'push' \| 'float') => void` | Setter del tipo (usado internamente por Sidebar) |
| `sidebarFloatingPinned` | `boolean` | Si el sidebar está abierto flotante fijo (por clic) |
| `setSidebarFloatingPinned` | `(pinned: boolean) => void` | Setter de floating pinned |

### Relaciones

```
Sidebar ─── prop openType ───▸ LayoutContext.sidebarOpenType
Topbar ◂── lee sidebarOpenType ─── LayoutContext
Topbar ─── clic "Open sidebar" ───▸ {
  if openType === 'push':  setSiderCollapsed(false)
  if openType === 'float': setSidebarFloatingPinned(true)
}
```

## Reglas de validación

1. `openType` acepta exclusivamente `'push'` o `'float'`. Cualquier otro valor: fallback a `'push'` + warning en dev.
2. `isFloatingPinned` y `collapsed=false` (push expanded) son mutuamente excluyentes. Si `collapsed` pasa a `false`, `isFloatingPinned` se resetea a `false`.
3. `isFloatingPinned=true` requiere que `collapsed` sea `true` (sidebar colapsado en DOM, pero visualmente expandido vía CSS floating).
4. En mobile, `openType` es ignorado — siempre se abre como drawer.
5. Cambio dinámico de `openType` mientras sidebar está abierto: cerrar sidebar primero.
