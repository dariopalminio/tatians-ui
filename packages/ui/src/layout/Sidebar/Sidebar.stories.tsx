import type { Meta, StoryObj } from "@storybook/react";
import { Sidebar } from "./Sidebar";
import { AppLayout } from "../AppLayout/AppLayout";
import { useLayoutContext } from "../AppLayout/useLayoutContext";
import { Topbar } from "../Topbar/Topbar";
import { Content } from "../Content/Content";
import { Footer } from "../Footer/Footer";

const meta = {
  title: "Layout/Sidebar",
  component: Sidebar,
  args: {
    children: null,
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Collapsible sidebar navigation with responsive drawer mode for mobile. Features focus trap, keyboard navigation, and smooth animations.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    width: {
      control: "text",
      description: "Custom width (CSS value). Overrides default 240px.",
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof Sidebar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic Variants (T049)
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>Default Sidebar</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3 style={{ marginBottom: "1rem" }}>Navigation</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#home" style={{ color: "inherit", textDecoration: "none" }}>🏠 Home</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#profile" style={{ color: "inherit", textDecoration: "none" }}>👤 Profile</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#settings" style={{ color: "inherit", textDecoration: "none" }}>⚙️ Settings</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#logout" style={{ color: "inherit", textDecoration: "none" }}>🚪 Logout</a>
              </li>
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Default Sidebar</h2>
            <p>In push mode, the default one, the sidebar sits next to the content.</p>
            <p>It starts open, and the toggle in the topbar closes it.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

export const Collapsible: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>Collapsible Sidebar</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3 style={{ marginBottom: "1rem" }}>Navigation</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>🏠</span>
                <a href="#home" style={{ color: "inherit", textDecoration: "none" }}>Home</a>
              </li>
              <li style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>📊</span>
                <a href="#dashboard" style={{ color: "inherit", textDecoration: "none" }}>Dashboard</a>
              </li>
              <li style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>📁</span>
                <a href="#projects" style={{ color: "inherit", textDecoration: "none" }}>Projects</a>
              </li>
              <li style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>👥</span>
                <a href="#team" style={{ color: "inherit", textDecoration: "none" }}>Team</a>
              </li>
              <li style={{ marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <span>⚙️</span>
                <a href="#settings" style={{ color: "inherit", textDecoration: "none" }}>Settings</a>
              </li>
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Collapsible Sidebar</h2>
            <p>Click the toggle in the topbar to close or open the sidebar.</p>
            <p>When closed, it takes no space and the content uses the full width.</p>
            <p>To keep a rail with only the icons, use <code>sidebarMode="icon"</code> on AppLayout.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

export const DefaultCollapsed: Story = {
  render: () => (
    <AppLayout hasSider sidebarDefaultOpen={false}>
      <Topbar>
        <span>Initially Collapsed</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <div style={{ marginBottom: "1rem", textAlign: "center" }}>
              <span style={{ fontSize: "1.5rem" }}>📱</span>
            </div>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem", textAlign: "center" }}>
                <a href="#home" style={{ color: "inherit", textDecoration: "none" }}>🏠</a>
              </li>
              <li style={{ marginBottom: "0.5rem", textAlign: "center" }}>
                <a href="#search" style={{ color: "inherit", textDecoration: "none" }}>🔍</a>
              </li>
              <li style={{ marginBottom: "0.5rem", textAlign: "center" }}>
                <a href="#favorites" style={{ color: "inherit", textDecoration: "none" }}>⭐</a>
              </li>
              <li style={{ marginBottom: "0.5rem", textAlign: "center" }}>
                <a href="#settings" style={{ color: "inherit", textDecoration: "none" }}>⚙️</a>
              </li>
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Initially Collapsed Sidebar</h2>
            <p>Uses <code>sidebarDefaultOpen={"{false}"}</code> on AppLayout to start closed.</p>
            <p>Click the toggle in the topbar to open it.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Mobile Drawer (T049, T088)
// ---------------------------------------------------------------------------

export const MobileDrawer: Story = {
  parameters: {
    viewport: {
      defaultViewport: "mobile1",
    },
  },
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>Mobile Drawer Demo</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3 style={{ marginBottom: "1rem" }}>Mobile Menu</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#home" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem" }}>🏠 Home</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#about" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem" }}>ℹ️ About</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#services" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem" }}>⚙️ Services</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#contact" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem" }}>📧 Contact</a>
              </li>
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="md">
            <h2>Mobile Drawer</h2>
            <p>On mobile viewports (&lt;768px), the sidebar becomes a drawer.</p>
            <p><strong>Features:</strong></p>
            <ul>
              <li>Click hamburger menu to open</li>
              <li>Click backdrop to close</li>
              <li>Press ESC key to close</li>
              <li>Focus trap keeps keyboard navigation inside drawer</li>
            </ul>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Controlled Mode (T088)
// ---------------------------------------------------------------------------

function SidebarControl() {
  const { sidebarOpen, toggleSidebar } = useLayoutContext();

  return (
    <p>
      <button
        onClick={toggleSidebar}
        style={{ padding: "0.5rem 1rem", cursor: "pointer", marginRight: "1rem" }}
      >
        {sidebarOpen ? "Close" : "Open"} sidebar
      </button>
      <span style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
        Current state: <strong>{sidebarOpen ? "Open" : "Closed"}</strong>
      </span>
    </p>
  );
}

export const ControlledMode: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>Controlled Sidebar Demo</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3 style={{ marginBottom: "1rem" }}>Controlled Nav</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#item1">📌 Item 1</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#item2">📌 Item 2</a>
              </li>
              <li style={{ marginBottom: "0.5rem" }}>
                <a href="#item3">📌 Item 3</a>
              </li>
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Controlled Sidebar</h2>
            <SidebarControl />
            <p>
              Any component inside AppLayout can read and change the state of the sidebar with{" "}
              <code>useLayoutContext</code>.
            </p>
            <p>This pattern is useful for:</p>
            <ul>
              <li>Closing the sidebar after an action</li>
              <li>Controlling the sidebar from multiple UI elements</li>
              <li>Persisting its state to localStorage</li>
            </ul>
          </Content>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Custom Dimensions (T088)
// ---------------------------------------------------------------------------

export const CustomWidth: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>Custom Width Sidebar</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar width="320px">
          <nav style={{ padding: "1.5rem" }}>
            <h3 style={{ marginBottom: "1rem", fontSize: "1.125rem" }}>Wide Sidebar</h3>
            <p style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)", marginBottom: "1rem" }}>
              This sidebar uses custom width values.
            </p>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.75rem" }}>
                <a href="#dashboard" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                  <span style={{ fontSize: "1.25rem" }}>📊</span>
                  <div>
                    <div style={{ fontWeight: "600" }}>Dashboard</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)" }}>Overview and analytics</div>
                  </div>
                </a>
              </li>
              <li style={{ marginBottom: "0.75rem" }}>
                <a href="#projects" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                  <span style={{ fontSize: "1.25rem" }}>📁</span>
                  <div>
                    <div style={{ fontWeight: "600" }}>Projects</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)" }}>Manage your projects</div>
                  </div>
                </a>
              </li>
              <li style={{ marginBottom: "0.75rem" }}>
                <a href="#team" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                  <span style={{ fontSize: "1.25rem" }}>👥</span>
                  <div>
                    <div style={{ fontWeight: "600" }}>Team</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)" }}>Collaboration tools</div>
                  </div>
                </a>
              </li>
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Custom Dimensions</h2>
            <p>This sidebar uses <code>width="320px"</code> (default: 240px).</p>
            <p>Custom widths allow you to create richer navigation with descriptions, badges, or nested menus.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Interaction Examples (T088)
// ---------------------------------------------------------------------------

export const KeyboardNavigation: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>Keyboard Navigation Demo</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem" }}>
            <h3 style={{ marginBottom: "1rem" }}>Keyboard Navigation</h3>
            <p style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)", marginBottom: "1rem" }}>
              Try using Tab, Enter, and arrow keys
            </p>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {["Home", "About", "Services", "Products", "Team", "Blog", "Contact"].map((item) => (
                <li key={item} style={{ marginBottom: "0.25rem" }}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    style={{
                      color: "inherit",
                      textDecoration: "none",
                      display: "block",
                      padding: "0.75rem",
                      borderRadius: "4px",
                      transition: "background 0.2s",
                    }}
                    onFocus={(e) => {
                      e.currentTarget.style.background = "rgba(0, 100, 255, 0.1)";
                    }}
                    onBlur={(e) => {
                      e.currentTarget.style.background = "transparent";
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Keyboard Accessibility</h2>
            <p>The sidebar is fully keyboard accessible:</p>
            <ul>
              <li><kbd>Tab</kbd> - Navigate between focusable elements</li>
              <li><kbd>Enter</kbd> / <kbd>Space</kbd> - Activate links and buttons</li>
              <li><kbd>Esc</kbd> - Close mobile drawer</li>
            </ul>
            <p>On mobile, focus trap ensures Tab cycling stays within the drawer.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

export const LongContentScrolling: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>Scrollable Sidebar</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <nav style={{ padding: "1rem", height: "100%", overflowY: "auto" }}>
            <h3 style={{ marginBottom: "1rem" }}>Long Navigation</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {Array.from({ length: 30 }, (_, i) => (
                <li key={i} style={{ marginBottom: "0.5rem" }}>
                  <a
                    href={`#item-${i + 1}`}
                    style={{
                      color: "inherit",
                      textDecoration: "none",
                      display: "block",
                      padding: "0.5rem",
                      borderRadius: "4px",
                    }}
                  >
                    📄 Navigation Item {i + 1}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Long Content Scrolling</h2>
            <p>When sidebar content exceeds viewport height, it scrolls independently.</p>
            <p>The sidebar has 30 navigation items - scroll to see them all.</p>
            <p>This demonstrates how the sidebar handles overflow content gracefully.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Rich Content Sidebar
// ---------------------------------------------------------------------------

export const RichContentSidebar: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>Rich Content Sidebar</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar width="280px">
          <div style={{ padding: "1rem", display: "flex", flexDirection: "column", height: "100%" }}>
            <div style={{ marginBottom: "1.5rem", paddingBottom: "1rem", borderBottom: "1px solid var(--ui-border-default)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: "bold" }}>
                  JD
                </div>
                <div>
                  <div style={{ fontWeight: "600" }}>John Doe</div>
                  <div style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)" }}>john@example.com</div>
                </div>
              </div>
            </div>
          
            <nav style={{ flex: 1 }}>
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--ui-fg-muted)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Main
                </div>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li style={{ marginBottom: "0.25rem" }}>
                    <a href="#dashboard" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px", background: "rgba(0, 100, 255, 0.1)" }}>
                      <span>📊</span>
                      <span>Dashboard</span>
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.25rem" }}>
                    <a href="#analytics" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                      <span>📈</span>
                      <span>Analytics</span>
                    </a>
                  </li>
                </ul>
              </div>
            
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--ui-fg-muted)", marginBottom: "0.5rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                  Content
                </div>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li style={{ marginBottom: "0.25rem" }}>
                    <a href="#posts" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                      <span>📝</span>
                      <span>Posts</span>
                      <span style={{ marginLeft: "auto", fontSize: "0.75rem", background: "rgba(0,0,0,0.1)", padding: "0.125rem 0.5rem", borderRadius: "12px" }}>24</span>
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.25rem" }}>
                    <a href="#media" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                      <span>🖼️</span>
                      <span>Media</span>
                    </a>
                  </li>
                </ul>
              </div>
            </nav>
          
            <div style={{ paddingTop: "1rem", borderTop: "1px solid var(--ui-border-default)" }}>
              <a href="#settings" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                <span>⚙️</span>
                <span>Settings</span>
              </a>
            </div>
          </div>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Rich Content Patterns</h2>
            <p>This sidebar demonstrates advanced content patterns:</p>
            <ul>
              <li>User profile section with avatar</li>
              <li>Grouped navigation with section headers</li>
              <li>Badge indicators for counts</li>
              <li>Active state highlighting</li>
              <li>Sticky footer section (settings)</li>
            </ul>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

/**
 * Feature 021: Baseline scenario for icon mode validation.
 */
export const IconModeBaseline: Story = {
  render: () => (
    <AppLayout hasSider sidebarMode="icon" sidebarDefaultOpen={false}>
      <Topbar>
        <span>Icon Mode Baseline</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar testId="storybook-icon-sidebar">
          <nav style={{ padding: "1rem" }}>
            <h3 style={{ marginBottom: "1rem", fontSize: "0.875rem" }}>Icon Rail</h3>
            <ul style={{ listStyle: "none", padding: 0 }}>
              <li style={{ marginBottom: "0.5rem" }}><a href="#home">🏠 Home</a></li>
              <li style={{ marginBottom: "0.5rem" }}><a href="#tokens">🎨 Design Tokens Reference Guide</a></li>
              <li style={{ marginBottom: "0.5rem" }}><a href="#docs">📚 Documentation</a></li>
            </ul>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Sidebar Icon Mode Baseline</h2>
            <p>Use this story to validate compact icon rail, hover expansion and persistent open/close controls.</p>
          </Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

