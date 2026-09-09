import type { Meta, StoryObj } from "@storybook/react";
import { Spinner } from "./Spinner";

const meta = {
  title: "Components/Spinner",
  component: Spinner,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size variant",
      table: { defaultValue: { summary: "md" } },
    },
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "warning", "danger", "success"],
      description: "Color variant",
      table: { defaultValue: { summary: "default" } },
    },
    ariaLabel: {
      control: "text",
      description: "Accessible label announced to screen readers",
      table: { defaultValue: { summary: "Cargando" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof Spinner>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Default
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {},
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "1.5rem" }}>
      <Spinner color="default" />
      <Spinner color="primary" />
      <Spinner color="secondary" />
      <Spinner color="warning" />
      <Spinner color="danger" />
      <Spinner color="success" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Custom aria-label
// ---------------------------------------------------------------------------

export const CustomAriaLabel: Story = {
  args: { ariaLabel: "Loading data" },
};

// ---------------------------------------------------------------------------
// In context — button with loading state
// ---------------------------------------------------------------------------

export const InContext: Story = {
  render: () => (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5rem",
        padding: "0.5rem 1rem",
        borderRadius: "var(--ui-radius-md)",
        backgroundColor: "var(--ui-action-primary)",
        color: "#fff",
      }}
    >
      <Spinner size="sm" color="default" />
      <span>Saving…</span>
    </div>
  ),
};
