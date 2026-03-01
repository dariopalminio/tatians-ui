import type { Meta, StoryObj } from "@storybook/react";
import { Divider } from "./Divider";

const meta: Meta<typeof Divider> = {
  title: "Components/Divider",
  component: Divider,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
    as: {
      control: "select",
      options: ["hr", "div", "span"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Default: Story = {
  args: {
    orientation: "horizontal",
  },
  render: (args) => (
    <div>
      <p>Section A</p>
      <Divider {...args} />
      <p>Section B</p>
    </div>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <p>Content above</p>
      <Divider orientation="horizontal" />
      <p>Content below</p>
    </div>
  ),
};

export const Vertical: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", height: "3rem", gap: "1rem" }}>
      <span>Left</span>
      <Divider orientation="vertical" />
      <span>Right</span>
    </div>
  ),
};

export const AsDiv: Story = {
  render: () => (
    <div>
      <p>Above</p>
      <Divider as="div" orientation="horizontal" />
      <p>Below</p>
    </div>
  ),
};

export const CustomStyle: Story = {
  render: () => (
    <div>
      <p>Section A</p>
      <Divider
        orientation="horizontal"
        style={{ backgroundColor: "var(--ui-action-primary)", height: "2px" }}
      />
      <p>Section B</p>
    </div>
  ),
};
