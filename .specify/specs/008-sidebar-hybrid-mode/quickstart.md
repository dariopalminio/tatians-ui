# Quick Start: Sidebar Floating Mode

**Feature**: 008-sidebar-hybrid-mode  
**Target Audience**: Developers implementing or consuming the floating hover sidebar  
**Time to implement**: ~15 minutes

---

## Overview

The floating hover mode extends the existing Sidebar component to expand on hover when collapsed (desktop only). This creates a Notion.so-style experience where the collapsed sidebar shows a persistent floating trigger button (☰) that, when hovered, expands the sidebar to full width (240px) overlaying the content.

**Visual behavior**:
- Sidebar starts **collapsed by default** (completely hidden, position: fixed)
- **Floating trigger button** (32×32px, ☰ icon) always visible in top-left corner (16px, 16px) when collapsed
- **Detection area** is 80×80px (larger than button) for easier activation
- Hover over trigger button OR Topbar open button → After 150ms, sidebar expands to 240px with shadow (position: fixed, z-index: 50)
- Move mouse away → After 300ms, sidebar collapses back (hidden)
- **No content shift**: Collapsed sidebar uses position: fixed, so expanding/collapsing doesn't move content
- Mobile (< 1024px) → Floating mode disabled, normal responsive drawer behavior

---

## Basic Usage

### 1. Enable Floating Mode (Default)

Floating mode is **enabled by default** and sidebar starts **collapsed**. The minimal setup:

```tsx
import { AppLayout, Sidebar, Topbar, Content } from '@tatians/ui';

function App() {
  const [collapsed, setCollapsed] = useState(true); // Default collapsed

  return (
    <AppLayout hasSider>
      <Sidebar collapsed={collapsed} onCollapse={setCollapsed} collapsible>
        <nav>{/* Your nav items */}</nav>
      </Sidebar>

      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Topbar>
          <h1>My App</h1>
        </Topbar>
        <Content>
          {/* Your content */}
        </Content>
      </div>
    </AppLayout>
  );
}
```

**What happens**:
1. Sidebar starts collapsed (hidden, position: fixed off-screen)
2. **Floating trigger button** (☰) appears in top-left corner
3. **Topbar shows open button** (☰) when collapsed
4. Hovering **either button** activates floating mode after 150ms
5. Sidebar expands over content without moving it
6. Mouse away → collapses after 300ms

**That's it!** Floating mode activates automatically when:
- `collapsed={true}` (default)
- Desktop viewport (≥1024px)
- User hovers over trigger button or Topbar open button

---

### 2. Customize Hover Delays

Adjust timing to match your app's feel:

```tsx
<Sidebar
  collapsed={collapsed}
  onCollapse={setCollapsed}
  collapsible
  hoverOpenDelay={200}  // Wait 200ms before expanding (default: 150ms)
  hoverCloseDelay={400} // Wait 400ms before collapsing (default: 300ms)
>
  {/* ... */}
</Sidebar>
```

**Recommended ranges**:
- `hoverOpenDelay`: 100-300ms (too short = accidental activation, too long = feels unresponsive)
- `hoverCloseDelay`: 200-500ms (should be longer than openDelay to avoid flickering)

---

### 3. Disable Floating Mode

If you want the old behavior (no hover expansion, only toggle button):

```tsx
<Sidebar
  collapsed={collapsed}
  onCollapse={setCollapsed}
  collapsible
  enableFloatingMode={false} // Disable floating mode
>
  {/* ... */}
</Sidebar>
```

Use cases for disabling:
- Your app has custom hover interactions that conflict
- You prefer explicit toggle-only behavior
- You want to hide the floating trigger button

**Note**: When disabled, the sidebar behavior reverts to the 007-layout-system default (no floating, only toggle button).

---

## Advanced Usage

### 4. Read Floating State from Context

Track whether the sidebar is currently floating (useful for analytics or visual indicators):

```tsx
import { useLayoutContext } from '@tatians/ui';

function ContentArea() {
  const { sidebarFloating, siderCollapsed } = useLayoutContext();

  return (
    <div>
      {sidebarFloating && (
        <div className="floating-indicator">
          Sidebar is hovering 👀
        </div>
      )}
      <h1>My Content</h1>
    </div>
  );
}
```

**Note**: Most apps won't need this. The Sidebar handles its own visual state internally. Only use if you have a specific reason.

