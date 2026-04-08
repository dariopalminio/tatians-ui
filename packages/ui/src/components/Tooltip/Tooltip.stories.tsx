import type { Meta, StoryObj } from "@storybook/react";
import { Tooltip } from "./Tooltip";
import { Button } from "../Button/Button";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    delay: {
      control: { type: "number", min: 0, max: 2000, step: 100 },
      description: "Delay in ms before showing (default: 700)",
      table: { defaultValue: { summary: "700" } },
    },
    closeDelay: {
      control: { type: "number", min: 0, max: 2000, step: 100 },
      description: "Delay in ms before hiding (default: 0)",
      table: { defaultValue: { summary: "0" } },
    },
    trigger: {
      control: "select",
      options: ["hover", "focus"],
      description: "Activation mode",
      table: { defaultValue: { summary: "hover" } },
    },
    isDisabled: {
      control: "boolean",
      description: "Disable the tooltip entirely",
      table: { defaultValue: { summary: "false" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid (applied as {testId}-content)",
      table: { defaultValue: { summary: "ui-tooltip" } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

// ---------------------------------------------------------------------------
// Default
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    delay: 0,
    children: undefined,
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button color="primary">Hover me</Button>
      <Tooltip.Content placement="top">
        <span>This is a tooltip</span>
      </Tooltip.Content>
    </Tooltip>
  ),
};

// ---------------------------------------------------------------------------
// Placements
// ---------------------------------------------------------------------------

export const Placements: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "1rem",
        padding: "3rem",
      }}
    >
      <div />
      <Tooltip delay={0}>
        <Button color="default" style={{ width: "100%" }}>Top</Button>
        <Tooltip.Content showArrow placement="top">
          <Tooltip.Arrow />
          <span>Top</span>
        </Tooltip.Content>
      </Tooltip>
      <div />

      <Tooltip delay={0}>
        <Button color="default" style={{ width: "100%" }}>Left</Button>
        <Tooltip.Content showArrow placement="left">
          <Tooltip.Arrow />
          <span>Left</span>
        </Tooltip.Content>
      </Tooltip>
      <div />
      <Tooltip delay={0}>
        <Button color="default" style={{ width: "100%" }}>Right</Button>
        <Tooltip.Content showArrow placement="right">
          <Tooltip.Arrow />
          <span>Right</span>
        </Tooltip.Content>
      </Tooltip>

      <div />
      <Tooltip delay={0}>
        <Button color="default" style={{ width: "100%" }}>Bottom</Button>
        <Tooltip.Content showArrow placement="bottom">
          <Tooltip.Arrow />
          <span>Bottom</span>
        </Tooltip.Content>
      </Tooltip>
      <div />
    </div>
  ),
};

// ---------------------------------------------------------------------------
// WithArrow
// ---------------------------------------------------------------------------

export const WithArrow: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1.5rem" }}>
      <Tooltip delay={0}>
        <Button color="primary">With arrow</Button>
        <Tooltip.Content showArrow placement="top">
          <Tooltip.Arrow />
          <span>Arrow tooltip</span>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip delay={0}>
        <Button color="default">Without arrow</Button>
        <Tooltip.Content placement="top">
          <span>No arrow</span>
        </Tooltip.Content>
      </Tooltip>
    </div>
  ),
};

// ---------------------------------------------------------------------------
// FocusTrigger
// ---------------------------------------------------------------------------

export const FocusTrigger: Story = {
  render: () => (
    <Tooltip trigger="focus">
      <Tooltip.Trigger aria-label="Info button">
        <Button color="secondary">Tab to focus</Button>
      </Tooltip.Trigger>
      <Tooltip.Content placement="top">
        <span>Shown on keyboard focus</span>
      </Tooltip.Content>
    </Tooltip>
  ),
};

// ---------------------------------------------------------------------------
// Disabled
// ---------------------------------------------------------------------------

export const Disabled: Story = {
  args: {
    isDisabled: true,
    delay: 0,
    children: undefined,
  },
  render: (args) => (
    <Tooltip {...args}>
      <Button color="danger">Hover me (disabled)</Button>
      <Tooltip.Content placement="top">
        <span>This never shows</span>
      </Tooltip.Content>
    </Tooltip>
  ),
};

// ---------------------------------------------------------------------------
// CustomDelay
// ---------------------------------------------------------------------------

export const CustomDelay: Story = {
  render: () => (
    <Tooltip delay={500} closeDelay={300}>
      <Button color="default">delay=500ms / closeDelay=300ms</Button>
      <Tooltip.Content placement="bottom">
        <span>Opens slowly, closes slowly</span>
      </Tooltip.Content>
    </Tooltip>
  ),
};

// ---------------------------------------------------------------------------
// CustomTrigger (Tooltip.Trigger with any element)
// ---------------------------------------------------------------------------

export const CustomTrigger: Story = {
  render: () => (
    <Tooltip delay={0}>
      <Tooltip.Trigger aria-label="Information">
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 28,
            height: 28,
            borderRadius: "50%",
            background: "var(--ui-bg-muted)",
            border: "1px solid var(--ui-border-default)",
            cursor: "default",
            fontSize: "0.875rem",
            color: "var(--ui-fg-muted)",
          }}
          tabIndex={0}
        >
          ?
        </span>
      </Tooltip.Trigger>
      <Tooltip.Content showArrow placement="right">
        <Tooltip.Arrow />
        <span>Custom trigger element</span>
      </Tooltip.Content>
    </Tooltip>
  ),
};
