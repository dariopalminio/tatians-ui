/** Default minimum height of the Textarea, in text lines. */
export const DEFAULT_MIN_ROWS = 3;

/**
 * Tolerance (px) when comparing the content height with the maximum height.
 * `scrollHeight` is rounded to whole pixels while the line height may be
 * fractional, so content that exactly fits `maxRows` lines can measure up to
 * one pixel more than the computed limit; that must not show a scrollbar.
 */
const OVERFLOW_TOLERANCE_PX = 1;

/** Measurements needed to compute the height of an auto-resizing textarea. */
export interface TextareaHeightInput {
  /** `scrollHeight` of the control measured with `height: auto` (content + vertical padding). */
  scrollHeight: number;
  /** Computed line height, in px. */
  lineHeight: number;
  /** Sum of the top and bottom padding, in px. */
  paddingBlock: number;
  /** Sum of the top and bottom border widths, in px. */
  borderBlock: number;
  /** Minimum height, in lines. */
  minRows: number;
  /** Maximum height, in lines. `undefined` means no upper limit. */
  maxRows?: number;
}

/** Inline styles to apply to the control. */
export interface TextareaHeightResult {
  /** Border-box height, in px. */
  height: number;
  /** `auto` when the content exceeds the maximum height, `hidden` otherwise. */
  overflowY: "auto" | "hidden";
}

/**
 * Computes the border-box height of an auto-resizing textarea, clamped between
 * `minRows` and `maxRows` lines.
 *
 * Assumes `box-sizing: border-box`: `scrollHeight` includes the padding but not
 * the border, so the border is added to obtain the content's border-box height.
 *
 * @example
 * ```ts
 * computeTextareaHeight({
 *   scrollHeight: 120, lineHeight: 24, paddingBlock: 16, borderBlock: 2,
 *   minRows: 3, maxRows: 6,
 * });
 * // → { height: 122, overflowY: "hidden" }
 * ```
 */
export function computeTextareaHeight({
  scrollHeight,
  lineHeight,
  paddingBlock,
  borderBlock,
  minRows,
  maxRows,
}: TextareaHeightInput): TextareaHeightResult {
  const chrome = paddingBlock + borderBlock;
  const minHeight = minRows * lineHeight + chrome;
  const maxHeight = maxRows === undefined ? Infinity : maxRows * lineHeight + chrome;
  const contentHeight = scrollHeight + borderBlock;

  const height = Math.min(Math.max(contentHeight, minHeight), maxHeight);
  const overflowY = contentHeight - maxHeight > OVERFLOW_TOLERANCE_PX ? "auto" : "hidden";

  return { height, overflowY };
}

/** Normalised row limits. */
export interface NormalizedRows {
  minRows: number;
  maxRows: number | undefined;
}

/**
 * Normalises the row limits of the Textarea:
 * - `minRows` lower than 1 (or not a finite number) becomes 1.
 * - `maxRows` lower than `minRows` becomes `minRows`.
 * - `maxRows` that is not a finite number means no upper limit.
 *
 * Fractional values are rounded down, since `rows` only accepts whole lines.
 */
export function normalizeRows(
  minRows: number = DEFAULT_MIN_ROWS,
  maxRows?: number
): NormalizedRows {
  const safeMin = Number.isFinite(minRows) && minRows >= 1 ? Math.floor(minRows) : 1;

  if (maxRows === undefined || !Number.isFinite(maxRows)) {
    return { minRows: safeMin, maxRows: undefined };
  }

  return { minRows: safeMin, maxRows: Math.max(Math.floor(maxRows), safeMin) };
}