---

### 5. Persist Collapsed State

Save sidebar state to localStorage:

```tsx
import { useState, useEffect } from 'react';

function usePersistedCollapsed() {
  const [collapsed, setCollapsed] = useState(() => {
    // Read from localStorage on mount
    const saved = localStorage.getItem('sidebar-collapsed');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    // Save to localStorage on change
    localStorage.setItem('sidebar-collapsed', JSON.stringify(collapsed));
  }, [collapsed]);

  return [collapsed, setCollapsed] as const;
}

function App() {
  const [collapsed, setCollapsed] = usePersistedCollapsed();

  return (
    <AppLayout>
      <AppLayout.Sidebar collapsed={collapsed}>
        {/* ... */}
      </AppLayout.Sidebar>
    </AppLayout>
  );
}
```

---

### 6. Responsive Behavior

Floating mode automatically respects viewport size:

```tsx
// Desktop (≥1024px): Floating mode enabled (if collapsed)
// Mobile/Tablet (<1024px): Floating mode disabled, normal responsive behavior

// You can optionally force a specific behavior:
<AppLayout.Sidebar
  collapsed={collapsed}
  enableFloatingMode={useMediaQuery('(min-width: 1024px)')} // Custom breakpoint
>
  {/* ... */}
</AppLayout.Sidebar>
```

---

## Styling & Customization

### 7. Custom Styles

Override CSS variables for fine-tuning:

```css
/* In your global CSS or theme file */
:root {
  /* Change floating shadow */
  --ui-shadow-lg: 0 20px 50px rgba(0, 0, 0, 0.25); /* More dramatic shadow */
  
  /* Change floating z-index (if conflicts with other UI) */
  --ui-sidebar-floating-z: 60; /* Default: 50 */
  
  /* Change transition duration */
  --ui-sidebar-floating-transition-duration: 250ms; /* Default: 200ms */
}

/* Respect reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  :root {
    --ui-sidebar-floating-transition-duration: 50ms;
  }
}
```

### 8. Custom Floating Styles

Add additional styles when floating:

```css
/* Target the floating state */
.ui-sidebar--floating {
  /* Already has position: fixed, z-index, shadow, transition */
  /* Add your custom styles: */
  border-right: 2px solid var(--ui-color-primary);
  backdrop-filter: blur(10px);
}
```

---

## Accessibility

### 9. Keyboard Users

Floating mode does NOT activate via keyboard. This is intentional:

- **Keyboard users** use the toggle button (Tab → Enter/Space) to expand/collapse
- **Screen reader users** hear "collapsed" or "expanded" state (no floating announced)
- **Mouse users** get the floating hover enhancement

**Why?**  
Floating state is a temporary visual enhancement. The core functionality (expand/collapse) is fully accessible via the toggle button. This follows WCAG 2.1 AA guidelines and industry patterns (Notion.so, VS Code, etc.).

If you need to disable floating for accessibility audits:

```tsx
<AppLayout.Sidebar enableFloatingMode={false}>
  {/* Pure keyboard-driven behavior */}
</AppLayout.Sidebar>
```

---

## Testing

### 10. Unit Tests

Test floating behavior with React Testing Library:

```tsx
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { AppLayout } from '@tatians/ui';

test('Sidebar expands on hover when collapsed', async () => {
  const user = userEvent.setup({ delay: null });
  
  render(
    <AppLayout>
      <AppLayout.Sidebar collapsed={true} hoverOpenDelay={100}>
        <nav>Sidebar Content</nav>
      </AppLayout.Sidebar>
    </AppLayout>
  );

  const sidebar = screen.getByRole('complementary'); // Sidebar has role="complementary"

  // Initially collapsed
  expect(sidebar).toHaveClass('ui-sidebar--collapsed');
  expect(sidebar).not.toHaveClass('ui-sidebar--floating');

  // Hover over sidebar
  await user.hover(sidebar);

  // Wait for hoverOpenDelay (100ms)
  await waitFor(() => {
    expect(sidebar).toHaveClass('ui-sidebar--floating');
  }, { timeout: 200 });

  // Move mouse away
  await user.unhover(sidebar);

  // Wait for hoverCloseDelay (default 300ms)
  await waitFor(() => {
    expect(sidebar).not.toHaveClass('ui-sidebar--floating');
  }, { timeout: 500 });
});
```

### 11. E2E Tests

