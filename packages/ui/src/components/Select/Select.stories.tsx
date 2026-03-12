import type { Meta, StoryObj } from "@storybook/react";
import React, { useState } from "react";
import { Select } from "./Select";
import { SelectItem } from "./SelectItem";
import { SelectSection } from "./SelectSection";

const meta: Meta<typeof Select> = {
  title: "Components/Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    selectionMode: {
      control: "radio",
      options: ["single", "multiple"],
    },
    variant: {
      control: "select",
      options: ["flat", "bordered", "underlined", "faded"],
    },
    size: {
      control: "radio",
      options: ["sm", "md", "lg"],
    },
    color: {
      control: "select",
      options: ["default", "primary", "secondary", "success", "warning", "danger"],
    },
    radius: {
      control: "select",
      options: ["none", "sm", "md", "lg", "full"],
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Select>;

// ─── US1: Single selection ─────────────────────────────────────────────────────

export const SingleSelection: Story = {
  name: "Single – basic",
  args: {
    label: "Country",
    placeholder: "Select a country",
    selectionMode: "single",
    size: "md",
    variant: "bordered",
  },
  render: (args) => (
    <div style={{ width: 280 }}>
      <Select {...args}>
        <SelectItem key="us">United States</SelectItem>
        <SelectItem key="mx">Mexico</SelectItem>
        <SelectItem key="ca">Canada</SelectItem>
        <SelectItem key="gb">United Kingdom</SelectItem>
        <SelectItem key="de">Germany</SelectItem>
      </Select>
    </div>
  ),
};

export const MultipleSelection: Story = {
  name: "Multiple – with placeholder",
  args: {
    label: "Programming languages",
    placeholder: "Pick your favorites",
    selectionMode: "multiple",
    variant: "bordered",
    size: "md",
  },
  render: (args) => (
    <div style={{ width: 320 }}>
      <Select {...args}>
        <SelectItem key="ts">TypeScript</SelectItem>
        <SelectItem key="js">JavaScript</SelectItem>
        <SelectItem key="py">Python</SelectItem>
        <SelectItem key="go">Go</SelectItem>
        <SelectItem key="rs">Rust</SelectItem>
      </Select>
    </div>
  ),
};

export const WithPlaceholder: Story = {
  name: "Placeholder only (no default)",
  render: () => (
    <div style={{ width: 280 }}>
      <Select label="Role" placeholder="Assign a role" variant="bordered">
        <SelectItem key="admin">Admin</SelectItem>
        <SelectItem key="editor">Editor</SelectItem>
        <SelectItem key="viewer">Viewer</SelectItem>
      </Select>
    </div>
  ),
};

export const EmptyState: Story = {
  name: "Empty state (no options)",
  render: () => (
    <div style={{ width: 280 }}>
      <Select label="Category" placeholder="No categories yet" variant="bordered" />
    </div>
  ),
};

// ─── US1: Variants ─────────────────────────────────────────────────────────────

export const Variants: Story = {
  name: "All variants",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 280 }}>
      {(["flat", "bordered", "underlined", "faded"] as const).map((v) => (
        <Select key={v} label={`Variant: ${v}`} variant={v} placeholder="Select…">
          <SelectItem key="a">Option A</SelectItem>
          <SelectItem key="b">Option B</SelectItem>
        </Select>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  name: "All sizes",
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 280 }}>
      {(["sm", "md", "lg"] as const).map((s) => (
        <Select key={s} label={`Size: ${s}`} size={s} variant="bordered" placeholder="Select…">
          <SelectItem key="a">Option A</SelectItem>
          <SelectItem key="b">Option B</SelectItem>
        </Select>
      ))}
    </div>
  ),
};

export const Disabled: Story = {
  name: "Disabled",
  render: () => (
    <div style={{ width: 280 }}>
      <Select label="Disabled Select" variant="bordered" isDisabled defaultSelectedKeys="a">
        <SelectItem key="a">Option A</SelectItem>
        <SelectItem key="b">Option B</SelectItem>
      </Select>
    </div>
  ),
};

export const Invalid: Story = {
  name: "Invalid state",
  render: () => (
    <div style={{ width: 280 }}>
      <Select
        label="Status"
        variant="bordered"
        isInvalid
        description="This field has an error."
        placeholder="Select status"
      >
        <SelectItem key="active">Active</SelectItem>
        <SelectItem key="inactive">Inactive</SelectItem>
      </Select>
    </div>
  ),
};

export const WithDescription: Story = {
  name: "With description",
  render: () => (
    <div style={{ width: 280 }}>
      <Select
        label="Timezone"
        variant="bordered"
        description="Used for scheduling notifications."
        placeholder="Select timezone"
      >
        <SelectItem key="utc">UTC</SelectItem>
        <SelectItem key="est">Eastern (EST)</SelectItem>
        <SelectItem key="pst">Pacific (PST)</SelectItem>
      </Select>
    </div>
  ),
};

