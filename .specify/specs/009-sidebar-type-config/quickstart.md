# Quickstart: 009-sidebar-type-config

**Feature**: Configuración de Tipo de Apertura del Sidebar  
**Date**: 2026-02-17

## Uso Rápido

### Tipo "push" (default — sin cambios)

```tsx
// No change needed — existing behavior is preserved
<Sidebar
  collapsible
  collapsed={collapsed}
  onCollapse={setCollapsed}
>
  <nav>...</nav>
</Sidebar>
```

### Tipo "float" (nuevo)

```tsx
// Add openType="float" — click opens as floating overlay
<Sidebar
  collapsible
  collapsed={collapsed}
  onCollapse={setCollapsed}
  openType="float"
>
  <nav>...</nav>
</Sidebar>
```

## Comportamiento por tipo

| Aspecto | `openType="push"` (default) | `openType="float"` |
|---------|---------------------------|-------------------|
| Clic en "Open sidebar" | Expande desplazando contenido | Abre flotando sobre contenido |
| Hover (si `enableFloatingMode`) | Flotante temporal (sin cambio) | Flotante temporal (sin cambio) |
| Mobile | Drawer (sin cambio) | Drawer (sin cambio) |
| Cerrar con mouse leave | N/A (push no usa mouseleave) | NO — permanece abierto |
| Cerrar con botón/Escape/backdrop | Sí | Sí |

## Archivos a modificar

| Archivo | Cambio |
|---------|--------|
| `packages/ui/src/layout/Sidebar/Sidebar.tsx` | Agregar prop `openType`, lógica de `isFloatingPinned`, actualizar `handleClose` |
| `packages/ui/src/layout/AppLayout/LayoutContext.tsx` | Agregar `sidebarOpenType`, `sidebarFloatingPinned` + setters al contexto |
| `packages/ui/src/layout/AppLayout/AppLayout.tsx` | Agregar estados `sidebarOpenType` y `sidebarFloatingPinned` con `useState` + `useCallback` |
| `packages/ui/src/layout/Topbar/Topbar.tsx` | Leer `sidebarOpenType` y `setSidebarFloatingPinned` del contexto; bifurcar `handleOpenSidebar` |
| `packages/ui/src/layout/Sidebar/Sidebar.test.tsx` | Agregar tests para `openType` prop |
| `packages/ui/src/layout/hooks/useSidebarFloating.ts` | Sin cambios (hover behavior no se modifica) |
| `packages/ui/src/layout/Sidebar/Sidebar.css` | Sin cambios (reusa `ui-sidebar--floating` existente) |

## Validación rápida

```bash
# Unit tests
pnpm test -- --filter packages/ui

# E2E tests
cd apps/demo && npx playwright test e2e/specs/layout/

# Type check
pnpm tsc --noEmit
```
