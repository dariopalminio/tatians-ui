/**
 * Select Component Tests
 * Feature: 028-select-component
 */

import React from "react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Select } from "./Select";
import { SelectItem } from "./SelectItem";
import { SelectSection } from "./SelectSection";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function renderSimpleSelect(props = {}) {
  return render(
    <Select label="Fruit" placeholder="Pick a fruit" testId="select-fruit" {...props}>
      <SelectItem key="apple">Apple</SelectItem>
      <SelectItem key="banana">Banana</SelectItem>
      <SelectItem key="cherry">Cherry</SelectItem>
    </Select>
  );
}

function renderMultipleSelect(props = {}) {
  return render(
    <Select label="Fruits" selectionMode="multiple" placeholder="Pick fruits" testId="select-multi" {...props}>
      <SelectItem key="apple">Apple</SelectItem>
      <SelectItem key="banana">Banana</SelectItem>
      <SelectItem key="cherry">Cherry</SelectItem>
    </Select>
  );
}

function getTrigger() {
  return screen.getByRole("combobox");
}

function getListbox() {
  return screen.getByRole("listbox");
}

function queryListbox() {
  return screen.queryByRole("listbox");
}

// ─── US1: Single selection flow ───────────────────────────────────────────────

describe("Select – single selection (US1)", () => {
  it("renders with label and placeholder when nothing is selected", () => {
    renderSimpleSelect();
    expect(screen.getByText("Fruit")).toBeInTheDocument();
    expect(getTrigger()).toHaveTextContent("Pick a fruit");
  });

  it("opens dropdown on trigger click", async () => {
    renderSimpleSelect();
    expect(queryListbox()).toBeNull();
    await userEvent.click(getTrigger());
    expect(getListbox()).toBeInTheDocument();
    expect(screen.getByText("Apple")).toBeInTheDocument();
  });

  it("closes dropdown after selecting an option", async () => {
    renderSimpleSelect();
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Apple"));
    expect(queryListbox()).toBeNull();
  });

  it("shows selected value in trigger after selection", async () => {
    renderSimpleSelect();
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Banana"));
    expect(getTrigger()).toHaveTextContent("Banana");
  });

  it("replaces previous selection when picking another option", async () => {
    renderSimpleSelect();
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Apple"));
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Banana"));
    expect(getTrigger()).toHaveTextContent("Banana");
  });

  it("calls onSelectionChange with a string in single mode", async () => {
    const onChange = vi.fn();
    renderSimpleSelect({ onSelectionChange: onChange });
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Cherry"));
    expect(onChange).toHaveBeenCalledOnce();
    expect(onChange).toHaveBeenCalledWith("cherry");
  });

  it("closes dropdown when clicking outside", async () => {
    renderSimpleSelect();
    await userEvent.click(getTrigger());
    expect(getListbox()).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(queryListbox()).toBeNull();
  });
});

// ─── US1: Multiple selection toggle flow ─────────────────────────────────────

describe("Select – multiple selection (US1)", () => {
  it("keeps dropdown open after selecting in multiple mode", async () => {
    renderMultipleSelect();
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Apple"));
    expect(getListbox()).toBeInTheDocument();
  });

  it("shows comma-separated labels after multiple selections", async () => {
    renderMultipleSelect();
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Apple"));
    await userEvent.click(screen.getByText("Banana"));
    expect(getTrigger()).toHaveTextContent("Apple, Banana");
  });

  it("deselects an already-selected option on click", async () => {
    renderMultipleSelect();
    await userEvent.click(getTrigger());
    // Select Apple
    await userEvent.click(within(getListbox()).getByText("Apple"));
    // Deselect Apple — use within(listbox) to avoid the trigger having same text
    await userEvent.click(within(getListbox()).getByText("Apple"));
    expect(getTrigger()).toHaveTextContent("Pick fruits");
  });

  it("calls onSelectionChange with Set<string> in multiple mode", async () => {
    const onChange = vi.fn();
    renderMultipleSelect({ onSelectionChange: onChange });
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Apple"));
    expect(onChange).toHaveBeenCalledWith(new Set(["apple"]));
  });
});

