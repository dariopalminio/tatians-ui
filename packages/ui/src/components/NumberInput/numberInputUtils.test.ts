import { describe, it, expect } from "vitest";
import {
  clampValue,
  countDecimals,
  formatNumber,
  getMaxFractionDigits,
  normalizeFormatOptions,
  parseNumberText,
  roundTo,
  stepFrom,
} from "./numberInputUtils";

describe("numberInputUtils", () => {
  // ─── parseNumberText ─────────────────────────────────────────────────────

  describe("parseNumberText", () => {
    it("returns null for an empty text", () => {
      expect(parseNumberText("")).toBeNull();
    });

    it("returns null for a whitespace-only text", () => {
      expect(parseNumberText("   ")).toBeNull();
    });

    it("parses integers and trims surrounding whitespace", () => {
      expect(parseNumberText("15")).toBe(15);
      expect(parseNumberText("  7 ")).toBe(7);
    });

    it("parses negative numbers", () => {
      expect(parseNumberText("-3")).toBe(-3);
      expect(parseNumberText("-0.5")).toBe(-0.5);
    });

    it("accepts both '.' and ',' as decimal separator", () => {
      expect(parseNumberText("1.5")).toBe(1.5);
      expect(parseNumberText("1,5")).toBe(1.5);
    });

    it("accepts a trailing or leading decimal separator", () => {
      expect(parseNumberText("1.")).toBe(1);
      expect(parseNumberText(".5")).toBe(0.5);
      expect(parseNumberText("-,5")).toBe(-0.5);
    });

    it.each(["abc", "1.2.3", "1,2,3", "1e3", "--1", "-", ".", "1 000", "+1", "12a"])(
      "returns 'invalid' for %j",
      (text) => {
        expect(parseNumberText(text)).toBe("invalid");
      }
    );
  });

  // ─── clampValue ──────────────────────────────────────────────────────────

  describe("clampValue", () => {
    it("returns the value unchanged when there are no limits", () => {
      expect(clampValue(42)).toBe(42);
    });

    it("clamps to min and max", () => {
      expect(clampValue(0, 1, 10)).toBe(1);
      expect(clampValue(15, 1, 10)).toBe(10);
      expect(clampValue(5, 1, 10)).toBe(5);
    });

    it("applies a single defined limit", () => {
      expect(clampValue(-5, 0)).toBe(0);
      expect(clampValue(50, undefined, 10)).toBe(10);
    });

    it("gives priority to max when min > max", () => {
      expect(clampValue(5, 10, 1)).toBe(1);
    });
  });

  // ─── countDecimals ───────────────────────────────────────────────────────

  describe("countDecimals", () => {
    it("counts fraction digits", () => {
      expect(countDecimals(1)).toBe(0);
      expect(countDecimals(1.5)).toBe(1);
      expect(countDecimals(0.25)).toBe(2);
      expect(countDecimals(-0.125)).toBe(3);
    });

    it("handles exponential notation", () => {
      expect(countDecimals(1e-7)).toBe(7);
      expect(countDecimals(1.5e-7)).toBe(8);
      expect(countDecimals(1e21)).toBe(0);
    });

    it("returns 0 for non-finite values", () => {
      expect(countDecimals(Number.NaN)).toBe(0);
      expect(countDecimals(Number.POSITIVE_INFINITY)).toBe(0);
    });
  });

  // ─── roundTo ─────────────────────────────────────────────────────────────

  describe("roundTo", () => {
    it("removes floating-point artefacts", () => {
      expect(roundTo(0.1 + 0.2, 1)).toBe(0.3);
      expect(roundTo(1.005, 2)).toBe(1.01);
    });

    it("rounds half away from zero symmetrically", () => {
      expect(roundTo(2.5, 0)).toBe(3);
      expect(roundTo(-2.5, 0)).toBe(-3);
    });

    it("never returns -0", () => {
      expect(Object.is(roundTo(-0.0001, 2), 0)).toBe(true);
    });
  });

  // ─── stepFrom ────────────────────────────────────────────────────────────

  describe("stepFrom", () => {
    it("adds and subtracts the step", () => {
      expect(stepFrom(1, 1, 1)).toBe(2);
      expect(stepFrom(1, -1, 1)).toBe(0);
    });

    it("avoids floating-point artefacts: 0.2 + 0.1 = 0.3", () => {
      expect(stepFrom(0.2, 1, 0.1)).toBe(0.3);
    });

    it("applies decimal steps: 1.5 + 0.25 = 1.75", () => {
      expect(stepFrom(1.5, 1, 0.25, { maxFractionDigits: 2 })).toBe(1.75);
    });

    it("clamps to max: 9 + 5 with max=10 = 10", () => {
      expect(stepFrom(9, 1, 5, { max: 10 })).toBe(10);
    });

    it("clamps to min: 2 - 5 with min=1 = 1", () => {
      expect(stepFrom(2, -1, 5, { min: 1 })).toBe(1);
    });

    it("rounds to maxFractionDigits", () => {
      expect(stepFrom(1.234, 1, 1, { maxFractionDigits: 2 })).toBe(2.23);
    });

    it("from an empty field, increment yields min (or 0)", () => {
      expect(stepFrom(null, 1, 1, { min: 1, max: 10 })).toBe(1);
      expect(stepFrom(null, 1, 1)).toBe(0);
    });

    it("from an empty field, decrement yields max (or 0)", () => {
      expect(stepFrom(null, -1, 1, { min: 1, max: 10 })).toBe(10);
      expect(stepFrom(null, -1, 1)).toBe(0);
    });

    it("from an empty field, the fallback 0 is clamped to the limits", () => {
      expect(stepFrom(null, -1, 1, { min: 5 })).toBe(5);
      expect(stepFrom(null, 1, 1, { max: -5 })).toBe(-5);
    });
  });

  // ─── normalizeFormatOptions / getMaxFractionDigits ───────────────────────

  describe("normalizeFormatOptions", () => {
    it("returns undefined without options", () => {
      expect(normalizeFormatOptions()).toBeUndefined();
      expect(normalizeFormatOptions({})).toBeUndefined();
    });

    it("raises the maximum when the pair is inverted", () => {
      expect(
        normalizeFormatOptions({ minimumFractionDigits: 3, maximumFractionDigits: 1 })
      ).toEqual({ minimumFractionDigits: 3, maximumFractionDigits: 3 });
    });

    it("drops out-of-range digits", () => {
      expect(
        normalizeFormatOptions({ minimumFractionDigits: -1, maximumFractionDigits: 2 })
      ).toEqual({ minimumFractionDigits: undefined, maximumFractionDigits: 2 });
      expect(normalizeFormatOptions({ maximumFractionDigits: 1.5 })).toBeUndefined();
    });
  });

  describe("getMaxFractionDigits", () => {
    it("returns undefined without options", () => {
      expect(getMaxFractionDigits()).toBeUndefined();
    });

    it("returns the configured maximum", () => {
      expect(getMaxFractionDigits({ maximumFractionDigits: 1 })).toBe(1);
    });

    it("mirrors the Intl default when only the minimum is configured", () => {
      expect(getMaxFractionDigits({ minimumFractionDigits: 2 })).toBe(3);
      expect(getMaxFractionDigits({ minimumFractionDigits: 5 })).toBe(5);
    });
  });

  // ─── formatNumber ────────────────────────────────────────────────────────

  describe("formatNumber", () => {
    it("returns an empty text for null", () => {
      expect(formatNumber(null)).toBe("");
    });

    it("uses String() without options", () => {
      expect(formatNumber(3)).toBe("3");
      expect(formatNumber(1.5)).toBe("1.5");
    });

    it("1.5 with 2/2 fraction digits is '1.50'", () => {
      expect(
        formatNumber(1.5, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      ).toBe("1.50");
    });

    it("0.3 with max 1 fraction digit is '0.3'", () => {
      expect(formatNumber(0.3, { maximumFractionDigits: 1 })).toBe("0.3");
    });

    it("never uses grouping separators", () => {
      expect(formatNumber(1234567.5, { maximumFractionDigits: 1 })).toBe("1234567.5");
    });

    it("does not throw a RangeError with inverted options", () => {
      expect(() =>
        formatNumber(1.5, { minimumFractionDigits: 3, maximumFractionDigits: 1 })
      ).not.toThrow();
      expect(
        formatNumber(1.5, { minimumFractionDigits: 3, maximumFractionDigits: 1 })
      ).toBe("1.500");
    });
  });
});
