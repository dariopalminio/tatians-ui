import type { Meta, StoryObj } from "@storybook/react";
import { ThemeProvider } from "./ThemeProvider";
import { useTheme } from "./useTheme";

function ThemeDemo() {
  const { theme, setTheme, toggleTheme } = useTheme();
  return (
    <div
      style={{
        padding: "2rem",
        backgroundColor: "var(--ui-bg-surface)",
        color: "var(--ui-fg-default)",
        borderRadius: "var(--ui-radius-lg)",
        border: "1px solid var(--ui-border-default)",
        fontFamily: "var(--ui-font-family)",
        minWidth: 320,
      }}
    >
      <h3 style={{ margin: "0 0 1rem" }}>ThemeProvider Demo</h3>
      <p>
        Current theme: <strong>{theme}</strong>
      </p>
      <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem" }}>
        <button onClick={() => setTheme("light")}>Light</button>
        <button onClick={() => setTheme("dark")}>Dark</button>
        <button onClick={() => toggleTheme()}>Toggle</button>
      </div>
    </div>
  );
}

const meta = {
  title: "Theming/ThemeProvider",
  component: ThemeProvider,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof ThemeProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    defaultTheme: "system",
    children: null,
  },
  render: (args) => (
    <ThemeProvider {...args}>
      <ThemeDemo />
    </ThemeProvider>
  ),
};

export const LightDefault: Story = {
  name: "Default Light",
  args: {
    defaultTheme: "light",
    children: null,
  },
  render: (args) => (
    <ThemeProvider {...args}>
      <ThemeDemo />
    </ThemeProvider>
  ),
};

export const DarkDefault: Story = {
  name: "Default Dark",
  args: {
    defaultTheme: "dark",
    children: null,
  },
  render: (args) => (
    <ThemeProvider {...args}>
      <ThemeDemo />
    </ThemeProvider>
  ),
};
