import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "./Input";
import { Label } from "./Label";
import { HelperText } from "./HelperText";

const meta = {
  title: "Components/Input",
  component: Input,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["outline", "filled"],
      description: "Visual variant of the input",
      table: { defaultValue: { summary: "outline" } },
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
    disabled: {
      control: "boolean",
      description: "Whether the input is disabled",
      table: { defaultValue: { summary: "false" } },
    },
    readOnly: {
      control: "boolean",
      description: "Whether the input is read-only",
      table: { defaultValue: { summary: "false" } },
    },
    isInvalid: {
      control: "boolean",
      description: "Whether the input has an error state",
      table: { defaultValue: { summary: "false" } },
    },
    type: {
      control: "select",
      options: ["text", "email", "password", "search", "tel", "url"],
      description: "HTML input type",
      table: { defaultValue: { summary: "text" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Variant variants
// ---------------------------------------------------------------------------

export const Outline: Story = {
  args: {
    placeholder: "Enter text...",
    variant: "outline",
  },
};

export const Filled: Story = {
  args: {
    placeholder: "Enter text...",
    variant: "filled",
  },
};

// ---------------------------------------------------------------------------
// Size variants
// ---------------------------------------------------------------------------

export const Small: Story = {
  args: {
    placeholder: "Small input",
    size: "sm",
  },
};

export const Medium: Story = {
  args: {
    placeholder: "Medium input",
    size: "md",
  },
};

export const Large: Story = {
  args: {
    placeholder: "Large input",
    size: "lg",
  },
};

// ---------------------------------------------------------------------------
// Radius variants
// ---------------------------------------------------------------------------

export const RadiusNone: Story = {
  name: "Radius — None",
  args: {
    placeholder: "No radius",
    radius: "none",
  },
};

export const RadiusSmall: Story = {
  name: "Radius — Small",
  args: {
    placeholder: "Small radius",
    radius: "sm",
  },
};

export const RadiusMedium: Story = {
  name: "Radius — Medium",
  args: {
    placeholder: "Medium radius",
    radius: "md",
  },
};

export const RadiusLarge: Story = {
  name: "Radius — Large",
  args: {
    placeholder: "Large radius",
    radius: "lg",
  },
};

export const RadiusFull: Story = {
  name: "Radius — Full",
  args: {
    placeholder: "Full radius",
    radius: "full",
  },
};

// ---------------------------------------------------------------------------
// State variants
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: {
    placeholder: "Disabled input",
    disabled: true,
    value: "Cannot edit this",
  },
};

export const ReadOnly: Story = {
  args: {
    placeholder: "Read-only input",
    readOnly: true,
    value: "Read-only value",
  },
};

export const Invalid: Story = {
  args: {
    placeholder: "Invalid input",
    isInvalid: true,
    value: "Invalid value",
  },
};

// ---------------------------------------------------------------------------
// Type variants
// ---------------------------------------------------------------------------

export const TypeEmail: Story = {
  name: "Type — Email",
  args: {
    type: "email",
    placeholder: "you@example.com",
  },
};

export const TypePassword: Story = {
  name: "Type — Password",
  args: {
    type: "password",
    placeholder: "Enter password",
  },
};

export const TypeTel: Story = {
  name: "Type — Tel",
  args: {
    type: "tel",
    placeholder: "(555) 123-4567",
  },
};

// ---------------------------------------------------------------------------
// Composition with Label and HelperText
// ---------------------------------------------------------------------------

export const WithLabel: Story = {
  name: "Composition — With Label",
  render: (args) => (
    <div style={{ width: "320px" }}>
      <Label htmlFor="input-with-label">Email address</Label>
      <Input {...args} id="input-with-label" />
    </div>
  ),
  args: {
    type: "email",
    placeholder: "you@example.com",
  },
};

export const WithHelperText: Story = {
  name: "Composition — With Helper Text",
  render: (args) => (
    <div style={{ width: "320px" }}>
      <Label htmlFor="input-with-helper">Username</Label>
      <Input {...args} id="input-with-helper" />
      <HelperText>Choose a unique username</HelperText>
    </div>
  ),
  args: {
    placeholder: "username",
  },
};

export const WithErrorMessage: Story = {
  name: "Composition — With Error",
  render: (args) => (
    <div style={{ width: "320px" }}>
      <Label htmlFor="input-with-error">Email address</Label>
      <Input {...args} id="input-with-error" />
      <HelperText isError>Please enter a valid email address</HelperText>
    </div>
  ),
  args: {
    type: "email",
    placeholder: "you@example.com",
    isInvalid: true,
    value: "invalid-email",
  },
};

export const CompleteForm: Story = {
  name: "Composition — Complete Form Field",
  render: () => (
    <div style={{ width: "320px", display: "flex", flexDirection: "column", gap: "1rem" }}>
      <div>
        <Label htmlFor="name">Full Name</Label>
        <Input id="name" placeholder="John Doe" />
        <HelperText>Enter your first and last name</HelperText>
      </div>

      <div>
        <Label htmlFor="email-form">Email</Label>
        <Input id="email-form" type="email" placeholder="you@example.com" />
        <HelperText>We'll never share your email</HelperText>
      </div>

      <div>
        <Label htmlFor="password-form">Password</Label>
        <Input id="password-form" type="password" placeholder="Enter password" />
        <HelperText>At least 8 characters</HelperText>
      </div>

      <div>
        <Label htmlFor="invalid-field">Invalid Field</Label>
        <Input id="invalid-field" isInvalid value="invalid-value" />
        <HelperText isError>This field has an error</HelperText>
      </div>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// All variants showcase
// ---------------------------------------------------------------------------

export const AllVariants: Story = {
  name: "Showcase — All Variants",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", minWidth: "320px" }}>
      <Input placeholder="Outline (default)" variant="outline" />
      <Input placeholder="Filled" variant="filled" />
    </div>
  ),
};

export const AllSizes: Story = {
  name: "Showcase — All Sizes",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", minWidth: "320px" }}>
      <Input placeholder="Small" size="sm" />
      <Input placeholder="Medium" size="md" />
      <Input placeholder="Large" size="lg" />
    </div>
  ),
};

export const AllRadii: Story = {
  name: "Showcase — All Radii",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", minWidth: "320px" }}>
      <Input placeholder="None" radius="none" />
      <Input placeholder="Small" radius="sm" />
      <Input placeholder="Medium" radius="md" />
      <Input placeholder="Large" radius="lg" />
      <Input placeholder="Full" radius="full" />
    </div>
  ),
};

export const AllStates: Story = {
  name: "Showcase — All States",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", minWidth: "320px" }}>
      <Input placeholder="Default state" />
      <Input placeholder="Disabled" disabled value="Disabled value" />
      <Input placeholder="Read-only" readOnly value="Read-only value" />
      <Input placeholder="Invalid" isInvalid value="Invalid value" />
    </div>
  ),
};
