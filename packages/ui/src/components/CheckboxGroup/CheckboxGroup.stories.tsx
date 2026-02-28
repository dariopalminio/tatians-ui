import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { CheckboxGroup } from "./CheckboxGroup";
import { Checkbox } from "../Checkbox/Checkbox";

const meta: Meta<typeof CheckboxGroup> = {
  title: "Components/CheckboxGroup",
  component: CheckboxGroup,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["vertical", "horizontal"],
    },
    color: {
      control: "select",
      options: [
        "default",
        "primary",
        "secondary",
        "success",
        "warning",
        "danger",
      ],
    },
    isDisabled: { control: "boolean" },
    isRequired: { control: "boolean" },
    isInvalid: { control: "boolean" },
    label: { control: "text" },
    description: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof CheckboxGroup>;

const CheckboxGroupWithState = (
  args: React.ComponentProps<typeof CheckboxGroup>
) => {
  const [value, setValue] = useState<string[]>(args.defaultValue ?? []);
  return (
    <CheckboxGroup {...args} value={value} onValueChange={setValue}>
      <Checkbox value="buenos-aires">Buenos Aires</Checkbox>
      <Checkbox value="london">London</Checkbox>
      <Checkbox value="sydney">Sydney</Checkbox>
      <Checkbox value="tokyo">Tokyo</Checkbox>
    </CheckboxGroup>
  );
};

export const Default: Story = {
  render: (args) => <CheckboxGroupWithState {...args} />,
  args: {
    label: "Select cities",
    defaultValue: ["buenos-aires"],
  },
};

export const WithDescription: Story = {
  render: (args) => <CheckboxGroupWithState {...args} />,
  args: {
    label: "Select cities",
    description: "Choose the cities you want to visit",
    defaultValue: [],
  },
};

export const Horizontal: Story = {
  render: (args) => <CheckboxGroupWithState {...args} />,
  args: {
    label: "Select cities",
    orientation: "horizontal",
    defaultValue: ["london"],
  },
};

export const Disabled: Story = {
  render: () => (
    <CheckboxGroup
      label="Select cities"
      isDisabled
      defaultValue={["buenos-aires", "london"]}
    >
      <Checkbox value="buenos-aires">Buenos Aires</Checkbox>
      <Checkbox value="london">London</Checkbox>
      <Checkbox value="sydney">Sydney</Checkbox>
    </CheckboxGroup>
  ),
};

export const Required: Story = {
  render: (args) => <CheckboxGroupWithState {...args} />,
  args: {
    label: "Select cities",
    isRequired: true,
    defaultValue: [],
  },
};

export const Invalid: Story = {
  render: () => {
    const InvalidExample = () => {
      const [value, setValue] = useState<string[]>([]);
      const isInvalid = value.length === 0;

      return (
        <CheckboxGroup
          label="Select cities"
          isRequired
          isInvalid={isInvalid}
          description={
            isInvalid ? "Please select at least one city" : "Looking good!"
          }
          value={value}
          onValueChange={setValue}
        >
          <Checkbox value="buenos-aires">Buenos Aires</Checkbox>
          <Checkbox value="london">London</Checkbox>
          <Checkbox value="sydney">Sydney</Checkbox>
        </CheckboxGroup>
      );
    };
    return <InvalidExample />;
  },
};

export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {(
        ["default", "primary", "secondary", "success", "warning", "danger"] as const
      ).map((color) => (
        <CheckboxGroup
          key={color}
          label={`Color: ${color}`}
          color={color}
          defaultValue={["a"]}
        >
          <Checkbox value="a">Option A</Checkbox>
          <Checkbox value="b">Option B</Checkbox>
        </CheckboxGroup>
      ))}
    </div>
  ),
};
