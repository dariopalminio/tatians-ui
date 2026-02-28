import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Checkbox } from "./Checkbox";
import { CHECKBOX_CSS_CLASSES } from "./types";

describe("Checkbox", () => {
  it("renders with default props", () => {
    render(<Checkbox>Accept terms</Checkbox>);
    const checkbox = screen.getByRole("checkbox");
    const label = screen.getByText("Accept terms");
    
    expect(checkbox).toBeInTheDocument();
    expect(checkbox).not.toBeChecked();
    expect(label).toBeInTheDocument();
    expect(screen.getByTestId("ui-checkbox")).toBeInTheDocument();
  });

  it("renders without children (accessible via ariaLabel)", () => {
    render(<Checkbox ariaLabel="Select item" />);
    const checkbox = screen.getByRole("checkbox", { name: "Select item" });
    expect(checkbox).toBeInTheDocument();
  });

  describe("Controlled State", () => {
    it("toggles state when clicked", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      
      const { rerender } = render(
        <Checkbox isSelected={false} onValueChange={onValueChange}>
          Click me
        </Checkbox>
      );
      
      const checkbox = screen.getByRole("checkbox");
      
      // Click to check
      await user.click(checkbox);
      expect(onValueChange).toHaveBeenCalledWith(true);
      
      // Re-render checked
      rerender(
        <Checkbox isSelected={true} onValueChange={onValueChange}>
          Click me
        </Checkbox>
      );
      expect(checkbox).toBeChecked();
      
      // Click to uncheck
      await user.click(checkbox);
      expect(onValueChange).toHaveBeenCalledWith(false);
    });

    it("toggles state when label text is clicked", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      
      render(
        <Checkbox isSelected={false} onValueChange={onValueChange}>
          Click label
        </Checkbox>
      );
      
      const label = screen.getByText("Click label");
      await user.click(label);
      expect(onValueChange).toHaveBeenCalledWith(true);
    });
  });

  describe("Disabled State", () => {
    it("does not toggle when disabled", () => {
      const onValueChange = vi.fn();
      
      render(
        <Checkbox isDisabled isSelected={false} onValueChange={onValueChange}>
          Disabled
        </Checkbox>
      );
      
      const checkbox = screen.getByRole("checkbox");
      const root = screen.getByTestId("ui-checkbox");
      
      expect(checkbox).toBeDisabled();
      expect(root).toHaveClass(CHECKBOX_CSS_CLASSES.DISABLED);
      
      // We use fireEvent because userEvent respects pointer-events: none and throws
      // fireEvent allows us to verify the handler logic (or native disabled behavior)
      fireEvent.click(checkbox);
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it("applies correct attributes", () => {
      render(<Checkbox isDisabled>Disabled</Checkbox>);
      const checkbox = screen.getByRole("checkbox");
      
      expect(checkbox).toHaveAttribute("aria-disabled", "true");
      expect(checkbox).toHaveAttribute("tabIndex", "-1");
    });
  });

  describe("Visual Variants", () => {
    it("applies size classes", () => {
      const { rerender } = render(<Checkbox size="sm">Small</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.SIZE_SM);
      
      rerender(<Checkbox size="lg">Large</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.SIZE_LG);
      
      // Fallback
      rerender(<Checkbox size={"invalid" as any}>Invalid</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.SIZE_MD);
    });

    it("applies color classes", () => {
      const { rerender } = render(<Checkbox color="success">Success</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.COLOR_SUCCESS);
      
      rerender(<Checkbox color="danger">Danger</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.COLOR_DANGER);
      
      // Fallback
      rerender(<Checkbox color={"invalid" as any}>Invalid</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.COLOR_PRIMARY);
    });

    it("applies radius classes", () => {
      const { rerender } = render(<Checkbox radius="full">Full</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.RADIUS_FULL);
      
      // Fallback
      rerender(<Checkbox radius={"invalid" as any}>Invalid</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.RADIUS_MD);
    });

    it("applies line-through class when prop is true", () => {
      const { rerender } = render(
        <Checkbox lineThrough isSelected={false}>
          Task
        </Checkbox>
      );
      const root = screen.getByTestId("ui-checkbox");
      
      // Class should be present based on prop
      expect(root).toHaveClass(CHECKBOX_CSS_CLASSES.LINE_THROUGH);
      
      rerender(
        <Checkbox lineThrough isSelected={true}>
          Task
        </Checkbox>
      );
      expect(root).toHaveClass(CHECKBOX_CSS_CLASSES.LINE_THROUGH);

      // Verify removal when prop is false
      rerender(
        <Checkbox lineThrough={false} isSelected={true}>
          Task
        </Checkbox>
      );
      expect(root).not.toHaveClass(CHECKBOX_CSS_CLASSES.LINE_THROUGH);
    });
  });

  describe("Accessibility & Keyboard", () => {
    it("supports keyboard navigation", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      
      render(
        <Checkbox isSelected={false} onValueChange={onValueChange}>
          Focus me
        </Checkbox>
      );
      
      const checkbox = screen.getByRole("checkbox");
      
      // Tab to focus
      await user.tab();
      expect(checkbox).toHaveFocus();
      
      // Space to toggle
      await user.keyboard(" ");
      expect(onValueChange).toHaveBeenCalledWith(true);
    });
  });

  describe("Customization", () => {
    it("accepts custom className", () => {
      render(<Checkbox className="my-custom-class">Custom</Checkbox>);
      expect(screen.getByTestId("ui-checkbox")).toHaveClass("my-custom-class");
      expect(screen.getByTestId("ui-checkbox")).toHaveClass(CHECKBOX_CSS_CLASSES.ROOT);
    });

    it("accepts custom testId", () => {
      render(<Checkbox testId="custom-test-id">Custom ID</Checkbox>);
      expect(screen.getByTestId("custom-test-id")).toBeInTheDocument();
    });
  });
});
