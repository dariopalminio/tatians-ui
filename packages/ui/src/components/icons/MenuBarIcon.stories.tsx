import type { Meta, StoryObj } from "@storybook/react";
import { MenuBarIcon } from "./MenuBarIcon";
import { Button } from "../Button";

const meta = {
  title: "Icons/MenuBarIcon",
  component: MenuBarIcon,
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
} satisfies Meta<typeof MenuBarIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic variants
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    "aria-label": "Menu icon",
  },
};

export const Filled: Story = {
  args: {
    filled: true,
    "aria-label": "Menu icon (filled)",
  },
};

export const Outline: Story = {
  args: {
    filled: false,
    "aria-label": "Menu icon (outline)",
  },
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Small: Story = {
  args: {
    size: 16,
    "aria-label": "Small menu icon",
  },
};

export const Medium: Story = {
  args: {
    size: 24,
    "aria-label": "Medium menu icon",
  },
};

export const Large: Story = {
  args: {
    size: 32,
    "aria-label": "Large menu icon",
  },
};

export const ExtraLarge: Story = {
  args: {
    size: 48,
    "aria-label": "Extra large menu icon",
  },
};

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

export const ColorDefault: Story = {
  name: "Color — Default Gray",
  args: {
    color: "#6b7280",
    "aria-label": "Default menu icon",
  },
};

export const ColorPrimary: Story = {
  name: "Color — Primary Blue",
  args: {
    color: "#3b82f6",
    "aria-label": "Primary menu icon",
  },
};

export const ColorWhite: Story = {
  name: "Color — White (Dark Background)",
  args: {
    color: "#ffffff",
    "aria-label": "White menu icon",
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
      <MenuBarIcon size={16} aria-label="16px" />
      <MenuBarIcon size={20} aria-label="20px" />
      <MenuBarIcon size={24} aria-label="24px" />
      <MenuBarIcon size={32} aria-label="32px" />
      <MenuBarIcon size={48} aria-label="48px" />
    </div>
  ),
};

export const FilledVsOutline: Story = {
  name: "Showcase — Filled vs Outline",
  render: () => (
    <div style={{ display: "flex", gap: "2rem", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <MenuBarIcon filled={false} size={32} aria-label="Outline" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Outline (1.5px)</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <MenuBarIcon filled size={32} aria-label="Filled" />
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Filled (2px)</div>
      </div>
    </div>
  ),
};

export const AllColors: Story = {
  name: "Showcase — Color Variants",
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <MenuBarIcon color="#6b7280" size={32} aria-label="Gray" />
      <MenuBarIcon color="#3b82f6" size={32} aria-label="Blue" />
      <MenuBarIcon color="#1f2937" size={32} aria-label="Dark" />
      <MenuBarIcon color="#10b981" size={32} aria-label="Green" />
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
        <MenuBarIcon size={20} /> Menu
      </Button>
      <Button color="secondary" size="sm">
        <MenuBarIcon size={16} /> Options
      </Button>
      <Button color="default" size="lg">
        <MenuBarIcon size={24} /> Navigation
      </Button>
    </div>
  ),
};

export const InIconOnlyButton: Story = {
  name: "Integration — Icon Only Button",
  render: () => (
    <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
      <Button isIconOnly color="primary" aria-label="Open menu" size="sm">
        <MenuBarIcon size={16} />
      </Button>
      <Button isIconOnly color="primary" aria-label="Open menu">
        <MenuBarIcon size={20} />
      </Button>
      <Button isIconOnly color="primary" aria-label="Open menu" size="lg">
        <MenuBarIcon size={24} />
      </Button>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Navbar/Header Context
// ---------------------------------------------------------------------------

export const NavbarExample: Story = {
  name: "Context — Navbar",
  render: () => (
    <div style={{ 
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1rem 1.5rem",
      backgroundColor: "#ffffff",
      borderBottom: "1px solid #e5e7eb",
      minWidth: "600px"
    }}>
      <div style={{ fontSize: "1.25rem", fontWeight: "600" }}>
        Brand Logo
      </div>
      <nav style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
        <a href="#" style={{ color: "#6b7280" }}>Home</a>
        <a href="#" style={{ color: "#6b7280" }}>About</a>
        <a href="#" style={{ color: "#6b7280" }}>Contact</a>
      </nav>
      <Button isIconOnly color="primary" aria-label="Toggle mobile menu">
        <MenuBarIcon size={24} />
      </Button>
    </div>
  ),
};

export const MobileNavToggle: Story = {
  name: "Context — Mobile Navigation Toggle",
  render: () => (
    <div style={{ 
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1rem",
      backgroundColor: "#1f2937",
      color: "#ffffff",
      minWidth: "350px"
    }}>
      <div style={{ fontSize: "1.125rem", fontWeight: "600" }}>
        App Name
      </div>
      <Button isIconOnly color="secondary" aria-label="Toggle navigation">
        <MenuBarIcon size={24} color="#ffffff" />
      </Button>
    </div>
  ),
};

export const SidebarToggle: Story = {
  name: "Context — Sidebar Toggle",
  render: () => (
    <div style={{ 
      display: "flex",
      gap: "1rem",
      alignItems: "flex-start"
    }}>
      <div style={{
        padding: "1rem",
        backgroundColor: "#f9fafb",
        borderRight: "1px solid #e5e7eb",
        minHeight: "300px"
      }}>
        <Button isIconOnly color="secondary" aria-label="Toggle sidebar" size="sm">
          <MenuBarIcon size={20} />
        </Button>
        <div style={{ marginTop: "1rem", fontSize: "0.875rem", color: "#6b7280" }}>
          Sidebar content...
        </div>
      </div>
      <div style={{ flex: 1, padding: "1rem" }}>
        <h3 style={{ marginTop: 0 }}>Main Content</h3>
        <p>Content area...</p>
      </div>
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
        <MenuBarIcon size={32} aria-label="Inherits blue" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (blue)</span>
      </div>
      <div style={{ color: "#1f2937" }}>
        <MenuBarIcon size={32} aria-label="Inherits dark" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (dark)</span>
      </div>
      <div style={{ color: "#6b7280" }}>
        <MenuBarIcon size={32} aria-label="Inherits gray" />
        <span style={{ marginLeft: "0.5rem" }}>Inherits parent color (gray)</span>
      </div>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Animation States (for menu open/close)
// ---------------------------------------------------------------------------

export const MenuStates: Story = {
  name: "States — Menu Closed and Open",
  render: () => (
    <div style={{ display: "flex", gap: "3rem", alignItems: "center" }}>
      <div style={{ textAlign: "center" }}>
        <Button isIconOnly color="primary" aria-label="Menu closed">
          <MenuBarIcon size={32} />
        </Button>
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Menu Closed</div>
      </div>
      <div style={{ textAlign: "center" }}>
        <Button isIconOnly color="primary" aria-label="Menu open">
          <MenuBarIcon size={32} style={{ transform: "rotate(90deg)", transition: "transform 0.3s" }} />
        </Button>
        <div style={{ marginTop: "0.5rem", fontSize: "0.875rem" }}>Menu Open (rotated)</div>
      </div>
    </div>
  ),
};
