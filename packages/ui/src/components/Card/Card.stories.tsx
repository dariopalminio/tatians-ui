import type { Meta, StoryObj } from "@storybook/react";
import { Card, CardHeader, CardBody, CardFooter } from "./Card";

const meta = {
  title: "Components/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    isBlurred: {
      control: "boolean",
      description: "Apply backdrop blur to the card base",
      table: { defaultValue: { summary: "false" } },
    },
    isFooterBlurred: {
      control: "boolean",
      description: "Apply backdrop blur to the card footer",
      table: { defaultValue: { summary: "false" } },
    },
    isPressable: {
      control: "boolean",
      description: "Make the card interactive (pressable)",
      table: { defaultValue: { summary: "false" } },
    },
    isDisabled: {
      control: "boolean",
      description: "Disable the card, preventing onPress",
      table: { defaultValue: { summary: "false" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
    onPress: { action: "pressed" },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic usage
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {},
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <CardHeader>
        <p style={{ fontWeight: "bold", margin: 0 }}>Card Title</p>
        <p style={{ color: "var(--ui-fg-muted)", fontSize: "0.875rem", margin: 0 }}>tatians.com</p>
      </CardHeader>
      <CardBody>
        <p style={{ margin: 0, color: "var(--ui-fg-default)" }}>
          Make beautiful websites regardless of your design experience.
        </p>
      </CardBody>
      <CardFooter>
        <a href="#" style={{ fontSize: "0.75rem", color: "var(--ui-fg-link)" }}>
          Visit source on GitHub ↗
        </a>
      </CardFooter>
    </Card>
  ),
};

// ---------------------------------------------------------------------------
// Slots showcase
// ---------------------------------------------------------------------------

export const WithAllSlots: Story = {
  args: {},
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <CardHeader>
        <p style={{ fontWeight: "bold", margin: 0 }}>Header Slot</p>
      </CardHeader>
      <CardBody>
        <p style={{ margin: 0 }}>Body Slot — main content area.</p>
      </CardBody>
      <CardFooter>
        <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--ui-fg-muted)" }}>Footer Slot</p>
      </CardFooter>
    </Card>
  ),
};

export const BodyOnly: Story = {
  args: {},
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <CardBody>
        <p style={{ margin: 0 }}>A card with only a body slot.</p>
      </CardBody>
    </Card>
  ),
};

// ---------------------------------------------------------------------------
// Blur variants (US2)
// ---------------------------------------------------------------------------

export const Blurred: Story = {
  args: { isBlurred: true },
  parameters: {
    backgrounds: {
      default: "gradient",
      values: [{ name: "gradient", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }],
    },
  },
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <CardHeader>
        <p style={{ fontWeight: "bold", margin: 0 }}>Blurred Card</p>
      </CardHeader>
      <CardBody>
        <p style={{ margin: 0 }}>The base container has backdrop blur applied.</p>
      </CardBody>
    </Card>
  ),
};

export const FooterBlurred: Story = {
  args: { isFooterBlurred: true },
  parameters: {
    backgrounds: {
      default: "gradient",
      values: [{ name: "gradient", value: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }],
    },
  },
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <CardBody>
        <p style={{ margin: 0 }}>Card body content is unaffected by footer blur.</p>
      </CardBody>
      <CardFooter>
        <p style={{ margin: 0, fontSize: "0.75rem" }}>This footer has blur applied.</p>
      </CardFooter>
    </Card>
  ),
};

// ---------------------------------------------------------------------------
// Pressable (US3)
// ---------------------------------------------------------------------------

export const Pressable: Story = {
  args: { isPressable: true },
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <CardHeader>
        <p style={{ fontWeight: "bold", margin: 0 }}>Pressable Card</p>
      </CardHeader>
      <CardBody>
        <p style={{ margin: 0 }}>Click or press Enter/Space to activate.</p>
      </CardBody>
    </Card>
  ),
};

export const PressableDisabled: Story = {
  args: { isPressable: true, isDisabled: true },
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <CardHeader>
        <p style={{ fontWeight: "bold", margin: 0 }}>Disabled Card</p>
      </CardHeader>
      <CardBody>
        <p style={{ margin: 0 }}>This pressable card is disabled.</p>
      </CardBody>
    </Card>
  ),
};
