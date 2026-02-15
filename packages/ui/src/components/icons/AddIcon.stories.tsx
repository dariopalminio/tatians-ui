import type { Meta, StoryObj } from "@storybook/react";
import { AddIcon } from "./AddIcon";
import { Button } from "../Button";

const meta = {
  title: "Icons/AddIcon",
  component: AddIcon,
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
} satisfies Meta<typeof AddIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic variants
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    "aria-label": "Add icon",
  },
};

export const Filled: Story = {
  args: {
    filled: true,
    "aria-label": "Add icon (filled)",
  },
};

export const Outline: Story = {
  args: {
    filled: false,
    "aria-label": "Add icon (outline)",
  },
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Small: Story = {
  args: {
    size: 16,
    "aria-label": "Small add icon",
  },
};

export const Medium: Story = {
  args: {
    size: 24,
    "aria-label": "Medium add icon",
  },
};

export const Large: Story = {
  args: {
    size: 32,
    "aria-label": "Large add icon",
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 48,
    "aria-label": "Extra large add icon",
  },
};

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

export const ColorPrimary: Story = {
  name: "Color — Primary Blue",
  args: {
    color: "#3b82f6",
    "aria-label": "Primary add icon",
  },
};

export const ColorDanger: Story = {
  name: "Color — Danger Red",
  args: {
    color: "#ef4444",
    "aria-label": "Danger add icon",
  },
};

export const ColorSuccess: Story = {
  name: "Color — Success Green",
  args: {
    color: "#10b981",
    "aria-label": "Success add icon",
  },
};

// ---------------------------------------------------------------------------
// Showcase
// ---------------------------------------------------------------------------

export const AllSizes: Story = {
  name: "Showcase — All Sizes",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <AddIcon size={16} aria-label="16px" />
      <AddIcon size={20} aria-label="20px" />
      <AddIcon size={24} aria-label="24px" />
      <AddIcon size={32} aria-label="32px" />
      <AddIcon size={48} aria-label="48px" />
    </div>
  ),
};

export const FilledVsOutline: Story = {
  name: "Showcase — Filled vs Outline",
  render: () => (
    <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <AddIcon filled={false} size={32} aria-label="Outline" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Outline</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <AddIcon filled size={32} aria-label="Filled" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Filled</div>
      </div>
    </div>
  ),
};

export const AllColors: Story = {
  name: "Showcase — Color Variants",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <AddIcon color="#3b82f6" size={32} aria-label="Blue" />
      <AddIcon color="#10b981" size={32} aria-label="Green" />
      <AddIcon color="#f59e0b" size={32} aria-label="Orange" />
      <AddIcon color="#ef4444" size={32} aria-label="Red" />
      <AddIcon color="#8b5cf6" size={32} aria-label="Purple" />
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
      <Button color="primary">
        <AddIcon size={20} /> Add Item
      </Button>
      <Button color="success" size="sm">
        <AddIcon size={16} /> Create
      </Button>
      <Button color="secondary" size="lg">
        <AddIcon size={24} /> New
      </Button>
    </div>
  ),
};

export const InIconOnlyButton: Story = {
  name: "Integration — Icon Only Button",
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Button isIconOnly color="primary" aria-label="Add item" size="sm">
        <AddIcon size={16} />
      </Button>
      <Button isIconOnly color="primary" aria-label="Add item">
        <AddIcon size={20} />
      </Button>
      <Button isIconOnly color="primary" aria-label="Add item" size="lg">
        <AddIcon size={24} />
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
        <AddIcon size={32} aria-label="Inherits blue" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (blue)</span>
      </div>
      <div style={{ color: "#ef4444" }}>
        <AddIcon size={32} aria-label="Inherits red" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (red)</span>
      </div>
      <div style={{ color: "#10b981" }}>
        <AddIcon size={32} aria-label="Inherits green" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (green)</span>
      </div>
    </div>
  ),
};