// ─── US1: Placeholder and label rules ────────────────────────────────────────

describe("Select – placeholder and label (US1)", () => {
  it("shows placeholder when nothing is selected", () => {
    renderSimpleSelect({ placeholder: "Choose one" });
    expect(getTrigger()).toHaveTextContent("Choose one");
  });

  it("shows label always, even when selected", async () => {
    renderSimpleSelect({ label: "Fruit Label" });
    expect(screen.getByText("Fruit Label")).toBeInTheDocument();
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Apple"));
    expect(screen.getByText("Fruit Label")).toBeInTheDocument();
  });

  it("hides placeholder when a selection is active", async () => {
    renderSimpleSelect({ placeholder: "Choose one" });
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Apple"));
    expect(getTrigger()).not.toHaveTextContent("Choose one");
  });
});

// ─── US1: Empty state ─────────────────────────────────────────────────────────

describe("Select – empty state (US1)", () => {
  it("shows 'No options available' when children is empty", async () => {
    render(<Select label="Empty" testId="select-empty" />);
    await userEvent.click(getTrigger());
    expect(screen.getByText("No options available")).toBeInTheDocument();
  });

  it("listbox is still rendered when there are no options", async () => {
    render(<Select label="Empty" testId="select-empty" />);
    await userEvent.click(getTrigger());
    expect(getListbox()).toBeInTheDocument();
  });
});

// ─── US1: Accessibility – keyboard and ARIA ────────────────────────────────────

describe("Select – accessibility (US1)", () => {
  it("trigger has role=combobox", () => {
    renderSimpleSelect();
    expect(getTrigger()).toHaveAttribute("role", "combobox");
  });

  it("trigger has aria-haspopup=listbox", () => {
    renderSimpleSelect();
    expect(getTrigger()).toHaveAttribute("aria-haspopup", "listbox");
  });

  it("trigger aria-expanded is false when closed", () => {
    renderSimpleSelect();
    expect(getTrigger()).toHaveAttribute("aria-expanded", "false");
  });

  it("trigger aria-expanded is true when open", async () => {
    renderSimpleSelect();
    await userEvent.click(getTrigger());
    expect(getTrigger()).toHaveAttribute("aria-expanded", "true");
  });

  it("options have role=option", async () => {
    renderSimpleSelect();
    await userEvent.click(getTrigger());
    const options = screen.getAllByRole("option");
    expect(options.length).toBe(3);
  });

  it("selected option has aria-selected=true", async () => {
    renderSimpleSelect({ defaultSelectedKeys: "apple" });
    await userEvent.click(getTrigger());
    const appleOption = screen.getAllByRole("option").find(
      (el) => el.textContent?.includes("Apple")
    );
    expect(appleOption).toHaveAttribute("aria-selected", "true");
  });

  it("opens with ArrowDown key press on trigger", async () => {
    renderSimpleSelect();
    getTrigger().focus();
    fireEvent.keyDown(getTrigger(), { key: "ArrowDown" });
    expect(getListbox()).toBeInTheDocument();
  });

  it("closes listbox with Escape key", async () => {
    renderSimpleSelect();
    await userEvent.click(getTrigger());
    fireEvent.keyDown(getListbox(), { key: "Escape" });
    expect(queryListbox()).toBeNull();
  });

  it("disabled trigger has aria-disabled", () => {
    renderSimpleSelect({ isDisabled: true });
    expect(getTrigger()).toBeDisabled();
  });

  it("isInvalid sets aria-invalid on trigger", () => {
    renderSimpleSelect({ isInvalid: true });
    expect(getTrigger()).toHaveAttribute("aria-invalid", "true");
  });
});

// ─── US2: Dynamic options reconciliation ─────────────────────────────────────

