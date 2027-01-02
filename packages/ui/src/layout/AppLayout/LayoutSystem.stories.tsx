import type { Meta, StoryObj } from "@storybook/react";
import { AppLayout } from "../AppLayout/AppLayout";
import { Sidebar } from "../Sidebar/Sidebar";
import { Topbar } from "../Topbar/Topbar";
import { Content } from "../Content/Content";
import { Footer } from "../Footer/Footer";

const meta = {
  title: "Layout/Overview",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
# Layout System Overview

A comprehensive, accessible layout system for React applications with responsive behavior, theme integration, and flexible composition patterns.

## Components

- **AppLayout**: Root container with context provider
- **Sidebar**: Collapsible navigation with mobile drawer
- **Topbar**: Sticky header with hamburger menu integration
- **Content**: Main content area with flexible padding
- **Footer**: Footer bar with customizable height

## Key Features

- 🎨 **Theme Integration**: Automatic light/dark mode support via CSS tokens
- 📱 **Responsive**: Mobile (<768px), Tablet (768-1024px), Desktop (≥1024px)
- ♿ **Accessible**: WCAG compliant with keyboard navigation and focus management
- 🎭 **Flexible**: Controlled and uncontrolled component patterns
- 🚀 **Performant**: Optimized animations with prefers-reduced-motion support
- 📦 **Composable**: Mix and match components for any layout

## Best Practices

1. **Always wrap with AppLayout**: Provides context and manages layout state
2. **Use semantic padding**: Content component accepts 0-5 or token names (none, xs, sm, md, lg, xl)
3. **Enable sticky topbar**: Improves UX for scrollable content
4. **Provide accessible labels**: Add aria-label to Sidebar for screen readers
5. **Put Sidebar and content in the body row**: Topbar first, then a \`ui-app-layout__body\` element with both
6. **Control the sidebar from your components**: Use \`useLayoutContext\` to open or close it
7. **Test responsiveness**: Verify behavior at mobile, tablet, and desktop breakpoints
        `,
      },
    },
  },
  tags: ["autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Complete Layout Composition
// ---------------------------------------------------------------------------

export const CompleteLayout: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar sticky>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", gap: "1rem" }}>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Dashboard</h1>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <input
              type="search"
              placeholder="Search..."
              style={{
                padding: "0.5rem 1rem",
                border: "1px solid var(--ui-border-default)",
                borderRadius: "4px",
                background: "var(--ui-bg-surface)",
                minWidth: "200px",
              }}
            />
            <button style={{ padding: "0.5rem 1rem" }}>Profile</button>
          </div>
        </div>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar aria-label="Main navigation">
          <nav style={{ padding: "1rem" }}>
            <div style={{ marginBottom: "2rem", paddingBottom: "1rem", borderBottom: "1px solid var(--ui-border-default)" }}>
              <h2 style={{ margin: 0, fontSize: "1.25rem" }}>📱 My App</h2>
              <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
                v1.0.0
              </p>
            </div>
          
            <div style={{ marginBottom: "1.5rem" }}>
              <h3 style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--ui-fg-muted)", marginBottom: "0.5rem", textTransform: "uppercase" }}>
                Main Menu
              </h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li style={{ marginBottom: "0.25rem" }}>
                  <a href="#dashboard" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px", background: "rgba(0, 100, 255, 0.1)" }}>
                    <span>📊</span>
                    <span>Dashboard</span>
                  </a>
                </li>
                <li style={{ marginBottom: "0.25rem" }}>
                  <a href="#projects" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                    <span>📁</span>
                    <span>Projects</span>
                  </a>
                </li>
                <li style={{ marginBottom: "0.25rem" }}>
                  <a href="#tasks" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                    <span>✅</span>
                    <span>Tasks</span>
                  </a>
                </li>
                <li style={{ marginBottom: "0.25rem" }}>
                  <a href="#team" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                    <span>👥</span>
                    <span>Team</span>
                  </a>
                </li>
              </ul>
            </div>
          
            <div>
              <h3 style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--ui-fg-muted)", marginBottom: "0.5rem", textTransform: "uppercase" }}>
                Settings
              </h3>
              <ul style={{ listStyle: "none", padding: 0 }}>
                <li style={{ marginBottom: "0.25rem" }}>
                  <a href="#preferences" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                    <span>⚙️</span>
                    <span>Preferences</span>
                  </a>
                </li>
                <li style={{ marginBottom: "0.25rem" }}>
                  <a href="#help" style={{ color: "inherit", textDecoration: "none", display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.5rem", borderRadius: "4px" }}>
                    <span>❓</span>
                    <span>Help</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Welcome to Your Dashboard</h2>
            <p>This is a complete layout composition demonstrating all layout components working together.</p>
          
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1.5rem", marginTop: "2rem" }}>
              {[
                { title: "Total Projects", value: "24", icon: "📁", color: "#667eea" },
                { title: "Active Tasks", value: "156", icon: "✅", color: "#00c9a7" },
                { title: "Team Members", value: "12", icon: "👥", color: "#ff6b6b" },
                { title: "Completion Rate", value: "87%", icon: "📊", color: "#ffa502" },
              ].map((card) => (
                <div
                  key={card.title}
                  style={{
                    padding: "1.5rem",
                    background: "var(--ui-bg-muted)",
                    border: "1px solid var(--ui-border-default)",
                    borderRadius: "8px",
                    borderTop: `4px solid ${card.color}`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem" }}>
                    <span style={{ fontSize: "2rem" }}>{card.icon}</span>
                    <span style={{ fontSize: "2rem", fontWeight: "bold" }}>{card.value}</span>
                  </div>
                  <h3 style={{ margin: 0, fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>{card.title}</h3>
                </div>
              ))}
            </div>
          
            <div style={{ marginTop: "3rem" }}>
              <h3>Recent Activity</h3>
              <div style={{ border: "1px solid var(--ui-border-default)", borderRadius: "8px", overflow: "hidden" }}>
                {[
                  { user: "Alice", action: "completed task", item: "Design mockups", time: "2 hours ago" },
                  { user: "Bob", action: "created project", item: "Website Redesign", time: "5 hours ago" },
                  { user: "Charlie", action: "commented on", item: "API Documentation", time: "1 day ago" },
                ].map((activity, index) => (
                  <div
                    key={index}
                    style={{
                      padding: "1rem",
                      borderBottom: index < 2 ? "1px solid var(--ui-border-default)" : "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <strong>{activity.user}</strong> {activity.action} <em>{activity.item}</em>
                    </div>
                    <span style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>{activity.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </Content>
        
          <Footer>
            <span>© 2026 My Application</span>
            <span style={{ margin: "0 0.5rem" }}>•</span>
            <a href="#privacy" style={{ color: "inherit" }}>Privacy</a>
            <span style={{ margin: "0 0.5rem" }}>•</span>
            <a href="#terms" style={{ color: "inherit" }}>Terms</a>
          </Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Simple Layout
// ---------------------------------------------------------------------------

export const SimpleLayout: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Simple Layout</h1>
        </Topbar>
        <Content padding="lg">
          <h2>Minimal Composition</h2>
          <p>A simple layout without a sidebar - just topbar, content, and footer.</p>
          <p>Perfect for marketing pages, documentation, or single-page applications.</p>
          
          <div style={{ marginTop: "2rem", padding: "2rem", background: "var(--ui-bg-muted)", borderRadius: "8px" }}>
            <h3>Code Example</h3>
            <pre style={{ background: "rgba(0,0,0,0.05)", padding: "1rem", borderRadius: "4px", overflow: "auto" }}>
{`<AppLayout>
  <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
    <Topbar>Header Content</Topbar>
    <Content padding="lg">Main Content</Content>
    <Footer>Footer Content</Footer>
  </div>
</AppLayout>`}
            </pre>
          </div>
        </Content>
        <Footer>
          <span>© 2026 Simple Layout Example</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Dashboard Layout
// ---------------------------------------------------------------------------

export const DashboardLayout: Story = {
  render: () => (
    <AppLayout hasSider sidebarDefaultOpen={false}>
      <Topbar sticky height="72px">
        <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Analytics Dashboard</h1>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button style={{ padding: "0.5rem 1rem" }}>Export</button>
              <button style={{ padding: "0.5rem 1rem" }}>Settings</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: "1rem", fontSize: "0.875rem" }}>
            <a href="#today" style={{ color: "inherit", fontWeight: "600" }}>Today</a>
            <a href="#week" style={{ color: "var(--ui-fg-muted)" }}>This Week</a>
            <a href="#month" style={{ color: "var(--ui-fg-muted)" }}>This Month</a>
          </div>
        </div>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar width="280px">
          <div style={{ padding: "1rem" }}>
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <div style={{ width: "48px", height: "48px", margin: "0 auto 0.5rem", borderRadius: "50%", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "1.5rem", fontWeight: "bold" }}>
                D
              </div>
              <h3 style={{ margin: 0, fontSize: "1rem" }}>Dashboard</h3>
            </div>
          
            <nav>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {[
                  { icon: "📊", label: "Overview", badge: null },
                  { icon: "📈", label: "Analytics", badge: "New" },
                  { icon: "👥", label: "Users", badge: "124" },
                  { icon: "💳", label: "Billing", badge: null },
                  { icon: "⚙️", label: "Settings", badge: null },
                ].map((item) => (
                  <li key={item.label} style={{ marginBottom: "0.25rem" }}>
                    <a
                      href={`#${item.label.toLowerCase()}`}
                      style={{
                        color: "inherit",
                        textDecoration: "none",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.75rem",
                        padding: "0.75rem",
                        borderRadius: "4px",
                      }}
                    >
                      <span style={{ fontSize: "1.25rem" }}>{item.icon}</span>
                      <span style={{ flex: 1 }}>{item.label}</span>
                      {item.badge && (
                        <span style={{ fontSize: "0.75rem", padding: "0.125rem 0.5rem", background: "rgba(0,100,255,0.2)", borderRadius: "12px" }}>
                          {item.badge}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding={4}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5rem" }}>
              <div style={{ padding: "1.5rem", background: "var(--ui-bg-muted)", borderRadius: "8px", border: "1px solid var(--ui-border-default)" }}>
                <h3 style={{ marginTop: 0 }}>Revenue</h3>
                <p style={{ fontSize: "2rem", fontWeight: "bold", margin: "1rem 0" }}>$45,231</p>
                <p style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>↑ 20.1% from last month</p>
              </div>
            
              <div style={{ padding: "1.5rem", background: "var(--ui-bg-muted)", borderRadius: "8px", border: "1px solid var(--ui-border-default)" }}>
                <h3 style={{ marginTop: 0 }}>Users</h3>
                <p style={{ fontSize: "2rem", fontWeight: "bold", margin: "1rem 0" }}>2,350</p>
                <p style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>↑ 5.4% from last month</p>
              </div>
            
              <div style={{ padding: "1.5rem", background: "var(--ui-bg-muted)", borderRadius: "8px", border: "1px solid var(--ui-border-default)" }}>
                <h3 style={{ marginTop: 0 }}>Conversion</h3>
                <p style={{ fontSize: "2rem", fontWeight: "bold", margin: "1rem 0" }}>12.5%</p>
                <p style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>↓ 2.1% from last month</p>
              </div>
            </div>
          </Content>
        
          <Footer>
            <span style={{ fontSize: "0.875rem" }}>Last updated: {new Date().toLocaleTimeString()}</span>
          </Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Documentation Layout
// ---------------------------------------------------------------------------

export const DocumentationLayout: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar sticky>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>📚 Documentation</h1>
          <div style={{ display: "flex", gap: "1rem" }}>
            <a href="#github" style={{ color: "inherit" }}>GitHub</a>
            <button style={{ padding: "0.5rem 1rem" }}>v1.0.0</button>
          </div>
        </div>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar width="280px">
          <nav style={{ padding: "1rem" }}>
            <input
              type="search"
              placeholder="Search docs..."
              style={{
                width: "100%",
                padding: "0.5rem",
                marginBottom: "1rem",
                border: "1px solid var(--ui-border-default)",
                borderRadius: "4px",
                background: "var(--ui-bg-surface)",
              }}
            />
          
            <div style={{ marginBottom: "1.5rem" }}>
              <h4 style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--ui-fg-muted)", marginBottom: "0.5rem", textTransform: "uppercase" }}>
                Getting Started
              </h4>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {["Introduction", "Installation", "Quick Start"].map((item) => (
                  <li key={item} style={{ marginBottom: "0.25rem" }}>
                    <a href={`#${item.toLowerCase().replace(" ", "-")}`} style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px", fontSize: "0.875rem" }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          
            <div style={{ marginBottom: "1.5rem" }}>
              <h4 style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--ui-fg-muted)", marginBottom: "0.5rem", textTransform: "uppercase" }}>
                Components
              </h4>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {["AppLayout", "Sidebar", "Topbar", "Content", "Footer"].map((item) => (
                  <li key={item} style={{ marginBottom: "0.25rem" }}>
                    <a href={`#${item.toLowerCase()}`} style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px", fontSize: "0.875rem" }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          
            <div>
              <h4 style={{ fontSize: "0.75rem", fontWeight: "600", color: "var(--ui-fg-muted)", marginBottom: "0.5rem", textTransform: "uppercase" }}>
                Examples
              </h4>
              <ul style={{ listStyle: "none", padding: 0 }}>
                {["Dashboard", "E-commerce", "Blog", "Admin Panel"].map((item) => (
                  <li key={item} style={{ marginBottom: "0.25rem" }}>
                    <a href={`#${item.toLowerCase().replace(" ", "-")}`} style={{ color: "inherit", textDecoration: "none", display: "block", padding: "0.5rem", borderRadius: "4px", fontSize: "0.875rem" }}>
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding={5}>
            <article>
              <h1>Layout System Documentation</h1>
              <p style={{ fontSize: "1.125rem", color: "var(--ui-fg-muted)" }}>
                Build responsive, accessible layouts with ease.
              </p>
            
              <div style={{ marginTop: "3rem" }}>
                <h2>Overview</h2>
                <p>
                  The layout system provides a set of composable components for building
                  application layouts with sidebar navigation, sticky headers, and flexible content areas.
                </p>
              </div>
            
              <div style={{ marginTop: "2rem", padding: "1.5rem", background: "rgba(0, 100, 255, 0.05)", borderLeft: "4px solid rgba(0, 100, 255, 0.5)", borderRadius: "4px" }}>
                <h4 style={{ marginTop: 0 }}>💡 Best Practice</h4>
                <p style={{ marginBottom: 0 }}>
                  Always wrap your layout components with <code>AppLayout</code> to provide necessary context and state management.
                </p>
              </div>
            
              <div style={{ marginTop: "3rem" }}>
                <h2>Quick Example</h2>
                <pre style={{ background: "rgba(0,0,0,0.05)", padding: "1.5rem", borderRadius: "8px", overflow: "auto" }}>
  {`import { AppLayout, Sidebar, Topbar, Content, Footer } from '@tatians-react-ui-lib/ui';

function App() {
  return (
    <AppLayout hasSider>
      <Topbar sticky>Header</Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>Navigation</Sidebar>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          <Content padding="lg">Main Content</Content>
          <Footer>Footer</Footer>
        </div>
      </div>
    </AppLayout>
  );
}`}
                </pre>
              </div>
            </article>
          </Content>
        
          <Footer height="64px">
            <div style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
              <span>© 2026 Documentation</span>
              <a href="#edit" style={{ color: "inherit", fontSize: "0.875rem" }}>Edit this page</a>
              <a href="#github" style={{ color: "inherit", fontSize: "0.875rem" }}>Report an issue</a>
            </div>
          </Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Best Practices Guide
// ---------------------------------------------------------------------------

export const BestPractices: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <h1 style={{ margin: 0, fontSize: "1.25rem" }}>Layout Best Practices</h1>
        </Topbar>
        <Content padding={5}>
          <h2>Best Practices Guide</h2>
          
          <section style={{ marginTop: "2rem" }}>
            <h3>✅ Do's</h3>
            <ul style={{ lineHeight: 1.8 }}>
              <li>Always wrap layout components with <code>AppLayout</code></li>
              <li>Use <code>sticky</code> prop on Topbar for better UX with scrollable content</li>
              <li>Provide <code>aria-label</code> on Sidebar for screen reader accessibility</li>
              <li>Use semantic padding tokens (xs, sm, md, lg, xl) instead of numbers</li>
              <li>Put the Topbar first, and the Sidebar and the content in a <code>ui-app-layout__body</code> element</li>
              <li>Open or close the sidebar from your components with <code>useLayoutContext</code></li>
              <li>Test layouts at all breakpoint sizes (mobile, tablet, desktop)</li>
              <li>Use <code>hasSider</code> prop when including a Sidebar</li>
            </ul>
          </section>
          
          <section style={{ marginTop: "2rem" }}>
            <h3>❌ Don'ts</h3>
            <ul style={{ lineHeight: 1.8 }}>
              <li>Don't use layout components without AppLayout wrapper</li>
              <li>Don't forget to set <code>hasSider</code> when using Sidebar</li>
              <li>Don't override core layout CSS without understanding the implications</li>
              <li>Don't nest multiple sidebars in the same layout level</li>
              <li>Don't use Content without proper flexbox parent container</li>
              <li>Don't ignore mobile responsiveness - test drawer behavior</li>
            </ul>
          </section>
          
          <section style={{ marginTop: "2rem" }}>
            <h3>🎨 Styling Tips</h3>
            <div style={{ background: "var(--ui-bg-muted)", padding: "1.5rem", borderRadius: "8px", marginTop: "1rem" }}>
              <h4 style={{ marginTop: 0 }}>Custom Dimensions</h4>
              <pre style={{ background: "rgba(0,0,0,0.05)", padding: "1rem", borderRadius: "4px" }}>
{`<Sidebar width="320px">
  {/* Wide sidebar for rich navigation */}
</Sidebar>

<Topbar height="96px">
  {/* Tall header for multi-line content */}
</Topbar>

<Footer height="auto">
  {/* Dynamic height for complex footers */}
</Footer>`}
              </pre>
            </div>
          </section>
          
          <section style={{ marginTop: "2rem" }}>
            <h3>♿ Accessibility Checklist</h3>
            <ul style={{ lineHeight: 1.8 }}>
              <li>✅ Keyboard navigation fully supported (Tab, Enter, Esc)</li>
              <li>✅ Focus trap in mobile drawer prevents focus escaping</li>
              <li>✅ ARIA labels on interactive elements</li>
              <li>✅ Semantic HTML elements (&lt;main&gt;, &lt;footer&gt;, &lt;nav&gt;)</li>
              <li>✅ Respects prefers-reduced-motion for animations</li>
              <li>✅ High contrast borders for visual separation</li>
              <li>✅ Minimum 44x44px touch targets on mobile</li>
            </ul>
          </section>
          
          <section style={{ marginTop: "2rem" }}>
            <h3>📱 Responsive Behavior</h3>
            <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem" }}>
              <thead>
                <tr style={{ background: "var(--ui-bg-muted)" }}>
                  <th style={{ padding: "0.75rem", textAlign: "left", border: "1px solid var(--ui-border-default)" }}>Breakpoint</th>
                  <th style={{ padding: "0.75rem", textAlign: "left", border: "1px solid var(--ui-border-default)" }}>Width</th>
                  <th style={{ padding: "0.75rem", textAlign: "left", border: "1px solid var(--ui-border-default)" }}>Sidebar Behavior</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>Mobile</td>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>&lt; 768px</td>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>Drawer mode with hamburger menu</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>Tablet</td>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>768px - 1024px</td>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>Side-by-side, collapsible</td>
                </tr>
                <tr>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>Desktop</td>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>≥ 1024px</td>
                  <td style={{ padding: "0.75rem", border: "1px solid var(--ui-border-default)" }}>Side-by-side, collapsible</td>
                </tr>
              </tbody>
            </table>
          </section>
        </Content>
        <Footer>
          <span>Best Practices Guide • Layout System v1.0.0</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};
