import type { Meta, StoryObj } from "@storybook/react";
import type { ReactNode } from "react";
import { AlertIcon } from "../icons";
import { Button } from "../Button";
import { Badge } from "./Badge";
import { VALID_COLORS, VALID_PLACEMENTS, VALID_SHAPES, VALID_VARIANTS } from "./types";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  parameters: { layout: "padded" },
  args: {
    children: <AlertIcon size={32} aria-label="Notifications" />,
    content: 5,
    isDot: false,
    maxCount: 99,
    color: "default",
    variant: "solid",
    placement: "top-right",
    shape: "circle",
    isInvisible: false,
  },
  argTypes: {
    children: { control: false },
    content: { control: "text" },
    color: { control: "select", options: VALID_COLORS },
    variant: { control: "select", options: VALID_VARIANTS },
    placement: { control: "select", options: VALID_PLACEMENTS },
    shape: { control: "select", options: VALID_SHAPES },
  },
  // Leaves room for the indicator, which sticks out of its child.
  decorators: [
    (Story) => (
      <div style={{ padding: "1rem", color: "var(--ui-fg-default)" }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Badge>;

function Row({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "3rem" }}>
      {children}
    </div>
  );
}

export const Default: Story = {};

export const Colors: Story = {
  render: (args) => (
    <Row>
      {VALID_COLORS.map((color) => (
        <Badge key={color} {...args} color={color} testId={`badge-${color}`} />
      ))}
    </Row>
  ),
};

/** Each variant, in the six colors. */
export const Variants: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {VALID_VARIANTS.map((variant) => (
        <Row key={variant}>
          {VALID_COLORS.map((color) => (
            <Badge
              key={color}
              {...args}
              color={color}
              variant={variant}
              testId={`badge-${color}-${variant}`}
            />
          ))}
        </Row>
      ))}
    </div>
  ),
};

/** The indicator grows outwards, so a long text does not cover the child. */
export const Placements: Story = {
  args: { color: "primary" },
  render: (args) => (
    <Row>
      {VALID_PLACEMENTS.map((placement) => (
        <Badge key={placement} {...args} placement={placement} testId={`badge-${placement}`} />
      ))}
    </Row>
  ),
};

/** `shape` is the shape of the indicator, not of the child. */
export const Shapes: Story = {
  args: { color: "primary", content: 12 },
  render: (args) => (
    <Row>
      {VALID_SHAPES.map((shape) => (
        <Badge key={shape} {...args} shape={shape} testId={`badge-${shape}`} />
      ))}
    </Row>
  ),
};

/** A dot has no text. Describe it with `ariaLabel` when it conveys a status. */
export const Dot: Story = {
  args: { isDot: true, ariaLabel: "New notifications" },
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      {VALID_VARIANTS.map((variant) => (
        <Row key={variant}>
          {VALID_COLORS.map((color) => (
            <Badge
              key={color}
              {...args}
              color={color}
              variant={variant}
              testId={`badge-dot-${color}-${variant}`}
            />
          ))}
        </Row>
      ))}
    </div>
  ),
};

/** Above `maxCount`, the indicator shows the limit followed by `+`. */
export const MaxCount: Story = {
  args: { content: 120, maxCount: 99, color: "danger", ariaLabel: "More than 99 notifications" },
};

/** Without a child, the indicator is part of the normal flow of the content. */
export const WithoutChild: Story = {
  args: { children: undefined, content: 8, color: "primary" },
  render: (args) => (
    <p style={{ display: "flex", alignItems: "center", gap: "0.5rem", margin: 0 }}>
      Unread messages <Badge {...args} />
    </p>
  ),
};

/**
 * Recommended for buttons and links: the Badge goes inside, and the name goes on
 * the icon. Screen readers get "Notifications 5 unread" when it gets the focus.
 * An `aria-label` on the button would silence the Badge.
 */
export const InsideAButton: Story = {
  args: {
    children: <AlertIcon aria-label="Notifications" />,
    color: "danger",
    ariaLabel: "5 unread",
  },
  render: (args) => (
    <Button color="default" appearance="transparent" isIconOnly>
      <Badge {...args} />
    </Button>
  ),
};
