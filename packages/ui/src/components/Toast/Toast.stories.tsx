import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Button } from "../Button";
import { Toast } from "./Toast";
import type { ToastProps, ToastVariant } from "./types";

const VARIANTS: ToastVariant[] = ["success", "error", "warning", "info", "default"];

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
  parameters: { layout: "padded" },
  args: {
    variant: "default",
    title: "Changes saved",
    description: "Your profile is up to date.",
    isVisible: true,
    timeout: 0,
  },
  argTypes: {
    variant: { control: "select", options: VARIANTS },
    icon: { control: false },
  },
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Default: Story = {};

/** The variant sets the color, the icon and how the message is announced. */
export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {VARIANTS.map((variant) => (
        <Toast
          key={variant}
          variant={variant}
          title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} toast`}
          description={`This is a ${variant} message.`}
          timeout={0}
        />
      ))}
    </div>
  ),
};

/** `icon` replaces the default icon and keeps the color and role of the variant. */
export const CustomIcon: Story = {
  args: {
    variant: "error",
    icon: <span aria-hidden="true">🔌</span>,
    title: "You are offline",
    description: "We will try again when the connection is back.",
  },
};

function ToastWithTrigger({ isVisible: _isVisible, onClose, ...props }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "1rem" }}>
      <Button onClick={() => setIsVisible(true)}>Show toast</Button>
      <Toast
        {...props}
        isVisible={isVisible}
        onClose={() => {
          setIsVisible(false);
          onClose?.();
        }}
      />
    </div>
  );
}

/** With `timeout={0}` the Toast stays until the user closes it. */
export const Persistent: Story = {
  args: {
    variant: "error",
    title: "Changes not saved",
    description: "Check your connection and try again.",
    timeout: 0,
  },
  render: (args) => <ToastWithTrigger {...args} />,
};

/**
 * Shows the Toast after an action, as in real use. Choose the variant in the
 * controls to check how a screen reader announces it.
 */
export const ShownByAnAction: Story = {
  args: {
    variant: "success",
    timeout: 5000,
  },
  render: (args) => <ToastWithTrigger {...args} />,
};
