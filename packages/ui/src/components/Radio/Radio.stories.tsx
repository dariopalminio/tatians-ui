import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { Radio } from "./Radio";

const meta: Meta<typeof Radio> = {
  title: "Components/Radio",
  component: Radio,
  tags: ["autodocs"],
  argTypes: {
    isDisabled: { control: "boolean" },
    isReadOnly: { control: "boolean" },
    isInvalid: { control: "boolean" },
    isSelected: { control: "boolean" },
    defaultSelected: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Radio>;

// ─── Controlled wrapper ──────────────────────────────────────────────────────

const RadioControlled = (args: Parameters<typeof Radio>[0]) => {
  const [isSelected, setIsSelected] = useState(false);
  return (
    <Radio {...args} isSelected={isSelected} onValueChange={setIsSelected} />
  );
};

// ─── Stories ─────────────────────────────────────────────────────────────────

export const Default: Story = {
  render: (args) => <RadioControlled {...args} />,
  args: {
    value: "opt1",
    children: "Opción predeterminada",
  },
};

export const Controlled: Story = {
  render: () => {
    const [selected, setSelected] = useState("a");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {["a", "b", "c"].map((v) => (
          <Radio
            key={v}
            value={v}
            name="controlled-group"
            isSelected={selected === v}
            onValueChange={() => setSelected(v)}
          >
            Opción {v.toUpperCase()}
          </Radio>
        ))}
        <p style={{ fontSize: "0.75rem", color: "#888" }}>
          Seleccionado: <strong>{selected}</strong>
        </p>
      </div>
    );
  },
};

export const Uncontrolled: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <Radio value="x" defaultSelected={true} name="uncontrolled">
        Seleccionada por defecto
      </Radio>
      <Radio value="y" name="uncontrolled">
        No seleccionada
      </Radio>
    </div>
  ),
};

export const WithDescription: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <RadioControlled
        value="monthly"
        description="Se factura mensualmente. Cancelá en cualquier momento."
      >
        Plan Mensual
      </RadioControlled>
      <RadioControlled
        value="annual"
        description="Ahorrás un 20 % respecto al plan mensual."
      >
        Plan Anual
      </RadioControlled>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <Radio value="a" isDisabled>
        Deshabilitada (sin seleccionar)
      </Radio>
      <Radio value="b" isDisabled isSelected={true}>
        Deshabilitada (seleccionada)
      </Radio>
    </div>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <Radio value="a" isReadOnly isSelected={true}>
        Solo lectura (seleccionada)
      </Radio>
      <Radio value="b" isReadOnly>
        Solo lectura (sin seleccionar)
      </Radio>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
      <Radio value="a" isInvalid>
        Opción inválida (sin seleccionar)
      </Radio>
      <Radio value="b" isInvalid isSelected={true}>
        Opción inválida (seleccionada)
      </Radio>
    </div>
  ),
};

export const CustomSlots: Story = {
  render: () => (
    <Radio
      value="custom"
      classNames={{
        base: "custom-radio-base",
        control: "custom-radio-control",
        label: "custom-radio-label",
      }}
    >
      Radio con clases personalizadas por slot
    </Radio>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <section>
        <h3 style={{ fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" }}>
          Default
        </h3>
        <RadioControlled value="default">Opción default</RadioControlled>
      </section>

      <section>
        <h3 style={{ fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" }}>
          Disabled
        </h3>
        <Radio value="disabled" isDisabled>Deshabilitada</Radio>
      </section>

      <section>
        <h3 style={{ fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" }}>
          ReadOnly (seleccionada)
        </h3>
        <Radio value="readonly" isReadOnly isSelected={true}>Solo lectura</Radio>
      </section>

      <section>
        <h3 style={{ fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" }}>
          Invalid
        </h3>
        <Radio value="invalid" isInvalid>Inválida</Radio>
      </section>

      <section>
        <h3 style={{ fontSize: "0.875rem", fontWeight: 600, marginBottom: "0.5rem" }}>
          Con descripción
        </h3>
        <RadioControlled
          value="desc"
          description="Texto de ayuda adicional para el usuario."
        >
          Con descripción
        </RadioControlled>
      </section>
    </div>
  ),
};
