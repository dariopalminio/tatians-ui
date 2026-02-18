import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { AppLayout } from "../AppLayout/AppLayout";
import { Topbar } from "../Topbar/Topbar";
import { Content } from "../Content/Content";
import { Footer } from "../Footer/Footer";

const meta = {
  title: "Layout/Sidebar",
  component: Sidebar,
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
    collapsible: {
      control: "boolean",
      description: "Whether the sidebar can be collapsed. Shows collapse button in footer.",
      table: { defaultValue: { summary: "false" } },
    },
    collapsed: {
      control: "boolean",
      description: "Controlled collapsed state. When provided, sidebar becomes controlled.",
    },
    defaultCollapsed: {
      control: "boolean",
      description: "Initial collapsed state for uncontrolled mode.",
      table: { defaultValue: { summary: "false" } },
    },
    width: {
      control: "text",
      description: "Custom width (CSS value). Overrides default 240px.",
    },
    collapsedWidth: {
      control: "text",
      description: "Custom collapsed width (CSS value). Overrides default 64px.",
    },
    onCollapse: {
      description: "Callback when collapse state changes.",
      action: "collapsed",
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
    openType: {
      control: "select",
      options: ["push", "float"],
      description: "How the sidebar opens when clicking 'Open sidebar'. 'push' displaces content, 'float' opens as overlay.",
      table: { defaultValue: { summary: "'push'" } },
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
        <Topbar>
          <span>Default Sidebar</span>
        </Topbar>
        <Content padding="lg">
          <h2>Default Sidebar</h2>
          <p>Basic sidebar without collapse functionality.</p>
          <p>The sidebar maintains a fixed width and does not have a collapse button.</p>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const Collapsible: Story = {
  render: () => (
    <AppLayout hasSider>
      <Sidebar collapsible>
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
        <Topbar>
          <span>Collapsible Sidebar</span>
        </Topbar>
        <Content padding="lg">
          <h2>Collapsible Sidebar</h2>
          <p>Click the arrow button at the bottom of the sidebar to collapse/expand it.</p>
          <p>When collapsed, the sidebar shows only icons (64px width).</p>
          <p>When expanded, it shows full navigation with labels (240px width).</p>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const DefaultCollapsed: Story = {
  render: () => (
    <AppLayout hasSider>
      <Sidebar collapsible defaultCollapsed>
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
        <Topbar>
          <span>Initially Collapsed</span>
        </Topbar>
        <Content padding="lg">
          <h2>Initially Collapsed Sidebar</h2>
          <p>Uses <code>defaultCollapsed</code> prop to start in collapsed state.</p>
          <p>Click the arrow button to expand and see full labels.</p>
        </Content>
        <Footer>Footer</Footer>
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
      <Sidebar collapsible>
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
        <Topbar>
          <span>Mobile Drawer Demo</span>
        </Topbar>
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
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Controlled Mode (T088)
// ---------------------------------------------------------------------------

export const ControlledMode: Story = {
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    
    return (
      <div>
        <div style={{ padding: "1rem", background: "rgba(0,0,0,0.05)", borderBottom: "1px solid rgba(0,0,0,0.1)" }}>
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{ padding: "0.5rem 1rem", cursor: "pointer", marginRight: "1rem" }}
          >
            {collapsed ? "Expand" : "Collapse"} Sidebar
          </button>
          <span style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
            Current state: <strong>{collapsed ? "Collapsed" : "Expanded"}</strong>
          </span>
        </div>
        
        <AppLayout hasSider>
          <Sidebar
            collapsible
            collapsed={collapsed}
            onCollapse={setCollapsed}
          >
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
            <Topbar>
              <span>Controlled Sidebar Demo</span>
            </Topbar>
            <Content padding="lg">
              <h2>Controlled Sidebar</h2>
              <p>The sidebar state is controlled externally via <code>collapsed</code> and <code>onCollapse</code> props.</p>
              <p>Use the button above to toggle the sidebar from outside the layout.</p>
              <p>This pattern is useful for:</p>
              <ul>
                <li>Persisting sidebar state to localStorage</li>
                <li>Controlling sidebar from multiple UI elements</li>
                <li>Syncing state with external state management</li>
              </ul>
            </Content>
          </div>
        </AppLayout>
      </div>
    );
  },
};

// ---------------------------------------------------------------------------
// Custom Dimensions (T088)
// ---------------------------------------------------------------------------

export const CustomWidth: Story = {
  render: () => (
    <AppLayout hasSider>
      <Sidebar collapsible width="320px" collapsedWidth="80px">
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
        <Topbar>
          <span>Custom Width Sidebar</span>
        </Topbar>
        <Content padding="lg">
          <h2>Custom Dimensions</h2>
          <p>This sidebar uses:</p>
          <ul>
            <li><code>width="320px"</code> (default: 240px)</li>
            <li><code>collapsedWidth="80px"</code> (default: 64px)</li>
          </ul>
          <p>Custom widths allow you to create richer navigation with descriptions, badges, or nested menus.</p>
        </Content>
        <Footer>Footer</Footer>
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
      <Sidebar collapsible>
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
        <Topbar>
          <span>Keyboard Navigation Demo</span>
        </Topbar>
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
    </AppLayout>
  ),
};

export const LongContentScrolling: Story = {
  render: () => (
    <AppLayout hasSider>
      <Sidebar collapsible>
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
        <Topbar>
          <span>Scrollable Sidebar</span>
        </Topbar>
        <Content padding="lg">
          <h2>Long Content Scrolling</h2>
          <p>When sidebar content exceeds viewport height, it scrolls independently.</p>
          <p>The sidebar has 30 navigation items - scroll to see them all.</p>
          <p>This demonstrates how the sidebar handles overflow content gracefully.</p>
        </Content>
        <Footer>Footer</Footer>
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
      <Sidebar collapsible width="280px">
        <div style={{ padding: "1rem", display: "flex", flexDirection: "column", height: "100%" }}>
          <div style={{ marginBottom: "1.5rem", paddingBottom: "1rem", borderBottom: "1px solid var(--ui-border-base)" }}>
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
          
          <div style={{ paddingTop: "1rem", borderTop: "1px solid var(--ui-border-base)" }}>
            <a href="#settings" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
              <span>⚙️</span>
              <span>Settings</span>
            </a>
          </div>
        </div>
      </Sidebar>
      <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
        <Topbar>
          <span>Rich Content Sidebar</span>
        </Topbar>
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
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Floating Mode Stories (T054-T057) - Feature 008
// ---------------------------------------------------------------------------

/**
 * T054: Floating Mode - Default
 * 
 * Demonstrates the default floating mode behavior:
 * - Sidebar starts collapsed (64px width)
 * - On hover, expands to 240px after 150ms delay (hoverOpenDelay)
 * - On mouse leave, collapses after 300ms delay (hoverCloseDelay)
 * - Only active on desktop viewports (≥1024px)
 * 
 * Try hovering over the collapsed sidebar to see the floating preview.
 */
export const FloatingModeDefault: Story = {
  render: () => {
    const [collapsed, setCollapsed] = useState(true);
    
    return (
      <AppLayout hasSider>
        <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
          <Topbar>
            <span>Floating Mode - Default Delays</span>
          </Topbar>
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <Sidebar 
              collapsible 
              collapsed={collapsed}
              onCollapse={setCollapsed}
              enableFloatingMode={true}
            >
              <nav style={{ padding: "1rem" }}>
                <h3 style={{ marginBottom: "1rem", fontSize: "0.875rem" }}>Navigation</h3>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#home" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      🏠 Home
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#profile" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      👤 Profile
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#settings" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      ⚙️ Settings
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#help" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      ❓ Help
                    </a>
                  </li>
                </ul>
              </nav>
            </Sidebar>
            <Content padding="lg">
              <h2>Floating Mode - Default Configuration</h2>
              <p><strong>Usage:</strong> Hover over the collapsed sidebar (left edge) to see it expand temporarily.</p>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-surface-secondary, #f5f5f5)", borderRadius: "8px" }}>
                <h3 style={{ marginBottom: "0.5rem" }}>Default Delays:</h3>
                <ul style={{ listStyle: "disc", paddingLeft: "1.5rem", marginBottom: "1rem" }}>
                  <li><code>hoverOpenDelay</code>: 150ms (time before sidebar expands on hover)</li>
                  <li><code>hoverCloseDelay</code>: 300ms (time before sidebar collapses after mouse leaves)</li>
                </ul>
                
                <h3 style={{ marginBottom: "0.5rem" }}>Behavior:</h3>
                <ul style={{ listStyle: "disc", paddingLeft: "1.5rem" }}>
                  <li>Hover over collapsed sidebar → waits 150ms → expands to 240px</li>
                  <li>Mouse leaves sidebar → waits 300ms → collapses back to 64px</li>
                  <li>Click navigation item → collapses immediately (no delay)</li>
                  <li>Click outside floating sidebar → collapses immediately</li>
                </ul>
              </div>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-info-surface, #e3f2fd)", borderRadius: "8px", border: "1px solid var(--ui-color-info, #2196f3)" }}>
                <strong>💡 Tip:</strong> This is the recommended configuration for most applications. The delays provide a smooth user experience without being too aggressive.
              </div>
            </Content>
          </div>
        </div>
      </AppLayout>
    );
  },
};

/**
 * T055: Floating Mode - Custom Delays
 * 
 * Demonstrates custom delay configuration:
 * - hoverOpenDelay={0} - Instant expansion on hover (no delay)
 * - hoverCloseDelay={500} - Slower collapse (500ms delay)
 * 
 * Useful for applications where users need more time to interact with the sidebar.
 */
export const FloatingModeCustomDelays: Story = {
  render: () => {
    const [collapsed, setCollapsed] = useState(true);
    
    return (
      <AppLayout hasSider>
        <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
          <Topbar>
            <span>Floating Mode - Custom Delays (Fast Open, Slow Close)</span>
          </Topbar>
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <Sidebar 
              collapsible 
              collapsed={collapsed}
              onCollapse={setCollapsed}
              enableFloatingMode={true}
              hoverOpenDelay={0}
              hoverCloseDelay={500}
            >
              <nav style={{ padding: "1rem" }}>
                <h3 style={{ marginBottom: "1rem", fontSize: "0.875rem" }}>Quick Access</h3>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#dashboard" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      📊 Dashboard
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#projects" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      📁 Projects
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#team" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      👥 Team
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#analytics" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      📈 Analytics
                    </a>
                  </li>
                </ul>
              </nav>
            </Sidebar>
            <Content padding="lg">
              <h2>Floating Mode - Custom Delays</h2>
              <p><strong>Configuration:</strong> Instant open, delayed close for easier interaction.</p>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-surface-secondary, #f5f5f5)", borderRadius: "8px" }}>
                <h3 style={{ marginBottom: "0.5rem" }}>Custom Delays:</h3>
                <ul style={{ listStyle: "disc", paddingLeft: "1.5rem", marginBottom: "1rem" }}>
                  <li><code>hoverOpenDelay={0}</code>: Expands immediately on hover (no delay)</li>
                  <li><code>hoverCloseDelay={500}</code>: Waits 500ms before collapsing</li>
                </ul>
                
                <h3 style={{ marginBottom: "0.5rem" }}>Use Cases:</h3>
                <ul style={{ listStyle: "disc", paddingLeft: "1.5rem" }}>
                  <li>Applications with complex navigation requiring more time to browse</li>
                  <li>Users who prefer immediate feedback (instant open)</li>
                  <li>Preventing accidental collapse when mouse briefly leaves sidebar</li>
                </ul>
              </div>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-warning-surface, #fff3e0)", borderRadius: "8px", border: "1px solid var(--ui-color-warning, #ff9800)" }}>
                <strong>⚠️ Note:</strong> Zero delay for opening can feel aggressive. Test with users to ensure it doesn't cause accidental expansions during mouse movement.
              </div>
            </Content>
          </div>
        </div>
      </AppLayout>
    );
  },
};

/**
 * T056: Floating Mode - Disabled
 * 
 * Demonstrates sidebar with floating mode disabled:
 * - enableFloatingMode={false}
 * - Sidebar behaves like a traditional collapsible sidebar
 * - No hover expansion, only manual toggle via button
 */
export const FloatingModeDisabled: Story = {
  render: () => {
    const [collapsed, setCollapsed] = useState(true);
    
    return (
      <AppLayout hasSider>
        <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
          <Topbar>
            <span>Floating Mode - Disabled (Traditional Sidebar)</span>
          </Topbar>
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <Sidebar 
              collapsible 
              collapsed={collapsed}
              onCollapse={setCollapsed}
              enableFloatingMode={false}
            >
              <nav style={{ padding: "1rem" }}>
                <h3 style={{ marginBottom: "1rem", fontSize: "0.875rem" }}>Navigation</h3>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#home" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      🏠 Home
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#docs" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      📚 Documentation
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#components" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      🧩 Components
                    </a>
                  </li>
                </ul>
              </nav>
            </Sidebar>
            <Content padding="lg">
              <h2>Floating Mode - Disabled</h2>
              <p><strong>Configuration:</strong> Traditional sidebar behavior without floating preview.</p>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-surface-secondary, #f5f5f5)", borderRadius: "8px" }}>
                <h3 style={{ marginBottom: "0.5rem" }}>Behavior:</h3>
                <ul style={{ listStyle: "disc", paddingLeft: "1.5rem", marginBottom: "1rem" }}>
                  <li>Hovering over collapsed sidebar does nothing</li>
                  <li>Only way to expand is via the toggle button</li>
                  <li>Sidebar persists in expanded state until manually collapsed</li>
                  <li>Simpler, more predictable behavior</li>
                </ul>
                
                <h3 style={{ marginBottom: "0.5rem" }}>When to Use:</h3>
                <ul style={{ listStyle: "disc", paddingLeft: "1.5rem" }}>
                  <li>Applications where users prefer explicit control</li>
                  <li>Scenarios where hover interactions might be distracting</li>
                  <li>Touch devices where hover doesn't make sense</li>
                  <li>Accessibility-focused applications (hover can be problematic)</li>
                </ul>
              </div>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-info-surface, #e3f2fd)", borderRadius: "8px", border: "1px solid var(--ui-color-info, #2196f3)" }}>
                <strong>💡 Tip:</strong> This is the default behavior for sidebars. Enable floating mode explicitly when you want the hover preview feature.
              </div>
            </Content>
          </div>
        </div>
      </AppLayout>
    );
  },
};

/**
 * T057: Floating Mode - Mobile Breakpoint
 * 
 * Demonstrates responsive behavior:
 * - On desktop (≥1024px): Floating mode works
 * - On mobile (&lt;1024px): Floating mode disabled, drawer mode active
 * 
 * Resize browser window to see the transition.
 */
export const FloatingModeMobileBreakpoint: Story = {
  render: () => {
    const [collapsed, setCollapsed] = useState(true);
    
    return (
      <AppLayout hasSider>
        <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
          <Topbar>
            <span>Floating Mode - Responsive Behavior</span>
          </Topbar>
          <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
            <Sidebar 
              collapsible 
              collapsed={collapsed}
              onCollapse={setCollapsed}
              enableFloatingMode={true}
            >
              <nav style={{ padding: "1rem" }}>
                <h3 style={{ marginBottom: "1rem", fontSize: "0.875rem" }}>Responsive Nav</h3>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#home" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      🏠 Home
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#about" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      ℹ️ About
                    </a>
                  </li>
                  <li style={{ marginBottom: "0.5rem" }}>
                    <a href="#contact" style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px" }}>
                      📧 Contact
                    </a>
                  </li>
                </ul>
              </nav>
            </Sidebar>
            <Content padding="lg">
              <h2>Floating Mode - Mobile Breakpoint</h2>
              <p><strong>Responsive Behavior:</strong> Adapts to viewport size automatically.</p>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-surface-secondary, #f5f5f5)", borderRadius: "8px" }}>
                <h3 style={{ marginBottom: "0.5rem" }}>Desktop (≥1024px):</h3>
                <ul style={{ listStyle: "disc", paddingLeft: "1.5rem", marginBottom: "1rem" }}>
                  <li>Floating mode active</li>
                  <li>Sidebar collapses to 64px icon strip</li>
                  <li>Hover expands to 240px temporarily</li>
                  <li>Persists in page layout</li>
                </ul>
                
                <h3 style={{ marginBottom: "0.5rem" }}>Mobile {"(<1024px)"}:</h3>
                <ul style={{ listStyle: "disc", paddingLeft: "1.5rem" }}>
                  <li>Floating mode disabled automatically</li>
                  <li>Sidebar becomes a drawer (overlay)</li>
                  <li>Hamburger menu button appears</li>
                  <li>Drawer slides in from left with backdrop</li>
                  <li>Focus trap and keyboard navigation active</li>
                </ul>
              </div>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-success-surface, #e8f5e9)", borderRadius: "8px", border: "1px solid var(--ui-color-success, #4caf50)" }}>
                <strong>✅ Automatic:</strong> You don't need to do anything special. The sidebar automatically switches between floating mode (desktop) and drawer mode (mobile) based on the viewport width.
              </div>
              
              <div style={{ marginTop: "1.5rem", padding: "1rem", backgroundColor: "var(--ui-color-warning-surface, #fff3e0)", borderRadius: "8px", border: "1px solid var(--ui-color-warning, #ff9800)" }}>
                <strong>🧪 Try it:</strong> Resize your browser window to see the transition. Breakpoint is at 1024px.
              </div>
            </Content>
          </div>
        </div>
      </AppLayout>
    );
  },
};

// ---------------------------------------------------------------------------
// Feature 009: Open Type Configuration
// ---------------------------------------------------------------------------

/**
 * ## Open Type: Push (Default)
 * 
 * When `openType="push"` (default), clicking "Open sidebar" expands the sidebar
 * and displaces content to the right. This is the traditional sidebar behavior.
 */
export const OpenTypePush: Story = {
  name: "Feature 009: Open Type Push",
  render: () => {
    const SidebarPush = () => {
      const [collapsed, setCollapsed] = useState(true);
      return (
        <div style={{ height: "400px" }}>
          <AppLayout hasSider>
            <Sidebar
              collapsible
              collapsed={collapsed}
              onCollapse={setCollapsed}
              openType="push"
            >
              <nav>
                <h3 style={{ marginBottom: "0.5rem" }}>Navigation</h3>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li style={{ padding: "0.5rem", cursor: "pointer" }}>🏠 Home</li>
                  <li style={{ padding: "0.5rem", cursor: "pointer" }}>📦 Products</li>
                  <li style={{ padding: "0.5rem", cursor: "pointer" }}>⚙️ Settings</li>
                </ul>
              </nav>
            </Sidebar>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <Topbar sticky>
                <h2 style={{ margin: 0, fontSize: "1.25rem" }}>Open Type: Push</h2>
              </Topbar>
              <Content padding="lg">
                <h3>openType="push" (Default)</h3>
                <p>Click "☰ Open Sidebar" to see the sidebar expand and push content to the right.</p>
                <p>This is the default behavior and is retrocompatible with previous versions.</p>
              </Content>
            </div>
          </AppLayout>
        </div>
      );
    };
    return <SidebarPush />;
  },
};

/**
 * ## Open Type: Float
 * 
 * When `openType="float"`, clicking "Open sidebar" opens the sidebar as a
 * floating overlay without displacing content. The sidebar stays open until
 * explicitly closed via:
 * - Close button
 * - Backdrop click
 * - Escape key
 * - Navigation item click
 */
export const OpenTypeFloat: Story = {
  name: "Feature 009: Open Type Float",
  render: () => {
    const SidebarFloat = () => {
      const [collapsed, setCollapsed] = useState(true);
      return (
        <div style={{ height: "400px" }}>
          <AppLayout hasSider>
            <Sidebar
              collapsible
              collapsed={collapsed}
              onCollapse={setCollapsed}
              openType="float"
            >
              <nav>
                <h3 style={{ marginBottom: "0.5rem" }}>Navigation</h3>
                <ul style={{ listStyle: "none", padding: 0 }}>
                  <li style={{ padding: "0.5rem", cursor: "pointer" }}>🏠 Home</li>
                  <li style={{ padding: "0.5rem", cursor: "pointer" }}>📦 Products</li>
                  <li style={{ padding: "0.5rem", cursor: "pointer" }}>⚙️ Settings</li>
                </ul>
              </nav>
            </Sidebar>
            <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
              <Topbar sticky>
                <h2 style={{ margin: 0, fontSize: "1.25rem" }}>Open Type: Float</h2>
              </Topbar>
              <Content padding="lg">
                <h3>openType="float"</h3>
                <p>Click "☰ Open Sidebar" to see the sidebar open as a floating overlay.</p>
                <p>The content does NOT shift. The sidebar floats above the content.</p>
                <p>Close with: close button, backdrop click, Escape, or clicking a nav item.</p>
                <div style={{ marginTop: "1rem", padding: "1rem", backgroundColor: "var(--ui-color-info-surface, #e3f2fd)", borderRadius: "8px", border: "1px solid var(--ui-color-info, #2196f3)" }}>
                  <strong>💡 Note:</strong> Hover behavior remains unchanged — hovering still opens a temporary float regardless of this prop.
                </div>
              </Content>
            </div>
          </AppLayout>
        </div>
      );
    };
    return <SidebarFloat />;
  },
};
