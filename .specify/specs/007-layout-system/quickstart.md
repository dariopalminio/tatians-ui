# Quick Start Guide: Layout System

**Feature**: 007-layout-system  
**Audience**: Developers using Tatians React UI Library  
**Prerequisites**: React 18.2+, Next.js 13.4+ (optional)

## Installation

```bash
npm install @tatians/ui
# or
pnpm add @tatians/ui
# or
yarn add @tatians/ui
```

## Basic Usage

### 1. Simple Layout with Content

The most basic layout structure:

```tsx
import { AppLayout, Content } from '@tatians/ui';
import '@tatians/ui/styles.css';

function App() {
  return (
    <AppLayout>
      <Content padding={4}>
        <h1>Welcome to My App</h1>
        <p>This is the main content area.</p>
      </Content>
    </AppLayout>
  );
}
```

---

### 2. Layout with Sidebar

Add a navigation sidebar:

```tsx
import { AppLayout, Sidebar, Content } from '@tatians/ui';

function App() {
  return (
    <AppLayout hasSider>
      <Sidebar collapsible aria-label="Main navigation">
        <nav>
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/contact">Contact</a>
        </nav>
      </Sidebar>
      
      <Content padding={4}>
        <h1>Page Content</h1>
      </Content>
    </AppLayout>
  );
}
```

**Result**:
- Desktop: Fixed sidebar on left (240px), collapsible to 64px
- Mobile: Sidebar becomes hamburger menu → drawer

---

### 3. Full Application Layout

Complete structure with topbar, sidebar, content, and footer:

```tsx
import {
  AppLayout,
  Topbar,
  Sidebar,
  Content,
  Footer,
} from '@tatians/ui';

function App() {
  return (
    <AppLayout hasSider>
      <Sidebar collapsible>
        <nav>
          <h2>Navigation</h2>
          <a href="/dashboard">Dashboard</a>
          <a href="/users">Users</a>
          <a href="/settings">Settings</a>
        </nav>
      </Sidebar>
      
      <AppLayout>
        <Topbar sticky>
          <div className="logo">My App</div>
          <div className="actions">
            <button>Profile</button>
            <button>Logout</button>
          </div>
        </Topbar>
        
        <Content padding="24px">
          <h1>Dashboard</h1>
          <p>Main application content goes here...</p>
        </Content>
        
        <Footer>
          <p>© 2026 My Company. All rights reserved.</p>
        </Footer>
      </AppLayout>
    </AppLayout>
  );
}
```

**Structure**:
```
┌─────────────────────────────────────┐
│ [Sidebar] │ [Topbar (sticky)      ] │
│           ├─────────────────────────┤
│  (nav)    │ [Content (flex-grow)] │
│           │                         │
│           │                         │
│           ├─────────────────────────┤
│           │ [Footer]                │
└─────────────────────────────────────┘
```

---

## Advanced Usage

### Controlled Sidebar

Control sidebar collapse state externally:

```tsx
import { useState } from 'react';
import { AppLayout, Sidebar, Content } from '@tatians/ui';

function App() {
  const [collapsed, setCollapsed] = useState(false);
  
  return (
    <AppLayout hasSider>
      <Sidebar
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
      >
        <nav>{/* navigation items */}</nav>
      </Sidebar>
      
      <Content>
        <button onClick={() => setCollapsed(!collapsed)}>
          Toggle Sidebar
        </button>
      </Content>
    </AppLayout>
  );
}
```

---

### Accessing Layout Context

Read layout state from anywhere in the tree:

```tsx
import { useLayoutContext } from '@tatians/ui';

function CustomComponent() {
  const { siderCollapsed, breakpoint, hasSider } = useLayoutContext();
  
  return (
    <div>
      <p>Sidebar is {siderCollapsed ? 'collapsed' : 'expanded'}</p>
      <p>Current breakpoint: {breakpoint}</p>
      <p>Layout has sidebar: {hasSider ? 'Yes' : 'No'}</p>
    </div>
  );
}
```

**Note**: Must be used inside `<AppLayout>` tree, otherwise throws error.

---

### Nested Layouts

Create complex multi-level layouts:

```tsx
<AppLayout hasSider>
  {/* Outer layout: main app sidebar */}
  <Sidebar collapsible>
    <nav>{/* Main navigation */}</nav>
  </Sidebar>
  
  {/* Inner layout: content area with its own structure */}
  <AppLayout>
    <Topbar sticky>
      {/* Page-specific topbar */}
    </Topbar>
    
    <Content>
      {/* Another nested layout for dashboard */}
      <AppLayout hasSider>
        <Sidebar>
          {/* Dashboard-specific sidebar */}
        </Sidebar>
        <Content>
          {/* Dashboard content */}
        </Content>
      </AppLayout>
    </Content>
  </AppLayout>
</AppLayout>
```

Each `AppLayout` maintains its own independent context.

---

### Responsive Behavior

No configuration needed—layout automatically adapts:

