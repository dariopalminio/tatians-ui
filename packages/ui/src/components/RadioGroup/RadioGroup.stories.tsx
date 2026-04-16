import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { RadioGroup } from "./RadioGroup";
import { Radio } from "../Radio/Radio";

const meta: Meta<typeof RadioGroup> = {
  title: "Components/RadioGroup",
  component: RadioGroup,
  tags: ["autodocs"],
  argTypes: {
    orientation: { control: "select", options: ["vertical", "horizontal"] },
    isDisabled: { control: "boolean" },
    isReadOnly: { control: "boolean" },
    isInvalid: { control: "boolean" },
    isRequired: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

// ─── Stories ─────────────────────────────────────────────────────────────────

export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState("monthly");
    return (
      <RadioGroup {...args} value={value} onChange={setValue} label="Plan de suscripción">
        <Radio value="monthly">Plan Mensual — $9.99/mes</Radio>
        <Radio value="annual">Plan Anual — $7.99/mes</Radio>
        <Radio value="lifetime">Plan Lifetime — $199 único</Radio>
      </RadioGroup>
    );
  },
};

export const Controlled: Story = {
  render: () => {
    const [value, setValue] = useState("b");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <RadioGroup value={value} onChange={setValue} label="Opción seleccionada">
          <Radio value="a">Opción A</Radio>
          <Radio value="b">Opción B</Radio>
          <Radio value="c">Opción C</Radio>
        </RadioGroup>
        <p style={{ fontSize: "0.875rem", color: "#666" }}>
          Valor: <strong>{value}</strong>
        </p>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          {["a", "b", "c"].map((v) => (
            <button key={v} onClick={() => setValue(v)}
              style={{ padding: "0.25rem 0.75rem", cursor: "pointer" }}>
              Seleccionar {v.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    );
  },
};

export const Uncontrolled: Story = {
  render: () => (
    <RadioGroup defaultValue="a" label="Opción (no controlado)">
      <Radio value="a">Opción A (predeterminada)</Radio>
      <Radio value="b">Opción B</Radio>
      <Radio value="c">Opción C</Radio>
    </RadioGroup>
  ),
};

export const Horizontal: Story = {
  render: () => {
    const [value, setValue] = useState("sm");
    return (
      <RadioGroup value={value} onChange={setValue} orientation="horizontal" label="Tamaño">
        <Radio value="sm">SM</Radio>
        <Radio value="md">MD</Radio>
        <Radio value="lg">LG</Radio>
        <Radio value="xl">XL</Radio>
      </RadioGroup>
    );
  },
};

export const Disabled: Story = {
  render: () => (
    <RadioGroup isDisabled defaultValue="a" label="Grupo deshabilitado">
      <Radio value="a">Opción A (seleccionada)</Radio>
      <Radio value="b">Opción B</Radio>
      <Radio value="c" isDisabled={false}>Opción C (habilitada individualmente)</Radio>
    </RadioGroup>
  ),
};

export const ReadOnly: Story = {
  render: () => (
    <RadioGroup isReadOnly defaultValue="b" label="Grupo solo lectura">
      <Radio value="a">Opción A</Radio>
      <Radio value="b">Opción B (seleccionada)</Radio>
      <Radio value="c">Opción C</Radio>
    </RadioGroup>
  ),
};

export const Invalid: Story = {
  render: () => (
    <RadioGroup
      isInvalid
      errorMessage="Seleccioná una opción para continuar."
      label="Plan *"
    >
      <Radio value="a">Opción A</Radio>
      <Radio value="b">Opción B</Radio>
    </RadioGroup>
  ),
};

export const WithDescription: Story = {
  render: () => {
    const [value, setValue] = useState("");
    return (
      <RadioGroup
        value={value}
        onChange={setValue}
        label="Frecuencia de facturación"
        description="Podés cambiar tu plan en cualquier momento desde Configuración."
      >
        <Radio value="monthly" description="Se factura cada 30 días.">Plan Mensual</Radio>
        <Radio value="annual" description="Ahorrás un 20 %.">Plan Anual</Radio>
      </RadioGroup>
    );
  },
};

export const RenderProp: Story = {
  render: () => (
    <RadioGroup value="b" label="Con render prop">
      {(ctx) => (
        <>
          <Radio value="a">Opción A</Radio>
          <Radio value="b">Opción B</Radio>
          <p style={{ fontSize: "0.75rem", color: "#888", marginTop: "0.5rem" }}>
            Contexto actual → valor: <strong>{ctx.value}</strong>
          </p>
        </>
      )}
    </RadioGroup>
  ),
};

export const WithoutLabel: Story = {
  render: () => {
    const [value, setValue] = useState("a");
    return (
      <RadioGroup value={value} onChange={setValue}>
        <Radio value="a">Sin label (div con role=radiogroup)</Radio>
        <Radio value="b">Opción B</Radio>
      </RadioGroup>
    );
  },
};
