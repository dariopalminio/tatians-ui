# Quickstart: Modos de Sidebar en Layout

**Feature**: 016-sidebar-modes  
**Date**: 2026-03-02  
**Audience**: Developers consuming @tatians-react-ui-lib/ui

---

## 🎯 What's New

El sistema de Layout ahora soporta **4 modos de sidebar** configurables mediante la prop `sidebarMode`:

| Modo | Comportamiento | Uso típico |
|------|----------------|------------|
| **`persistent`** | Empuja el contenido cuando se abre (sin superposición) | Dashboards de escritorio, apps de productividad |
| **`floating`** | Se superpone al contenido (overlay con backdrop) | Menús móviles, paneles temporales |
| **`mini`** | Muestra versión compacta (íconos), expande al hover/tap | Navegación frecuente, maximizar espacio |
| **`none`** | No renderiza sidebar | Landing pages, interfaces minimalistas |

**Breaking Change**: Las props `sidebarFloating` y `sidebarFloatingPinned` han sido **eliminadas**. Use `sidebarMode` en su lugar.

---

## 🚀 Quick Start

### Basic Usage

```tsx
import { AppLayout, Sidebar, Content } from '@tatians-react-ui-lib/ui';

function App() {
  return (
    <AppLayout sidebarMode="persistent">
      <Sidebar>
        {/* Navigation menu */}
      </Sidebar>
      <Content>
        {/* Main content */}
      </Content>
    </AppLayout>
  );
}
```

### All 4 Modes Side-by-Side

```tsx
// Modo 1: Persistent (default)
<AppLayout sidebarMode="persistent">
  {/* Sidebar empuja contenido, sin superposición */}
</AppLayout>

// Modo 2: Floating
<AppLayout sidebarMode="floating">
  {/* Sidebar overlay, cierra con Escape o click fuera */}
</AppLayout>

// Modo 3: Mini
<AppLayout sidebarMode="mini">
  {/* Sidebar compacto (íconos), expande al hover/focus */}
</AppLayout>

// Modo 4: None
<AppLayout sidebarMode="none">
  {/* No sidebar, contenido usa ancho completo */}
</AppLayout>
```

---

## 🔄 Migration Guide

### Step 1: Replace `sidebarFloating` prop

**Before**:
```tsx
<AppLayout sidebarFloating={false}>
  {/* ... */}
</AppLayout>
```

**After**:
```tsx
<AppLayout sidebarMode="persistent">
  {/* ... */}
</AppLayout>
```

---

### Step 2: Replace `sidebarFloatingPinned` prop

**Before**:
```tsx
<AppLayout sidebarFloating={true} sidebarFloatingPinned={true}>
  {/* ... */}
</AppLayout>
```

**After**:
```tsx
<AppLayout sidebarMode="persistent" sidebarDefaultOpen={true}>
  {/* ... */}
</AppLayout>
```

**Note**: El concepto de "pinned" desaparece. Si quieres un sidebar que por defecto esté abierto, usa `sidebarDefaultOpen`.

---

### Step 3: Update `useLayoutContext` usage

**Before**:
```tsx
const { sidebarFloating, sidebarFloatingPinned } = useLayoutContext();
```

**After**:
```tsx
const { sidebarMode, sidebarOpen } = useLayoutContext();

// Check mode
if (sidebarMode === 'floating') {
  // ...
}

// Check if open
if (sidebarOpen) {
  // ...
}
```

---

### Step 4: Update E2E Tests (if applicable)

**Before**:
```ts
// Old test relying on sidebarFloatingPinned
await page.locator('[data-testid="ui-sidebar-floating-pinned"]').click();
```

**After**:
```ts
// New test using sidebarMode
await page.locator('[data-testid="ui-sidebar-persistent"]').click();
```

**Note**: Si tus E2E tests dependían de clases CSS internas o props obsoletas, deberás actualizarlos. Los `data-testid` ahora siguen el patrón `ui-sidebar-${mode}`.

---

