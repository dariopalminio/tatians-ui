import { useState } from "react";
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

// ── FEAT-028: Controlled mode ────────────────────────────────────────────────
const ControlledSwitch = () => {
  const [value, setValue] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <Switch isSelected={value} onChange={setValue}>
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Two-factor authentication</Label>
        </Switch.Content>
      </Switch>
      <p style={{ fontSize: "0.875rem", color: "#666" }}>
        External value: <strong>{String(value)}</strong>
      </p>
    </div>
  );
};

export const Controlled: Story = {
  render: () => <ControlledSwitch />,
};

export const WithDescription: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem", maxWidth: "320px" }}>
      <Switch description="Two-factor authentication adds extra security to your account.">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>2FA</Label>
        </Switch.Content>
      </Switch>
      <Switch description="Receive email updates about product changes.">
        <Switch.Control>
          <Switch.Thumb />
        </Switch.Control>
        <Switch.Content>
          <Label>Email notifications</Label>
        </Switch.Content>
      </Switch>
    </div>
  ),
};

// ── FEAT-029: Thumb icon & group orientation ─────────────────────────────────

const SunIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ThumbIconSwitch = () => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <Switch isSelected={isOn} onChange={setIsOn}>
        <Switch.Control>
          <Switch.Thumb thumbIcon={<SunIcon />} />
        </Switch.Control>
        <Switch.Content>
          <Label>{isOn ? "Light mode (on)" : "Light mode (off)"}</Label>
        </Switch.Content>
      </Switch>
      <p style={{ fontSize: "0.875rem", color: "#666" }}>
        thumbIcon updates with state: <strong>{String(isOn)}</strong>
      </p>
    </div>
  );
};

export const WithThumbIcon: Story = {
  render: () => <ThumbIconSwitch />,
};

export const WithGroup: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 600 }}>
          Horizontal group
        </p>
        <Switch.Group orientation="horizontal">
          <Switch defaultSelected>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>WiFi</Label>
            </Switch.Content>
          </Switch>
          <Switch>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Bluetooth</Label>
            </Switch.Content>
          </Switch>
          <Switch isDisabled>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Airplane mode</Label>
            </Switch.Content>
          </Switch>
        </Switch.Group>
      </div>
      <div>
        <p style={{ marginBottom: "0.5rem", fontSize: "0.875rem", fontWeight: 600 }}>
          Vertical group (default)
        </p>
        <Switch.Group>
          <Switch defaultSelected>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Notifications</Label>
            </Switch.Content>
          </Switch>
          <Switch>
            <Switch.Control>
              <Switch.Thumb />
            </Switch.Control>
            <Switch.Content>
              <Label>Sounds</Label>
            </Switch.Content>
          </Switch>
        </Switch.Group>
      </div>
    </div>
  ),
};
