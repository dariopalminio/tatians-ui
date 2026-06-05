import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckboxGroup } from "./CheckboxGroup";
import { CHECKBOX_GROUP_CSS_CLASSES } from "./CheckboxGroup";
import { Checkbox } from "../Checkbox/Checkbox";

function renderGroup(props: React.ComponentProps<typeof CheckboxGroup> = {}) {
  return render(
    <CheckboxGroup {...props}>
      <Checkbox value="buenos-aires">Buenos Aires</Checkbox>
      <Checkbox value="london">London</Checkbox>
      <Checkbox value="sydney">Sydney</Checkbox>
      <Checkbox value="tokyo">Tokyo</Checkbox>
      <Checkbox value="paris">Paris</Checkbox>
    </CheckboxGroup>
  );
}

describe("CheckboxGroup", () => {
  it("renders with default props", () => {
    renderGroup();
    expect(screen.getByTestId("ui-checkbox-group")).toBeInTheDocument();
    expect(screen.getByText("Buenos Aires")).toBeInTheDocument();
    expect(screen.getByText("London")).toBeInTheDocument();
    expect(screen.getByText("Sydney")).toBeInTheDocument();
  });

  it("renders with no children without error", () => {
    render(<CheckboxGroup />);
    expect(screen.getByTestId("ui-checkbox-group")).toBeInTheDocument();
  });

  // ─── US1: Default selection (P1) ─────────────────────────────

  describe("User Story 1 - Default Selection", () => {
    it("pre-selects checkboxes matching defaultValue", () => {
      renderGroup({ defaultValue: ["buenos-aires", "london"] });
      const checkboxes = screen.getAllByRole("checkbox");

      // buenos-aires and london should be checked
      expect(checkboxes[0]).toBeChecked(); // buenos-aires
      expect(checkboxes[1]).toBeChecked(); // london
      expect(checkboxes[2]).not.toBeChecked(); // sydney
      expect(checkboxes[3]).not.toBeChecked(); // tokyo
      expect(checkboxes[4]).not.toBeChecked(); // paris
    });

    it("adds a value when clicking an unselected checkbox", async () => {
      const user = userEvent.setup();
      renderGroup({ defaultValue: ["buenos-aires"] });

      const checkboxes = screen.getAllByRole("checkbox");
      await act(async () => { await user.click(checkboxes[2]); }); // sydney

      expect(checkboxes[2]).toBeChecked();
    });

    it("removes a value when clicking a selected checkbox", async () => {
      const user = userEvent.setup();
      renderGroup({ defaultValue: ["buenos-aires", "london"] });

      const checkboxes = screen.getAllByRole("checkbox");
      await act(async () => { await user.click(checkboxes[1]); }); // london

      expect(checkboxes[1]).not.toBeChecked();
    });

    it("ignores defaultValue entries that do not match any child", () => {
      renderGroup({ defaultValue: ["nonexistent", "buenos-aires"] });
      const checkboxes = screen.getAllByRole("checkbox");

      expect(checkboxes[0]).toBeChecked(); // buenos-aires
      expect(checkboxes[1]).not.toBeChecked();
    });
  });

  // ─── US2: Controlled component (P1) ─────────────────────────

  describe("User Story 2 - Controlled Mode", () => {
    it("reflects controlled value prop", () => {
      renderGroup({ value: ["sydney"] });
      const checkboxes = screen.getAllByRole("checkbox");

      expect(checkboxes[0]).not.toBeChecked();
      expect(checkboxes[2]).toBeChecked(); // sydney
    });

    it("invokes onValueChange with added value on click", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      renderGroup({ value: ["sydney"], onValueChange });

      const checkboxes = screen.getAllByRole("checkbox");
      await act(async () => { await user.click(checkboxes[0]); }); // buenos-aires

      expect(onValueChange).toHaveBeenCalledWith(["sydney", "buenos-aires"]);
    });

    it("invokes onValueChange with removed value on click", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      renderGroup({ value: ["sydney", "buenos-aires"], onValueChange });

      const checkboxes = screen.getAllByRole("checkbox");
      await act(async () => { await user.click(checkboxes[2]); }); // sydney

      expect(onValueChange).toHaveBeenCalledWith(["buenos-aires"]);
    });

    it("reflects updated value prop on rerender", () => {
      const { rerender } = render(
        <CheckboxGroup value={["sydney"]}>
          <Checkbox value="sydney">Sydney</Checkbox>
          <Checkbox value="london">London</Checkbox>
        </CheckboxGroup>
      );

      expect(screen.getAllByRole("checkbox")[0]).toBeChecked();
      expect(screen.getAllByRole("checkbox")[1]).not.toBeChecked();

      rerender(
        <CheckboxGroup value={["london"]}>
          <Checkbox value="sydney">Sydney</Checkbox>
          <Checkbox value="london">London</Checkbox>
        </CheckboxGroup>
      );

      expect(screen.getAllByRole("checkbox")[0]).not.toBeChecked();
      expect(screen.getAllByRole("checkbox")[1]).toBeChecked();
    });

    it("controlled value overrides defaultValue", () => {
      render(
        <CheckboxGroup defaultValue={["london"]} value={["sydney"]}>
          <Checkbox value="sydney">Sydney</Checkbox>
          <Checkbox value="london">London</Checkbox>
        </CheckboxGroup>
      );

      expect(screen.getAllByRole("checkbox")[0]).toBeChecked(); // sydney
      expect(screen.getAllByRole("checkbox")[1]).not.toBeChecked(); // london
    });

    it("handles empty value array", () => {
      renderGroup({ value: [] });
      const checkboxes = screen.getAllByRole("checkbox");
      checkboxes.forEach((cb) => expect(cb).not.toBeChecked());
    });
  });

  // ─── US3: Label (P1) ────────────────────────────────────────

  describe("User Story 3 - Label", () => {
    it("renders visible label text", () => {
      renderGroup({ label: "Select cities" });
      expect(screen.getByText("Select cities")).toBeInTheDocument();
    });

    it("associates label with group via aria-labelledby", () => {
      renderGroup({ label: "Select cities" });
      const group = screen.getByRole("group");
      const label = screen.getByText("Select cities");

      expect(group).toHaveAttribute("aria-labelledby", label.id);
    });

    it("renders without label when none provided", () => {
      renderGroup();
      const group = screen.getByRole("group");
      expect(group).not.toHaveAttribute("aria-labelledby");
    });
  });

  // ─── US4: Disabled state (P2) ──────────────────────────────

  describe("User Story 4 - Disabled State", () => {
    it("prevents interaction when group is disabled", () => {
      const onValueChange = vi.fn();
      renderGroup({ isDisabled: true, onValueChange });

      const checkboxes = screen.getAllByRole("checkbox");
      fireEvent.click(checkboxes[0]);

      expect(onValueChange).not.toHaveBeenCalled();
    });

    it("applies disabled CSS class", () => {
      renderGroup({ isDisabled: true });
      expect(screen.getByTestId("ui-checkbox-group")).toHaveClass(
        CHECKBOX_GROUP_CSS_CLASSES.DISABLED
      );
    });

    it("disables all child checkboxes", () => {
      renderGroup({ isDisabled: true });
      const checkboxes = screen.getAllByRole("checkbox");
      checkboxes.forEach((cb) => expect(cb).toBeDisabled());
    });

    it("sets aria-disabled on the group", () => {
      renderGroup({ isDisabled: true });
      expect(screen.getByRole("group")).toHaveAttribute(
        "aria-disabled",
        "true"
      );
    });

    it("maintains visible selection when disabled", () => {
      renderGroup({ isDisabled: true, value: ["sydney", "london"] });
      const checkboxes = screen.getAllByRole("checkbox");
      expect(checkboxes[1]).toBeChecked(); // london
      expect(checkboxes[2]).toBeChecked(); // sydney
    });
  });

  // ─── US5: Orientation (P2) ─────────────────────────────────

  describe("User Story 5 - Orientation", () => {
    it("renders vertically by default", () => {
      renderGroup();
      const wrapper = screen
        .getByTestId("ui-checkbox-group")
        .querySelector(`.${CHECKBOX_GROUP_CSS_CLASSES.WRAPPER}`);
      expect(wrapper).not.toHaveClass(CHECKBOX_GROUP_CSS_CLASSES.HORIZONTAL);
    });

    it("renders horizontally with orientation=horizontal", () => {
      renderGroup({ orientation: "horizontal" });
      const wrapper = screen
        .getByTestId("ui-checkbox-group")
        .querySelector(`.${CHECKBOX_GROUP_CSS_CLASSES.WRAPPER}`);
      expect(wrapper).toHaveClass(CHECKBOX_GROUP_CSS_CLASSES.HORIZONTAL);
    });

    it("renders vertically with orientation=vertical", () => {
      renderGroup({ orientation: "vertical" });
      const wrapper = screen
        .getByTestId("ui-checkbox-group")
        .querySelector(`.${CHECKBOX_GROUP_CSS_CLASSES.WRAPPER}`);
      expect(wrapper).not.toHaveClass(CHECKBOX_GROUP_CSS_CLASSES.HORIZONTAL);
    });
  });

  // ─── US6: Required (P2) ────────────────────────────────────

  describe("User Story 6 - Required", () => {
    it("shows asterisk when isRequired and label present", () => {
      renderGroup({ isRequired: true, label: "Select cities" });
      expect(screen.getByText("*")).toBeInTheDocument();
    });

    it("sets aria-required on the group", () => {
      renderGroup({ isRequired: true });
      expect(screen.getByRole("group")).toHaveAttribute(
        "aria-required",
        "true"
      );
    });

    it("does not show asterisk without label", () => {
      renderGroup({ isRequired: true });
      expect(screen.queryByText("*")).not.toBeInTheDocument();
    });
  });

  // ─── US7: Invalid & Description (P2) ──────────────────────

  describe("User Story 7 - Invalid State & Description", () => {
    it("renders description text", () => {
      renderGroup({ description: "Select the cities you want to visit" });
      expect(
        screen.getByText("Select the cities you want to visit")
      ).toBeInTheDocument();
    });

    it("associates description with group via aria-describedby", () => {
      renderGroup({ description: "Select the cities you want to visit" });
      const group = screen.getByRole("group");
      const desc = screen.getByText("Select the cities you want to visit");
      expect(group).toHaveAttribute("aria-describedby", desc.id);
    });

    it("applies invalid CSS class", () => {
      renderGroup({ isInvalid: true });
      expect(screen.getByTestId("ui-checkbox-group")).toHaveClass(
        CHECKBOX_GROUP_CSS_CLASSES.INVALID
      );
    });

    it("updates invalid state reactively", () => {
      const { rerender } = render(
        <CheckboxGroup isInvalid={true}>
          <Checkbox value="a">A</Checkbox>
        </CheckboxGroup>
      );
      expect(screen.getByTestId("ui-checkbox-group")).toHaveClass(
        CHECKBOX_GROUP_CSS_CLASSES.INVALID
      );

      rerender(
        <CheckboxGroup isInvalid={false}>
          <Checkbox value="a">A</Checkbox>
        </CheckboxGroup>
      );
      expect(screen.getByTestId("ui-checkbox-group")).not.toHaveClass(
        CHECKBOX_GROUP_CSS_CLASSES.INVALID
      );
    });
  });

  // ─── US8: Color propagation (P3) ──────────────────────────

  describe("User Story 8 - Color", () => {
    it("propagates color to Checkbox children", () => {
      render(
        <CheckboxGroup color="warning" value={["a"]}>
          <Checkbox value="a">A</Checkbox>
        </CheckboxGroup>
      );
      const checkbox = screen.getByTestId("ui-checkbox");
      expect(checkbox).toHaveClass("ui-checkbox--warning");
    });

    it("uses default color when group has no color prop", () => {
      render(
        <CheckboxGroup value={["a"]}>
          <Checkbox value="a">A</Checkbox>
        </CheckboxGroup>
      );
      const checkbox = screen.getByTestId("ui-checkbox");
      expect(checkbox).toHaveClass("ui-checkbox--primary");
    });
  });

  // ─── US9: Accessibility (P1) ──────────────────────────────

  describe("User Story 9 - Accessibility", () => {
    it("has role=group on the container", () => {
      renderGroup();
      expect(screen.getByRole("group")).toBeInTheDocument();
    });

    it("supports keyboard navigation between checkboxes", async () => {
      const user = userEvent.setup();
      renderGroup();

      await act(async () => { await user.tab(); });
      expect(screen.getAllByRole("checkbox")[0]).toHaveFocus();

      await act(async () => { await user.tab(); });
      expect(screen.getAllByRole("checkbox")[1]).toHaveFocus();
    });

    it("disabled checkboxes are not focusable via tab", () => {
      renderGroup({ isDisabled: true });
      const checkboxes = screen.getAllByRole("checkbox");
      checkboxes.forEach((cb) => expect(cb).toHaveAttribute("tabIndex", "-1"));
    });
  });

  // ─── Edge Cases ────────────────────────────────────────────

  describe("Edge Cases", () => {
    it("renders non-Checkbox children without error", () => {
      render(
        <CheckboxGroup>
          <Checkbox value="a">A</Checkbox>
          <span data-testid="custom-child">Custom content</span>
          <Checkbox value="b">B</Checkbox>
        </CheckboxGroup>
      );
      expect(screen.getByTestId("custom-child")).toBeInTheDocument();
      expect(screen.getAllByRole("checkbox")).toHaveLength(2);
    });

    it("handles rapid clicks correctly", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      renderGroup({ defaultValue: [], onValueChange });

      const checkboxes = screen.getAllByRole("checkbox");
      await act(async () => { await user.click(checkboxes[0]); }); // buenos-aires
      await act(async () => { await user.click(checkboxes[1]); }); // london
      await act(async () => { await user.click(checkboxes[2]); }); // sydney

      expect(onValueChange).toHaveBeenCalledTimes(3);
    });

    it("handles single Checkbox child", () => {
      render(
        <CheckboxGroup defaultValue={["only"]}>
          <Checkbox value="only">Only option</Checkbox>
        </CheckboxGroup>
      );
      expect(screen.getByRole("checkbox")).toBeChecked();
    });
  });

  // ─── Customization ────────────────────────────────────────

  describe("Customization", () => {
    it("accepts custom className", () => {
      renderGroup({ className: "my-custom-group" });
      const root = screen.getByTestId("ui-checkbox-group");
      expect(root).toHaveClass("my-custom-group");
      expect(root).toHaveClass(CHECKBOX_GROUP_CSS_CLASSES.ROOT);
    });

    it("accepts custom testId", () => {
      renderGroup({ testId: "custom-group-id" });
      expect(screen.getByTestId("custom-group-id")).toBeInTheDocument();
    });
  });
});
