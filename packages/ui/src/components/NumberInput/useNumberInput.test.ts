import { describe, it, expect, vi, afterEach } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useNumberInput, type UseNumberInputOptions } from "./useNumberInput";

function setup(options: UseNumberInputOptions = {}) {
  const onChange = vi.fn();
  const hook = renderHook((props: UseNumberInputOptions) => useNumberInput(props), {
    initialProps: { onChange, ...options },
  });
  return { ...hook, onChange };
}

describe("useNumberInput", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  // ─── 3.1 Controlled / uncontrolled state and draft ───────────────────────

  describe("controlled mode", () => {
    it("always reflects the value prop", () => {
      const { result, rerender, onChange } = setup({ value: 1 });
      expect(result.current.value).toBe(1);
      expect(result.current.inputText).toBe("1");

      rerender({ value: 4, onChange });
      expect(result.current.value).toBe(4);
      expect(result.current.inputText).toBe("4");
    });

    it("emits onChange without changing the value when the consumer does not update it", () => {
      const { result, onChange } = setup({ value: 1, max: 10 });

      act(() => result.current.increment());

      expect(onChange).toHaveBeenCalledWith(2);
      expect(result.current.value).toBe(1);
      expect(result.current.inputText).toBe("1");
    });

    it("treats value={null} as a controlled empty value", () => {
      const { result, onChange } = setup({ value: null, min: 1 });

      act(() => result.current.increment());

      expect(onChange).toHaveBeenCalledWith(1);
      expect(result.current.value).toBeNull();
    });
  });

  describe("uncontrolled mode", () => {
    it("starts at defaultValue and manages its own value", () => {
      const { result, onChange } = setup({ defaultValue: 2 });

      act(() => result.current.increment());

      expect(result.current.value).toBe(3);
      expect(onChange).toHaveBeenCalledWith(3);
    });

    it("starts empty without defaultValue", () => {
      const { result } = setup();
      expect(result.current.value).toBeNull();
      expect(result.current.inputText).toBe("");
    });

    it("shows the draft while editing and the formatted value afterwards", () => {
      const { result } = setup({
        defaultValue: 1.5,
        formatOptions: { minimumFractionDigits: 2, maximumFractionDigits: 2 },
      });
      expect(result.current.inputText).toBe("1.50");

      act(() => result.current.setDraft("2.3"));
      expect(result.current.inputText).toBe("2.3");

      act(() => result.current.commit());
      expect(result.current.inputText).toBe("2.30");
    });
  });

  // ─── 3.2 increment / decrement / commit ──────────────────────────────────

  describe("commit", () => {
    it("typing 15 with value=10 and max=10 does not emit onChange", () => {
      const { result, onChange } = setup({ value: 10, min: 1, max: 10 });

      act(() => result.current.setDraft("15"));
      act(() => result.current.commit());

      expect(onChange).not.toHaveBeenCalled();
      expect(result.current.inputText).toBe("10");
    });

    it("typing 0 with min=1 emits 1", () => {
      const { result, onChange } = setup({ value: 5, min: 1, max: 10 });

      act(() => result.current.setDraft("0"));
      act(() => result.current.commit());

      expect(onChange).toHaveBeenCalledWith(1);
    });

    it("typing a valid value emits it", () => {
      const { result, onChange } = setup({ value: 5, min: 1, max: 10 });

      act(() => result.current.setDraft("7"));
      act(() => result.current.commit());

      expect(onChange).toHaveBeenCalledWith(7);
    });

    it("'abc' restores the last valid value without emitting", () => {
      const { result, onChange } = setup({ value: 3 });

      act(() => result.current.setDraft("abc"));
      act(() => result.current.commit());

      expect(onChange).not.toHaveBeenCalled();
      expect(result.current.inputText).toBe("3");
    });

    it("clearing the text emits null", () => {
      const { result, onChange } = setup({ defaultValue: 3 });

      act(() => result.current.setDraft(""));
      act(() => result.current.commit());

      expect(onChange).toHaveBeenCalledWith(null);
      expect(result.current.value).toBeNull();
    });

    it("rounds the typed value to maximumFractionDigits", () => {
      const { result, onChange } = setup({
        defaultValue: 1,
        formatOptions: { maximumFractionDigits: 2 },
      });

      act(() => result.current.setDraft("1,236"));
      act(() => result.current.commit());

      expect(onChange).toHaveBeenCalledWith(1.24);
    });

    it("does nothing when there is no pending draft", () => {
      const { result, onChange } = setup({ defaultValue: 3 });
      act(() => result.current.commit());
      expect(onChange).not.toHaveBeenCalled();
    });
  });

  describe("increment / decrement", () => {
    it("starts from the pending draft when it is a valid number", () => {
      const { result, onChange } = setup({ defaultValue: 1, max: 10 });

      act(() => result.current.setDraft("5"));
      act(() => result.current.increment());

      expect(onChange).toHaveBeenLastCalledWith(6);
      expect(result.current.inputText).toBe("6");
    });

    it("starts from the committed value when the draft is invalid", () => {
      const { result, onChange } = setup({ defaultValue: 1 });

      act(() => result.current.setDraft("abc"));
      act(() => result.current.increment());

      expect(onChange).toHaveBeenLastCalledWith(2);
    });

    it("from an empty field, increment yields min and decrement yields max", () => {
      const inc = setup({ min: 1, max: 10 });
      act(() => inc.result.current.increment());
      expect(inc.onChange).toHaveBeenCalledWith(1);

      const dec = setup({ min: 1, max: 10 });
      act(() => dec.result.current.decrement());
      expect(dec.onChange).toHaveBeenCalledWith(10);
    });

    it("does not emit onChange when a step stays at the limit", () => {
      const { result, onChange } = setup({ value: 10, max: 10 });
      act(() => result.current.increment());
      expect(onChange).not.toHaveBeenCalled();
    });

    it("applies largeStep only when configured", () => {
      const withLarge = setup({ defaultValue: 10, max: 100, largeStep: 10 });
      expect(withLarge.result.current.hasLargeStep).toBe(true);
      act(() => withLarge.result.current.incrementLarge());
      expect(withLarge.result.current.value).toBe(20);
      act(() => withLarge.result.current.decrementLarge());
      expect(withLarge.result.current.value).toBe(10);

      const withoutLarge = setup({ defaultValue: 10 });
      expect(withoutLarge.result.current.hasLargeStep).toBe(false);
      act(() => withoutLarge.result.current.incrementLarge());
      expect(withoutLarge.result.current.value).toBe(10);
      expect(withoutLarge.onChange).not.toHaveBeenCalled();
    });
  });

  // ─── 3.3 canIncrement / canDecrement, invalid props, disabled / read-only ─

  describe("canIncrement / canDecrement", () => {
    it("is false at the corresponding limit", () => {
      const atMax = setup({ value: 10, min: 1, max: 10 });
      expect(atMax.result.current.canIncrement).toBe(false);
      expect(atMax.result.current.canDecrement).toBe(true);

      const atMin = setup({ value: 1, min: 1, max: 10 });
      expect(atMin.result.current.canIncrement).toBe(true);
      expect(atMin.result.current.canDecrement).toBe(false);
    });

    it("is false beyond the limit (controlled out-of-range value)", () => {
      const { result } = setup({ value: 11, max: 10 });
      expect(result.current.canIncrement).toBe(false);
    });

    it("is true for an empty field", () => {
      const { result } = setup({ min: 1, max: 10 });
      expect(result.current.canIncrement).toBe(true);
      expect(result.current.canDecrement).toBe(true);
    });

    it("is false while disabled or read-only", () => {
      const disabled = setup({ defaultValue: 5, isDisabled: true });
      expect(disabled.result.current.canIncrement).toBe(false);
      expect(disabled.result.current.canDecrement).toBe(false);

      const readOnly = setup({ defaultValue: 5, isReadOnly: true });
      expect(readOnly.result.current.canIncrement).toBe(false);
      expect(readOnly.result.current.canDecrement).toBe(false);
    });
  });

  describe("invalid props", () => {
    it("uses step 1 and warns when step is 0", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      const { result } = setup({ defaultValue: 1, step: 0 });

      act(() => result.current.increment());

      expect(result.current.value).toBe(2);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("Invalid NumberInput step"));
    });

    it("ignores and warns about an invalid largeStep", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      const { result } = setup({ defaultValue: 1, largeStep: -5 });

      expect(result.current.hasLargeStep).toBe(false);
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("Invalid NumberInput largeStep")
      );
    });

    it("warns when min > max and clamps to max", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      const { result } = setup({ defaultValue: 5, min: 10, max: 1 });

      act(() => result.current.increment());

      expect(result.current.value).toBe(1);
      expect(warn).toHaveBeenCalledWith(expect.stringContaining("Invalid NumberInput limits"));
    });

    it("warns about inverted fraction digits", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      const { result } = setup({
        defaultValue: 1.5,
        formatOptions: { minimumFractionDigits: 3, maximumFractionDigits: 1 },
      });

      expect(result.current.inputText).toBe("1.500");
      expect(warn).toHaveBeenCalledWith(
        expect.stringContaining("Invalid NumberInput formatOptions")
      );
    });

    it("warns only once while the invalid prop does not change", () => {
      const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
      const { result } = setup({ defaultValue: 1, step: 0 });

      act(() => result.current.increment());
      act(() => result.current.increment());

      expect(warn).toHaveBeenCalledTimes(1);
    });
  });

  describe("disabled / read-only", () => {
    it.each([{ isDisabled: true }, { isReadOnly: true }])(
      "no operation emits onChange with %o",
      (state) => {
        const { result, onChange } = setup({ defaultValue: 3, largeStep: 10, ...state });

        act(() => result.current.increment());
        act(() => result.current.decrement());
        act(() => result.current.incrementLarge());
        act(() => result.current.setDraft("9"));
        act(() => result.current.commit());

        expect(onChange).not.toHaveBeenCalled();
        expect(result.current.value).toBe(3);
        expect(result.current.inputText).toBe("3");
      }
    );
  });
});
