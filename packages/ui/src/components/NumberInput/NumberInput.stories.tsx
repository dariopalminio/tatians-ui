import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { NumberInput } from "./NumberInput";

const meta = {
  title: "Components/NumberInput",
  component: NumberInput,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "280px" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    variant: {
      control: "select",
      options: ["outline", "filled", "flushed", "unstyled"],
      description: "Visual variant, shared with Input",
      table: { defaultValue: { summary: "outline" } },
    },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Size, matching the heights of Input",
      table: { defaultValue: { summary: "md" } },
    },
    step: {
      control: "number",
      description: "Amount applied by the stepper, arrow keys and wheel",
      table: { defaultValue: { summary: "1" } },
    },
    largeStep: {
      control: "number",
      description: "Amount applied by PageUp / PageDown (disabled when omitted)",
    },
    min: { control: "number", description: "Minimum allowed value" },
    max: { control: "number", description: "Maximum allowed value" },
    isDisabled: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    isReadOnly: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    isInvalid: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    isRequired: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    hideStepper: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    onChange: { action: "changed" },
  },
} satisfies Meta<typeof NumberInput>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Uncontrolled quantity between 1 and 10. */
export const Default: Story = {
  args: {
    label: "Cantidad",
    defaultValue: 1,
    min: 1,
    max: 10,
    description: "Máximo 10 unidades por pedido",
  },
};

function CartQuantity() {
  const [quantity, setQuantity] = useState<number | null>(1);
  const isEmpty = quantity === null;
  const isAtMax = quantity === 10;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
      <NumberInput
        label="Cantidad"
        value={quantity}
        onChange={setQuantity}
        min={1}
        max={10}
        isRequired
        isInvalid={isEmpty || isAtMax}
        errorMessage={isEmpty ? "Indica una cantidad" : "Cantidad máxima: 10"}
        description="Stock disponible: 10"
        testId="cart-quantity"
      />
      <span style={{ fontSize: "0.875rem", color: "var(--ui-fg-muted)" }}>
        Valor: {quantity === null ? "null" : quantity}
      </span>
    </div>
  );
}

/**
 * Controlled cart quantity. The consumer marks the field invalid when it is
 * empty or reaches the stock limit.
 */
export const CartQuantityControlled: Story = {
  name: "Cart quantity (controlled)",
  render: () => <CartQuantity />,
};

/** Fixed two fraction digits with a 0.25 step. */
export const Decimals: Story = {
  args: {
    label: "Peso (kg)",
    defaultValue: 1.5,
    step: 0.25,
    min: 0,
    formatOptions: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
  },
};

/** PageUp / PageDown apply a larger step of 10. */
export const LargeStep: Story = {
  args: {
    label: "Unidades",
    defaultValue: 10,
    min: 0,
    max: 100,
    largeStep: 10,
    description: "PageUp / PageDown suman o restan 10",
  },
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <NumberInput label="Small" size="sm" defaultValue={1} />
      <NumberInput label="Medium" size="md" defaultValue={1} />
      <NumberInput label="Large" size="lg" defaultValue={1} />
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <NumberInput label="Outline" variant="outline" defaultValue={1} />
      <NumberInput label="Filled" variant="filled" defaultValue={1} />
      <NumberInput label="Flushed" variant="flushed" defaultValue={1} />
      <NumberInput label="Unstyled" variant="unstyled" defaultValue={1} />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <NumberInput label="Disabled" defaultValue={3} isDisabled />
      <NumberInput label="Read only" defaultValue={3} isReadOnly />
      <NumberInput label="Required" defaultValue={3} isRequired />
      <NumberInput
        label="Invalid"
        defaultValue={10}
        max={10}
        isInvalid
        errorMessage="Cantidad máxima: 10"
      />
    </div>
  ),
};

/** Without buttons; arrow keys, Page keys and the wheel keep working. */
export const HiddenStepper: Story = {
  args: {
    label: "Cantidad",
    defaultValue: 1,
    min: 1,
    max: 10,
    hideStepper: true,
  },
};
