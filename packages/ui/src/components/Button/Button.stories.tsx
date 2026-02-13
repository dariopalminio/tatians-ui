import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "success", "warning", "danger"],
      description: "Semantic color variant (6 options available)",
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size controlling padding and font size",
      table: { defaultValue: { summary: "md" } },
    },
    radius: {
      control: "select",
      options: ["none", "sm", "md", "lg", "full"],
      description: "Border radius variant",
      table: { defaultValue: { summary: "md" } },
    },
    isDisabled: {
      control: "boolean",
      description: "Whether the button is disabled",
      table: { defaultValue: { summary: "false" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
    onClick: { action: "clicked" },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Color variants
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    color: "default",
    children: "Default Button",
  },
};

export const Primary: Story = {
  args: {
    color: "primary",
    children: "Primary Button",
  },
};

export const Secondary: Story = {
  args: {
    color: "secondary",
    children: "Secondary Button",
  },
};

export const Success: Story = {
  args: {
    color: "success",
    children: "Success Button",
  },
};

export const Warning: Story = {
  args: {
    color: "warning",
    children: "Warning Button",
  },
};

export const Danger: Story = {
  args: {
    color: "danger",
    children: "Danger Button",
  },
};

// ---------------------------------------------------------------------------
// Size variants
// ---------------------------------------------------------------------------

export const Small: Story = {
  args: {
    size: "sm",
    children: "Small",
  },
};

export const Medium: Story = {
  args: {
    size: "md",
    children: "Medium",
  },
};

export const Large: Story = {
  args: {
    size: "lg",
    children: "Large",
  },
};

// ---------------------------------------------------------------------------
// Radius variants
// ---------------------------------------------------------------------------

export const RadiusNone: Story = {
  name: "Radius — None",
  args: {
    radius: "none",
    children: "No Radius",
  },
};

export const RadiusSmall: Story = {
  name: "Radius — Small",
  args: {
    radius: "sm",
    children: "Small Radius",
  },
};

export const RadiusMedium: Story = {
  name: "Radius — Medium",
  args: {
    radius: "md",
    children: "Medium Radius",
  },
};

export const RadiusLarge: Story = {
  name: "Radius — Large",
  args: {
    radius: "lg",
    children: "Large Radius",
  },
};

export const RadiusFull: Story = {
  name: "Radius — Full",
  args: {
    radius: "full",
    children: "Full Radius",
  },
};

// ---------------------------------------------------------------------------
// Disabled state
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: {
    isDisabled: true,
    children: "Disabled Button",
  },
};

export const DisabledDanger: Story = {
  name: "Disabled — Danger",
  args: {
    color: "danger",
    isDisabled: true,
    children: "Disabled Danger",
  },
};

// ---------------------------------------------------------------------------
// Composition (children)
// ---------------------------------------------------------------------------

export const WithEmoji: Story = {
  name: "With Icon (Emoji)",
  args: {
    children: "Save",
  },
  render: (args) => (
    <Button {...args}>
      <span aria-hidden="true">💾</span> {args.children}
    </Button>
  ),
};

// ---------------------------------------------------------------------------
// All variants showcase
// ---------------------------------------------------------------------------

export const AllColorVariants: Story = {
  name: "Showcase — All 6 Color Variants",
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
      <Button color="default">Default</Button>
      <Button color="primary">Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="success">Success</Button>
      <Button color="warning">Warning</Button>
      <Button color="danger">Danger</Button>
    </div>
  ),
};

export const AllColors: Story = {
  name: "Showcase — All Colors (Legacy)",
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
      <Button color="primary">Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="danger">Danger</Button>
    </div>
  ),
};

export const AllSizes: Story = {
  name: "Showcase — All Sizes",
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  ),
};

export const AllRadii: Story = {
  name: "Showcase — All Radii",
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center" }}>
      <Button radius="none">None</Button>
      <Button radius="sm">Small</Button>
      <Button radius="md">Medium</Button>
      <Button radius="lg">Large</Button>
      <Button radius="full">Full</Button>
    </div>
  ),
};
