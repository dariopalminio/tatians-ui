import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Textarea } from "./Textarea";

const meta = {
  title: "Components/Textarea",
  component: Textarea,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div style={{ width: "360px" }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    label: { control: "text", description: "Visible label, used as the accessible name" },
    description: {
      control: "text",
      description: "Helper text below the control, replaced by errorMessage while invalid",
    },
    errorMessage: {
      control: "text",
      description: "Error text, shown only while isInvalid is true",
    },
    placeholder: { control: "text", description: "Shown while the control is empty" },
    size: {
      control: "select",
      options: ["sm", "md", "lg"],
      description: "Font size and padding of the control",
      table: { defaultValue: { summary: "md" } },
    },
    minRows: {
      control: "number",
      description: "Minimum height, in lines",
      table: { defaultValue: { summary: "3" } },
    },
    maxRows: {
      control: "number",
      description: "Maximum height, in lines, before the content scrolls (no limit when omitted)",
    },
    disableAutosize: {
      control: "boolean",
      description: "Keeps the height fixed at minRows lines",
      table: { defaultValue: { summary: "false" } },
    },
    isRequired: {
      control: "boolean",
      description: "Sets aria-required and the label indicator (no native required)",
      table: { defaultValue: { summary: "false" } },
    },
    isDisabled: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    isReadOnly: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    isInvalid: { control: "boolean", table: { defaultValue: { summary: "false" } } },
    testId: {
      control: "text",
      description: "data-testid of the root; the control gets `{testId}-input`",
      table: { defaultValue: { summary: "ui-textarea" } },
    },
    onChange: { action: "changed" },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

const LONG_TEXT = [
  "Línea 1",
  "Línea 2",
  "Línea 3",
  "Línea 4",
  "Línea 5",
  "Línea 6",
  "Línea 7",
  "Línea 8",
].join("\n");

/** Uncontrolled field with a label and a placeholder. */
export const Default: Story = {
  args: {
    label: "Comentarios",
    placeholder: "Escribe tu comentario",
  },
};

/** Helper text linked to the control through `aria-describedby`. */
export const WithDescription: Story = {
  args: {
    label: "Comentarios",
    description: "Máximo 500 caracteres",
    placeholder: "Escribe tu comentario",
  },
};

/** The three sizes: `sm`, `md` (default) and `lg`. */
export const Sizes: Story = {
  render: (args) => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Textarea {...args} size="sm" label="Pequeño (sm)" testId="textarea-sm" />
      <Textarea {...args} size="md" label="Mediano (md)" testId="textarea-md" />
      <Textarea {...args} size="lg" label="Grande (lg)" testId="textarea-lg" />
    </div>
  ),
  args: {
    placeholder: "Escribe tu comentario",
  },
};

/** Native `disabled`: not editable and out of the tab order. */
export const Disabled: Story = {
  args: {
    label: "Notas",
    defaultValue: "Este contenido no se puede editar.",
    isDisabled: true,
  },
};

/** Native `readOnly`: focusable and selectable, but not editable. */
export const ReadOnly: Story = {
  args: {
    label: "Notas",
    defaultValue: "Este contenido se puede seleccionar y copiar.",
    isReadOnly: true,
  },
};

/** `aria-required` plus the required indicator on the label. */
export const Required: Story = {
  args: {
    label: "Mensaje",
    isRequired: true,
    description: "Cuéntanos en qué podemos ayudarte",
  },
};

function InvalidMessage() {
  const [message, setMessage] = useState("");
  const isEmpty = message.trim() === "";

  return (
    <Textarea
      label="Mensaje"
      description="Cuéntanos en qué podemos ayudarte"
      value={message}
      onChange={(event) => setMessage(event.target.value)}
      isRequired
      isInvalid={isEmpty}
      errorMessage="El mensaje es obligatorio"
      testId="contact-message"
    />
  );
}

/**
 * Required and invalid while empty: the error replaces the description and is
 * linked through `aria-describedby`. Typing fixes the error.
 */
export const Invalid: Story = {
  name: "Invalid with errorMessage",
  render: () => <InvalidMessage />,
};

function AutoResizeExample() {
  const [value, setValue] = useState("");

  return (
    <Textarea
      label="Descripción"
      description="Crece de 3 a 6 líneas; después se desplaza"
      value={value}
      onChange={(event) => setValue(event.target.value)}
      minRows={3}
      maxRows={6}
      placeholder="Escribe varias líneas…"
    />
  );
}

/** Grows with the content from `minRows` to `maxRows`, then scrolls. */
export const AutoResize: Story = {
  render: () => <AutoResizeExample />,
};

/** Fixed height of `minRows` lines; longer content scrolls. */
export const DisableAutosize: Story = {
  args: {
    label: "Notas",
    defaultValue: LONG_TEXT,
    minRows: 3,
    disableAutosize: true,
  },
};
