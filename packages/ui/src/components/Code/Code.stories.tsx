import type { Meta, StoryObj } from "@storybook/react";
import { Code } from "./Code";

const meta = {
  title: "Components/Code",
  component: Code,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    radius: {
      control: "select",
      options: ["none", "sm", "md", "lg", "full"],
      description: "Border radius variant",
      table: { defaultValue: { summary: "md" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof Code>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Default
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: { children: "npm install @tatians-react-ui-lib/ui", radius: "md" },
};

// ---------------------------------------------------------------------------
// Inline in paragraph
// ---------------------------------------------------------------------------

export const InParagraph: Story = {
  args: { radius: "md" },
  render: (args) => (
    <p style={{ fontSize: "1rem", lineHeight: 1.8 }}>
      Pass <Code {...args}>isLoaded=&#123;true&#125;</Code> to reveal the content,
      or use <Code {...args}>isLoaded=&#123;false&#125;</Code> to show the
      animated placeholder.
    </p>
  ),
};

// ---------------------------------------------------------------------------
// Radius variants
// ---------------------------------------------------------------------------

export const RadiusVariants: Story = {
  args: { radius: "md" },
  render: (_args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      {(["none", "sm", "md", "lg", "full"] as const).map((r) => (
        <p key={r} style={{ margin: 0, lineHeight: 1.8 }}>
          <span
            style={{
              display: "inline-block",
              width: "3rem",
              fontSize: "0.75rem",
              color: "var(--ui-fg-muted)",
              fontFamily: "monospace",
            }}
          >
            {r}
          </span>
          <Code radius={r}>{`radius="${r}"`}</Code>
        </p>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Special characters
// ---------------------------------------------------------------------------

export const SpecialChars: Story = {
  args: { children: "{ key: 'value', count: 42 }", radius: "md" },
};

// ---------------------------------------------------------------------------
// Multiple inline instances
// ---------------------------------------------------------------------------

export const MultipleInline: Story = {
  args: { radius: "md" },
  render: (args) => (
    <p style={{ fontSize: "1rem", lineHeight: 2 }}>
      Import <Code {...args}>Card</Code>, <Code {...args}>CardHeader</Code>,{" "}
      <Code {...args}>CardBody</Code> and <Code {...args}>CardFooter</Code>{" "}
      from <Code {...args}>@tatians-react-ui-lib/ui</Code>.
    </p>
  ),
};

// ---------------------------------------------------------------------------
// Empty (no children)
// ---------------------------------------------------------------------------

export const Empty: Story = {
  args: { children: undefined, radius: "md" },
};
