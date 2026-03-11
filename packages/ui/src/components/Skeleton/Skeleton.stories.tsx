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
      <Skeleton {...args} className="h-6 w-40 rounded" />
      <Skeleton {...args} className="h-4 w-full rounded" />
      <Skeleton {...args} className="h-4 w-4/5 rounded" />
      <Skeleton {...args} className="h-4 w-3/5 rounded" />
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
      <Skeleton {...args} className="h-6 w-40 rounded">
        <p style={{ margin: 0, fontWeight: 700, lineHeight: 1.5 }}>Article Title</p>
      </Skeleton>
      <Skeleton {...args} className="h-4 w-full rounded">
        <p style={{ margin: 0, color: "var(--ui-fg-muted)", fontSize: "0.875rem" }}>First line of content</p>
      </Skeleton>
      <Skeleton {...args} className="h-4 w-4/5 rounded">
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
        <Skeleton {...args} className="h-40 w-full rounded-xl" />
      </div>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--ui-fg-muted)", textTransform: "uppercase" }}>
          Long line
        </p>
        <Skeleton {...args} className="h-4 w-full rounded" />
      </div>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--ui-fg-muted)", textTransform: "uppercase" }}>
          Short line
        </p>
        <Skeleton {...args} className="h-4 w-24 rounded" />
      </div>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.75rem", fontWeight: 600, color: "var(--ui-fg-muted)", textTransform: "uppercase" }}>
          Circle (avatar)
        </p>
        <Skeleton {...args} className="h-12 w-12 rounded-full" />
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
        <Skeleton {...args} className="h-10 w-10 rounded-full" />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "0.375rem" }}>
          <Skeleton {...args} className="h-4 w-24 rounded" />
          <Skeleton {...args} className="h-3 w-16 rounded" />
        </div>
      </div>
      <Skeleton {...args} className="h-32 w-full rounded-lg" />
      <div style={{ display: "flex", flexDirection: "column", gap: "0.375rem" }}>
        <Skeleton {...args} className="h-4 w-full rounded" />
        <Skeleton {...args} className="h-4 w-3/4 rounded" />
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
    <Skeleton {...args} className="h-20 w-64 rounded-lg" />
  ),
};
