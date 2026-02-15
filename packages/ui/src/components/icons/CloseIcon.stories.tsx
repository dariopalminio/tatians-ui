import type { Meta, StoryObj } from "@storybook/react";
import { CloseIcon } from "./CloseIcon";
import { Button } from "../Button";

const meta = {
  title: "Icons/CloseIcon",
  component: CloseIcon,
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
} satisfies Meta<typeof CloseIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic variants
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    "aria-label": "Close icon",
  },
};

export const Filled: Story = {
  args: {
    filled: true,
    "aria-label": "Close icon (filled)",
  },
};

export const Outline: Story = {
  args: {
    filled: false,
    "aria-label": "Close icon (outline)",
  },
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Small: Story = {
  args: {
    size: 16,
    "aria-label": "Small close icon",
  },
};

export const Medium: Story = {
  args: {
    size: 24,
    "aria-label": "Medium close icon",
  },
};

export const Large: Story = {
  args: {
    size: 32,
    "aria-label": "Large close icon",
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 48,
    "aria-label": "Extra large close icon",
  },
};

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

export const ColorDefault: Story = {
  name: "Color — Default Gray",
  args: {
    color: "#6b7280",
    "aria-label": "Default close icon",
  },
};

export const ColorDanger: Story = {
  name: "Color — Danger Red",
  args: {
    color: "#ef4444",
    "aria-label": "Danger close icon",
  },
};

export const ColorWhite: Story = {
  name: "Color — White (Dark Background)",
  args: {
    color: "#ffffff",
    "aria-label": "White close icon",
  },
  decorators: [
    (Story) => (
      <div style={{ padding: "2rem", backgroundColor: "#1f2937", borderRadius: "8px" }}>
        <Story />
      </div>
    ),
  ],
};

// ---------------------------------------------------------------------------
// Showcase
// ---------------------------------------------------------------------------

export const AllSizes: Story = {
  name: "Showcase — All Sizes",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <CloseIcon size={16} aria-label="16px" />
      <CloseIcon size={20} aria-label="20px" />
      <CloseIcon size={24} aria-label="24px" />
      <CloseIcon size={32} aria-label="32px" />
      <CloseIcon size={48} aria-label="48px" />
    </div>
  ),
};

export const FilledVsOutline: Story = {
  name: "Showcase — Filled vs Outline",
  render: () => (
    <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <CloseIcon filled={false} size={32} aria-label="Outline" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Outline</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <CloseIcon filled size={32} aria-label="Filled" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Filled</div>
      </div>
    </div>
  ),
};

export const AllColors: Story = {
  name: "Showcase — Color Variants",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <CloseIcon color="#6b7280" size={32} aria-label="Gray" />
      <CloseIcon color="#ef4444" size={32} aria-label="Red" />
      <CloseIcon color="#1f2937" size={32} aria-label="Dark" />
      <CloseIcon color="#9ca3af" size={32} aria-label="Light Gray" />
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
        <CloseIcon size={20} /> Close
      </Button>
      <Button color="danger" size="sm">
        <CloseIcon size={16} /> Dismiss
      </Button>
      <Button color="default" size="lg">
        <CloseIcon size={24} /> Cancel
      </Button>
    </div>
  ),
};

export const InIconOnlyButton: Story = {
  name: "Integration — Icon Only Button",
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Button isIconOnly color="secondary" aria-label="Close" size="sm">
        <CloseIcon size={16} />
      </Button>
      <Button isIconOnly color="secondary" aria-label="Close">
        <CloseIcon size={20} />
      </Button>
      <Button isIconOnly color="secondary" aria-label="Close" size="lg">
        <CloseIcon size={24} />
      </Button>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Modal/Dialog Context
// ---------------------------------------------------------------------------

export const ModalCloseButton: Story = {
  name: "Context — Modal Close Button",
  render: () => (
    <div style={{ 
      position: "relative",
      padding: "2rem",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      backgroundColor: "#ffffff",
      minWidth: "400px"
    }}>
      <div style={{ 
        position: "absolute",
        top: "1rem",
        right: "1rem"
      }}>
        <Button isIconOnly color="secondary" aria-label="Close modal" size="sm">
          <CloseIcon size={16} />
        </Button>
      </div>
      <h3 style={{ marginTop: 0 }}>Modal Title</h3>
      <p>Modal content goes here...</p>
    </div>
  ),
};

export const ToastCloseButton: Story = {
  name: "Context — Toast Notification",
  render: () => (
    <div style={{ 
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1rem",
      border: "1px solid #10b981",
      borderRadius: "8px",
      backgroundColor: "#d1fae5",
      minWidth: "350px"
    }}>
      <div style={{ flex: 1 }}>
        <strong>Success!</strong> Your changes have been saved.
      </div>
      <Button isIconOnly color="success" aria-label="Dismiss notification" size="sm">
        <CloseIcon size={16} />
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
      <div style={{ color: "#6b7280" }}>
        <CloseIcon size={32} aria-label="Inherits gray" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (gray)</span>
      </div>
      <div style={{ color: "#ef4444" }}>
        <CloseIcon size={32} aria-label="Inherits red" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (red)</span>
      </div>
      <div style={{ color: "#1f2937" }}>
        <CloseIcon size={32} aria-label="Inherits dark" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (dark)</span>
      </div>
    </div>
  ),
};
