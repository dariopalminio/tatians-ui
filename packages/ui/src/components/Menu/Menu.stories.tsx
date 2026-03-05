import type { Meta, StoryObj } from "@storybook/react";
import { Menu } from "./Menu";
import type { MenuItem } from "./Menu.types";

const items: MenuItem[] = [
  {
    key: "layout",
    label: "Layout",
    href: "/",
    startContent: <span aria-hidden="true">🏠</span>,
  },
  {
    key: "forms",
    label: "Forms",
    startContent: <span aria-hidden="true">🧩</span>,
    children: [
      {
        key: "input",
        label: "Input",
        href: "/input",
        startContent: <span aria-hidden="true">📝</span>,
      },
      {
        key: "checkbox",
        label: "Checkbox",
        href: "/checkbox",
        startContent: <span aria-hidden="true">☑️</span>,
        endContent: <span aria-hidden="true">⌘K</span>,
      },
    ],
  },
  { key: "divider-1", label: "", type: "divider" },
  { key: "disabled", label: "Disabled", disabled: true },
];

const meta: Meta<typeof Menu> = {
  title: "Components/Menu",
  component: Menu,
  args: {
    items,
    mode: "inline",
    defaultSelectedKeys: ["layout"],
    defaultOpenKeys: ["forms"],
  },
};

export default meta;
type Story = StoryObj<typeof Menu>;

export const Basic: Story = {};

export const Collapsed: Story = {
  args: {
    collapsed: true,
  },
};

export const Controlled: Story = {
  args: {
    selectedKeys: ["checkbox"],
    openKeys: ["forms"],
  },
};