describe("Select – dynamic reconciliation (US2)", () => {
  it("removes selected key when option disappears from list", async () => {
    const { rerender } = render(
      <Select label="Fruit" defaultSelectedKeys="apple" testId="select-dyn">
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );

    expect(getTrigger()).toHaveTextContent("Apple");

    // Remove apple from options
    rerender(
      <Select label="Fruit" defaultSelectedKeys="apple" testId="select-dyn">
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );

    expect(getTrigger()).not.toHaveTextContent("Apple");
  });

  it("keeps valid selected key when list partially updates", async () => {
    const { rerender } = render(
      <Select label="Fruit" defaultSelectedKeys="banana" testId="select-dyn">
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );

    rerender(
      <Select label="Fruit" defaultSelectedKeys="banana" testId="select-dyn">
        <SelectItem key="banana">Banana</SelectItem>
        <SelectItem key="cherry">Cherry</SelectItem>
      </Select>
    );

    expect(getTrigger()).toHaveTextContent("Banana");
  });
});

// ─── US2: Duplicate key detection (fail-fast) ─────────────────────────────────

describe("Select – duplicate key validation (US2)", () => {
  it("throws an error when duplicate keys are present (dev)", () => {
    // Suppress console.error for this test
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() =>
      render(
        <Select label="Dup" testId="select-dup">
          <SelectItem key="a">Alpha</SelectItem>
          <SelectItem key="a">Alpha duplicate</SelectItem>
        </Select>
      )
    ).toThrow(/Duplicate key detected/);

    spy.mockRestore();
  });
});

// ─── US2: SelectSection grouping ─────────────────────────────────────────────

describe("Select – sections (US2)", () => {
  function renderSectionSelect(props = {}) {
    return render(
      <Select label="Animal" testId="select-section" {...props}>
        <SelectSection key="land" title="Land animals">
          <SelectItem key="cat">Cat</SelectItem>
          <SelectItem key="dog">Dog</SelectItem>
        </SelectSection>
        <SelectSection key="sea" title="Sea animals">
          <SelectItem key="shark">Shark</SelectItem>
        </SelectSection>
      </Select>
    );
  }

  it("renders section headings when dropdown is open", async () => {
    renderSectionSelect();
    await userEvent.click(getTrigger());
    expect(screen.getByText("Land animals")).toBeInTheDocument();
    expect(screen.getByText("Sea animals")).toBeInTheDocument();
  });

  it("can select items from a section", async () => {
    renderSectionSelect();
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Shark"));
    expect(getTrigger()).toHaveTextContent("Shark");
  });

  it("all options from sections are selectable", async () => {
    const onChange = vi.fn();
    renderSectionSelect({ onSelectionChange: onChange });
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Cat"));
    expect(onChange).toHaveBeenCalledWith("cat");
  });
});

// ─── US3: Controlled selection ───────────────────────────────────────────────

describe("Select – controlled selection (US3)", () => {
  it("reflects externally set selectedKeys", () => {
    render(
      <Select label="Fruit" selectedKeys="banana" testId="select-ctrl">
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );
    expect(getTrigger()).toHaveTextContent("Banana");
  });

  it("updates displayed value when selectedKeys prop changes", () => {
    const { rerender } = render(
      <Select label="Fruit" selectedKeys="apple" testId="select-ctrl">
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );

    expect(getTrigger()).toHaveTextContent("Apple");

    rerender(
      <Select label="Fruit" selectedKeys="banana" testId="select-ctrl">
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );

    expect(getTrigger()).toHaveTextContent("Banana");
  });

  it("calls onSelectionChange but does not update if consumer does not update prop", async () => {
    const onChange = vi.fn();
    render(
      <Select
        label="Fruit"
        selectedKeys="apple"
        onSelectionChange={onChange}
        testId="select-ctrl"
      >
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );

    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Banana"));
    expect(onChange).toHaveBeenCalledWith("banana");
    // selectedKeys still "apple" because consumer didn't update
    expect(getTrigger()).toHaveTextContent("Apple");
  });
});

// ─── US3: Controlled open state ──────────────────────────────────────────────

