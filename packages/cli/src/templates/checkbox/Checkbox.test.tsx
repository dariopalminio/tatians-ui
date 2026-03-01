import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "./Checkbox";
import { CHECKBOX_CSS_CLASSES } from "./types";

describe("Checkbox", () => {
  it("renders with default props", () => {
    render(<Checkbox>Accept terms</Checkbox>);
    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
  });

  it("renders without children (accessible via ariaLabel)", () => {
    render(<Checkbox ariaLabel="Select item" />);
    const checkbox = screen.getByRole("checkbox", { name: "Select item" });
    expect(checkbox).toBeInTheDocument();
  });

  it("toggles state when clicked", async () => {
    const onValueChange = vi.fn();
    const user = userEvent.setup();

    render(
      <Checkbox isSelected={false} onValueChange={onValueChange}>
        Click me
      </Checkbox>
    );

    await user.click(screen.getByRole("checkbox"));
    expect(onValueChange).toHaveBeenCalledWith(true);
  });

  it("does not toggle when disabled", () => {
    const onValueChange = vi.fn();

    render(
      <Checkbox isDisabled isSelected={false} onValueChange={onValueChange}>
        Disabled
      </Checkbox>
    );

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).toBeDisabled();

    fireEvent.click(checkbox);
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it("applies size classes", () => {
    const { rerender } = render(<Checkbox size="sm">Small</Checkbox>);
    expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.SIZE_SM);

    rerender(<Checkbox size="lg">Large</Checkbox>);
    expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.SIZE_LG);
  });

  it("applies color classes", () => {
    render(<Checkbox color="success">Success</Checkbox>);
    expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.COLOR_SUCCESS);
  });

  it("applies line-through class when prop is true", () => {
    render(<Checkbox lineThrough>Task</Checkbox>);
    expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.LINE_THROUGH);
  });

  it("accepts custom className", () => {
    render(<Checkbox className="my-custom-class">Custom</Checkbox>);
    expect(screen.getByTestId("ui-checkbox")).toHaveClass("my-custom-class");
  });

  it("accepts custom testId", () => {
    render(<Checkbox testId="custom-test-id">Custom ID</Checkbox>);
    expect(screen.getByTestId("custom-test-id")).toBeInTheDocument();
  });
});
