import type { Meta, StoryObj } from "@storybook/react";
import { ProgressBar } from "./ProgressBar";

const meta = {
  title: "Components/ProgressBar",
  component: ProgressBar,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "Progress value in the 0–100 range",
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size variant",
      table: { defaultValue: { summary: "md" } },
    },
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "warning", "danger", "success"],
      description: "Color variant",
      table: { defaultValue: { summary: "primary" } },
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
    },
  },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Default — full anatomy
// ---------------------------------------------------------------------------

export const Default: Story = {
  args: {
    value: 60,
    "aria-label": "Progreso",
  },
  render: (args) => (
    <ProgressBar {...args}>
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
      <ProgressBar.Output />
    </ProgressBar>
  ),
};

// ---------------------------------------------------------------------------
// Without Output — accessible name via aria-label
// ---------------------------------------------------------------------------

export const AriaLabelOnly: Story = {
  args: {
    value: 40,
    "aria-label": "Descarga en progreso",
  },
  render: (args) => (
    <ProgressBar {...args}>
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  ),
};

// ---------------------------------------------------------------------------
// Sizes
// ---------------------------------------------------------------------------

export const Sizes: Story = {
  args: { value: 50 },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <ProgressBar key={size} value={50} size={size} aria-label={`Progreso ${size}`}>
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
          <ProgressBar.Output />
        </ProgressBar>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------

export const Colors: Story = {
  args: { value: 50 },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {(["default", "primary", "secondary", "warning", "danger", "success"] as const).map(
        (color) => (
          <ProgressBar key={color} value={50} color={color} aria-label={`Progreso ${color}`}>
            <ProgressBar.Track>
              <ProgressBar.Fill />
            </ProgressBar.Track>
            <ProgressBar.Output />
          </ProgressBar>
        )
      )}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Range edges
// ---------------------------------------------------------------------------

export const RangeEdges: Story = {
  args: { value: 0 },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      {[0, 100].map((value) => (
        <ProgressBar key={value} value={value} aria-label={`Progreso ${value}`}>
          <ProgressBar.Track>
            <ProgressBar.Fill />
          </ProgressBar.Track>
          <ProgressBar.Output />
        </ProgressBar>
      ))}
    </div>
  ),
};

// ---------------------------------------------------------------------------
// Labelled by an external element
// ---------------------------------------------------------------------------

export const WithExternalLabel: Story = {
  args: { value: 75 },
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <label id="progress-bar-story-label">Progreso de carga</label>
      <ProgressBar value={75} aria-labelledby="progress-bar-story-label">
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
        <ProgressBar.Output />
      </ProgressBar>
    </div>
  ),
};
