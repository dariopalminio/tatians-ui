import type { Meta, StoryObj } from "@storybook/react";
import { Switch } from "./Switch";
import { Label } from "../Input/Label";

const meta: Meta<typeof Switch> = {
  title: "Components/Switch",
  component: Switch,
  tags: ["autodocs"],
  argTypes: {
    defaultSelected: { control: "boolean" },
    isDisabled: { control: "boolean" },
    testId: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

const SwitchWithLabel = (args: React.ComponentProps<typeof Switch>) => (
  <Switch {...args}>
    <Switch.Control>
      <Switch.Thumb />
    </Switch.Control>
    <Switch.Content>
      <Label>Enable notifications</Label>
    </Switch.Content>
  </Switch>
);

export const Default: Story = {
  render: (args) => <SwitchWithLabel {...args} />,
  args: {
    defaultSelected: false,
    isDisabled: false,
  },
};

export const Checked: Story = {
  render: (args) => <SwitchWithLabel {...args} />,
  args: {
    defaultSelected: true,
    isDisabled: false,
  },
};

export const Disabled: Story = {
  render: (args) => <SwitchWithLabel {...args} />,
  args: {
    defaultSelected: false,
    isDisabled: true,
  },
};

export const WithLabel: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Switch>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Dark mode</Label>
        </Switch.Content>
      </Switch>
      <Switch defaultSelected>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Email notifications (on)</Label>
        </Switch.Content>
      </Switch>
      <Switch isDisabled>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Analytics (disabled)</Label>
        </Switch.Content>
      </Switch>
    </div>
  ),
};