Test visual behavior with Playwright:

```typescript
import { test, expect } from '@playwright/test';

test('Sidebar floating mode visual behavior', async ({ page }) => {
  await page.goto('/');
  
  // Click toggle to collapse sidebar
  await page.getByRole('button', { name: /toggle sidebar/i }).click();
  
  const sidebar = page.locator('.ui-sidebar');
  
  // Verify collapsed width (64px)
  await expect(sidebar).toHaveCSS('width', '64px');
  
  // Hover over sidebar
  await sidebar.hover();
  
  // Wait for floating state (150ms default delay)
  await page.waitForTimeout(200);
  
  // Verify expanded width and shadow
  await expect(sidebar).toHaveCSS('width', '240px');
  await expect(sidebar).toHaveCSS('box-shadow', /0.*10px.*30px/); // Matches --ui-shadow-lg
  
  // Move mouse away
  await page.mouse.move(500, 500);
  
  // Wait for collapse (300ms default delay)
  await page.waitForTimeout(400);
  
  // Verify collapsed again
  await expect(sidebar).toHaveCSS('width', '64px');
});
```

---

## Troubleshooting

### Common Issues

**Issue**: Floating mode not activating on hover  
**Solutions**:
- ✅ Verify `collapsed={true}`
- ✅ Verify desktop viewport (≥1024px) - resize browser window
- ✅ Verify `enableFloatingMode={true}` (default)
- ✅ Check if custom CSS is overriding pointer events
- ✅ Check React DevTools: is `isDesktop` true in Sidebar component?

**Issue**: Flickering when moving mouse near sidebar edge  
**Solutions**:
- ✅ Increase `hoverCloseDelay` (e.g., 400ms or 500ms)
- ✅ Ensure `hoverCloseDelay > hoverOpenDelay`
- ✅ Check for conflicting CSS animations

**Issue**: Sidebar overlap with content  
**Solutions**:
- ✅ Expected behavior: Floating sidebar uses `position: fixed` and overlays content
- ✅ If you want content to reflow, implement custom logic using `sidebarFloating` from context (see Advanced Usage #4)

**Issue**: Memory leak warnings in tests  
**Solutions**:
- ✅ Ensure React Testing Library `cleanup()` is called after each test
- ✅ Use `waitFor()` for async assertions instead of fixed `setTimeout()`
- ✅ Upgrade to React 18+ (better async handling)

**Issue**: Hydration mismatch in Next.js SSR  
**Solutions**:
- ✅ Should not occur - the component is SSR-safe with `isDesktop` initializing to `false`
- ✅ If you see hydration errors, verify you're using `"use client"` directive in your layout file (if App Router)

---

## Next Steps

- **Storybook**: View interactive examples at `/docs/components/sidebar#floating-mode`
- **API Reference**: Full TypeScript API docs in [contracts/SidebarProps.ts](./contracts/SidebarProps.ts)
- **Design Tokens**: See [research.md](./research.md#7-css-token-decisions) for CSS variable customization
- **State Machine**: Understand behavior in [data-model.md](./data-model.md#2-state-machine)

---

## Migration from 007-layout-system

If you already have a Sidebar from `007-layout-system`:

✅ **No breaking changes**  
✅ **No code changes required**  
✅ Floating mode is automatically enabled (can be disabled with `enableFloatingMode={false}`)

```diff
  <AppLayout.Sidebar collapsed={collapsed}>
+   {/* Floating mode now works automatically! */}
    <nav>...</nav>
  </AppLayout.Sidebar>
```

---

## Quick Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `collapsed` | boolean | false | Sidebar collapsed state (64px vs 240px) |
| `enableFloatingMode` | boolean | true | Enable hover expansion on desktop |
| `hoverOpenDelay` | number | 150 | Delay (ms) before expanding on hover |
| `hoverCloseDelay` | number | 300 | Delay (ms) before collapsing after mouse leaves |

| Context Value | Type | Description |
|---------------|------|-------------|
| `sidebarFloating` | boolean | Whether sidebar is currently in floating hover state |
| `floatingModeEnabled` | boolean | Whether floating mode is globally enabled |
| `siderCollapsed` | boolean | Persistent collapsed state (from 007) |

---

**Estimated implementation time**: 5-15 minutes  
**Compatibility**: React 18+, Next.js 13+ (App Router + Pages Router), Modern browsers (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+)
