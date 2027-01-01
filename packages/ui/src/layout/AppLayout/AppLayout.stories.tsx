import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { AppLayout } from "./AppLayout";
import { Sidebar } from "../Sidebar/Sidebar";
import { Topbar } from "../Topbar/Topbar";
import { Content } from "../Content/Content";
import { Footer } from "../Footer/Footer";
import { useLayoutContext } from "./useLayoutContext";
import type { SidebarMode } from "./types";

const meta = {
  title: "Layout/AppLayout",
  component: AppLayout,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
Root layout container that manages layout state and provides context for child components.
Supports responsive breakpoints, collapsible sidebar, and theme integration.

## Sidebar Modes

Configure the sidebar behaviour via the \`sidebarMode\` prop:

| Mode | Behaviour |
|------|-----------|
| \`"push"\` | Sidebar pushes the main content when open (no overlay). Transforms to \`overlay\` on mobile. |
| \`"overlay"\` | Sidebar overlays content with a backdrop. Closes on **Escape** or backdrop click. |
| \`"icon"\` | Compact sidebar (icons only) that expands on hover/focus. Transforms to \`overlay\` on mobile. |
| \`"none"\` | No sidebar rendered; main content uses full width. |

## Migration from \`sidebarFloating\` / \`sidebarFloatingPinned\` (v1 → v2)

\`\`\`tsx
// v1 — old API (removed in v2.0.0)
<AppLayout sidebarFloating={false}>…</AppLayout>
<AppLayout sidebarFloating={true} sidebarFloatingPinned={true}>…</AppLayout>

// v2 — new API
<AppLayout sidebarMode="push">…</AppLayout>
<AppLayout sidebarMode="overlay" sidebarDefaultOpen={true}>…</AppLayout>
\`\`\`
        `,
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    hasSider: {
      control: "boolean",
      description: "Whether the layout includes a sidebar. Enables hamburger menu on mobile.",
      table: { defaultValue: { summary: "false" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof AppLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic Examples
// ---------------------------------------------------------------------------

export const BasicLayout: Story = {
  args: {
    children: <div />,
    hasSider: false,
  },
  render: (args) => (
    <AppLayout {...args}>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Basic Layout</h1>
        </Topbar>
        <Content padding="lg">
          <h2>Simple Layout Without Sidebar</h2>
          <p>This layout only includes a topbar, content area, and footer.</p>
        </Content>
        <Footer>
          <span>© 2026 Example App</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const WithSidebar: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  render: (args) => (
    <AppLayout {...args}>
      <Sidebar collapsible>
        <nav>
          <h3 style={{ marginBottom: "1rem" }}>Navigation</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom: "0.5rem" }}>
              <a href="#home" style={{ color: "inherit", textDecoration: "none" }}>Home</a>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <a href="#about" style={{ color: "inherit", textDecoration: "none" }}>About</a>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <a href="#services" style={{ color: "inherit", textDecoration: "none" }}>Services</a>
            </li>
            <li style={{ marginBottom: "0.5rem" }}>
              <a href="#contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</a>
            </li>
          </ul>
        </nav>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar sticky>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Layout with Sidebar</h1>
        </Topbar>
        <Content padding="lg">
          <h2>Complete Layout Structure</h2>
          <p>This layout includes all components: sidebar, topbar, content, and footer.</p>
          <p><strong>Try these features:</strong></p>
          <ul>
            <li>Click the arrow button at the bottom of the sidebar to collapse/expand</li>
            <li>Resize your browser window below 768px to see the mobile drawer</li>
            <li>On mobile, click the hamburger menu to toggle the drawer</li>
            <li>Scroll down to see the sticky topbar behavior</li>
          </ul>
          <div style={{ height: "150vh", marginTop: "2rem" }}>
            <p>Scroll down to test sticky header...</p>
          </div>
        </Content>
        <Footer>
          <span>© 2026 Example App</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Sidebar Modes (push, overlay, icon, none)
// ---------------------------------------------------------------------------

function SidebarNav() {
  return (
    <nav>
      <h3 style={{ marginBottom: "1rem" }}>Navigation</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ marginBottom: "0.5rem" }}>
          <a href="#home" style={{ color: "inherit", textDecoration: "none" }}>Home</a>
        </li>
        <li style={{ marginBottom: "0.5rem" }}>
          <a href="#about" style={{ color: "inherit", textDecoration: "none" }}>About</a>
        </li>
        <li style={{ marginBottom: "0.5rem" }}>
          <a href="#contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</a>
        </li>
      </ul>
    </nav>
  );
}

function ModeLayout({ mode }: { mode: SidebarMode }) {
  const hasSidebar = mode !== "none";

  return (
    <AppLayout hasSider={hasSidebar} sidebarMode={mode}>
      <Topbar>
        <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Sidebar mode: {mode}</h1>
      </Topbar>

      <div className="ui-app-layout__body">
        {hasSidebar && (
          <Sidebar>
            <div style={{ padding: "1rem" }}>
              <h3 style={{ marginBottom: "0.5rem" }}>Mode: {mode}</h3>
              <p style={{ marginTop: 0, color: "var(--ui-fg-muted)" }}>
                {mode === "push" && "Sidebar empuja el contenido cuando está abierto."}
                {mode === "overlay" && "Sidebar overlay con backdrop y cierre por fuera."}
                {mode === "icon" && "Sidebar compacto (íconos), expande al hover/focus."}
              </p>
              <SidebarNav />
            </div>
          </Sidebar>
        )}

        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>{mode === "none" ? "No sidebar" : `Modo ${mode}`}</h2>
            <p style={{ maxWidth: "60ch" }}>
              {mode === "none"
                ? "El contenido usa todo el ancho; no se renderiza sidebar."
                : "Interactúa con la sidebar: abre/cierra, hover/focus en icon, o revisa el comportamiento overlay."}
            </p>
          </Content>
          <Footer>
            <span>© 2026 Example App</span>
          </Footer>
        </div>
      </div>
    </AppLayout>
  );
}

export const PushMode: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  render: () => <ModeLayout mode="push" />,
};

export const OverlayMode: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  render: () => <ModeLayout mode="overlay" />,
};

export const IconMode: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  render: () => <ModeLayout mode="icon" />,
};

