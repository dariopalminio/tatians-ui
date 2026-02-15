import type { Meta, StoryObj } from "@storybook/react";
import { TrashIcon } from "./TrashIcon";
import { Button } from "../Button";

const meta = {
  title: "Icons/TrashIcon",
  component: TrashIcon,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    filled: {
      control: "boolean",
      description: "Thicker stroke (2px) when true, thinner (1.5px) when false",
      table: { defaultValue: { summary: "false" } },
    },
    size: {
      control: { type: "number", min: 12, max: 64, step: 4 },
      description: "Size in pixels or CSS length string",
      table: { defaultValue: { summary: "24" } },
    },
    color: {
      control: "color",
      description: "Icon color (defaults to currentColor)",
    },
    "aria-label": {
      control: "text",
      description: "Accessible label (adds role='img')",
    },
  },
} satisfies Meta<typeof TrashIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic variants
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    "aria-label": "Delete icon",
  },
};

export const Filled: Story = {
  args: {
    filled: true,
    "aria-label": "Delete icon (filled)",
  },
};

export const Outline: Story = {
  args: {
    filled: false,
    "aria-label": "Delete icon (outline)",
  },
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Small: Story = {
  args: {
    size: 16,
    "aria-label": "Small delete icon",
  },
};

export const Medium: Story = {
  args: {
    size: 24,
    "aria-label": "Medium delete icon",
  },
};

export const Large: Story = {
  args: {
    size: 32,
    "aria-label": "Large delete icon",
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 48,
    "aria-label": "Extra large delete icon",
  },
};

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

export const ColorDanger: Story = {
  name: "Color — Danger Red",
  args: {
    color: "#ef4444",
    "aria-label": "Danger delete icon",
  },
};

export const ColorWarning: Story = {
  name: "Color — Warning Orange",
  args: {
    color: "#f59e0b",
    "aria-label": "Warning delete icon",
  },
};

export const ColorSecondary: Story = {
  name: "Color — Secondary Gray",
  args: {
    color: "#6b7280",
    "aria-label": "Secondary delete icon",
  },
};

// ---------------------------------------------------------------------------
// Showcase
// ---------------------------------------------------------------------------

export const AllSizes: Story = {
  name: "Showcase — All Sizes",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <TrashIcon size={16} aria-label="16px" />
      <TrashIcon size={20} aria-label="20px" />
      <TrashIcon size={24} aria-label="24px" />
      <TrashIcon size={32} aria-label="32px" />
      <TrashIcon size={48} aria-label="48px" />
    </div>
  ),
};

export const FilledVsOutline: Story = {
  name: "Showcase — Filled vs Outline",
  render: () => (
    <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <TrashIcon filled={false} size={32} aria-label="Outline" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Outline</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <TrashIcon filled size={32} aria-label="Filled" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Filled</div>
      </div>
    </div>
  ),
};

export const AllColors: Story = {
  name: "Showcase — Color Variants",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <TrashIcon color="#ef4444" size={32} aria-label="Red" />
      <TrashIcon color="#f59e0b" size={32} aria-label="Orange" />
      <TrashIcon color="#6b7280" size={32} aria-label="Gray" />
      <TrashIcon color="#dc2626" size={32} aria-label="Dark Red" />
      <TrashIcon color="#991b1b" size={32} aria-label="Darker Red" />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Integration with Button
// ---------------------------------------------------------------------------

export const InButton: Story = {
  name: "Integration — In Button",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", flexDirection: "column", alignItems: "flex-start" }}>
      <Button color="danger">
        <TrashIcon size={20} /> Delete
      </Button>
      <Button color="danger" size="sm">
        <TrashIcon size={16} /> Remove
      </Button>
      <Button color="warning" size="lg">
        <TrashIcon size={24} /> Discard
      </Button>
    </div>
  ),
};

export const InIconOnlyButton: Story = {
  name: "Integration — Icon Only Button",
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Button isIconOnly color="danger" aria-label="Delete" size="sm">
        <TrashIcon size={16} />
      </Button>
      <Button isIconOnly color="danger" aria-label="Delete">
        <TrashIcon size={20} />
      </Button>
      <Button isIconOnly color="danger" aria-label="Delete" size="lg">
        <TrashIcon size={24} />
      </Button>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Inherited Color (currentColor)
// ---------------------------------------------------------------------------

export const InheritedColor: Story = {
  name: "Inherited Color (currentColor)",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", flexDirection: "column" }}>
      <div style={{ color: "#ef4444" }}>
        <TrashIcon size={32} aria-label="Inherits red" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (red)</span>
      </div>
      <div style={{ color: "#f59e0b" }}>
        <TrashIcon size={32} aria-label="Inherits orange" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (orange)</span>
      </div>
      <div style={{ color: "#6b7280" }}>
        <TrashIcon size={32} aria-label="Inherits gray" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (gray)</span>
      </div>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Dangerous Actions Context
// ---------------------------------------------------------------------------

export const DangerousActions: Story = {
  name: "Context — Dangerous Actions",
  render: () => (
    <div style={{ 
      display: "flex", 
      gap: "1rem", 
      padding: "1.5rem", 
      border: "2px solid #fee2e2",
      borderRadius: "8px",
      backgroundColor: "#fef2f2"
    }}>
      <Button color="danger" isIconOnly aria-label="Delete item">
        <TrashIcon size={20} />
      </Button>
      <Button color="danger">
        <TrashIcon size={20} /> Delete Item
      </Button>
      <Button color="warning">
        <TrashIcon size={20} /> Move to Trash
      </Button>
    </div>
  ),
};
