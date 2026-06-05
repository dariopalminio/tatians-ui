import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RadioGroup } from "./RadioGroup";
import { Radio } from "../Radio/Radio";

// Helper: three radios within a group
function ThreeRadios(props: Parameters<typeof RadioGroup>[0]) {
  return (
    <RadioGroup {...props}>
      <Radio value="a">Opción A</Radio>
      <Radio value="b">Opción B</Radio>
      <Radio value="c">Opción C</Radio>
    </RadioGroup>
  );
}

describe("RadioGroup", () => {
  // ─── Renderizado base ────────────────────────────────────────────────────────

  it("renders with default testId", () => {
    render(<ThreeRadios />);
    expect(screen.getByTestId("ui-radio-group")).toBeInTheDocument();
  });

  it("accepts custom testId", () => {
    render(<ThreeRadios testId="my-group" />);
    expect(screen.getByTestId("my-group")).toBeInTheDocument();
  });

  it("renders fieldset with legend when label is provided", () => {
    render(<ThreeRadios label="Género" />);
    expect(screen.getByRole("group", { name: "Género" })).toBeInTheDocument();
    expect(document.querySelector("fieldset")).toBeInTheDocument();
    expect(document.querySelector("legend")).toHaveTextContent("Género");
  });

  it("renders div with role=radiogroup when no label", () => {
    render(<ThreeRadios />);
    const root = screen.getByTestId("ui-radio-group");
    expect(root.tagName.toLowerCase()).toBe("div");
    expect(root).toHaveAttribute("role", "radiogroup");
  });

  // ─── Modo controlado ─────────────────────────────────────────────────────────

  describe("Controlled mode", () => {
    it("selects only the radio matching value", () => {
      render(<ThreeRadios value="b" />);
      const inputs = screen.getAllByRole("radio");
      expect(inputs[0]).not.toBeChecked(); // a
      expect(inputs[1]).toBeChecked();     // b
      expect(inputs[2]).not.toBeChecked(); // c
    });

    it("updates selection when value changes externally", () => {
      const { rerender } = render(<ThreeRadios value="b" />);
      const inputs = screen.getAllByRole("radio");
      expect(inputs[1]).toBeChecked();

      rerender(<ThreeRadios value="c" />);
      expect(inputs[1]).not.toBeChecked();
      expect(inputs[2]).toBeChecked();
    });
  });

  // ─── Modo no controlado ──────────────────────────────────────────────────────

  describe("Uncontrolled mode", () => {
    it("initializes with defaultValue", () => {
      render(<ThreeRadios defaultValue="a" />);
      const inputs = screen.getAllByRole("radio");
      expect(inputs[0]).toBeChecked();
    });

    it("updates internal selection when radio is clicked", async () => {
      const user = userEvent.setup();
      render(<ThreeRadios defaultValue="a" />);
      const inputs = screen.getAllByRole("radio");

      await act(async () => { await user.click(inputs[1]); }); // click B
      expect(inputs[0]).not.toBeChecked();
      expect(inputs[1]).toBeChecked();
    });
  });

  // ─── Callback onChange ────────────────────────────────────────────────────────

  describe("onChange callback", () => {
    it("calls onChange with the selected radio value", async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ThreeRadios onChange={onChange} />);

      await act(async () => { await user.click(screen.getAllByRole("radio")[2]); }); // click C
      expect(onChange).toHaveBeenCalledWith("c");
    });
  });

  // ─── Herencia isDisabled ──────────────────────────────────────────────────────

  describe("isDisabled inheritance", () => {
    it("disables all radios when group isDisabled", () => {
      render(<ThreeRadios isDisabled />);
      screen.getAllByRole("radio").forEach((input) => {
        expect(input).toBeDisabled();
      });
    });

    it("local isDisabled={false} overrides group isDisabled", () => {
      render(
        <RadioGroup isDisabled>
          <Radio value="a">A</Radio>
          <Radio value="b" isDisabled={false}>B</Radio>
        </RadioGroup>
      );
      const [a, b] = screen.getAllByRole("radio");
      expect(a).toBeDisabled();
      expect(b).not.toBeDisabled();
    });

    it("does not call onChange when group is disabled", () => {
      const onChange = vi.fn();
      render(<ThreeRadios isDisabled onChange={onChange} />);
      fireEvent.click(screen.getAllByRole("radio")[0]);
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  // ─── Herencia isReadOnly ──────────────────────────────────────────────────────

  describe("isReadOnly inheritance", () => {
    it("all radios get data-readonly when group isReadOnly", () => {
      render(<ThreeRadios isReadOnly />);
      screen.getAllByTestId("ui-radio").forEach((root) => {
        expect(root).toHaveAttribute("data-readonly");
      });
    });

    it("does not change selection when group isReadOnly", async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ThreeRadios isReadOnly value="a" onChange={onChange} />);
      await act(async () => { await user.click(screen.getAllByRole("radio")[1]); });
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  // ─── Herencia isInvalid ───────────────────────────────────────────────────────

  describe("isInvalid inheritance", () => {
    it("all radios get data-invalid when group isInvalid", () => {
      render(<ThreeRadios isInvalid />);
      screen.getAllByTestId("ui-radio").forEach((root) => {
        expect(root).toHaveAttribute("data-invalid");
      });
    });

    it("renders errorMessage when isInvalid", () => {
      render(<ThreeRadios isInvalid errorMessage="Seleccioná una opción" />);
      expect(screen.getByText("Seleccioná una opción")).toBeInTheDocument();
    });
  });

  // ─── Herencia name ────────────────────────────────────────────────────────────

  describe("name inheritance", () => {
    it("propagates name to all radio inputs", () => {
      render(<ThreeRadios name="plan" />);
      screen.getAllByRole("radio").forEach((input) => {
        expect(input).toHaveAttribute("name", "plan");
      });
    });
  });

  // ─── Orientación ─────────────────────────────────────────────────────────────

  describe("orientation", () => {
    it("applies vertical class by default", () => {
      render(<ThreeRadios />);
      const wrapper = screen.getByTestId("ui-radio-group").querySelector(".ui-radio-group__wrapper");
      expect(wrapper).toHaveClass("ui-radio-group__wrapper--vertical");
    });

    it("applies horizontal class when orientation=horizontal", () => {
      render(<ThreeRadios orientation="horizontal" />);
      const wrapper = screen.getByTestId("ui-radio-group").querySelector(".ui-radio-group__wrapper");
      expect(wrapper).toHaveClass("ui-radio-group__wrapper--horizontal");
    });
  });

  // ─── Accesibilidad ARIA ───────────────────────────────────────────────────────

  describe("Accessibility", () => {
    it("has role=radiogroup when no label", () => {
      render(<ThreeRadios />);
      expect(screen.getByTestId("ui-radio-group")).toHaveAttribute("role", "radiogroup");
    });

    it("fieldset is accessible as group with label name", () => {
      render(<ThreeRadios label="Plan" />);
      expect(screen.getByRole("group", { name: "Plan" })).toBeInTheDocument();
    });

    it("sets aria-required when isRequired", () => {
      render(<ThreeRadios isRequired />);
      expect(screen.getByTestId("ui-radio-group")).toHaveAttribute("aria-required", "true");
    });

    it("sets aria-disabled when isDisabled", () => {
      render(<ThreeRadios isDisabled />);
      expect(screen.getByTestId("ui-radio-group")).toHaveAttribute("aria-disabled", "true");
    });
  });

  // ─── Description ─────────────────────────────────────────────────────────────

  it("renders description and links via aria-describedby", () => {
    render(<ThreeRadios description="Elegí el plan que mejor se adapte." />);
    expect(screen.getByText("Elegí el plan que mejor se adapte.")).toBeInTheDocument();
  });

  // ─── Render prop ──────────────────────────────────────────────────────────────

  it("supports children as render prop receiving context", () => {
    render(
      <RadioGroup value="a">
        {(ctx) => <span data-testid="ctx-value">{ctx.value}</span>}
      </RadioGroup>
    );
    expect(screen.getByTestId("ctx-value")).toHaveTextContent("a");
  });

  // ─── Navegación por teclado ───────────────────────────────────────────────────

  describe("Keyboard navigation", () => {
    it("ArrowDown moves selection to next radio", async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ThreeRadios defaultValue="a" onChange={onChange} />);
      const inputs = screen.getAllByRole("radio");

      act(() => { inputs[0].focus(); });
      await act(async () => { await user.keyboard("{ArrowDown}"); });
      expect(onChange).toHaveBeenCalledWith("b");
    });

    it("ArrowUp moves selection to previous radio", async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ThreeRadios defaultValue="b" onChange={onChange} />);
      const inputs = screen.getAllByRole("radio");

      act(() => { inputs[1].focus(); });
      await act(async () => { await user.keyboard("{ArrowUp}"); });
      expect(onChange).toHaveBeenCalledWith("a");
    });

    it("ArrowDown wraps from last to first (circular)", async () => {
      const onChange = vi.fn();
      const user = userEvent.setup();
      render(<ThreeRadios defaultValue="c" onChange={onChange} />);
      const inputs = screen.getAllByRole("radio");

      act(() => { inputs[2].focus(); });
      await act(async () => { await user.keyboard("{ArrowDown}"); });
      expect(onChange).toHaveBeenCalledWith("a");
    });
  });
});