export const NoneMode: Story = {
  args: {
    children: <div />,
    hasSider: false,
  },
  render: () => <ModeLayout mode="none" />,
};

// ---------------------------------------------------------------------------
// Theme Examples (T027)
// ---------------------------------------------------------------------------

export const LightTheme: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  parameters: {
    backgrounds: { default: "light" },
  },
  render: (args) => (
    <AppLayout {...args}>
      <Sidebar>
        <div style={{ padding: "1rem" }}>
          <h3>Light Theme</h3>
          <p>This layout uses light theme colors from CSS tokens.</p>
        </div>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar>
          <span>Light Theme Example</span>
        </Topbar>
        <Content padding="lg">
          <h2>Light Theme</h2>
          <p>The layout automatically adapts to theme changes using CSS custom properties.</p>
          <p>Background colors, text colors, and borders all respond to theme tokens.</p>
        </Content>
        <Footer>
          <span>Light Theme Footer</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const DarkTheme: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  parameters: {
    backgrounds: { default: "dark" },
  },
  render: (args) => (
    <AppLayout {...args}>
      <Sidebar>
        <div style={{ padding: "1rem" }}>
          <h3>Dark Theme</h3>
          <p>This layout uses dark theme colors from CSS tokens.</p>
        </div>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar>
          <span>Dark Theme Example</span>
        </Topbar>
        <Content padding="lg">
          <h2>Dark Theme</h2>
          <p>The layout automatically adapts to theme changes using CSS custom properties.</p>
          <p>All components respect the theme tokens for consistent appearance.</p>
        </Content>
        <Footer>
          <span>Dark Theme Footer</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Context Usage Example (T035)
// ---------------------------------------------------------------------------

function BreakpointIndicator() {
  const { breakpoint } = useLayoutContext();
  
  return (
    <div
      style={{
        padding: "1rem",
        background: "rgba(0, 100, 200, 0.1)",
        borderRadius: "8px",
        marginTop: "1rem",
      }}
    >
      <h4>Current Breakpoint</h4>
      <p style={{ fontSize: "1.5rem", fontWeight: "bold", margin: "0.5rem 0" }}>
        {breakpoint}
      </p>
      <p style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
        {breakpoint === "mobile" && "< 768px"}
        {breakpoint === "tablet" && "768px - 1024px"}
        {breakpoint === "desktop" && "≥ 1024px"}
      </p>
      <p style={{ fontSize: "0.875rem", marginTop: "1rem" }}>
        Try resizing your browser window to see the breakpoint change.
      </p>
    </div>
  );
}

function CollapsedStateIndicator() {
  const { siderCollapsed, setSiderCollapsed } = useLayoutContext();
  
  const toggleSidebar = () => {
    setSiderCollapsed(!siderCollapsed);
  };
  
  return (
    <div
      style={{
        padding: "1rem",
        background: "rgba(100, 200, 0, 0.1)",
        borderRadius: "8px",
        marginTop: "1rem",
      }}
    >
      <h4>Sidebar State</h4>
      <p style={{ fontSize: "1.5rem", fontWeight: "bold", margin: "0.5rem 0" }}>
        {siderCollapsed ? "Collapsed" : "Expanded"}
      </p>
      <button
        onClick={toggleSidebar}
        style={{
          marginTop: "1rem",
          padding: "0.5rem 1rem",
          cursor: "pointer",
        }}
      >
        Toggle Sidebar
      </button>
    </div>
  );
}

export const ContextUsage: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  render: (args) => (
    <AppLayout {...args}>
      <Sidebar collapsible>
        <div style={{ padding: "1rem" }}>
          <h3>Navigation</h3>
          <p>Sidebar content</p>
        </div>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar>
          <span>Context API Demo</span>
        </Topbar>
        <Content padding="lg">
          <h2>Layout Context Usage</h2>
          <p>
            Custom components can consume the layout context using the{" "}
            <code>useLayoutContext</code> hook to access layout state.
          </p>
          <BreakpointIndicator />
          <CollapsedStateIndicator />
        </Content>
        <Footer>
          <span>Context Example</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Nested Layouts (T072)
// ---------------------------------------------------------------------------

export const NestedLayout: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  render: (args) => (
    <AppLayout {...args} testId="outer-layout">
      <Sidebar>
        <div style={{ padding: "1rem" }}>
          <h3>Outer Navigation</h3>
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li>Dashboard</li>
            <li>Settings</li>
            <li>Profile</li>
          </ul>
        </div>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar>
          <span>Outer Layout Header</span>
        </Topbar>
        <Content padding="lg">
          <h2>Nested Layout Pattern</h2>
          <p>
            You can nest AppLayout components for complex multi-level UIs.
            Each nested layout maintains its own context and state.
          </p>
          
          <div style={{ marginTop: "2rem", border: "2px dashed rgba(0,0,0,0.2)", borderRadius: "8px" }}>
            <AppLayout hasSider testId="inner-layout">
              <Sidebar>
                <div style={{ padding: "1rem", fontSize: "0.875rem" }}>
                  <h4>Inner Nav</h4>
                  <ul style={{ listStyle: "none", padding: 0 }}>
                    <li>Sub Item 1</li>
                    <li>Sub Item 2</li>
                  </ul>
                </div>
              </Sidebar>
              <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <Topbar>
                  <span style={{ fontSize: "0.875rem" }}>Inner Header</span>
                </Topbar>
                <Content padding="md">
                  <h3>Nested Content</h3>
                  <p style={{ fontSize: "0.875rem" }}>
                    This is a nested layout with its own sidebar and topbar.
                    Each layout has isolated context and state.
                  </p>
                </Content>
                <Footer>
                  <span style={{ fontSize: "0.75rem" }}>Inner Footer</span>
                </Footer>
              </div>
            </AppLayout>
          </div>
        </Content>
        <Footer>
          <span>Outer Layout Footer</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Controlled Sidebar
// ---------------------------------------------------------------------------

export const ControlledSidebar: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    
    return (
      <div>
        <div style={{ padding: "1rem", background: "rgba(0,0,0,0.05)" }}>
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{ padding: "0.5rem 1rem", cursor: "pointer" }}
          >
            {collapsed ? "Expand" : "Collapse"} Sidebar (External Control)
          </button>
          <span style={{ marginLeft: "1rem", fontSize: "0.875rem" }}>
            Current state: {collapsed ? "Collapsed" : "Expanded"}
          </span>
        </div>
        
        <AppLayout hasSider>
          <Sidebar
            collapsible
            collapsed={collapsed}
            onCollapse={setCollapsed}
          >
            <div style={{ padding: "1rem" }}>
              <h3>Controlled Sidebar</h3>
              <p>This sidebar's state is controlled externally.</p>
            </div>
          </Sidebar>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <Topbar>
              <span>Controlled Example</span>
            </Topbar>
            <Content padding="lg">
              <h2>Controlled Sidebar Pattern</h2>
              <p>
                The sidebar can be controlled externally by passing{" "}
                <code>collapsed</code> and <code>onCollapse</code> props.
              </p>
              <p>
                Use the button above to control the sidebar state from outside
                the layout component.
              </p>
            </Content>
          </div>
        </AppLayout>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Responsive Viewport Examples
// ---------------------------------------------------------------------------

export const MobileViewport: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <Sidebar collapsible>
        <div style={{ padding: "1rem" }}>
          <h3>Mobile Drawer</h3>
          <p>On mobile, the sidebar becomes a drawer that overlays the content.</p>
        </div>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar>
          <span>Mobile View</span>
        </Topbar>
        <Content padding="md">
          <h2>Mobile Layout</h2>
          <p>This story demonstrates the mobile drawer behavior.</p>
          <p>Click the hamburger menu to open the drawer.</p>
        </Content>
        <Footer>
          <span>Mobile Footer</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Migration Guide (v1 → v2)
// ---------------------------------------------------------------------------

/**
 * This story documents the migration path from the removed
 * `sidebarFloating` / `sidebarFloatingPinned` props to the new `sidebarMode` API.
 */
export const MigrationGuide: Story = {
  args: { children: <div />, hasSider: true },
  parameters: {
    docs: {
      description: {
        story: `
**Breaking Change in v2.0.0**: The props \`sidebarFloating\` and \`sidebarFloatingPinned\` have been **removed**.
Use the unified \`sidebarMode\` prop instead.

### Mapping table

| v1 props | v2 equivalent |
|---|---|
| _(no floating props)_ | \`sidebarMode="push"\` |
| \`sidebarFloating={true}\` | \`sidebarMode="overlay"\` |
| \`sidebarFloating={true} sidebarFloatingPinned={true}\` | \`sidebarMode="overlay" sidebarDefaultOpen={true}\` |
| — _(new in v2)_ | \`sidebarMode="icon"\` |
| — _(new in v2)_ | \`sidebarMode="none"\` |

### \`useLayoutContext\` changes

\`\`\`tsx
// v1
const { sidebarFloating, sidebarFloatingPinned } = useLayoutContext();

// v2
const { sidebarMode, sidebarOpen, toggleSidebar, closeSidebar, openSidebar } = useLayoutContext();
\`\`\`
        `,
      },
    },
  },
  render: () => (
    <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen>
      <Sidebar collapsible>
        <div style={{ padding: "1rem" }}>
          <h3 style={{ marginBottom: "0.5rem" }}>v2 Push Mode</h3>
          <p style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)", marginTop: 0 }}>
            Replaces: <code>sidebarFloating={"{false}"}</code>
          </p>
        </div>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Migration Guide Demo</h1>
        </Topbar>
        <Content padding="lg">
          <h2>Migration from v1 → v2</h2>
          <p>
            This layout uses <code>sidebarMode="push"</code>, the v2 equivalent of the old
            default (no floating props).
          </p>
          <p>
            See the story description above for the full mapping table and
            <code> useLayoutContext</code> changes.
          </p>
        </Content>
        <Footer>
          <span>© 2026 Example App</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const TabletViewport: Story = {
  args: {
    children: <div />,
    hasSider: true,
  },
  parameters: {
    viewport: {
      defaultViewport: "tablet",
    },
  },
  render: (args) => (
    <AppLayout {...args}>
      <Sidebar collapsible>
        <div style={{ padding: "1rem" }}>
          <h3>Tablet View</h3>
          <p>Tablet viewport maintains the sidebar but can still collapse.</p>
        </div>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar>
          <span>Tablet View</span>
        </Topbar>
        <Content padding="lg">
          <h2>Tablet Layout</h2>
          <p>The layout adapts smoothly to tablet screens.</p>
        </Content>
        <Footer>
          <span>Tablet Footer</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};
