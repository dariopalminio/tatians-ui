import type { Meta, StoryObj } from "@storybook/react";
import { Link } from "./Link";

const meta = {
  title: "Components/Link",
  component: Link,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  argTypes: {
    color: {
      control: "select",
      options: ["foreground", "primary", "secondary", "success", "warning", "danger"],
      table: { defaultValue: { summary: "primary" } },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      table: { defaultValue: { summary: "md" } },
    },
    underline: {
      control: "select",
      options: ["none", "hover", "always", "active", "focus"],
      table: { defaultValue: { summary: "hover" } },
    },
    isExternal: { control: "boolean" },
    isBlock: { control: "boolean" },
    isDisabled: { control: "boolean" },
    showAnchorIcon: { control: "boolean" },
  },
} satisfies Meta<typeof Link>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { href: "/docs", children: "Documentation", color: "primary" },
};

export const External: Story = {
  args: {
    href: "https://github.com",
    children: "View on GitHub",
    isExternal: true,
    showAnchorIcon: true,
  },
};

export const Colors: Story = {
  args: { href: "/" },
  render: (_args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {(["foreground", "primary", "secondary", "success", "warning", "danger"] as const).map((c) => (
        <Link key={c} href="/" color={c} underline="always">
          {c.charAt(0).toUpperCase() + c.slice(1)} link
        </Link>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  args: { href: "/" },
  render: (_args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      {(["sm", "md", "lg"] as const).map((s) => (
        <Link key={s} href="/" size={s} underline="always">
          Size {s}
        </Link>
      ))}
    </div>
  ),
};

export const UnderlineModes: Story = {
  args: { href: "/" },
  render: (_args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      {(["none", "hover", "always", "active", "focus"] as const).map((u) => (
        <Link key={u} href="/" underline={u}>
          underline="{u}"
        </Link>
      ))}
    </div>
  ),
};

export const Block: Story = {
  args: {
    href: "/",
    children: "Block link (full width with hover translate)",
    isBlock: true,
    underline: "always",
  },
  render: (args) => (
    <div style={{ width: 320, border: "1px solid var(--ui-border-default)", padding: "1rem", borderRadius: 8 }}>
      <Link {...args} />
    </div>
  ),
};

export const Disabled: Story = {
  args: { href: "/admin", children: "Admin area (disabled)", isDisabled: true },
};

export const PolymorphicHost: Story = {
  args: {},
  render: (_args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
        With <code>as="span"</code> — renders as inline span:
      </p>
      <Link as="span" color="secondary" underline="always" style={{ cursor: "pointer" }}>
        Span host link
      </Link>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
        With <code>as="button"</code>:
      </p>
      <Link as="button" color="primary" underline="hover" style={{ background: "none", border: "none", padding: 0, font: "inherit" }}>
        Button host link
      </Link>
    </div>
  ),
};

export const InParagraph: Story = {
  args: {},
  render: (_args) => (
    <p style={{ fontSize: "1rem", lineHeight: 1.8, maxWidth: 480 }}>
      Install the library with{" "}
      <Link href="https://npmjs.com" isExternal showAnchorIcon size="md">
        npm
      </Link>{" "}
      and import components from{" "}
      <Link href="/docs" color="secondary">
        the documentation
      </Link>.
    </p>
  ),
};