describe("Select – controlled open state (US3)", () => {
  it("respects isOpen=true to show dropdown", () => {
    render(
      <Select label="Fruit" isOpen testId="select-open-ctrl">
        <SelectItem key="apple">Apple</SelectItem>
      </Select>
    );
    expect(getListbox()).toBeInTheDocument();
  });

  it("respects isOpen=false to hide dropdown", () => {
    render(
      <Select label="Fruit" isOpen={false} testId="select-open-ctrl">
        <SelectItem key="apple">Apple</SelectItem>
      </Select>
    );
    expect(queryListbox()).toBeNull();
  });

  it("calls onOpenChange when user clicks trigger in controlled mode", async () => {
    const onOpenChange = vi.fn();
    render(
      <Select
        label="Fruit"
        isOpen={false}
        onOpenChange={onOpenChange}
        testId="select-open-ctrl"
      >
        <SelectItem key="apple">Apple</SelectItem>
      </Select>
    );
    await userEvent.click(getTrigger());
    expect(onOpenChange).toHaveBeenCalledWith(true);
  });
});

// ─── US3: selectionMode transition ───────────────────────────────────────────

describe("Select – mode transition (US3)", () => {
  it("keeps first selected key when transitioning multiple→single", () => {
    const { rerender } = render(
      <Select
        label="Fruit"
        selectionMode="multiple"
        defaultSelectedKeys={new Set(["apple", "banana"])}
        testId="select-mode"
      >
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );

    rerender(
      <Select
        label="Fruit"
        selectionMode="single"
        defaultSelectedKeys={new Set(["apple", "banana"])}
        testId="select-mode"
      >
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana">Banana</SelectItem>
      </Select>
    );

    // Should keep only first (apple) and show it
    expect(getTrigger()).toHaveTextContent("Apple");
  });
});

// ─── Variant / size / radius rendering ───────────────────────────────────────

describe("Select – variant and size classes", () => {
  it("renders with bordered variant class by default", () => {
    const { container } = renderSimpleSelect();
    expect(container.querySelector(".ui-select--bordered")).toBeTruthy();
  });

  it("renders with flat variant class when set", () => {
    const { container } = render(
      <Select label="x" variant="flat" testId="t">
        <SelectItem key="a">A</SelectItem>
      </Select>
    );
    expect(container.querySelector(".ui-select--flat")).toBeTruthy();
  });

  it("renders with sm size class", () => {
    const { container } = render(
      <Select label="x" size="sm" testId="t">
        <SelectItem key="a">A</SelectItem>
      </Select>
    );
    expect(container.querySelector(".ui-select--sm")).toBeTruthy();
  });

  it("renders required indicator when isRequired", () => {
    renderSimpleSelect({ isRequired: true });
    const label = screen.getByText("Fruit");
    expect(label.className).toContain("required");
  });

  it("description is rendered when provided", () => {
    renderSimpleSelect({ description: "Choose your fruit" });
    expect(screen.getByText("Choose your fruit")).toBeInTheDocument();
  });

  it("renders with testId", () => {
    renderSimpleSelect({ testId: "my-select" });
    expect(screen.getByTestId("my-select")).toBeInTheDocument();
  });
});

// ─── Disabled option ──────────────────────────────────────────────────────────

describe("Select – disabled option", () => {
  it("does not call onSelectionChange when disabled option is clicked", async () => {
    const onChange = vi.fn();
    render(
      <Select label="Fruit" onSelectionChange={onChange} testId="select-dis-opt">
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana" disabled>Banana</SelectItem>
      </Select>
    );
    await userEvent.click(getTrigger());
    await userEvent.click(screen.getByText("Banana"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("disabled option has aria-disabled", async () => {
    render(
      <Select label="Fruit" testId="sel">
        <SelectItem key="apple">Apple</SelectItem>
        <SelectItem key="banana" disabled>Banana</SelectItem>
      </Select>
    );
    await userEvent.click(getTrigger());
    const bananaOption = screen.getAllByRole("option").find(
      (el) => el.textContent?.includes("Banana")
    );
    expect(bananaOption).toHaveAttribute("aria-disabled", "true");
  });
});
