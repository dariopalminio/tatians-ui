import type { Meta, StoryObj } from "@storybook/react";
import { Checkbox } from "./Checkbox";
import type { CheckboxProps } from "./types";
import { useState } from "react";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
    },
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "success", "warning", "danger"],
    },
    radius: {
      control: "select",
      options: ["none", "sm", "md", "lg", "full"],
    },
    isDisabled: {
      control: "boolean",
    },
    lineThrough: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

/** Checkbox that keeps its own state. `isSelected` is the initial one. */
const CheckboxWithState = ({ isSelected: isInitiallySelected = false, ...args }: CheckboxProps) => {
  const [isSelected, setIsSelected] = useState(isInitiallySelected);
  return (
    <Checkbox
      {...args}
      isSelected={isSelected}
      onValueChange={setIsSelected}
    />
  );
};

export const Default: Story = {
  render: (args) => <CheckboxWithState {...args} />,
  args: {
    children: "Accept terms and conditions",
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <CheckboxWithState size="sm">Small Checkbox</CheckboxWithState>
      <CheckboxWithState size="md">Medium Checkbox (Default)</CheckboxWithState>
      <CheckboxWithState size="lg">Large Checkbox</CheckboxWithState>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <CheckboxWithState color="default" isSelected>Default</CheckboxWithState>
      <CheckboxWithState color="primary" isSelected>Primary</CheckboxWithState>
      <CheckboxWithState color="secondary" isSelected>Secondary</CheckboxWithState>
      <CheckboxWithState color="success" isSelected>Success</CheckboxWithState>
      <CheckboxWithState color="warning" isSelected>Warning</CheckboxWithState>
      <CheckboxWithState color="danger" isSelected>Danger</CheckboxWithState>
    </div>
  ),
};

export const Radii: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <CheckboxWithState radius="none">No Radius</CheckboxWithState>
      <CheckboxWithState radius="sm">Small Radius</CheckboxWithState>
      <CheckboxWithState radius="md">Medium Radius</CheckboxWithState>
      <CheckboxWithState radius="lg">Large Radius</CheckboxWithState>
      <CheckboxWithState radius="full">Full Radius</CheckboxWithState>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Checkbox isDisabled>Disabled Unchecked</Checkbox>
      <Checkbox isDisabled isSelected>Disabled Checked</Checkbox>
    </div>
  ),
};

export const LineThrough: Story = {
  render: () => (
    <CheckboxWithState lineThrough>
      Mark as completed
    </CheckboxWithState>
  ),
};

export const WithoutLabel: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <CheckboxWithState ariaLabel="Select option 1" />
      <CheckboxWithState ariaLabel="Select option 2" color="success" />
      <CheckboxWithState ariaLabel="Select option 3" radius="full" />
    </div>
  ),
};