| Breakpoint | Sidebar Behavior | Topbar |
|------------|------------------|--------|
| **Desktop** (≥1024px) | Fixed sidebar (240px) | No hamburger |
| **Tablet** (768-1023px) | Fixed sidebar (240px) | No hamburger |
| **Mobile** (<768px) | Hidden, opens as drawer | Hamburger button appears |

**Mobile interactions**:
- Click hamburger → Drawer slides in with backdrop
- Click backdrop or press Escape → Drawer closes
- Select navigation item → Drawer closes automatically

---

## Customization

### Override CSS Tokens

Customize dimensions without changing components:

```css
/* Your app's CSS */
:root {
  --ui-sidebar-width: 280px;           /* Wider sidebar */
  --ui-sidebar-width-collapsed: 80px;  /* Wider collapsed */
  --ui-topbar-height: 72px;            /* Taller topbar */
  --ui-footer-height: 64px;            /* Taller footer */
}
```

### Custom Sidebar Width

Use `width` prop for per-instance override:

```tsx
<Sidebar width={300} collapsedWidth={80}>
  {/* Wider sidebar: 300px expanded, 80px collapsed */}
</Sidebar>
```

### Custom Topbar Height

```tsx
<Topbar height={80} sticky>
  {/* Taller topbar: 80px instead of default 64px */}
</Topbar>
```

### Custom Footer Height

```tsx
<Footer height={72}>
  {/* Taller footer: 72px instead of default 48px */}
</Footer>
```

### Custom Styling

Add your own classes:

```tsx
<Sidebar className="my-custom-sidebar">
  <nav className="my-nav">{/* ... */}</nav>
</Sidebar>
```

```css
/* Your CSS */
.my-custom-sidebar {
  background: linear-gradient(to bottom, #667eea, #764ba2);
}

.my-nav {
  padding: 24px;
}
```

**Note**: Layout components use BEM classes (`.ui-sidebar`, `.ui-sidebar--collapsed`) that you can target for styling.

---

## Next.js Integration

### App Router (Next.js 13.4+)

Layout components work seamlessly with App Router:

```tsx
// app/layout.tsx
import { AppLayout, Sidebar, Topbar, Footer } from '@tatians/ui';
import '@tatians/ui/styles.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AppLayout hasSider>
          <Sidebar collapsible>
            <nav>{/* Navigation */}</nav>
          </Sidebar>
          
          <AppLayout>
            <Topbar sticky>
              {/* Header */}
            </Topbar>
            
            <Content>{children}</Content>
            
            <Footer>
              {/* Footer content */}
            </Footer>
          </AppLayout>
        </AppLayout>
      </body>
    </html>
  );
}
```

**Note**: All layout components include `"use client"` directive internally, so they work in Server Components without additional configuration.

---

## Accessibility

Layout components are WCAG 2.1 AA compliant out of the box:

### Keyboard Navigation
- **Tab/Shift+Tab**: Navigate through interactive elements
- **Escape**: Close mobile drawer
- **Enter/Space**: Activate navigation items

### Screen Reader Support
- Semantic HTML (`<aside>`, `<header>`, `<main>`, `<footer>`)
- ARIA landmarks (automatically applied)
- ARIA labels (customizable via props)
- State announcements (sidebar collapse/expand)

