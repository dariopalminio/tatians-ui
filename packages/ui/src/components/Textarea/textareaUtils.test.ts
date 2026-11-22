import { describe, it, expect } from "vitest";
import { computeTextareaHeight, normalizeRows, DEFAULT_MIN_ROWS } from "./textareaUtils";

/** 24px lines, 16px vertical padding, 2px vertical border. */
const METRICS = { lineHeight: 24, paddingBlock: 16, borderBlock: 2 };

/** scrollHeight of a control showing `lines` lines of content. */
const scrollFor = (lines: number) => lines * METRICS.lineHeight + METRICS.paddingBlock;

/** Border-box height of a control showing `lines` lines. */
const heightFor = (lines: number) =>
  lines * METRICS.lineHeight + METRICS.paddingBlock + METRICS.borderBlock;

describe("computeTextareaHeight", () => {
  it("uses the minimum height when the content is shorter than minRows", () => {
    const result = computeTextareaHeight({
      ...METRICS,
      scrollHeight: scrollFor(1),
      minRows: 3,
      maxRows: 6,
    });

    expect(result).toEqual({ height: heightFor(3), overflowY: "hidden" });
  });

  it("follows the content between the limits", () => {
    const result = computeTextareaHeight({
      ...METRICS,
      scrollHeight: scrollFor(5),
      minRows: 3,
      maxRows: 6,
    });

    expect(result).toEqual({ height: heightFor(5), overflowY: "hidden" });
  });

  it("does not scroll when the content exactly fills maxRows", () => {
    const result = computeTextareaHeight({
      ...METRICS,
      scrollHeight: scrollFor(6),
      minRows: 3,
      maxRows: 6,
    });

    expect(result).toEqual({ height: heightFor(6), overflowY: "hidden" });
  });

  it("stops at maxRows and enables scrolling when the content is longer", () => {
    const result = computeTextareaHeight({
      ...METRICS,
      scrollHeight: scrollFor(10),
      minRows: 3,
      maxRows: 6,
    });

    expect(result).toEqual({ height: heightFor(6), overflowY: "auto" });
  });

  it("grows without an upper limit when maxRows is undefined", () => {
    const result = computeTextareaHeight({
      ...METRICS,
      scrollHeight: scrollFor(40),
      minRows: 3,
    });

    expect(result).toEqual({ height: heightFor(40), overflowY: "hidden" });
  });

  it("tolerates a one-pixel rounding excess with fractional line heights", () => {
    // 6 lines × 21.5px = 129px of content; the browser may report 130.
    const result = computeTextareaHeight({
      scrollHeight: 130 + 16,
      lineHeight: 21.5,
      paddingBlock: 16,
      borderBlock: 2,
      minRows: 3,
      maxRows: 6,
    });

    expect(result.overflowY).toBe("hidden");
    expect(result.height).toBe(6 * 21.5 + 16 + 2);
  });
});

describe("normalizeRows", () => {
  it("defaults minRows to 3 and leaves maxRows unlimited", () => {
    expect(normalizeRows()).toEqual({ minRows: DEFAULT_MIN_ROWS, maxRows: undefined });
    expect(DEFAULT_MIN_ROWS).toBe(3);
  });

  it("keeps valid limits untouched", () => {
    expect(normalizeRows(3, 6)).toEqual({ minRows: 3, maxRows: 6 });
    expect(normalizeRows(4, 4)).toEqual({ minRows: 4, maxRows: 4 });
  });

  it("raises minRows lower than 1 to 1", () => {
    expect(normalizeRows(0)).toEqual({ minRows: 1, maxRows: undefined });
    expect(normalizeRows(-2, 5)).toEqual({ minRows: 1, maxRows: 5 });
    expect(normalizeRows(Number.NaN)).toEqual({ minRows: 1, maxRows: undefined });
  });

  it("raises maxRows lower than minRows to minRows", () => {
    expect(normalizeRows(5, 2)).toEqual({ minRows: 5, maxRows: 5 });
    expect(normalizeRows(0, 0)).toEqual({ minRows: 1, maxRows: 1 });
  });

  it("treats a non-finite maxRows as unlimited", () => {
    expect(normalizeRows(3, Infinity)).toEqual({ minRows: 3, maxRows: undefined });
    expect(normalizeRows(3, Number.NaN)).toEqual({ minRows: 3, maxRows: undefined });
  });

  it("rounds fractional rows down", () => {
    expect(normalizeRows(2.7, 5.9)).toEqual({ minRows: 2, maxRows: 5 });
  });
});
