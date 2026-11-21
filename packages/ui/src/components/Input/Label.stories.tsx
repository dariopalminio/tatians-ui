import type { Meta, StoryObj } from "@storybook/react";
import { Label } from "./Label";
import { Input } from "./Input";
import { HelperText } from "./HelperText";

const meta = {
  title: "Components/Label",
  component: Label,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    children: {
      control: "text",
      description: "Label text content",
    },
    htmlFor: {
      control: "text",
      description: "ID of the associated control (`for` attribute)",
    },
    placement: {
      control: "select",
      options: ["outside", "outside-top", "outside-left", "inside"],
      description: "Positioning of the label relative to the input",
      table: { defaultValue: { summary: "outside-top" } },
    },
    isFloating: {
      control: "boolean",
      description: 'Floating animation, only relevant with placement="inside"',
      table: { defaultValue: { summary: "false" } },
    },
    isRequired: {
      control: "boolean",
      description: "Applies `ui-label--required` and renders the asterisk indicator",
      table: { defaultValue: { summary: "false" } },
    },
    isDisabled: {
      control: "boolean",
      description: "Applies `ui-label--disabled` (dimmed text, not-allowed cursor)",
      table: { defaultValue: { summary: "false" } },
    },
    isInvalid: {
      control: "boolean",
      description: "Applies `ui-label--invalid` (text painted with `--ui-status-error`)",
      table: { defaultValue: { summary: "false" } },
    },
    hideRequiredIndicator: {
      control: "boolean",
      description: "Hides the asterisk while keeping the `ui-label--required` class",
      table: { defaultValue: { summary: "false" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
      table: { defaultValue: { summary: "ui-label" } },
    },
  },
} satisfies Meta<typeof Label>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Default
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    children: "Email Address",
    htmlFor: "story-label-default",
  },
};

// ---------------------------------------------------------------------------
// States
// ---------------------------------------------------------------------------

export const Required: Story = {
  name: "State — Required",
  args: {
    children: "Email Address",
    htmlFor: "story-label-required",
    isRequired: true,
  },
};

export const Disabled: Story = {
  name: "State — Disabled",
  args: {
    children: "Email Address",
    htmlFor: "story-label-disabled",
    isDisabled: true,
  },
};

export const Invalid: Story = {
  name: "State — Invalid",
  args: {
    children: "Password",
    htmlFor: "story-label-invalid",
    isInvalid: true,
  },
};

export const RequiredAndInvalid: Story = {
  name: "State — Required + Invalid",
  args: {
    children: "Password",
    htmlFor: "story-label-required-invalid",
    isRequired: true,
    isInvalid: true,
  },
};

export const RequiredWithHiddenIndicator: Story = {
  name: "State — Required with hidden indicator",
  args: {
    children: "Preferences",
    htmlFor: "story-label-hidden-indicator",
    isRequired: true,
    hideRequiredIndicator: true,
  },
};

// ---------------------------------------------------------------------------
// Showcase — the three states side by side (story requirement)
// ---------------------------------------------------------------------------

export const AllStates: Story = {
  name: "Showcase — All States",
  args: { children: "Label" },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", width: "320px" }}>
      <div>
        <Label htmlFor="showcase-default">Default</Label>
        <Input id="showcase-default" placeholder="No state" />
      </div>

      <div>
        <Label htmlFor="showcase-required" isRequired>
          Required
        </Label>
        <Input id="showcase-required" placeholder="Mandatory field" />
      </div>

      <div>
        <Label htmlFor="showcase-disabled" isDisabled>
          Disabled
        </Label>
        <Input id="showcase-disabled" disabled value="Cannot edit this" />
      </div>

      <div>
        <Label htmlFor="showcase-invalid" isInvalid>
          Invalid
        </Label>
        <Input id="showcase-invalid" isInvalid value="Wrong value" aria-describedby="showcase-invalid-error" />
        <HelperText id="showcase-invalid-error" isError>
          This value is not valid
        </HelperText>
      </div>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Composition with Input
// ---------------------------------------------------------------------------

export const WithInput: Story = {
  name: "Composition — Required field with Input",
  args: { children: "Email Address" },
  render: () => (
    <div style={{ width: "320px" }}>
      <Label htmlFor="composition-email" isRequired>
        Email Address
      </Label>
      <Input id="composition-email" type="email" placeholder="you@example.com" />
      <HelperText>We&apos;ll never share your email</HelperText>
    </div>
  ),
};
