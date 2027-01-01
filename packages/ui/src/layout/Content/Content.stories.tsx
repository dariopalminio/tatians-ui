import type { Meta, StoryObj } from "@storybook/react";
import { Content } from "./Content";
import { AppLayout } from "../AppLayout/AppLayout";
import { Topbar } from "../Topbar/Topbar";
import { Footer } from "../Footer/Footer";

const meta = {
  title: "Layout/Content",
  component: Content,
  args: {
    children: null,
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "Main content area with semantic `<main>` element and flexible padding system. Automatically grows to fill available vertical space.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    padding: {
      control: "select",
      options: [0, 1, 2, 3, 4, 5, "none", "xs", "sm", "md", "lg", "xl"],
      description: "Padding scale (0-5 or token names). Maps to CSS spacing tokens.",
      table: { defaultValue: { summary: "3 (md)" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof Content>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Padding Variants (T020)
// ---------------------------------------------------------------------------

export const NoPadding: Story = {
  args: {
    padding: 0,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>No Padding Example</span>
        </Topbar>
        <Content {...args}>
          <div style={{ background: "rgba(255, 0, 0, 0.1)", padding: "1rem" }}>
            <h2>No Padding (0)</h2>
            <p>Content with <code>padding=0</code> has no internal spacing.</p>
            <p>This is useful for full-bleed layouts or custom padding.</p>
          </div>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const ExtraSmallPadding: Story = {
  args: {
    padding: 1,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Extra Small Padding Example</span>
        </Topbar>
        <Content {...args}>
          <div style={{ background: "rgba(0, 100, 255, 0.1)", padding: "1rem" }}>
            <h2>Extra Small Padding (1 / xs)</h2>
            <p>Content with <code>padding=1</code> or <code>padding="xs"</code>.</p>
            <p>Minimal spacing, good for compact layouts.</p>
          </div>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const SmallPadding: Story = {
  args: {
    padding: 2,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Small Padding Example</span>
        </Topbar>
        <Content {...args}>
          <div style={{ background: "rgba(0, 100, 255, 0.1)", padding: "1rem" }}>
            <h2>Small Padding (2 / sm)</h2>
            <p>Content with <code>padding=2</code> or <code>padding="sm"</code>.</p>
          </div>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const MediumPadding: Story = {
  args: {
    padding: 3,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Medium Padding Example (Default)</span>
        </Topbar>
        <Content {...args}>
          <div style={{ background: "rgba(0, 100, 255, 0.1)", padding: "1rem" }}>
            <h2>Medium Padding (3 / md)</h2>
            <p>Content with <code>padding=3</code> or <code>padding="md"</code>.</p>
            <p>This is the default padding level.</p>
          </div>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const LargePadding: Story = {
  args: {
    padding: 4,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Large Padding Example</span>
        </Topbar>
        <Content {...args}>
          <div style={{ background: "rgba(0, 100, 255, 0.1)", padding: "1rem" }}>
            <h2>Large Padding (4 / lg)</h2>
            <p>Content with <code>padding=4</code> or <code>padding="lg"</code>.</p>
            <p>Generous spacing for comfortable reading.</p>
          </div>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

export const ExtraLargePadding: Story = {
  args: {
    padding: 5,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Extra Large Padding Example</span>
        </Topbar>
        <Content {...args}>
          <div style={{ background: "rgba(0, 100, 255, 0.1)", padding: "1rem" }}>
            <h2>Extra Large Padding (5 / xl)</h2>
            <p>Content with <code>padding=5</code> or <code>padding="xl"</code>.</p>
            <p>Maximum spacing for landing pages and hero sections.</p>
          </div>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Padding Scale Comparison (T090)
// ---------------------------------------------------------------------------

export const PaddingScaleComparison: Story = {
  render: () => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Padding Scale Comparison</span>
        </Topbar>
        <Content padding={0}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem", padding: "1rem" }}>
            {[
              { value: 0, label: "none" },
              { value: 1, label: "xs" },
              { value: 2, label: "sm" },
              { value: 3, label: "md" },
              { value: 4, label: "lg" },
              { value: 5, label: "xl" },
            ].map(({ value, label }) => (
              <div key={value} style={{ border: "1px solid rgba(0,0,0,0.2)", borderRadius: "8px", overflow: "hidden" }}>
                <div style={{ padding: "0.5rem", background: "rgba(0,0,0,0.05)", fontWeight: "bold", fontSize: "0.875rem" }}>
                  padding={value} ({label})
                </div>
                <div style={{ padding: `var(--ui-space-${label})`, background: "rgba(0, 100, 255, 0.1)" }}>
                  <div style={{ background: "var(--ui-bg-surface-raised)", padding: "0.5rem", fontSize: "0.75rem" }}>
                    Content with {label} padding
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Content>
        <Footer>Footer</Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Scroll Demo (T090)
// ---------------------------------------------------------------------------

export const ScrollableContent: Story = {
  args: {
    padding: 4,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        <Topbar sticky>
          <span>Scrollable Content Example</span>
        </Topbar>
        <Content {...args}>
          <h2>Scrollable Content Area</h2>
          <p>The content area automatically expands to fill available space and scrolls independently.</p>
          
          {Array.from({ length: 20 }, (_, i) => (
            <div
              key={i}
              style={{
                marginTop: "2rem",
                padding: "1.5rem",
                background: i % 2 === 0 ? "rgba(0, 100, 255, 0.05)" : "rgba(0, 200, 100, 0.05)",
                borderRadius: "8px",
                borderLeft: "4px solid",
                borderColor: i % 2 === 0 ? "rgba(0, 100, 255, 0.5)" : "rgba(0, 200, 100, 0.5)",
              }}
            >
              <h3>Content Block {i + 1}</h3>
              <p>This demonstrates how the content area scrolls when there's more content than fits on screen.</p>
              <p>Notice how the topbar stays fixed while you scroll through this content.</p>
            </div>
          ))}
        </Content>
        <Footer>
          <span>Footer remains at bottom</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Flex Grow Behavior
// ---------------------------------------------------------------------------

export const FlexGrowBehavior: Story = {
  args: {
    padding: 3,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
        <Topbar>
          <span>Flex Grow Demo</span>
        </Topbar>
        <Content {...args}>
          <div style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center" }}>
            <h2>Content Grows to Fill Space</h2>
            <p>The Content component uses <code>flex: 1</code> to automatically expand and fill available vertical space.</p>
            <p>This ensures the footer stays at the bottom even with minimal content.</p>
            <div style={{ marginTop: "2rem", padding: "1rem", background: "rgba(0,0,0,0.05)", borderRadius: "8px", maxWidth: "600px" }}>
              <code style={{ fontSize: "0.875rem" }}>
                {'<Content padding="md"> ... </Content>'}
              </code>
            </div>
          </div>
        </Content>
        <Footer>
          <span>Footer stays at bottom</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};

// ---------------------------------------------------------------------------
// Rich Content Example
// ---------------------------------------------------------------------------

export const RichContent: Story = {
  args: {
    padding: 4,
  },
  render: (args) => (
    <AppLayout>
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Topbar>
          <span>Rich Content Example</span>
        </Topbar>
        <Content {...args}>
          <article>
            <header>
              <h1>Rich Content Document</h1>
              <p style={{ fontSize: "1.25rem", color: "var(--ui-fg-muted)" }}>
                Demonstrating various content types within the Content component
              </p>
            </header>

            <section style={{ marginTop: "2rem" }}>
              <h2>Typography</h2>
              <p>The Content component provides a semantic wrapper for your main content using the <code>&lt;main&gt;</code> HTML element.</p>
              <blockquote style={{ borderLeft: "4px solid var(--ui-border-default)", paddingLeft: "1rem", marginLeft: 0, fontStyle: "italic", color: "var(--ui-fg-muted)" }}>
                This is a blockquote showing how semantic HTML elements work well within the content area.
              </blockquote>
            </section>

            <section style={{ marginTop: "2rem" }}>
              <h2>Lists</h2>
              <h3>Features:</h3>
              <ul>
                <li>Flexible padding system with 6 size options</li>
                <li>Semantic HTML5 <code>&lt;main&gt;</code> element</li>
                <li>Automatic flex-grow for vertical expansion</li>
                <li>Full theme integration via CSS custom properties</li>
              </ul>
            </section>

            <section style={{ marginTop: "2rem" }}>
              <h2>Code Examples</h2>
              <pre style={{ background: "rgba(0,0,0,0.05)", padding: "1rem", borderRadius: "8px", overflow: "auto" }}>
                {`<Content padding="lg">
  <h1>Page Title</h1>
  <p>Your content here...</p>
</Content>`}
              </pre>
            </section>

            <section style={{ marginTop: "2rem" }}>
              <h2>Interactive Content</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "1rem" }}>
                {["Card 1", "Card 2", "Card 3"].map((title) => (
                  <div
                    key={title}
                    style={{
                      padding: "1.5rem",
                      background: "var(--ui-bg-muted)",
                      borderRadius: "8px",
                      border: "1px solid var(--ui-border-default)",
                    }}
                  >
                    <h4>{title}</h4>
                    <p style={{ fontSize: "0.875rem" }}>Content cards work great inside the Content component.</p>
                  </div>
                ))}
              </div>
            </section>
          </article>
        </Content>
        <Footer>
          <span>© 2026 Rich Content Example</span>
        </Footer>
      </div>
    </AppLayout>
  ),
};
