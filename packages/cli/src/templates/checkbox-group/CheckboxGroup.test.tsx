import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CheckboxGroup } from "./CheckboxGroup";
import { CHECKBOX_GROUP_CSS_CLASSES } from "./CheckboxGroup";
import { Checkbox } from "../checkbox/Checkbox";

function renderGroup(props: React.ComponentProps<typeof CheckboxGroup> = {}) {
  return render(
    <CheckboxGroup {...props}>
      <Checkbox value="option-a">Option A</Checkbox>
      <Checkbox value="option-b">Option B</Checkbox>
      <Checkbox value="option-c">Option C</Checkbox>
    </CheckboxGroup>
  );
}

describe("CheckboxGroup", () => {
  it("renders with default props", () => {
    renderGroup();
    expect(screen.getByTestId("ui-checkbox-group")).toBeInTheDocument();
    expect(screen.getByText("Option A")).toBeInTheDocument();
  });

  it("renders with no children without error", () => {
    render(<CheckboxGroup />);
    expect(screen.getByTestId("ui-checkbox-group")).toBeInTheDocument();
  });

  it("pre-selects checkboxes matching defaultValue", () => {
    renderGroup({ defaultValue: ["option-a"] });
    const checkboxes = screen.getAllByRole("checkbox");
    expect(checkboxes[0]).toBeChecked();
    expect(checkboxes[1]).not.toBeChecked();
  });

  it("adds a value when clicking an unselected checkbox", async () => {
    const user = userEvent.setup();
    renderGroup({ defaultValue: [] });
    const checkboxes = screen.getAllByRole("checkbox");
    await user.click(checkboxes[0]);
    expect(checkboxes[0]).toBeChecked();
  });

  it("invokes onValueChange on click", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();
    renderGroup({ value: [], onValueChange });
    const checkboxes = screen.getAllByRole("checkbox");
    await user.click(checkboxes[0]);
    expect(onValueChange).toHaveBeenCalledWith(["option-a"]);
  });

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

  it("renders visible label text", () => {
    renderGroup({ label: "Choose options" });
    expect(screen.getByText("Choose options")).toBeInTheDocument();
  });

  it("applies invalid CSS class", () => {
    renderGroup({ isInvalid: true });
    expect(screen.getByTestId("ui-checkbox-group")).toHaveClass(
      CHECKBOX_GROUP_CSS_CLASSES.INVALID
    );
  });

  it("has role=group on the container", () => {
    renderGroup();
    expect(screen.getByRole("group")).toBeInTheDocument();
  });

  it("accepts custom testId", () => {
    renderGroup({ testId: "custom-group-id" });
    expect(screen.getByTestId("custom-group-id")).toBeInTheDocument();
  });
});
