import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Radio } from "./Radio";

describe("Radio", () => {
  // ─── Renderizado base ────────────────────────────────────────────────────────

  it("renders with default props", () => {
    render(<Radio value="opt1">Opción 1</Radio>);
    const input = screen.getByRole("radio");
    expect(input).toBeInTheDocument();
    expect(input).not.toBeChecked();
    expect(screen.getByText("Opción 1")).toBeInTheDocument();
    expect(screen.getByTestId("ui-radio")).toBeInTheDocument();
  });

  it("accepts custom testId", () => {
    render(<Radio value="x" testId="my-radio">Label</Radio>);
    expect(screen.getByTestId("my-radio")).toBeInTheDocument();
  });

  it("propagates name prop to native input", () => {
    render(<Radio value="a" name="gender">A</Radio>);
    expect(screen.getByRole("radio")).toHaveAttribute("name", "gender");
  });

  it("propagates value prop to native input", () => {
    render(<Radio value="male">Male</Radio>);
    expect(screen.getByRole("radio")).toHaveAttribute("value", "male");
  });

  // ─── Modo controlado ─────────────────────────────────────────────────────────

  describe("Controlled mode", () => {
    it("reflects isSelected=true on native input", () => {
      render(
        <Radio value="x" isSelected={true}>
          Label
        </Radio>
      );
      const input = screen.getByRole("radio");
      expect(input).toBeChecked();
      expect(screen.getByTestId("ui-radio")).toHaveAttribute("data-selected");
    });

    it("reflects isSelected=false on native input", () => {
      render(
        <Radio value="x" isSelected={false}>
          Label
        </Radio>
      );
      const input = screen.getByRole("radio");
      expect(input).not.toBeChecked();
      expect(screen.getByTestId("ui-radio")).not.toHaveAttribute("data-selected");
    });

    it("updates when isSelected changes externally", () => {
      const { rerender } = render(
        <Radio value="x" isSelected={false}>
          Label
        </Radio>
      );
      const input = screen.getByRole("radio");
      expect(input).not.toBeChecked();

      rerender(
        <Radio value="x" isSelected={true}>
          Label
        </Radio>
      );
      expect(input).toBeChecked();
    });
  });

  // ─── Modo no controlado ──────────────────────────────────────────────────────

  describe("Uncontrolled mode", () => {
    it("initializes as selected when defaultSelected=true", () => {
      render(<Radio value="x" defaultSelected={true}>Label</Radio>);
      expect(screen.getByRole("radio")).toBeChecked();
    });

    it("initializes as unselected when defaultSelected=false", () => {
      render(<Radio value="x" defaultSelected={false}>Label</Radio>);
      expect(screen.getByRole("radio")).not.toBeChecked();
    });

    it("toggles internal state on click", async () => {
      const user = userEvent.setup();
      render(<Radio value="x">Label</Radio>);
      const input = screen.getByRole("radio");
      expect(input).not.toBeChecked();
      await act(async () => {
        await user.click(input);
      });
      expect(input).toBeChecked();
    });
  });

  // ─── Callbacks ───────────────────────────────────────────────────────────────

  describe("Callbacks", () => {
    it("calls onChange with native event when selected", async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(
        <Radio value="x" onChange={onChange}>
          Label
        </Radio>
      );
      await act(async () => {
        await user.click(screen.getByRole("radio"));
      });
      expect(onChange).toHaveBeenCalledTimes(1);
    });

    it("calls onValueChange(true) when selected", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      render(
        <Radio value="x" onValueChange={onValueChange}>
          Label
        </Radio>
      );
      await act(async () => {
        await user.click(screen.getByRole("radio"));
      });
      expect(onValueChange).toHaveBeenCalledWith(true);
    });

    it("calls onValueChange(true) when clicking an unselected radio (controlled)", async () => {
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      render(
        <Radio value="x" isSelected={false} onValueChange={onValueChange}>
          Label
        </Radio>
      );
      await act(async () => {
        await user.click(screen.getByRole("radio"));
      });
      expect(onValueChange).toHaveBeenCalledWith(true);
    });
  });

  // ─── Estado isDisabled ───────────────────────────────────────────────────────

  describe("isDisabled state", () => {
    it("disables the native input", () => {
      render(<Radio value="x" isDisabled>Disabled</Radio>);
      expect(screen.getByRole("radio")).toBeDisabled();
    });

    it("adds data-disabled attribute to root", () => {
      render(<Radio value="x" isDisabled>Disabled</Radio>);
      expect(screen.getByTestId("ui-radio")).toHaveAttribute("data-disabled");
    });

    it("adds BEM disabled class to root", () => {
      render(<Radio value="x" isDisabled>Disabled</Radio>);
      expect(screen.getByTestId("ui-radio")).toHaveClass("ui-radio--disabled");
    });

    it("does not call onChange or onValueChange when disabled", () => {
      const onChange = vi.fn();
      const onValueChange = vi.fn();
      render(
        <Radio value="x" isDisabled onChange={onChange} onValueChange={onValueChange}>
          Disabled
        </Radio>
      );
      act(() => {
        fireEvent.click(screen.getByRole("radio"));
      });
      expect(onChange).not.toHaveBeenCalled();
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  // ─── Estado isReadOnly ───────────────────────────────────────────────────────

  describe("isReadOnly state", () => {
    it("adds readonly data attribute to root", () => {
      render(<Radio value="x" isReadOnly>ReadOnly</Radio>);
      expect(screen.getByTestId("ui-radio")).toHaveAttribute("data-readonly");
    });

    it("adds data-readonly attribute to root", () => {
      render(<Radio value="x" isReadOnly>ReadOnly</Radio>);
      expect(screen.getByTestId("ui-radio")).toHaveAttribute("data-readonly");
    });

    it("does not change state or call callbacks when readonly", async () => {
      const onChange = vi.fn();
      const onValueChange = vi.fn();
      const user = userEvent.setup();
      render(
        <Radio value="x" isReadOnly onChange={onChange} onValueChange={onValueChange}>
          ReadOnly
        </Radio>
      );
      await act(async () => {
        await user.click(screen.getByRole("radio"));
      });
      expect(onChange).not.toHaveBeenCalled();
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  // ─── Estado isInvalid ────────────────────────────────────────────────────────

  describe("isInvalid state", () => {
    it("adds data-invalid attribute to root", () => {
      render(<Radio value="x" isInvalid>Invalid</Radio>);
      expect(screen.getByTestId("ui-radio")).toHaveAttribute("data-invalid");
    });

    it("adds BEM invalid class to root", () => {
      render(<Radio value="x" isInvalid>Invalid</Radio>);
      expect(screen.getByTestId("ui-radio")).toHaveClass("ui-radio--invalid");
    });

    it("adds aria-invalid to native input", () => {
      render(<Radio value="x" isInvalid>Invalid</Radio>);
      expect(screen.getByRole("radio")).toHaveAttribute("aria-invalid", "true");
    });
  });

  // ─── Accesibilidad ARIA ──────────────────────────────────────────────────────

  describe("Accessibility", () => {
    it("has role=radio (native)", () => {
      render(<Radio value="x">Label</Radio>);
      expect(screen.getByRole("radio")).toBeInTheDocument();
    });

    it("has aria-checked=true when selected", () => {
      render(<Radio value="x" isSelected={true}>Label</Radio>);
      expect(screen.getByRole("radio")).toHaveAttribute("aria-checked", "true");
    });

    it("has aria-checked=false when not selected", () => {
      render(<Radio value="x" isSelected={false}>Label</Radio>);
      expect(screen.getByRole("radio")).toHaveAttribute("aria-checked", "false");
    });

    it("is focusable via keyboard (Tab)", async () => {
      const user = userEvent.setup();
      render(<Radio value="x">Label</Radio>);
      await act(async () => {
        await user.tab();
      });
      expect(screen.getByRole("radio")).toHaveFocus();
    });
  });

  // ─── Sistema de slots ────────────────────────────────────────────────────────

  describe("Slots system", () => {
    it("adds custom class to base slot", () => {
      render(
        <Radio value="x" classNames={{ base: "custom-base" }}>
          Label
        </Radio>
      );
      expect(screen.getByTestId("ui-radio")).toHaveClass("custom-base");
      expect(screen.getByTestId("ui-radio")).toHaveClass("ui-radio");
    });

    it("adds custom class to control slot", () => {
      render(
        <Radio value="x" classNames={{ control: "ring-2" }}>
          Label
        </Radio>
      );
      // The control element should have the custom class
      const control = screen
        .getByTestId("ui-radio")
        .querySelector(".ui-radio__control");
      expect(control).toHaveClass("ring-2");
    });
  });

  // ─── Data attributes interactivos ────────────────────────────────────────────

  describe("Interactive data attributes", () => {
    it("adds data-hover on mouseenter and removes on mouseleave", () => {
      render(<Radio value="x">Label</Radio>);
      const root = screen.getByTestId("ui-radio");
      act(() => { fireEvent.mouseEnter(root); });
      expect(root).toHaveAttribute("data-hover");
      act(() => { fireEvent.mouseLeave(root); });
      expect(root).not.toHaveAttribute("data-hover");
    });

    it("adds data-focus when input receives focus", () => {
      render(<Radio value="x">Label</Radio>);
      const root = screen.getByTestId("ui-radio");
      const input = screen.getByRole("radio");
      act(() => { fireEvent.focus(input); });
      expect(root).toHaveAttribute("data-focus");
      act(() => { fireEvent.blur(input); });
      expect(root).not.toHaveAttribute("data-focus");
    });

    it("adds data-pressed on mousedown and removes on mouseup", () => {
      render(<Radio value="x">Label</Radio>);
      const root = screen.getByTestId("ui-radio");
      act(() => { fireEvent.mouseDown(root); });
      expect(root).toHaveAttribute("data-pressed");
      act(() => { fireEvent.mouseUp(root); });
      expect(root).not.toHaveAttribute("data-pressed");
    });
  });
});
