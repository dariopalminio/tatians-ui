import type { Meta, StoryObj } from "@storybook/react";
import { ButtonGroup } from "./ButtonGroup";
import { Button } from "../Button/Button";

// Simple icons for demos
const BoldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
    <path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z" />
  </svg>
);

const ItalicIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="19" y1="4" x2="10" y2="4" />
    <line x1="14" y1="20" x2="5" y2="20" />
    <line x1="15" y1="4" x2="9" y2="20" />
  </svg>
);

const UnderlineIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3" />
    <line x1="4" y1="21" x2="20" y2="21" />
  </svg>
);

const AlignLeftIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="17" y1="10" x2="3" y2="10" />
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="21" y1="14" x2="3" y2="14" />
    <line x1="17" y1="18" x2="3" y2="18" />
  </svg>
);

const AlignCenterIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="18" y1="10" x2="6" y2="10" />
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="21" y1="14" x2="3" y2="14" />
    <line x1="18" y1="18" x2="6" y2="18" />
  </svg>
);

const AlignRightIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <line x1="21" y1="10" x2="7" y2="10" />
    <line x1="21" y1="6" x2="3" y2="6" />
    <line x1="21" y1="14" x2="3" y2="14" />
    <line x1="21" y1="18" x2="7" y2="18" />
  </svg>
);

const meta = {
  title: "Components/ButtonGroup",
  component: ButtonGroup,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    isDisabled: {
      control: "boolean",
      description: "Whether all buttons in the group are disabled",
      table: { defaultValue: { summary: "false" } },
    },
    className: {
      control: "text",
      description: "Additional CSS classes",
    },
    testId: {
      control: "text",
      description: "Custom data-testid for E2E testing",
      table: { defaultValue: { summary: "button-group" } },
    },
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// ---------------------------------------------------------------------------
// Basic Groups
// ---------------------------------------------------------------------------

export const BasicTextButtons: Story = {
  name: "Basic — Text Buttons",
  render: () => (
    <ButtonGroup>
      <Button color="primary">Save</Button>
      <Button color="secondary">Cancel</Button>
      <Button color="danger">Delete</Button>
    </ButtonGroup>
  ),
};

export const IconOnlyToolbar: Story = {
  name: "Basic — Icon-Only Toolbar",
  render: () => (
    <ButtonGroup>
      <Button isIconOnly aria-label="Bold">
        <BoldIcon />
      </Button>
      <Button isIconOnly aria-label="Italic">
        <ItalicIcon />
      </Button>
      <Button isIconOnly aria-label="Underline">
        <UnderlineIcon />
      </Button>
    </ButtonGroup>
  ),
};

export const AlignmentToolbar: Story = {
  name: "Basic — Alignment Toolbar",
  render: () => (
    <ButtonGroup>
      <Button isIconOnly aria-label="Align left">
        <AlignLeftIcon />
      </Button>
      <Button isIconOnly aria-label="Align center">
        <AlignCenterIcon />
      </Button>
      <Button isIconOnly aria-label="Align right">
        <AlignRightIcon />
      </Button>
    </ButtonGroup>
  ),
};

// ---------------------------------------------------------------------------
// Disabled State
// ---------------------------------------------------------------------------

export const DisabledGroup: Story = {
  name: "Disabled — Entire Group",
  render: () => (
    <ButtonGroup isDisabled>
      <Button isIconOnly aria-label="Bold">
        <BoldIcon />
      </Button>
      <Button isIconOnly aria-label="Italic">
        <ItalicIcon />
      </Button>
      <Button isIconOnly aria-label="Underline">
        <UnderlineIcon />
      </Button>
    </ButtonGroup>
  ),
};

export const MixedDisabled: Story = {
  name: "Disabled — Individual Buttons",
  render: () => (
    <ButtonGroup>
      <Button isIconOnly aria-label="Bold">
        <BoldIcon />
      </Button>
      <Button isIconOnly aria-label="Italic" isDisabled>
        <ItalicIcon />
      </Button>
      <Button isIconOnly aria-label="Underline">
        <UnderlineIcon />
      </Button>
    </ButtonGroup>
  ),
};

// ---------------------------------------------------------------------------
// Size Variants
// ---------------------------------------------------------------------------

export const MixedSizes: Story = {
  name: "Sizes — Mixed Button Sizes",
  render: () => (
    <ButtonGroup>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </ButtonGroup>
  ),
};

export const MixedSizesIconOnly: Story = {
  name: "Sizes — Mixed Icon-Only Sizes",
  render: () => (
    <ButtonGroup>
      <Button isIconOnly size="sm" aria-label="Bold small">
        <BoldIcon />
      </Button>
      <Button isIconOnly size="md" aria-label="Italic medium">
        <ItalicIcon />
      </Button>
      <Button isIconOnly size="lg" aria-label="Underline large">
        <UnderlineIcon />
      </Button>
    </ButtonGroup>
  ),
};

// ---------------------------------------------------------------------------
// Color Variants
// ---------------------------------------------------------------------------

export const MixedColors: Story = {
  name: "Colors — Mixed Button Colors",
  render: () => (
    <ButtonGroup>
      <Button color="primary" isIconOnly aria-label="Save">
        <BoldIcon />
      </Button>
      <Button color="secondary" isIconOnly aria-label="Edit">
        <ItalicIcon />
      </Button>
      <Button color="danger" isIconOnly aria-label="Delete">
        <UnderlineIcon />
      </Button>
    </ButtonGroup>
  ),
};

// ---------------------------------------------------------------------------
// Complex Examples
// ---------------------------------------------------------------------------

export const NestedElements: Story = {
  name: "Complex — With Non-Button Children",
  render: () => (
    <ButtonGroup>
      <Button isIconOnly aria-label="Bold">
        <BoldIcon />
      </Button>
      <span style={{ padding: "0 0.5rem", color: "#999" }}>|</span>
      <Button isIconOnly aria-label="Italic">
        <ItalicIcon />
      </Button>
    </ButtonGroup>
  ),
};

export const EmptyGroup: Story = {
  name: "Edge Case — Empty Group",
  render: () => (
    <div>
      <p style={{ marginBottom: "0.5rem", fontSize: "0.875rem" }}>
        Empty ButtonGroup returns null (nothing rendered):
      </p>
      <ButtonGroup />
      <p style={{ marginTop: "0.5rem", fontSize: "0.875rem", color: "#666" }}>
        (No group visible above)
      </p>
    </div>
  ),
};
