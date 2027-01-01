import type { Meta, StoryObj } from "@storybook/react";
import { useRef } from "react";
import { Topbar } from "./Topbar";
import { AppLayout } from "../AppLayout/AppLayout";
import { Sidebar } from "../Sidebar/Sidebar";
import { Content } from "../Content/Content";
import { Footer } from "../Footer/Footer";

const meta = {
  title: "Layout/Topbar",
  component: Topbar,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Sticky header bar with a toggle for the sidebar when the layout has one. Supports custom height, flexible content, and transparent-to-solid scroll-driven mode.",
      },
    },
  },
  tags: ["autodocs"],
  args: {
    children: "Topbar",
  },
  argTypes: {
    sticky: {
      control: "boolean",
      description: "Whether the topbar sticks to the top on scroll.",
      table: { defaultValue: { summary: "false" } },
    },
    height: {
      control: "text",
      description: "Custom height (CSS value). Overrides default 64px.",
    },
    background: {
      control: "radio",
      options: ["default", "gradient"],
      description: "Topbar background variant. Suppressed when transparentToSolid is active.",
      table: { defaultValue: { summary: "default" } },
    },
    transparentToSolid: {
      control: "boolean",
      description: "Enable transparent-to-solid surface transition on scroll. Suppresses gradient background.",
      table: { defaultValue: { summary: "false" } },
    },
    scrollThreshold: {
      control: { type: "number", min: 0, max: 256 },
      description: "Scroll distance in pixels before topbar becomes solid. Clamped to [0, 256].",
      table: { defaultValue: { summary: "16" } },
    },
    scrollHysteresis: {
      control: { type: "number", min: 0, max: 64 },
      description: "Anti-flicker buffer in pixels near threshold when returning to transparent.",
      table: { defaultValue: { summary: "4" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof Topbar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic Variants (T061)
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Default Topbar</h1>
            <button style={{ padding: "0.5rem 1rem" }}>Action</button>
          </div>
        </Topbar>
        <Content padding="lg">
          <h2>Default Topbar</h2>
          <p>Basic topbar without sticky behavior.</p>
          <p>Inside AppLayout only the content scrolls, so the topbar stays in view.</p>
          <div style={{ height: "200vh", background: "linear-gradient(to bottom, transparent, rgba(0,100,255,0.05))" }}>
            <p>Keep scrolling...</p>
          </div>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const Sticky: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        <Topbar sticky>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Sticky Topbar</h1>
            <button style={{ padding: "0.5rem 1rem" }}>Action</button>
          </div>
        </Topbar>
        <Content padding="lg">
          <h2>Sticky Topbar</h2>
          <p>This topbar uses <code>sticky</code> prop to stay at the top while scrolling.</p>
          <p><strong>Scroll down to see the sticky behavior!</strong></p>
          
          {Array.from({ length: 15 }, (_, i) => (
            <div
              key={i}
              style={{
                marginTop: "2rem",
                padding: "1.5rem",
                background: "rgba(0, 100, 255, 0.05)",
                borderRadius: "8px",
              }}
            >
              <h3>Content Section {i + 1}</h3>
              <p>Notice how the topbar remains fixed at the top as you scroll through this content.</p>
            </div>
          ))}
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const CustomHeight: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar height="96px">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%" }}>
            <div>
              <h1 style={{ margin: 0, fontSize: "1.5rem" }}>Tall Topbar</h1>
              <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
                With custom 96px height
              </p>
            </div>
            <button style={{ padding: "0.75rem 1.5rem" }}>Action</button>
          </div>
        </Topbar>
        <Content padding="lg">
          <h2>Custom Height Topbar</h2>
          <p>This topbar uses <code>height="96px"</code> for a taller header.</p>
          <p>The additional height allows for multi-line content or larger branding.</p>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// With Sidebar (T089)
// ---------------------------------------------------------------------------

export const WithSidebar: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar sticky>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>With Sidebar</h1>
          <button style={{ padding: "0.5rem 1rem" }}>Button</button>
        </div>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3>Navigation</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#home">Home</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#about">About</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Topbar with Sidebar</h2>
            <p>When used with a sidebar, the topbar spans the full width, above the sidebar and the content.</p>
            <p>It shows a toggle that opens and closes the sidebar at every viewport size.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

export const GradientBackground: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar background="gradient">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Gradient Topbar</h1>
            <button style={{ padding: "0.5rem 1rem" }}>Action</button>
          </div>
        </Topbar>
        <Content padding="lg">
          <h2>Gradient Background</h2>
          <p>This topbar uses <code>background="gradient"</code> to blend secondary to primary.</p>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const HamburgerMenuDemo: Story = {
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
  render: () => (
    <AppLayout hasSider>
      <Topbar sticky>
        <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Mobile Layout</h1>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3>Mobile Navigation</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {["Home", "Products", "About", "Services", "Team", "Blog", "Contact"].map((item) => (
                <li key={item} style={{ marginBottom: "0.5rem" }}>
                  <a href={`#${item.toLowerCase()}`} style={{ display: "block", padding: "0.5rem" }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="md">
            <h2>Hamburger Menu</h2>
            <p>On mobile viewports, the sidebar is a drawer that the button of the topbar opens.</p>
            <p><strong>Try these:</strong></p>
            <ul>
              <li>Click the hamburger (☰) button to open the drawer</li>
              <li>Click the backdrop to close</li>
              <li>Press ESC to close</li>
            </ul>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Content Examples (T089)
// ---------------------------------------------------------------------------

export const WithSearch: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar sticky>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", width: "100%" }}>
          <h1 style={{ margin: 0, fontSize: "1.25rem", flexShrink: 0 }}>My App</h1>
          <input
            type="search"
            placeholder="Search..."
            style={{
              flex: 1,
              maxWidth: "400px",
              padding: "0.5rem 1rem",
              border: "1px solid var(--ui-border-default)",
              borderRadius: "4px",
              background: "var(--ui-bg-surface)",
            }}
          />
          <button style={{ padding: "0.5rem 1rem", flexShrink: 0 }}>Login</button>
        </div>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <div style={{ padding: "1rem" }}>
            <h3>Navigation</h3>
          </div>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Topbar with Search</h2>
            <p>The topbar can contain any React components, including search inputs.</p>
            <p>Use flexbox layout to arrange elements horizontally.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

export const WithBreadcrumbs: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar height="80px">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", width: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <h1 style={{ margin: 0, fontSize: "1.25rem" }}>My Application</h1>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                <button style={{ padding: "0.5rem 1rem" }}>Save</button>
                <button style={{ padding: "0.5rem 1rem" }}>Publish</button>
              </div>
            </div>
            <nav style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
              <a href="#home" style={{ color: "inherit" }}>Home</a>
              <span style={{ margin: "0 0.5rem" }}>/</span>
              <a href="#projects" style={{ color: "inherit" }}>Projects</a>
              <span style={{ margin: "0 0.5rem" }}>/</span>
              <span style={{ color: "var(--ui-fg-default)" }}>Current Project</span>
            </nav>
          </div>
        </Topbar>
        <Content padding="lg">
          <h2>Topbar with Breadcrumbs</h2>
          <p>A taller topbar (80px) accommodates multiple rows of content.</p>
          <p>This example shows a title row and a breadcrumb navigation row.</p>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const WithTabs: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar height="100px">
          <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flex: 1 }}>
              <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Dashboard</h1>
              <button style={{ padding: "0.5rem 1rem" }}>Settings</button>
            </div>
            <nav style={{ display: "flex", gap: "0.5rem", borderTop: "1px solid var(--ui-border-default)", paddingTop: "0.5rem" }}>
              {["Overview", "Analytics", "Reports", "Settings"].map((tab, index) => (
                <a
                  key={tab}
                  href={`#${tab.toLowerCase()}`}
                  style={{
                    padding: "0.5rem 1rem",
                    textDecoration: "none",
                    color: "inherit",
                    borderRadius: "4px",
                    background: index === 0 ? "rgba(0, 100, 255, 0.1)" : "transparent",
                    fontWeight: index === 0 ? "600" : "400",
                  }}
                >
                  {tab}
                </a>
              ))}
            </nav>
          </div>
        </Topbar>
        <Content padding="lg">
          <h2>Topbar with Navigation Tabs</h2>
          <p>This 100px tall topbar includes a tab navigation system.</p>
          <p>Perfect for application shells with multiple sections.</p>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Feature 027: Transparent-to-Solid Scroll Behavior (T020, T036)
// ---------------------------------------------------------------------------

function TransparentTopbarLayout() {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  return (
    <AppLayout>
      <Topbar sticky transparentToSolid scrollThreshold={64} scrollContainerRef={scrollAreaRef}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>My Application</h1>
          <nav style={{ display: "flex", gap: "1rem" }}>
            <a href="#home" style={{ color: "inherit", textDecoration: "none" }}>Home</a>
            <a href="#about" style={{ color: "inherit", textDecoration: "none" }}>About</a>
            <a href="#contact" style={{ color: "inherit", textDecoration: "none" }}>Contact</a>
          </nav>
        </div>
      </Topbar>
      <div ref={scrollAreaRef} style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
        <div
          style={{
            minHeight: "40vh",
            background: "linear-gradient(135deg, var(--ui-action-primary) 0%, var(--ui-action-secondary) 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            fontSize: "2rem",
            fontWeight: "bold",
          }}
        >
          Hero Section — Scroll down!
        </div>
        <Content padding="lg">
          <h2>Page Content</h2>
          <p>
            Scroll up and down to observe the topbar transitioning between transparent and solid states.
            The transition uses CSS properties only — no height change occurs, ensuring zero layout shift.
          </p>
          <p>
            <strong>Props used:</strong>{" "}
            <code>{"sticky transparentToSolid scrollThreshold={64} scrollContainerRef={scrollAreaRef}"}</code>
          </p>
          {Array.from({ length: 10 }, (_, i) => (
            <div
              key={i}
              style={{
                marginTop: "2rem",
                padding: "1.5rem",
                background: "var(--ui-bg-surface)",
                borderRadius: "8px",
                border: "1px solid var(--ui-border-default)",
              }}
            >
              <h3>Section {i + 1}</h3>
              <p>Notice how the topbar stays visible and its background adapts as you scroll.</p>
            </div>
          ))}
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  );
}

export const StickyTransparentToSolid: Story = {
  name: "Sticky: Transparent → Solid (Scroll)",
  parameters: {
    docs: {
      description: {
        story: "Topbar starts transparent and transitions to solid when scrolled past the threshold (default 16px). Scroll down to see the effect. Uses the `sticky`, `transparentToSolid` and `scrollContainerRef` props: the last one is the element that scrolls.",
      },
    },
  },
  render: () => <TransparentTopbarLayout />,
};

function TransparentTopbarWithSidebarLayout() {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  return (
    <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen>
      <Topbar sticky transparentToSolid scrollThreshold={32} scrollContainerRef={scrollAreaRef}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Dashboard</h1>
          <button style={{ padding: "0.5rem 1rem" }}>Profile</button>
        </div>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3 style={{ fontSize: "0.875rem", textTransform: "uppercase", color: "var(--ui-fg-muted)", marginBottom: "1rem" }}>Navigation</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {["Dashboard", "Analytics", "Projects", "Settings"].map((item) => (
                <li key={item} style={{ marginBottom: "0.5rem" }}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    style={{
                      display: "block",
                      padding: "0.5rem 0.75rem",
                      borderRadius: "6px",
                      color: "inherit",
                      textDecoration: "none",
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Sidebar>
        <div ref={scrollAreaRef} style={{ flex: 1, minHeight: 0, overflowY: "auto" }}>
          <Content padding="lg">
            <h2>Content Area</h2>
            <p>Scroll to see the topbar transition. The sidebar remains visible alongside the sticky topbar.</p>
            {Array.from({ length: 12 }, (_, i) => (
              <div
                key={i}
                style={{
                  marginTop: "1.5rem",
                  padding: "1.25rem",
                  background: "var(--ui-bg-surface)",
                  border: "1px solid var(--ui-border-default)",
                  borderRadius: "8px",
                }}
              >
                <h3>Card {i + 1}</h3>
                <p>Content section with scrollable body to demonstrate sticky behavior.</p>
              </div>
            ))}
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  );
}

export const StickyTransparentToSolidWithSidebar: Story = {
  name: "Sticky: Transparent → Solid + Sidebar",
  parameters: {
    docs: {
      description: {
        story: "Combines transparent-to-solid topbar with a sidebar in push mode. Both topbar and sidebar remain accessible during scroll. Scroll the content to observe the topbar transition.",
      },
    },
  },
  render: () => <TransparentTopbarWithSidebarLayout />,
};

// ---------------------------------------------------------------------------
// Responsive Examples
// ---------------------------------------------------------------------------

export const ResponsiveBehavior: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar sticky>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: "1rem" }}>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Responsive</h1>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              style={{
                padding: "0.5rem 1rem",
                display: window.innerWidth < 768 ? "none" : "inline-block",
              }}
            >
              Desktop Button
            </button>
            <button style={{ padding: "0.5rem 1rem" }}>Always Visible</button>
          </div>
        </div>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <div style={{ padding: "1rem" }}>
            <h3>Nav Items</h3>
          </div>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Responsive Topbar</h2>
            <p>Try resizing your browser window to see how the topbar adapts:</p>
            <ul>
              <li><strong>Mobile (&lt;768px)</strong>: The sidebar becomes a drawer</li>
              <li><strong>Tablet/Desktop (≥768px)</strong>: The sidebar sits next to the content</li>
            </ul>
            <p>Use CSS media queries or the <code>useBreakpoint</code> hook to customize content visibility.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Theme Integration
// ---------------------------------------------------------------------------

export const ThemedTopbar: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar sticky>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
            <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Theme-Aware Topbar</h1>
            <span style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
              Uses theme tokens automatically
            </span>
          </div>
        </Topbar>
        <Content padding="lg">
          <h2>Theme Integration</h2>
          <p>The topbar automatically adapts to theme changes using CSS custom properties:</p>
          <ul>
            <li><code>--ui-bg-surface</code> for background</li>
            <li><code>--ui-fg-default</code> for text</li>
            <li><code>--ui-border-default</code> for bottom border</li>
          </ul>
          <p>Switch between light and dark themes in Storybook to see the automatic adaptation.</p>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Sidebar Toggle (layout-sidebar-topbar-refactor)
// ---------------------------------------------------------------------------

export const SidebarToggle: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Unified sidebar toggle in the Topbar. The button shows MenuBarIcon when the sidebar is closed and CloseIcon when open. Available in all breakpoints.",
      },
    },
  },
  render: () => (
    <AppLayout hasSider sidebarMode="push" sidebarDefaultOpen={false}>
      <Topbar sticky>
        <span style={{ fontWeight: 600 }}>My App — toggle the sidebar with the button on the left</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3 style={{ marginBottom: "1rem" }}>Navigation</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}><a href="#home">Home</a></li>
              <li style={{ marginBottom: "0.5rem" }}><a href="#about">About</a></li>
            </ul>
          </nav>
        </Sidebar>
        <Content padding="lg">
          <p>The sidebar starts closed.</p>
        </Content>
      </div>
    </AppLayout>
  ),
};
