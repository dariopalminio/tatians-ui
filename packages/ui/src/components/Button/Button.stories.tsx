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
    appearance: {
      control: "select",
      options: ["solid", "transparent"],
      description: "Visual appearance variant",
      table: { defaultValue: { summary: "solid" } },
    },
    isDisabled: {
      control: "boolean",
      description: "Whether the button is disabled",
      table: { defaultValue: { summary: "false" } },
    },
    isIconOnly: {
      control: "boolean",
      description: "When true, renders only the icon without text. Maintains 44x44px minimum for WCAG compliance.",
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

export const TransparentAllColors: Story = {
  name: "Showcase — Transparent Appearance",
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", alignItems: "center", flexWrap: "wrap" }}>
      <Button appearance="transparent" color="default">Default</Button>
      <Button appearance="transparent" color="primary">Primary</Button>
      <Button appearance="transparent" color="secondary">Secondary</Button>
      <Button appearance="transparent" color="success">Success</Button>
      <Button appearance="transparent" color="warning">Warning</Button>
      <Button appearance="transparent" color="danger">Danger</Button>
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

// ---------------------------------------------------------------------------
// Icon Only Mode
// ---------------------------------------------------------------------------

// Simple icon component for demos
const PlusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const TrashIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

const EditIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

export const IconOnly: Story = {
  name: "Icon Only — Primary",
  args: {
    isIconOnly: true,
    "aria-label": "Add item",
    children: <PlusIcon />,
  },
};

export const IconOnlyVariants: Story = {
  name: "Icon Only — All Color Variants",
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Button isIconOnly color="primary" aria-label="Add">
        <PlusIcon />
      </Button>
      <Button isIconOnly color="secondary" aria-label="Edit">
        <EditIcon />
      </Button>
      <Button isIconOnly color="danger" aria-label="Delete">
        <TrashIcon />
      </Button>
      <Button isIconOnly color="success" aria-label="Save">
        <PlusIcon />
      </Button>
      <Button isIconOnly color="warning" aria-label="Warning">
        <EditIcon />
      </Button>
    </div>
  ),
};

export const IconOnlySizes: Story = {
  name: "Icon Only — All Sizes",
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Button isIconOnly size="sm" aria-label="Add small">
        <PlusIcon />
      </Button>
      <Button isIconOnly size="md" aria-label="Add medium">
        <PlusIcon />
      </Button>
      <Button isIconOnly size="lg" aria-label="Add large">
        <PlusIcon />
      </Button>
    </div>
  ),
};

export const IconOnlyDisabled: Story = {
  name: "Icon Only — Disabled State",
  args: {
    isIconOnly: true,
    isDisabled: true,
    "aria-label": "Add item (disabled)",
    children: <PlusIcon />,
  },
};

export const IconOnlyEmptyPlaceholder: Story = {
  name: "Icon Only — Empty (Placeholder)",
  args: {
    isIconOnly: true,
    "aria-label": "Button without icon",
  },
};
