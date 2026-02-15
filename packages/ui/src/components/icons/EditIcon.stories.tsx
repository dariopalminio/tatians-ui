import type { Meta, StoryObj } from "@storybook/react";
import { EditIcon } from "./EditIcon";
import { Button } from "../Button";

const meta = {
  title: "Icons/EditIcon",
  component: EditIcon,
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
} satisfies Meta<typeof EditIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic variants
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    "aria-label": "Edit icon",
  },
};

export const Filled: Story = {
  args: {
    filled: true,
    "aria-label": "Edit icon (filled)",
  },
};

export const Outline: Story = {
  args: {
    filled: false,
    "aria-label": "Edit icon (outline)",
  },
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Small: Story = {
  args: {
    size: 16,
    "aria-label": "Small edit icon",
  },
};

export const Medium: Story = {
  args: {
    size: 24,
    "aria-label": "Medium edit icon",
  },
};

export const Large: Story = {
  args: {
    size: 32,
    "aria-label": "Large edit icon",
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 48,
    "aria-label": "Extra large edit icon",
  },
};

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

export const ColorPrimary: Story = {
  name: "Color — Primary Blue",
  args: {
    color: "#3b82f6",
    "aria-label": "Primary edit icon",
  },
};

export const ColorSecondary: Story = {
  name: "Color — Secondary Gray",
  args: {
    color: "#6b7280",
    "aria-label": "Secondary edit icon",
  },
};

export const ColorWarning: Story = {
  name: "Color — Warning Orange",
  args: {
    color: "#f59e0b",
    "aria-label": "Warning edit icon",
  },
};

// ---------------------------------------------------------------------------
// Showcase
// ---------------------------------------------------------------------------

export const AllSizes: Story = {
  name: "Showcase — All Sizes",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <EditIcon size={16} aria-label="16px" />
      <EditIcon size={20} aria-label="20px" />
      <EditIcon size={24} aria-label="24px" />
      <EditIcon size={32} aria-label="32px" />
      <EditIcon size={48} aria-label="48px" />
    </div>
  ),
};

export const FilledVsOutline: Story = {
  name: "Showcase — Filled vs Outline",
  render: () => (
    <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <EditIcon filled={false} size={32} aria-label="Outline" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Outline</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <EditIcon filled size={32} aria-label="Filled" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Filled</div>
      </div>
    </div>
  ),
};

export const AllColors: Story = {
  name: "Showcase — Color Variants",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <EditIcon color="#3b82f6" size={32} aria-label="Blue" />
      <EditIcon color="#10b981" size={32} aria-label="Green" />
      <EditIcon color="#f59e0b" size={32} aria-label="Orange" />
      <EditIcon color="#ef4444" size={32} aria-label="Red" />
      <EditIcon color="#8b5cf6" size={32} aria-label="Purple" />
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
      <Button color="secondary">
        <EditIcon size={20} /> Edit
      </Button>
      <Button color="primary" size="sm">
        <EditIcon size={16} /> Modify
      </Button>
      <Button color="warning" size="lg">
        <EditIcon size={24} /> Update
      </Button>
    </div>
  ),
};

export const InIconOnlyButton: Story = {
  name: "Integration — Icon Only Button",
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Button isIconOnly color="secondary" aria-label="Edit" size="sm">
        <EditIcon size={16} />
      </Button>
      <Button isIconOnly color="secondary" aria-label="Edit">
        <EditIcon size={20} />
      </Button>
      <Button isIconOnly color="secondary" aria-label="Edit" size="lg">
        <EditIcon size={24} />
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
      <div style={{ color: "#3b82f6" }}>
        <EditIcon size={32} aria-label="Inherits blue" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (blue)</span>
      </div>
      <div style={{ color: "#f59e0b" }}>
        <EditIcon size={32} aria-label="Inherits orange" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (orange)</span>
      </div>
      <div style={{ color: "#6b7280" }}>
        <EditIcon size={32} aria-label="Inherits gray" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (gray)</span>
      </div>
    </div>
  ),
};