### Focus Management
- Focus trap in mobile drawer (can't Tab outside when open)
- Focus returns to trigger button when drawer closes
- Visible focus indicators

### Motion Preferences
- Respects `prefers-reduced-motion` (animations disabled for users who prefer reduced motion)

### Custom ARIA Labels

```tsx
<Sidebar aria-label="Product navigation">
  {/* Announces as "Product navigation" to screen readers */}
</Sidebar>
```

---

## Theming

Layout components integrate with the library's theme system:

```tsx
import { ThemeProvider, AppLayout, Content } from '@tatians/ui';

function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <AppLayout>
        <Content>
          {/* Content automatically adapts to light/dark theme */}
        </Content>
      </AppLayout>
    </ThemeProvider>
  );
}
```

All layout colors are CSS variables that switch with theme:
- `--ui-bg-surface` - Sidebar, Topbar, Footer backgrounds
- `--ui-fg-default` - Text color
- `--ui-border-default` - Border/divider colors
- `--ui-shadow-md` - Sidebar/drawer shadows

---

## Testing

### Unit Testing (React Testing Library)

```tsx
import { render, screen } from '@testing-library/react';
import { AppLayout, Sidebar, Content } from '@tatians/ui';

test('renders content', () => {
  render(
    <AppLayout>
      <Content testId="content">Hello World</Content>
    </AppLayout>
  );
  
  expect(screen.getByTestId('content')).toHaveTextContent('Hello World');
});
```

### E2E Testing (Playwright)

```typescript
import { test, expect } from '@playwright/test';

test('sidebar collapses on toggle', async ({ page }) => {
  await page.goto('/');
  
  const sidebar = page.getByTestId('sidebar');
  const toggle = page.getByRole('button', { name: /toggle sidebar/i });
  
  await expect(sidebar).not.toHaveClass(/collapsed/);
  await toggle.click();
  await expect(sidebar).toHaveClass(/collapsed/);
});
```

---

## Common Patterns

### Dashboard Layout

```tsx
<AppLayout hasSider>
  <Sidebar collapsible>
    <nav>
      <a href="/dashboard">📊 Dashboard</a>
      <a href="/analytics">📈 Analytics</a>
      <a href="/reports">📄 Reports</a>
    </nav>
  </Sidebar>
  
  <AppLayout>
    <Topbar sticky>
      <span>Dashboard</span>
      <div className="actions">
        <button>Notifications</button>
        <button>Profile</button>
      </div>
    </Topbar>
    
    <Content padding={4}>
      {/* Dashboard widgets */}
    </Content>
  </AppLayout>
</AppLayout>
```

### Documentation Site

```tsx
<AppLayout hasSider>
  <Sidebar width={280}>
    <nav>
      <section>
        <h3>Getting Started</h3>
        <a href="/intro">Introduction</a>
        <a href="/installation">Installation</a>
      </section>
      <section>
        <h3>Components</h3>
        <a href="/button">Button</a>
        <a href="/input">Input</a>
      </section>
    </nav>
  </Sidebar>
  
  <AppLayout>
    <Content padding={6}>
      {/* Documentation content (markdown) */}
    </Content>
    
    <Footer height={40}>
      <small>Built with Tatians UI</small>
    </Footer>
  </AppLayout>
</AppLayout>
```

### Admin Panel

```tsx
<AppLayout hasSider>
  <Sidebar collapsible>
    <div className="sidebar-header">
      <img src="/logo.png" alt="Logo" />
    </div>
    <nav>
      <a href="/admin/users">👥 Users</a>
      <a href="/admin/content">📝 Content</a>
      <a href="/admin/settings">⚙️ Settings</a>
    </nav>
    <div className="sidebar-footer">
      <button>Logout</button>
    </div>
  </Sidebar>
  
  <AppLayout>
    <Topbar sticky height={72}>
      <h1>Admin Panel</h1>
      <div>
        <span>Welcome, Admin</span>
        <img src="/avatar.png" alt="Avatar" className="avatar" />
      </div>
    </Topbar>
    
    <Content padding="32px">
      {/* Admin content */}
    </Content>
  </AppLayout>
</AppLayout>
```

---

## Troubleshooting

### Error: "useLayoutContext must be used within an AppLayout"

**Cause**: Calling `useLayoutContext()` outside `<AppLayout>` tree.

**Solution**: Wrap your component tree with `<AppLayout>`:

```tsx
// ❌ Wrong
function App() {
  const context = useLayoutContext(); // Error!
  return <div>...</div>;
}

// ✅ Correct
function App() {
  return (
    <AppLayout>
      <MyComponent /> {/* Can use useLayoutContext inside */}
    </AppLayout>
  );
}
```

---

### Sidebar not collapsing

**Cause 1**: Missing `collapsible` prop

```tsx
// ❌ Wrong
<Sidebar>...</Sidebar>

// ✅ Correct
<Sidebar collapsible>...</Sidebar>
```

**Cause 2**: Controlled mode without callback

```tsx
// ❌ Wrong (collapsed prop without onCollapse)
<Sidebar collapsed={collapsed} collapsible>...</Sidebar>

// ✅ Correct (provide both collapsed and onCollapse)
<Sidebar
  collapsed={collapsed}
  onCollapse={setCollapsed}
  collapsible
>...</Sidebar>
```

---

### Hamburger menu not showing on mobile

**Cause**: `hasSider` prop not set on `AppLayout`

```tsx
// ❌ Wrong
<AppLayout>
  <Sidebar>...</Sidebar>
</AppLayout>

// ✅ Correct
<AppLayout hasSider>
  <Sidebar>...</Sidebar>
</AppLayout>
```

---

### Topbar not sticky

**Cause**: Missing `sticky` prop

```tsx
// ❌ Wrong (topbar scrolls with content)
<Topbar>...</Topbar>

// ✅ Correct (topbar stays fixed)
<Topbar sticky>...</Topbar>
```

---

## API Reference

For detailed prop types and advanced options, see:
- Component Props: `/contracts/ComponentProps.ts`
- Context API: `/contracts/LayoutContext.ts`
- Full Documentation: Storybook (coming after implementation)

---

## Examples Repository

Full working examples available in the demo app:
- `apps/demo/src/components/LayoutDemo.tsx`

Run demo locally:
```bash
pnpm install
pnpm dev
```

Visit: `http://localhost:5173`

---

## Next Steps

1. ✅ Read this guide
2. ✅ Try basic layouts in your project
3. 📚 Explore advanced patterns
4. 🎨 Customize with CSS tokens
5. 🧪 Write tests for your layouts
6. 📖 Check out Storybook for interactive examples

---

**Need help?** Open an issue on GitHub or check the Storybook documentation.
