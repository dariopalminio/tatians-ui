import { createRef, useState } from "react";
import { describe, it, expect, vi, afterEach } from "vitest";
import { act, createEvent, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { axe } from "../../../vitest.setup";
import { NumberInput } from "./NumberInput";
import type { NumberInputProps, NumberInputSize, NumberInputVariant } from "./types";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function renderNumberInput(props: NumberInputProps = {}) {
  const onChange = vi.fn();
  const utils = render(<NumberInput label="Cantidad" onChange={onChange} {...props} />);
  return { ...utils, onChange };
}

/** Consumer that updates `value` on every `onChange` (controlled mode). */
function ControlledNumberInput({
  initialValue,
  onChange,
  ...props
}: NumberInputProps & { initialValue: number | null }) {
  const [value, setValue] = useState<number | null>(initialValue);
  return (
    <NumberInput
      label="Cantidad"
      {...props}
      value={value}
      onChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
    />
  );
}

const getField = () => screen.getByRole("spinbutton");
const getIncrement = () => screen.getByRole("button", { name: "Increment" });
const getDecrement = () => screen.getByRole("button", { name: "Decrement" });

describe("NumberInput", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // ─── 4.1 Render ────────────────────────────────────────────────────────────

  describe("Render", () => {
    it("renders the control with the Input classes of its variant and size", () => {
      renderNumberInput({ variant: "filled", size: "sm" });
      const control = getField().parentElement;

      expect(control).toHaveClass("ui-input", "ui-input--filled", "ui-input--sm");
      expect(control).toHaveClass("ui-number-input__control");
      expect(getField()).toHaveClass("ui-input__field", "ui-number-input__field");
    });

    it("renders a text field with a decimal keyboard", () => {
      renderNumberInput();
      expect(getField()).toHaveAttribute("type", "text");
      expect(getField()).toHaveAttribute("inputmode", "decimal");
    });

    it("forwards the ref to the <input>", () => {
      const ref = createRef<HTMLInputElement>();
      render(<NumberInput label="Cantidad" ref={ref} />);
      expect(ref.current).toBe(getField());
    });

    it("renders both stepper buttons by default", () => {
      renderNumberInput();
      expect(getIncrement()).toBeInTheDocument();
      expect(getDecrement()).toBeInTheDocument();
    });

    it("warns and falls back on invalid size and variant", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      renderNumberInput({
        size: "xl" as NumberInputSize,
        variant: "ghost" as NumberInputVariant,
      });

      expect(getField().parentElement).toHaveClass("ui-input--md", "ui-input--outline");
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("Invalid NumberInput size"));
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("Invalid NumberInput variant"));
    });
  });

  // ─── Requirement: Incremento y decremento con el stepper ──────────────────

  describe("Requirement: Incremento y decremento con el stepper", () => {
    it("AC-1: increments twice and decrements once (1 → 3 → 2)", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <ControlledNumberInput initialValue={1} min={1} max={10} step={1} onChange={onChange} />
      );

      await user.click(getIncrement());
      await user.click(getIncrement());
      expect(getField()).toHaveValue("3");
      expect(onChange).toHaveBeenLastCalledWith(3);

      await user.click(getDecrement());
      expect(getField()).toHaveValue("2");
      expect(onChange).toHaveBeenLastCalledWith(2);
    });

    it("uses step 1 by default", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 5 });
      await user.click(getIncrement());
      expect(getField()).toHaveValue("6");
    });

    it("applies a custom step", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 0, step: 5 });
      await user.click(getIncrement());
      expect(getField()).toHaveValue("5");
    });

    it("keeps the focus in the field and steps from the typed text", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ defaultValue: 1, max: 10 });

      await user.click(getField());
      await user.clear(getField());
      await user.type(getField(), "5");
      await user.click(getIncrement());

      expect(getField()).toHaveFocus();
      expect(getField()).toHaveValue("6");
      expect(onChange).toHaveBeenLastCalledWith(6);
    });

    it("keeps the buttons out of the tab order and linked to the field", () => {
      renderNumberInput();
      for (const button of [getIncrement(), getDecrement()]) {
        expect(button).toHaveAttribute("tabindex", "-1");
        expect(button).toHaveAttribute("aria-controls", getField().id);
        expect(button).toHaveAttribute("type", "button");
      }
    });
  });

  // ─── Requirement: Paso desde un campo vacío ───────────────────────────────

  describe("Requirement: Paso desde un campo vacío", () => {
    it("increment from empty with min defined yields min", async () => {
      const user = userEvent.setup();
      renderNumberInput({ min: 1, max: 10 });
      await user.click(getIncrement());
      expect(getField()).toHaveValue("1");
    });

    it("decrement from empty without limits yields 0", async () => {
      const user = userEvent.setup();
      renderNumberInput();
      await user.click(getDecrement());
      expect(getField()).toHaveValue("0");
    });
  });

  // ─── Requirement: Paso con las flechas del teclado ────────────────────────

  describe("Requirement: Paso con las flechas del teclado", () => {
    it("ArrowUp adds the step and ArrowDown subtracts it", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 4, step: 1 });

      await user.click(getField());
      await user.keyboard("{ArrowUp}");
      expect(getField()).toHaveValue("5");

      await user.keyboard("{ArrowDown}{ArrowDown}");
      expect(getField()).toHaveValue("3");
    });
  });

  // ─── Requirement: Paso mayor con PageUp y PageDown ────────────────────────

  describe("Requirement: Paso mayor con PageUp y PageDown", () => {
    it("PageUp / PageDown apply the configured largeStep", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 10, max: 100, largeStep: 10 });

      await user.click(getField());
      await user.keyboard("{PageUp}");
      expect(getField()).toHaveValue("20");

      await user.keyboard("{PageDown}");
      expect(getField()).toHaveValue("10");
    });

    it("PageUp does nothing without largeStep", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ defaultValue: 10 });

      await user.click(getField());
      await user.keyboard("{PageUp}");

      expect(getField()).toHaveValue("10");
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  // ─── Requirement: Paso con la rueda del mouse ─────────────────────────────

  describe("Requirement: Paso con la rueda del mouse", () => {
    it("wheel up with focus adds the step and prevents the page scroll", () => {
      renderNumberInput({ defaultValue: 2, step: 1 });
      act(() => getField().focus());

      const event = createEvent.wheel(getField(), { deltaY: -100, cancelable: true });
      fireEvent(getField(), event);

      expect(getField()).toHaveValue("3");
      expect(event.defaultPrevented).toBe(true);
    });

    it("wheel down with focus subtracts the step", () => {
      renderNumberInput({ defaultValue: 2, step: 1 });
      act(() => getField().focus());

      fireEvent.wheel(getField(), { deltaY: 100 });

      expect(getField()).toHaveValue("1");
    });

    it("wheel without focus does not change the value", () => {
      const { onChange } = renderNumberInput({ defaultValue: 2 });

      fireEvent.wheel(getField(), { deltaY: -100 });

      expect(getField()).toHaveValue("2");
      expect(onChange).not.toHaveBeenCalled();
    });

    it("ignores the pinch-zoom wheel (ctrlKey)", () => {
      renderNumberInput({ defaultValue: 2 });
      act(() => getField().focus());

      // happy-dom's WheelEvent does not extend MouseEvent and drops `ctrlKey`
      // from its init dictionary, so the modifier is defined on the instance.
      const event = createEvent.wheel(getField(), { deltaY: -100 });
      Object.defineProperty(event, "ctrlKey", { value: true });
      fireEvent(getField(), event);

      expect(getField()).toHaveValue("2");
    });

    it("removes the wheel listener on unmount", () => {
      const { unmount } = renderNumberInput();
      const removeSpy = vi.spyOn(getField(), "removeEventListener");

      unmount();

      expect(removeSpy).toHaveBeenCalledWith("wheel", expect.any(Function));
    });
  });

  // ─── Requirement: Clamp de los pasos a los límites ────────────────────────

  describe("Requirement: Clamp de los pasos a los límites", () => {
    it("a step beyond max yields max", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 9, max: 10, step: 5 });
      await user.click(getIncrement());
      expect(getField()).toHaveValue("10");
    });

    it("a step below min yields min", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 2, min: 1, step: 5 });
      await user.click(getField());
      await user.keyboard("{ArrowDown}");
      expect(getField()).toHaveValue("1");
    });
  });

  // ─── Requirement: Confirmación y clamp del valor tecleado ─────────────────

  describe("Requirement: Confirmación y clamp del valor tecleado", () => {
    it("AC-2: typing 15 with max=10 commits 10, disables '+' and shows the error", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({
        value: 10,
        min: 1,
        max: 10,
        step: 1,
        isInvalid: true,
        errorMessage: "Cantidad máxima: 10",
      });

      await user.clear(getField());
      await user.type(getField(), "15");
      await user.tab();

      expect(getField()).toHaveValue("10");
      expect(onChange).not.toHaveBeenCalled();
      expect(getIncrement()).toBeDisabled();
      expect(screen.getByText("Cantidad máxima: 10")).toBeVisible();
    });

    it("typing a value below min commits min", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ value: 5, min: 1, max: 10 });

      await user.clear(getField());
      await user.type(getField(), "0");
      await user.tab();

      expect(onChange).toHaveBeenCalledWith(1);
    });

    it("typing a valid value commits it", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(<ControlledNumberInput initialValue={5} min={1} max={10} onChange={onChange} />);

      await user.clear(getField());
      await user.type(getField(), "7");
      await user.tab();

      expect(getField()).toHaveValue("7");
      expect(onChange).toHaveBeenCalledWith(7);
    });

    it("does not commit while typing, only on blur", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ defaultValue: 5 });

      await user.clear(getField());
      await user.type(getField(), "8");

      expect(onChange).not.toHaveBeenCalled();
      await user.tab();
      expect(onChange).toHaveBeenCalledWith(8);
    });

    it("an emptied field commits null and drops aria-valuenow", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ defaultValue: 5 });

      await user.clear(getField());
      await user.tab();

      expect(onChange).toHaveBeenCalledWith(null);
      expect(getField()).toHaveValue("");
      expect(getField()).not.toHaveAttribute("aria-valuenow");
    });
  });

  // ─── Requirement: Deshabilitar el stepper en los límites ──────────────────

  describe("Requirement: Deshabilitar el stepper en los límites", () => {
    it("at max, '+' is disabled and '-' is enabled", () => {
      renderNumberInput({ value: 10, min: 1, max: 10 });
      expect(getIncrement()).toBeDisabled();
      expect(getDecrement()).toBeEnabled();
    });

    it("at min, '-' is disabled", () => {
      renderNumberInput({ defaultValue: 1, min: 1, max: 10 });
      expect(getDecrement()).toBeDisabled();
    });

    it("pressing '+' at max does not change the value", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ value: 10, max: 10 });

      await user.click(getIncrement());

      expect(getField()).toHaveValue("10");
      expect(onChange).not.toHaveBeenCalled();
    });

    it("re-enables '+' when the value leaves the limit", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 10, min: 1, max: 10 });

      await user.click(getDecrement());

      expect(getField()).toHaveValue("9");
      expect(getIncrement()).toBeEnabled();
    });
  });

  // ─── Requirement: Descarte de entrada no numérica ─────────────────────────

  describe("Requirement: Descarte de entrada no numérica", () => {
    it("non-numeric text is discarded on blur", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ value: 3 });

      await user.clear(getField());
      await user.type(getField(), "abc");
      await user.tab();

      expect(getField()).toHaveValue("3");
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  // ─── Requirement: Formato decimal ─────────────────────────────────────────

  describe("Requirement: Formato decimal", () => {
    const twoDigits = { minimumFractionDigits: 2, maximumFractionDigits: 2 };

    it("shows the minimum fraction digits", () => {
      renderNumberInput({ defaultValue: 1.5, formatOptions: twoDigits });
      expect(getField()).toHaveValue("1.50");
    });

    it("applies a decimal step", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({
        defaultValue: 1.5,
        step: 0.25,
        formatOptions: twoDigits,
      });

      await user.click(getIncrement());

      expect(getField()).toHaveValue("1.75");
      expect(onChange).toHaveBeenCalledWith(1.75);
    });

    it("shows no floating-point artefacts", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({
        defaultValue: 0.2,
        step: 0.1,
        formatOptions: { maximumFractionDigits: 1 },
      });

      await user.click(getIncrement());

      expect(getField()).toHaveValue("0.3");
      expect(onChange).toHaveBeenCalledWith(0.3);
    });

    it("accepts a comma as decimal separator when typing", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ defaultValue: 1, formatOptions: twoDigits });

      await user.clear(getField());
      await user.type(getField(), "2,5");
      await user.tab();

      expect(getField()).toHaveValue("2.50");
      expect(onChange).toHaveBeenCalledWith(2.5);
    });
  });

  // ─── Requirement: Modo controlado ─────────────────────────────────────────

  describe("Requirement: Modo controlado", () => {
    it("emits onChange but keeps showing the prop when the consumer does not update it", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ value: 1, max: 10 });

      await user.click(getIncrement());

      expect(onChange).toHaveBeenCalledWith(2);
      expect(getField()).toHaveValue("1");
    });

    it("reflects an external value change", () => {
      const { rerender } = renderNumberInput({ value: 1 });
      rerender(<NumberInput label="Cantidad" value={4} />);
      expect(getField()).toHaveValue("4");
    });
  });

  // ─── Requirement: Modo no controlado ──────────────────────────────────────

  describe("Requirement: Modo no controlado", () => {
    it("starts at defaultValue and manages its own value", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ defaultValue: 2 });

      await user.click(getIncrement());

      expect(getField()).toHaveValue("3");
      expect(onChange).toHaveBeenCalledWith(3);
    });

    it("starts empty without value or defaultValue", () => {
      renderNumberInput();
      expect(getField()).toHaveValue("");
    });
  });

  // ─── 4.2 Requirement: Etiqueta y descripción ──────────────────────────────

  describe("Requirement: Etiqueta y descripción", () => {
    it("uses the label as the accessible name", () => {
      renderNumberInput({ label: "Cantidad" });
      expect(getField()).toHaveAccessibleName("Cantidad");
    });

    it("shows the description", () => {
      renderNumberInput({ description: "Máximo 10 unidades por pedido" });
      expect(screen.getByText("Máximo 10 unidades por pedido")).toBeVisible();
    });

    it("accepts aria-label when there is no visible label", () => {
      render(<NumberInput aria-label="Cantidad" />);
      expect(getField()).toHaveAccessibleName("Cantidad");
    });
  });

  // ─── 4.2 Requirement: Mensaje de error en estado inválido ─────────────────

  describe("Requirement: Mensaje de error en estado inválido", () => {
    it("shows errorMessage and aria-invalid while invalid", () => {
      renderNumberInput({
        value: 10,
        max: 10,
        isInvalid: true,
        errorMessage: "Cantidad máxima: 10",
      });

      expect(screen.getByText("Cantidad máxima: 10")).toBeVisible();
      expect(getField()).toHaveAttribute("aria-invalid", "true");
      expect(screen.getByTestId("ui-number-input-outline")).toHaveClass(
        "ui-number-input--invalid"
      );
      expect(getField().parentElement).toHaveClass("ui-input--invalid");
    });

    it("hides errorMessage while valid", () => {
      renderNumberInput({ isInvalid: false, errorMessage: "Cantidad máxima: 10" });

      expect(screen.queryByText("Cantidad máxima: 10")).not.toBeInTheDocument();
      expect(getField()).not.toHaveAttribute("aria-invalid");
    });

    it("replaces the description with the error while invalid", () => {
      renderNumberInput({
        description: "Máximo 10 unidades",
        isInvalid: true,
        errorMessage: "Cantidad máxima: 10",
      });

      expect(screen.queryByText("Máximo 10 unidades")).not.toBeInTheDocument();
      expect(screen.getByText("Cantidad máxima: 10")).toBeVisible();
    });

    it("keeps the description when invalid without errorMessage", () => {
      renderNumberInput({ description: "Máximo 10 unidades", isInvalid: true });
      expect(screen.getByText("Máximo 10 unidades")).toBeVisible();
    });
  });

  // ─── 4.2 Requirement: Asociación accesible de los textos de ayuda ─────────

  describe("Requirement: Asociación accesible de los textos de ayuda", () => {
    it("links the description", () => {
      renderNumberInput({ description: "Máximo 10 unidades" });
      expect(getField()).toHaveAccessibleDescription("Máximo 10 unidades");
    });

    it("links the error message", () => {
      renderNumberInput({ isInvalid: true, errorMessage: "Cantidad máxima: 10" });
      expect(getField()).toHaveAccessibleDescription("Cantidad máxima: 10");
    });

    it("sets no aria-describedby without helper text", () => {
      renderNumberInput();
      expect(getField()).not.toHaveAttribute("aria-describedby");
    });
  });

  // ─── 4.2 Requirement: Estado requerido ────────────────────────────────────

  describe("Requirement: Estado requerido", () => {
    it("sets aria-required and shows the required indicator", () => {
      renderNumberInput({ label: "Cantidad", isRequired: true });

      expect(getField()).toHaveAttribute("aria-required", "true");
      const label = screen.getByTestId("ui-number-input-outline-label");
      expect(within(label).getByLabelText("required")).toBeVisible();
    });
  });

  // ─── 4.2 Requirement: Semántica de spinbutton ─────────────────────────────

  describe("Requirement: Semántica de spinbutton", () => {
    it("exposes role and value attributes", () => {
      renderNumberInput({ value: 3, min: 1, max: 10 });

      expect(getField()).toHaveAttribute("role", "spinbutton");
      expect(getField()).toHaveAttribute("aria-valuemin", "1");
      expect(getField()).toHaveAttribute("aria-valuemax", "10");
      expect(getField()).toHaveAttribute("aria-valuenow", "3");
    });

    it("updates aria-valuenow after a step", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 3, min: 1, max: 10 });

      await user.click(getIncrement());

      expect(getField()).toHaveAttribute("aria-valuenow", "4");
    });

    it("omits aria-valuenow, aria-valuemin and aria-valuemax when not available", () => {
      renderNumberInput();

      expect(getField()).not.toHaveAttribute("aria-valuenow");
      expect(getField()).not.toHaveAttribute("aria-valuemin");
      expect(getField()).not.toHaveAttribute("aria-valuemax");
    });
  });

  // ─── 4.2 Requirement: Nombre accesible de los botones del stepper ─────────

  describe("Requirement: Nombre accesible de los botones del stepper", () => {
    it("gives each button a distinct accessible name", () => {
      renderNumberInput();
      const names = screen.getAllByRole("button").map((button) => button.getAttribute("aria-label"));

      expect(names).toEqual(["Decrement", "Increment"]);
    });

    it("accepts custom accessible names", () => {
      renderNumberInput({
        incrementAriaLabel: "Aumentar cantidad",
        decrementAriaLabel: "Disminuir cantidad",
      });

      expect(screen.getByRole("button", { name: "Aumentar cantidad" })).toBeInTheDocument();
      expect(screen.getByRole("button", { name: "Disminuir cantidad" })).toBeInTheDocument();
    });
  });

  // ─── Requirement: Tamaños ─────────────────────────────────────────────────

  describe("Requirement: Tamaños", () => {
    it("uses md by default", () => {
      renderNumberInput();
      expect(screen.getByTestId("ui-number-input-outline")).toHaveClass("ui-number-input--md");
      expect(getField().parentElement).toHaveClass("ui-input--md");
    });

    it.each(["sm", "md", "lg"] as const)("size=%s shares the height class of Input", (size) => {
      renderNumberInput({ size });
      expect(getField().parentElement).toHaveClass(`ui-input--${size}`);
    });
  });

  // ─── Requirement: Variantes visuales ──────────────────────────────────────

  describe("Requirement: Variantes visuales", () => {
    it("uses outline by default", () => {
      renderNumberInput();
      expect(getField().parentElement).toHaveClass("ui-input--outline");
    });

    it.each(["outline", "filled", "flushed", "unstyled"] as const)(
      "variant=%s shares the style class of Input",
      (variant) => {
        renderNumberInput({ variant });
        expect(getField().parentElement).toHaveClass(`ui-input--${variant}`);
        expect(screen.getByTestId(`ui-number-input-${variant}`)).toHaveClass(
          `ui-number-input--${variant}`
        );
      }
    );
  });

  // ─── Requirement: Ocultar el stepper ──────────────────────────────────────

  describe("Requirement: Ocultar el stepper", () => {
    it("renders no buttons and keeps the keyboard working", async () => {
      const user = userEvent.setup();
      renderNumberInput({ defaultValue: 1, hideStepper: true });

      expect(screen.queryAllByRole("button")).toHaveLength(0);

      await user.click(getField());
      await user.keyboard("{ArrowUp}");
      expect(getField()).toHaveValue("2");
    });
  });

  // ─── 4.3 Requirement: Identificadores de testing ──────────────────────────

  describe("Requirement: Identificadores de testing", () => {
    it("renders ui-number-input-outline by default", () => {
      renderNumberInput();
      expect(screen.getByTestId("ui-number-input-outline")).toHaveClass("ui-number-input");
    });

    it("includes the variant in the default test id", () => {
      renderNumberInput({ variant: "filled" });
      expect(screen.getByTestId("ui-number-input-filled")).toBeInTheDocument();
    });

    it("uses a custom testId and derives the inner ids from it", () => {
      renderNumberInput({ testId: "cart-quantity-input" });

      expect(screen.getByTestId("cart-quantity-input")).toHaveClass("ui-number-input");
      expect(screen.getByTestId("cart-quantity-input-input")).toBe(getField());
      expect(screen.getByTestId("cart-quantity-input-increment")).toBe(getIncrement());
      expect(screen.getByTestId("cart-quantity-input-decrement")).toBe(getDecrement());
      expect(screen.getByTestId("cart-quantity-input-label")).toHaveTextContent("Cantidad");
    });
  });

  // ─── Requirement: Estado deshabilitado ────────────────────────────────────

  describe("Requirement: Estado deshabilitado", () => {
    it("ignores interactions and is skipped by Tab", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <>
          <button type="button">Antes</button>
          <NumberInput label="Cantidad" defaultValue={3} isDisabled onChange={onChange} />
        </>
      );

      expect(getField()).toBeDisabled();
      expect(getIncrement()).toBeDisabled();
      expect(getDecrement()).toBeDisabled();

      await user.click(screen.getByRole("button", { name: "Antes" }));
      await user.tab();
      expect(getField()).not.toHaveFocus();

      await user.click(getIncrement());
      expect(getField()).toHaveValue("3");
      expect(onChange).not.toHaveBeenCalled();
      expect(screen.getByTestId("ui-number-input-outline")).toHaveClass(
        "ui-number-input--disabled"
      );
    });
  });

  // ─── Requirement: Estado de solo lectura ──────────────────────────────────

  describe("Requirement: Estado de solo lectura", () => {
    it("stays focusable but not editable", async () => {
      const user = userEvent.setup();
      const { onChange } = renderNumberInput({ defaultValue: 3, isReadOnly: true });

      expect(getField()).toHaveAttribute("aria-readonly", "true");
      expect(getField()).toHaveAttribute("readonly");

      await user.click(getField());
      await user.keyboard("{ArrowUp}");
      await user.type(getField(), "9");
      fireEvent.wheel(getField(), { deltaY: -100 });

      expect(getField()).toHaveFocus();
      expect(getIncrement()).toBeDisabled();
      expect(getField()).toHaveValue("3");
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  // ─── Requirement: Navegación por teclado ──────────────────────────────────

  describe("Requirement: Navegación por teclado", () => {
    it("is reachable with Tab and Shift+Tab", async () => {
      const user = userEvent.setup();
      render(
        <>
          <button type="button">Antes</button>
          <NumberInput label="Cantidad" />
          <button type="button">Después</button>
        </>
      );

      await user.click(screen.getByRole("button", { name: "Antes" }));
      await user.tab();
      expect(getField()).toHaveFocus();

      await user.tab();
      expect(screen.getByRole("button", { name: "Después" })).toHaveFocus();

      await user.tab({ shift: true });
      expect(getField()).toHaveFocus();
    });
  });

  // ─── Requirement: Respuesta inmediata ─────────────────────────────────────

  describe("Requirement: Respuesta inmediata", () => {
    it("reflects each step synchronously, without timers", () => {
      renderNumberInput({ defaultValue: 1 });

      fireEvent.click(getIncrement());
      expect(getField()).toHaveValue("2");

      fireEvent.keyDown(getField(), { key: "ArrowUp" });
      expect(getField()).toHaveValue("3");
    });
  });

  // ─── 4.5 Requirement: Auditoría de accesibilidad sin violaciones ──────────

  describe("Requirement: Auditoría de accesibilidad sin violaciones", () => {
    it.each<[string, NumberInputProps]>([
      ["default", { defaultValue: 1, min: 1, max: 10, description: "Máximo 10 unidades" }],
      ["disabled", { defaultValue: 1, isDisabled: true }],
      ["read-only", { defaultValue: 1, isReadOnly: true }],
      ["required", { defaultValue: 1, isRequired: true }],
      [
        "invalid with errorMessage",
        { value: 10, max: 10, isInvalid: true, errorMessage: "Cantidad máxima: 10" },
      ],
    ])("has no axe violations in the %s state", async (_state, props) => {
      const { container } = render(<NumberInput label="Cantidad" {...props} />);
      const result = await axe(container);
      expect(result).toHaveNoViolations();
    });
  });
});
