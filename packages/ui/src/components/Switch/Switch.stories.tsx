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

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <Switch size="small">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Small</Label>
        </Switch.Content>
      </Switch>
      <Switch size="medium">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Medium (default)</Label>
        </Switch.Content>
      </Switch>
      <Switch size="large">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Large</Label>
        </Switch.Content>
      </Switch>
    </div>
  ),
};

export const LabelPlacement: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", alignItems: "flex-start" }}>
      <Switch>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Right (default)</Label>
        </Switch.Content>
      </Switch>
      <Switch labelPlacement="left">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Left</Label>
        </Switch.Content>
      </Switch>
      <Switch labelPlacement="top">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Top</Label>
        </Switch.Content>
      </Switch>
      <Switch labelPlacement="bottom">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Bottom</Label>
        </Switch.Content>
      </Switch>
    </div>
  ),
};

export const WithAriaLabel: Story = {
  render: () => (
    <Switch aria-label="Activar notificaciones">
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
    </Switch>
  ),
};
