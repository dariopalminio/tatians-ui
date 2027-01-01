import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from "./Skeleton";

const meta = {
  title: "Components/Skeleton",
  component: Skeleton,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    isLoaded: {
      control: "boolean",
      description: "Whether the content has finished loading",
      table: { defaultValue: { summary: "false" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Loading state (default)
// ---------------------------------------------------------------------------

export const Loading: Story = {
  args: { isLoaded: false },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", width: 280 }}>
      <Skeleton {...args} style={{ height: "1.5rem", width: "10rem", borderRadius: "0.25rem" }} />
      <Skeleton {...args} style={{ height: "1rem", width: "100%", borderRadius: "0.25rem" }} />
      <Skeleton {...args} style={{ height: "1rem", width: "80%", borderRadius: "0.25rem" }} />
      <Skeleton {...args} style={{ height: "1rem", width: "60%", borderRadius: "0.25rem" }} />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Loaded state — content revealed
// ---------------------------------------------------------------------------

export const Loaded: Story = {
  args: { isLoaded: true },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", width: 280 }}>
      <Skeleton {...args} style={{ height: "1.5rem", width: "10rem", borderRadius: "0.25rem" }}>
        <p style={{ margin: 0, fontWeight: 700, lineHeight: 1.5 }}>Article Title</p>
      </Skeleton>
      <Skeleton {...args} style={{ height: "1rem", width: "100%", borderRadius: "0.25rem" }}>
        <p style={{ margin: 0, color: "var(--ui-fg-muted)", fontSize: "0.875rem" }}>First line of content</p>
      </Skeleton>
      <Skeleton {...args} style={{ height: "1rem", width: "80%", borderRadius: "0.25rem" }}>
        <p style={{ margin: 0, color: "var(--ui-fg-muted)", fontSize: "0.875rem" }}>Second line</p>
      </Skeleton>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Shapes (US2 — flexible composition)
// ---------------------------------------------------------------------------

export const Shapes: Story = {
  args: { isLoaded: false },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: 320 }}>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--ui-fg-muted)", textTransform: "uppercase" }}>
          Block
        </p>
        <Skeleton {...args} style={{ height: "10rem", width: "100%", borderRadius: "0.75rem" }} />
      </div>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--ui-fg-muted)", textTransform: "uppercase" }}>
          Long line
        </p>
        <Skeleton {...args} style={{ height: "1rem", width: "100%", borderRadius: "0.25rem" }} />
      </div>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--ui-fg-muted)", textTransform: "uppercase" }}>
          Short line
        </p>
        <Skeleton {...args} style={{ height: "1rem", width: "6rem", borderRadius: "0.25rem" }} />
      </div>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--ui-fg-muted)", textTransform: "uppercase" }}>
          Circle (avatar)
        </p>
        <Skeleton {...args} style={{ height: "3rem", width: "3rem", borderRadius: "50%" }} />
      </div>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Card skeleton pattern
// ---------------------------------------------------------------------------

export const CardPattern: Story = {
  args: { isLoaded: false },
  render: (args) => (
    <div
      style={{
        padding: "1.5rem",
        border: "1px solid var(--ui-border-default)",
        borderRadius: "12px",
        width: 320,
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <Skeleton {...args} style={{ height: "2.5rem", width: "2.5rem", borderRadius: "50%" }} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <Skeleton {...args} style={{ height: "1rem", width: "6rem", borderRadius: "0.25rem" }} />
          <Skeleton {...args} style={{ height: "0.75rem", width: "4rem", borderRadius: "0.25rem" }} />
        </div>
      </div>
      <Skeleton {...args} style={{ height: "8rem", width: "100%", borderRadius: "0.5rem" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
        <Skeleton {...args} style={{ height: "1rem", width: "100%", borderRadius: "0.25rem" }} />
        <Skeleton {...args} style={{ height: "1rem", width: "75%", borderRadius: "0.25rem" }} />
      </div>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// No children (placeholder only)
// ---------------------------------------------------------------------------

export const NoChildren: Story = {
  args: { isLoaded: false },
  render: (args) => (
    <Skeleton {...args} style={{ height: "5rem", width: "16rem", borderRadius: "0.5rem" }} />
  ),
};