export const DisabledOptions: Story = {
  name: "With disabled options",
  render: () => (
    <div style={{ width: 280 }}>
      <Select label="Plan" variant="bordered" placeholder="Choose plan">
        <SelectItem key="free">Free</SelectItem>
        <SelectItem key="pro">Pro</SelectItem>
        <SelectItem key="enterprise" disabled>
          Enterprise (contact sales)
        </SelectItem>
      </Select>
    </div>
  ),
};

// ─── US2: Sections ─────────────────────────────────────────────────────────────

export const WithSections: Story = {
  name: "Grouped – SelectSection",
  render: () => (
    <div style={{ width: 300 }}>
      <Select label="Animal" variant="bordered" placeholder="Choose an animal">
        <SelectSection key="land" title="Land animals">
          <SelectItem key="cat">Cat</SelectItem>
          <SelectItem key="dog">Dog</SelectItem>
          <SelectItem key="horse">Horse</SelectItem>
        </SelectSection>
        <SelectSection key="sea" title="Sea animals">
          <SelectItem key="shark">Shark</SelectItem>
          <SelectItem key="dolphin">Dolphin</SelectItem>
        </SelectSection>
        <SelectSection key="air" title="Flying animals">
          <SelectItem key="eagle">Eagle</SelectItem>
        </SelectSection>
      </Select>
    </div>
  ),
};

// ─── US2: Dynamic options ─────────────────────────────────────────────────────

export const DynamicOptions: Story = {
  name: "Dynamic options (simulated load)",
  render: () => {
    const allOptions = [
      { key: "a", label: "Alpha" },
      { key: "b", label: "Beta" },
      { key: "c", label: "Gamma" },
      { key: "d", label: "Delta" },
    ];
    const [options, setOptions] = React.useState(allOptions.slice(0, 2));

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
        <Select label="Item" variant="bordered" placeholder="Select item">
          {options.map((o) => (
            <SelectItem key={o.key}>{o.label}</SelectItem>
          ))}
        </Select>
        <div style={{ display: "flex", gap: 8 }}>
          <button
            style={{ padding: "4px 10px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer" }}
            onClick={() => setOptions(allOptions.slice(0, 2))}
          >
            2 options
          </button>
          <button
            style={{ padding: "4px 10px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer" }}
            onClick={() => setOptions(allOptions)}
          >
            All options
          </button>
          <button
            style={{ padding: "4px 10px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer" }}
            onClick={() => setOptions([])}
          >
            Empty
          </button>
        </div>
      </div>
    );
  },
};

// ─── US3: Controlled ──────────────────────────────────────────────────────────

export const ControlledSingle: Story = {
  name: "Controlled – single",
  render: () => {
    const [selected, setSelected] = useState<string>("mx");

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
        <Select
          label="Country (controlled)"
          variant="bordered"
          selectedKeys={selected}
          onSelectionChange={(v) => setSelected(v as string)}
        >
          <SelectItem key="us">United States</SelectItem>
          <SelectItem key="mx">Mexico</SelectItem>
          <SelectItem key="ca">Canada</SelectItem>
        </Select>
        <p style={{ fontSize: 12, color: "#888" }}>Selected: {selected || "—"}</p>
        <div style={{ display: "flex", gap: 8 }}>
          {["us", "mx", "ca"].map((k) => (
            <button
              key={k}
              style={{ padding: "4px 10px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer" }}
              onClick={() => setSelected(k)}
            >
              {k.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    );
  },
};

export const ControlledMultiple: Story = {
  name: "Controlled – multiple",
  render: () => {
    const [selected, setSelected] = useState<Set<string>>(new Set(["ts"]));

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 320 }}>
        <Select
          label="Languages (controlled)"
          variant="bordered"
          selectionMode="multiple"
          selectedKeys={selected}
          onSelectionChange={(v) => setSelected(v as Set<string>)}
        >
          <SelectItem key="ts">TypeScript</SelectItem>
          <SelectItem key="js">JavaScript</SelectItem>
          <SelectItem key="py">Python</SelectItem>
          <SelectItem key="go">Go</SelectItem>
        </Select>
        <p style={{ fontSize: 12, color: "#888" }}>
          Selected: {[...selected].join(", ") || "—"}
        </p>
        <button
          style={{ padding: "4px 10px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer", alignSelf: "flex-start" }}
          onClick={() => setSelected(new Set())}
        >
          Clear all
        </button>
      </div>
    );
  },
};

export const ControlledOpen: Story = {
  name: "Controlled – open state",
  render: () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 300 }}>
        <Select
          label="Priority"
          variant="bordered"
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          placeholder="Select priority"
        >
          <SelectItem key="low">Low</SelectItem>
          <SelectItem key="medium">Medium</SelectItem>
          <SelectItem key="high">High</SelectItem>
          <SelectItem key="critical">Critical</SelectItem>
        </Select>
        <button
          style={{ padding: "4px 10px", borderRadius: 4, border: "1px solid #ccc", cursor: "pointer", alignSelf: "flex-start" }}
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? "Close dropdown" : "Open dropdown"}
        </button>
      </div>
    );
  },
};
