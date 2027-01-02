import type { Meta, StoryObj } from "@storybook/react";
import { Footer } from "./Footer";
import { AppLayout } from "../AppLayout/AppLayout";
import { Sidebar } from "../Sidebar/Sidebar";
import { Topbar } from "../Topbar/Topbar";
import { Content } from "../Content/Content";

const meta = {
  title: "Layout/Footer",
  component: Footer,
  args: {
    children: null,
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Footer bar component with semantic `<footer>` element and customizable height. Positioned at the bottom of the layout.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    height: {
      control: "text",
      description: "Custom height (CSS value). Overrides default 48px.",
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic Examples (T067)
// ---------------------------------------------------------------------------

export const Default: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Application Header</span>
        </Topbar>
        <Content padding="lg">
          <h2>Default Footer</h2>
          <p>The footer appears at the bottom of the layout with default 48px height.</p>
        </Content>
        <Footer>
          <span>© 2026 My Application</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const WithLinks: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Application Header</span>
        </Topbar>
        <Content padding="lg">
          <h2>Footer with Navigation Links</h2>
          <p>Footers commonly include copyright, navigation links, and legal information.</p>
        </Content>
        <Footer>
          <span>© 2026 Company Name</span>
          <span style={{ margin: "0 0.5rem" }}>•</span>
          <a href="#privacy" style={{ color: "inherit" }}>Privacy Policy</a>
          <span style={{ margin: "0 0.5rem" }}>•</span>
          <a href="#terms" style={{ color: "inherit" }}>Terms of Service</a>
          <span style={{ margin: "0 0.5rem" }}>•</span>
          <a href="#contact" style={{ color: "inherit" }}>Contact</a>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const CustomHeight: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Application Header</span>
        </Topbar>
        <Content padding="lg">
          <h2>Footer with Custom Height</h2>
          <p>Use the <code>height</code> prop to create taller footers for more content.</p>
        </Content>
        <Footer height="80px">
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", textAlign: "center" }}>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
              <a href="#about" style={{ color: "inherit", fontSize: "0.875rem" }}>About</a>
              <a href="#blog" style={{ color: "inherit", fontSize: "0.875rem" }}>Blog</a>
              <a href="#careers" style={{ color: "inherit", fontSize: "0.875rem" }}>Careers</a>
              <a href="#press" style={{ color: "inherit", fontSize: "0.875rem" }}>Press</a>
            </div>
            <div style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
              © 2026 Company Name. All rights reserved.
            </div>
          </div>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Content Patterns (T091)
// ---------------------------------------------------------------------------

export const SocialLinks: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Application Header</span>
        </Topbar>
        <Content padding="lg">
          <h2>Footer with Social Links</h2>
          <p>Include social media links and icons in your footer.</p>
        </Content>
        <Footer>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontSize: "0.875rem" }}>Follow us:</span>
            <a href="#twitter" style={{ color: "inherit", fontSize: "1.25rem" }} aria-label="Twitter">🐦</a>
            <a href="#facebook" style={{ color: "inherit", fontSize: "1.25rem" }} aria-label="Facebook">📘</a>
            <a href="#linkedin" style={{ color: "inherit", fontSize: "1.25rem" }} aria-label="LinkedIn">💼</a>
            <a href="#github" style={{ color: "inherit", fontSize: "1.25rem" }} aria-label="GitHub">🐙</a>
          </div>
          <span style={{ fontSize: "0.875rem" }}>© 2026 Company</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const MultiColumn: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Application Header</span>
        </Topbar>
        <Content padding="lg">
          <h2>Multi-Column Footer</h2>
          <p>Create rich footer layouts with multiple columns of content.</p>
        </Content>
        <Footer height="auto">
          <div style={{ padding: "2rem", width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "2rem", marginBottom: "2rem" }}>
              <div>
                <h4 style={{ marginBottom: "1rem", fontSize: "0.875rem", fontWeight: "600" }}>Product</h4>
                <ul style={{ listStyle: "none", padding: 0, fontSize: "0.875rem" }}>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#features" style={{ color: "inherit" }}>Features</a></li>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#pricing" style={{ color: "inherit" }}>Pricing</a></li>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#changelog" style={{ color: "inherit" }}>Changelog</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ marginBottom: "1rem", fontSize: "0.875rem", fontWeight: "600" }}>Company</h4>
                <ul style={{ listStyle: "none", padding: 0, fontSize: "0.875rem" }}>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#about" style={{ color: "inherit" }}>About</a></li>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#blog" style={{ color: "inherit" }}>Blog</a></li>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#careers" style={{ color: "inherit" }}>Careers</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ marginBottom: "1rem", fontSize: "0.875rem", fontWeight: "600" }}>Resources</h4>
                <ul style={{ listStyle: "none", padding: 0, fontSize: "0.875rem" }}>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#docs" style={{ color: "inherit" }}>Documentation</a></li>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#guides" style={{ color: "inherit" }}>Guides</a></li>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#api" style={{ color: "inherit" }}>API Reference</a></li>
                </ul>
              </div>
              <div>
                <h4 style={{ marginBottom: "1rem", fontSize: "0.875rem", fontWeight: "600" }}>Legal</h4>
                <ul style={{ listStyle: "none", padding: 0, fontSize: "0.875rem" }}>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#privacy" style={{ color: "inherit" }}>Privacy</a></li>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#terms" style={{ color: "inherit" }}>Terms</a></li>
                  <li style={{ marginBottom: "0.5rem" }}><a href="#license" style={{ color: "inherit" }}>License</a></li>
                </ul>
              </div>
            </div>
            <div style={{ borderTop: "1px solid var(--ui-border-default)", paddingTop: "1rem", fontSize: "0.875rem", color: "var(--ui-fg-muted)", textAlign: "center" }}>
              © 2026 Company Name. All rights reserved.
            </div>
          </div>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const WithNewsletter: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Application Header</span>
        </Topbar>
        <Content padding="lg">
          <h2>Footer with Newsletter Signup</h2>
          <p>Engage users with newsletter subscription in the footer.</p>
        </Content>
        <Footer height="auto">
          <div style={{ padding: "2rem", width: "100%", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
            <h3 style={{ marginBottom: "0.5rem", fontSize: "1.125rem" }}>Stay Updated</h3>
            <p style={{ marginBottom: "1.5rem", fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
              Subscribe to our newsletter for the latest updates and offers.
            </p>
            <form style={{ display: "flex", gap: "0.5rem", maxWidth: "400px", margin: "0 auto 1.5rem" }}>
              <input
                type="email"
                placeholder="Enter your email"
                style={{
                  flex: 1,
                  padding: "0.5rem 1rem",
                  border: "1px solid var(--ui-border-default)",
                  borderRadius: "4px",
                  background: "var(--ui-bg-surface)",
                }}
              />
              <button type="submit" style={{ padding: "0.5rem 1.5rem", cursor: "pointer" }}>
                Subscribe
              </button>
            </form>
            <div style={{ fontSize: "0.75rem", color: "var(--ui-fg-muted)" }}>
              © 2026 Company Name • <a href="#privacy" style={{ color: "inherit" }}>Privacy</a> • <a href="#terms" style={{ color: "inherit" }}>Terms</a>
            </div>
          </div>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const MinimalFooter: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Application Header</span>
        </Topbar>
        <Content padding="lg">
          <h2>Minimal Footer</h2>
          <p>A simple, clean footer with just copyright information.</p>
        </Content>
        <Footer>
          <span style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
            © 2026 Company Name
          </span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

export const StickyFooter: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Sticky Footer Demo</span>
        </Topbar>
        <Content padding="lg">
          <h2>Sticky Footer Behavior</h2>
          <p>The footer automatically sticks to the bottom when content is short.</p>
          <p>This is achieved through flexbox layout with Content using <code>flex: 1</code>.</p>
          <div style={{ marginTop: "2rem", padding: "1rem", background: "rgba(0,100,255,0.05)", borderRadius: "8px" }}>
            <p><strong>Try it:</strong></p>
            <ul>
              <li>Notice how the footer stays at the bottom despite minimal content</li>
              <li>No absolute positioning or JavaScript required</li>
              <li>Works with any amount of content</li>
            </ul>
          </div>
        </Content>
        <Footer>
          <span>Footer always at bottom</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// With Sidebar
// ---------------------------------------------------------------------------

export const WithSidebar: Story = {
  render: () => (
    <AppLayout hasSider>
      <Topbar>
        <span>With Sidebar Layout</span>
      </Topbar>
      <div className="ui-app-layout__body">
        <Sidebar>
          <div style={{ padding: "1rem" }}>
            <h3>Sidebar</h3>
          </div>
        </Sidebar>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <Content padding="lg">
            <h2>Footer in Layout with Sidebar</h2>
            <p>The footer spans the full width of the content area, not the entire viewport.</p>
            <p>It respects the layout structure and sidebar positioning.</p>
          </Content>
          <Footer>
            <span>© 2026 Application with Sidebar</span>
          </Footer>
        </div>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Responsive Footer
// ---------------------------------------------------------------------------

export const ResponsiveFooter: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Responsive Footer</span>
        </Topbar>
        <Content padding="lg">
          <h2>Responsive Footer Layout</h2>
          <p>Resize your browser to see the footer adapt to different screen sizes.</p>
        </Content>
        <Footer height="auto">
          <div style={{ padding: "1.5rem", width: "100%", maxWidth: "1200px", margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1.5rem",
              }}
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "1rem",
                }}
              >
                <div>
                  <h4 style={{ marginBottom: "0.5rem", fontSize: "0.875rem" }}>Product</h4>
                  <a href="#features" style={{ color: "inherit", fontSize: "0.75rem", display: "block" }}>Features</a>
                </div>
                <div>
                  <h4 style={{ marginBottom: "0.5rem", fontSize: "0.875rem" }}>Company</h4>
                  <a href="#about" style={{ color: "inherit", fontSize: "0.75rem", display: "block" }}>About</a>
                </div>
                <div>
                  <h4 style={{ marginBottom: "0.5rem", fontSize: "0.875rem" }}>Support</h4>
                  <a href="#help" style={{ color: "inherit", fontSize: "0.75rem", display: "block" }}>Help</a>
                </div>
              </div>
              <div style={{ textAlign: "center", fontSize: "0.75rem", color: "var(--ui-fg-muted)" }}>
                © 2026 Responsive Design Example
              </div>
            </div>
          </div>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Theme Integration
// ---------------------------------------------------------------------------

export const ThemedFooter: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Theme-Aware Footer</span>
        </Topbar>
        <Content padding="lg">
          <h2>Automatic Theme Integration</h2>
          <p>The footer automatically adapts to theme changes using CSS custom properties.</p>
          <p>Switch themes in Storybook to see the automatic adaptation.</p>
        </Content>
        <Footer>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <span>© 2026 Theme-Aware App</span>
            <span style={{ padding: "0.25rem 0.5rem", background: "var(--ui-bg-muted)", borderRadius: "4px", fontSize: "0.75rem" }}>
              Uses --ui-bg-surface
            </span>
          </div>
        </Footer>
      </div>
    </AppLayout>
  ),
};
