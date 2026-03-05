import type { Meta, StoryObj } from "@storybook/react";
import { HomeIcon } from "./HomeIcon";
import { Button } from "../Button";

const meta = {
  title: "Icons/HomeIcon",
  component: HomeIcon,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    filled: {
      control: "boolean",
      description: "Thicker stroke (2px) when true, thinner (1.5px) when false",
      table: { defaultValue: { summary: "false" } },
    },
    size: {
      control: { type: "number", min: 12, max: 64, step: 4 },
      description: "Size in pixels or CSS length string",
      table: { defaultValue: { summary: "24" } },
    },
    color: {
      control: "color",
      description: "Icon color (defaults to currentColor)",
    },
    "aria-label": {
      control: "text",
      description: "Accessible label (adds role='img')",
    },
  },
} satisfies Meta<typeof HomeIcon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    "aria-label": "Home icon",
  },
};

export const Filled: Story = {
  args: {
    filled: true,
    "aria-label": "Home icon (filled)",
  },
};

export const Small: Story = {
  args: {
    size: 16,
    "aria-label": "Small home icon",
  },
};

export const Large: Story = {
  args: {
    size: 32,
    "aria-label": "Large home icon",
  },
};

export const InButton: Story = {
  render: () => (
    <Button color="primary">
      <HomeIcon size={20} /> Home
    </Button>
  ),
};

export const InIconOnlyButton: Story = {
  render: () => (
    <Button isIconOnly color="primary" aria-label="Go home">
      <HomeIcon size={20} />
    </Button>
  ),
};
