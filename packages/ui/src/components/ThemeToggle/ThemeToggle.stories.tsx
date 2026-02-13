import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "../ThemeProvider/ThemeProvider";
import { useTheme } from "../ThemeProvider/useTheme";
import { ThemeToggle } from "./ThemeToggle";

function ThemeStatus() {
  const { theme } = useTheme();
  return (
    <span
      style={{
        fontFamily: "var(--ui-font-family)",
        fontSize: "var(--ui-font-size-sm)",
        color: "var(--ui-fg-muted)",
      }}
    >
      Theme: <strong>{theme}</strong>
    </span>
  );
}

const meta = {
  title: "Theming/ThemeToggle",
  component: ThemeToggle,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <ThemeProvider defaultTheme="light">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            padding: "2rem",
            backgroundColor: "var(--ui-bg-surface)",
            borderRadius: "var(--ui-radius-lg)",
          }}
        >
          <Story />
          <ThemeStatus />
        </div>
      </ThemeProvider>
    ),
  ],
  argTypes: {
    testId: {
      control: "text",
      description: "Custom data-testid",
      table: { defaultValue: { summary: "theme-toggle" } },
    },
    onThemeChange: { action: "themeChanged" },
  },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithCustomTestId: Story = {
  name: "Custom testId",
  args: {
    testId: "my-toggle",
  },
};

export const WithCallback: Story = {
  name: "With onThemeChange callback",
  args: {
    onThemeChange: undefined,
  },
};
