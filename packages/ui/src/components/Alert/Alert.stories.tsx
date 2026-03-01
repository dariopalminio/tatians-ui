import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
  parameters: { layout: "padded" },
  args: {
    title: "Alert title",
    description: "This is an alert description providing more context.",
    isVisible: true,
    closeable: true,
    color: "default",
    variant: "flat",
    radius: "md",
  },
  argTypes: {
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "success", "warning", "danger"],
    },
    variant: {
      control: "select",
      options: ["solid", "bordered", "flat", "faded"],
    },
    radius: {
      control: "select",
      options: ["none", "sm", "md", "lg", "full"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {};

export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {(["default", "primary", "secondary", "success", "warning", "danger"] as const).map(
        (color) => (
          <Alert
            key={color}
            color={color}
            variant="flat"
            title={`${color.charAt(0).toUpperCase() + color.slice(1)} alert`}
            description={`This is a ${color} alert message.`}
            testId={`alert-color-${color}`}
          />
        )
      )}
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {(["solid", "bordered", "flat", "faded"] as const).map((variant) => (
        <Alert
          key={variant}
          color="primary"
          variant={variant}
          title={`${variant.charAt(0).toUpperCase() + variant.slice(1)} variant`}
          description={`Alert with "${variant}" visual variant.`}
          testId={`alert-variant-${variant}`}
        />
      ))}
    </div>
  ),
};

export const WithoutCloseButton: Story = {
  args: {
    closeable: false,
    color: "warning",
    title: "Non-dismissable alert",
    description: "This alert cannot be closed by the user.",
  },
};

export const TitleOnly: Story = {
  args: {
    title: "Alert with title only",
    description: undefined,
  },
};

export const DescriptionOnly: Story = {
  args: {
    title: undefined,
    description: "Alert with description only — no title.",
  },
};

export const ControlledVisibility: Story = {
  render: () => {
    const [visible, setVisible] = useState(true);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {visible ? (
          <Alert
            color="success"
            title="Controlled alert"
            description="Click the X to dismiss this alert."
            isVisible={visible}
            onVisibleChange={setVisible}
            testId="alert-controlled"
          />
        ) : (
          <p style={{ color: "var(--ui-fg-muted)" }}>
            Alert dismissed.{" "}
            <button onClick={() => setVisible(true)}>Show again</button>
          </p>
        )}
      </div>
    );
  },
};

export const CustomStyles: Story = {
  args: {
    color: "danger",
    title: "Custom styled alert",
    description: "The title has extra bold styling via customStyles.",
    customStyles: { title: "custom-bold-title" },
  },
};