## 📖 API Reference

### `<AppLayout>` Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `sidebarMode` | `'persistent' \| 'floating' \| 'mini' \| 'none'` | `'persistent'` | Modo de comportamiento del sidebar |
| `sidebarDefaultOpen` | `boolean` | `true` | Estado inicial (abierto/cerrado). Ignored en modo `none` |
| `sidebarWidth` | `string \| number` | CSS Variable | Ancho del sidebar abierto (e.g., `280`, `"16rem"`) |
| `sidebarMiniWidth` | `string \| number` | CSS Variable | Ancho del sidebar en modo mini compacto (e.g., `64`, `"4rem"`) |

### `useLayoutContext()` Return Value

| Property | Type | Description |
|----------|------|-------------|
| `sidebarMode` | `SidebarMode` | Modo activo actual |
| `sidebarOpen` | `boolean` | Si el sidebar está abierto (`false` en modo `none`) |
| `toggleSidebar` | `() => void` | Alterna abierto/cerrado |
| `closeSidebar` | `() => void` | Cierra explícitamente |
| `openSidebar` | `() => void` | Abre explícitamente |
| `sidebarExpanded` | `boolean` | Solo modo `mini`: si está temporalmente expandido |

---

## 🎨 Styling & Customization

### CSS Variables

Puedes personalizar los anchos del sidebar mediante CSS Variables:

```css
:root {
  --ui-sidebar-width: 320px;          /* ancho cuando abierto */
  --ui-sidebar-mini-width: 72px;      /* ancho en modo mini compacto */
  --ui-transition-duration: 200ms;    /* duración de transiciones */
}
```

### CSS Classes (BEM)

Las clases CSS siguen el patrón BEM para permitir customización:

```css
/* Base */
.ui-sidebar { /* ... */ }

/* Modifiers por modo */
.ui-sidebar--persistent { /* ... */ }
.ui-sidebar--floating { /* ... */ }
.ui-sidebar--mini { /* ... */ }

/* States */
.ui-sidebar--open { /* ... */ }
.ui-sidebar--closed { /* ... */ }
.ui-sidebar--expanded { /* solo mini mode */ }
```

---

## 📱 Responsive Behavior

**Automatic transformation** en viewports mobile (<768px):

- `sidebarMode="persistent"` → se comporta como `floating` (overlay)
- `sidebarMode="mini"` → se comporta como `floating` (overlay)
- `sidebarMode="floating"` → mantiene comportamiento
- `sidebarMode="none"` → mantiene comportamiento

**Why?**: En pantallas pequeñas, sidebars persistentes sacrifican demasiado espacio de contenido. La transformación automática garantiza UX óptima sin configuración manual.

**Override breakpoint** (avanzado):

```css
/* Cambiar el breakpoint de 768px a 640px */
@media (max-width: 639px) {
  .ui-sidebar--persistent,
  .ui-sidebar--mini {
    /* apply your custom floating styles */
  }
}
```

---

## ♿ Accessibility

### Keyboard Navigation

- **Tab**: Navega entre elementos del sidebar
- **Escape**: Cierra el sidebar (solo en modo `floating`)
- **Focus**: En modo `mini`, recibir foco expande el sidebar temporalmente

### Focus Management

- Cuando el sidebar `floating` se abre, el foco se mueve automáticamente al primer elemento interactivo del sidebar.
- Al cerrarse, el foco regresa al elemento que lo activó (típicamente el botón toggle).

### Screen Readers

- El sidebar tiene `role="complementary"` o `role="navigation"` (según contenido).
- Estado abierto/cerrado se comunica mediante `aria-expanded` en el botón toggle.

---

## 🧪 Testing Examples

### Unit Test (Vitest)

```tsx
import { render, screen } from '@testing-library/react';
import { AppLayout, Sidebar } from '@tatians-react-ui-lib/ui';

test('renders sidebar in persistent mode', () => {
  render(
    <AppLayout sidebarMode="persistent">
      <Sidebar>Nav</Sidebar>
    </AppLayout>
  );
  
  const sidebar = screen.getByRole('complementary');
  expect(sidebar).toHaveClass('ui-sidebar--persistent');
});

test('sidebar not rendered in none mode', () => {
  render(
    <AppLayout sidebarMode="none">
      <Sidebar>Nav</Sidebar>
    </AppLayout>
  );
  
  const sidebar = screen.queryByRole('complementary');
  expect(sidebar).not.toBeInTheDocument();
});
```

### E2E Test (Playwright)

```ts
import { test, expect } from '@playwright/test';

test('floating sidebar closes on Escape key', async ({ page }) => {
  await page.goto('/demo/layout?mode=floating');
  
  // Open sidebar
  await page.click('[data-testid="ui-sidebar-toggle"]');
  await expect(page.locator('.ui-sidebar--floating')).toBeVisible();
  
  // Press Escape
  await page.keyboard.press('Escape');
  await expect(page.locator('.ui-sidebar--floating')).not.toBeVisible();
});
```

---

## ❓ FAQ

### Q: ¿Puedo cambiar el modo dinámicamente en runtime?

**A**: Sí. El sidebar preservará su estado abierto/cerrado y se re-renderizará según las reglas del nuevo modo.

```tsx
const [mode, setMode] = useState<SidebarMode>('persistent');

<AppLayout sidebarMode={mode}>
  {/* Si estaba abierto en persistent, permanece abierto en floating */}
</AppLayout>
```

---

### Q: ¿En modo `mini`, cómo controlo la expansión en touch devices?

**A**: En dispositivos táctiles, el hover no funciona. El usuario debe hacer tap/click para expandir. Esto se maneja automáticamente mediante `@media (pointer: coarse)`.

---

### Q: ¿Qué pasa si paso `sidebarDefaultOpen={true}` en modo `none`?

**A**: Se ignora. El modo `none` siempre resulta en un sidebar no renderizado, sin importar `sidebarDefaultOpen`.

---

### Q: ¿Cómo oculto los controles de toggle en modo `none`?

**A**: Los controles (botón toggle, etc.) se ocultan automáticamente cuando `sidebarMode="none"`. Si implementas controles custom, verifica `sidebarMode` en tu componente:

```tsx
const { sidebarMode, toggleSidebar } = useLayoutContext();

{sidebarMode !== 'none' && (
  <button onClick={toggleSidebar}>Toggle</button>
)}
```

---

## 🔗 Related Documentation

- [Full API Reference](./contracts/layout-api.ts) (TypeScript types)
- [Data Model](./data-model.md) (entities & state transitions)
- [Research](./research.md) (implementation decisions & references)

---

## 📝 Changelog Entry (draft)

```markdown
## [2.0.0] - 2026-XX-XX

### Breaking Changes

- **Layout**: Replaced `sidebarFloating` and `sidebarFloatingPinned` props with unified `sidebarMode` prop accepting `"persistent" | "floating" | "mini" | "none"`.
  - Migration: `sidebarFloating={false}` → `sidebarMode="persistent"`
  - Migration: `sidebarFloating={true}` → `sidebarMode="floating"`
  - See [migration guide](./quickstart.md#migration-guide) for full details.

### Added

- **Layout**: New sidebar modes:
  - `mini`: Compact sidebar (icons only) that expands on hover/focus
  - `none`: No sidebar rendered, content uses full width
- **Layout**: Automatic responsive transformation in mobile (<768px): `persistent` and `mini` modes become `floating` to preserve content space.
- **Layout**: Enhanced accessibility: Escape key closes `floating` sidebar, keyboard focus expands `mini` sidebar.

### Removed

- **Layout**: Removed deprecated `sidebarFloating` and `sidebarFloatingPinned` props.
- **Tests**: Removed E2E tests dependent on old sidebar props.
```

---

**Need Help?** Check the [spec](./spec.md) for detailed requirements or [data-model](./data-model.md) for entity definitions.
