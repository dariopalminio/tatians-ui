import type { NumberInputFormatOptions } from "./types";

/**
 * Result of parsing the text typed in the field:
 * - a finite `number` when the text is a valid number,
 * - `null` when the text is empty (only whitespace),
 * - `"invalid"` when the text cannot be read as a number.
 */
export type ParsedNumberText = number | null | "invalid";

/** Direction of a step: `1` increments, `-1` decrements. */
export type StepDirection = 1 | -1;

/** Limits and precision applied by {@link stepFrom}. */
export interface StepOptions {
  min?: number;
  max?: number;
  /** When defined, the result is rounded to this many fraction digits. */
  maxFractionDigits?: number;
}

/**
 * Accepted grammar: optional minus sign, digits, and an optional decimal part
 * with `.` or `,` as separator (`"1"`, `"-1.5"`, `"1,5"`, `"1."`, `".5"`).
 * Grouping separators are never accepted, so `,` is unambiguous.
 */
const NUMBER_TEXT_PATTERN = /^-?\d+([.,]\d*)?$|^-?[.,]\d+$/;

/** Fraction-digit range supported by every `Intl.NumberFormat` engine. */
const MAX_SUPPORTED_FRACTION_DIGITS = 20;

/** Default `maximumFractionDigits` that `Intl.NumberFormat` uses for decimals. */
const INTL_DEFAULT_MAX_FRACTION_DIGITS = 3;

/** Formatters cached by their normalised options (`"min|max"`). */
const formatterCache = new Map<string, Intl.NumberFormat>();

/**
 * Parses the text typed by the user.
 *
 * @example
 * parseNumberText("  ")   // null
 * parseNumberText("1,5")  // 1.5
 * parseNumberText("abc")  // "invalid"
 */
export function parseNumberText(text: string): ParsedNumberText {
  const trimmed = text.trim();
  if (trimmed === "") return null;
  if (!NUMBER_TEXT_PATTERN.test(trimmed)) return "invalid";

  const parsed = Number(trimmed.replace(",", "."));
  return Number.isFinite(parsed) ? parsed : "invalid";
}

/**
 * Clamps `value` to the defined limits. When `min > max`, `max` wins because it
 * is applied last.
 */
export function clampValue(value: number, min?: number, max?: number): number {
  let result = value;
  if (min !== undefined && result < min) result = min;
  if (max !== undefined && result > max) result = max;
  return result;
}

/**
 * Number of significant fraction digits of `value`, including values that
 * JavaScript prints in exponential notation (`1e-7` → 7, `1.5e-7` → 8).
 */
export function countDecimals(value: number): number {
  if (!Number.isFinite(value)) return 0;

  const [mantissa, exponentText] = String(value).split("e");
  const fraction = mantissa.split(".")[1] ?? "";
  const exponent = exponentText === undefined ? 0 : Number(exponentText);

  return Math.max(0, fraction.length - exponent);
}

/**
 * Rounds `value` to `digits` fraction digits without floating-point artefacts
 * (`roundTo(0.1 + 0.2, 1)` → `0.3`, `roundTo(1.005, 2)` → `1.01`).
 * Rounds half away from zero, symmetrically for negative values.
 */
export function roundTo(value: number, digits: number): number {
  if (!Number.isFinite(value)) return value;

  const safeDigits = Math.min(
    MAX_SUPPORTED_FRACTION_DIGITS,
    Math.max(0, Math.trunc(digits))
  );
  const factor = 10 ** safeDigits;
  // AI: toPrecision(15) absorbs the binary error of the multiplication
  // (1.005 * 100 = 100.49999…) before rounding.
  const scaled = Number((Math.abs(value) * factor).toPrecision(15));
  const result = (Math.sign(value) * Math.round(scaled)) / factor;

  // Avoid returning -0 for values such as -0.0001 rounded to 2 digits.
  return result === 0 ? 0 : result;
}

/**
 * Computes the value produced by one step.
 *
 * - From an empty field (`current === null`), incrementing yields `min ?? 0`
 *   and decrementing yields `max ?? 0`.
 * - Otherwise the result is `current ± size`, rounded to the precision of the
 *   operands (so `0.2 + 0.1` gives `0.3`) and to `maxFractionDigits`.
 * - The result is always clamped to `[min, max]`.
 */
export function stepFrom(
  current: number | null,
  direction: StepDirection,
  size: number,
  { min, max, maxFractionDigits }: StepOptions = {}
): number {
  if (current === null) {
    const base = direction > 0 ? (min ?? 0) : (max ?? 0);
    return clampValue(base, min, max);
  }

  const precision = Math.max(countDecimals(current), countDecimals(size));
  let next = roundTo(current + direction * size, precision);
  if (maxFractionDigits !== undefined) {
    next = roundTo(next, maxFractionDigits);
  }

  return clampValue(next, min, max);
}

function isValidFractionDigits(value: number | undefined): value is number {
  return (
    value !== undefined &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= MAX_SUPPORTED_FRACTION_DIGITS
  );
}

/**
 * Drops out-of-range fraction digits and fixes an inverted pair
 * (`minimumFractionDigits > maximumFractionDigits`) by raising the maximum,
 * so `Intl.NumberFormat` never throws a `RangeError`.
 */
export function normalizeFormatOptions(
  formatOptions?: NumberInputFormatOptions
): NumberInputFormatOptions | undefined {
  if (!formatOptions) return undefined;

  const minimum = isValidFractionDigits(formatOptions.minimumFractionDigits)
    ? formatOptions.minimumFractionDigits
    : undefined;
  let maximum = isValidFractionDigits(formatOptions.maximumFractionDigits)
    ? formatOptions.maximumFractionDigits
    : undefined;

  if (minimum === undefined && maximum === undefined) return undefined;
  if (minimum !== undefined && maximum !== undefined && minimum > maximum) {
    maximum = minimum;
  }

  return { minimumFractionDigits: minimum, maximumFractionDigits: maximum };
}

/**
 * Maximum fraction digits that the displayed text will show, mirroring the
 * defaults of `Intl.NumberFormat`. Committed values are rounded to it so the
 * value emitted by `onChange` always matches what the user sees.
 * Returns `undefined` when no formatting is configured.
 */
export function getMaxFractionDigits(
  formatOptions?: NumberInputFormatOptions
): number | undefined {
  const normalized = normalizeFormatOptions(formatOptions);
  if (!normalized) return undefined;

  return (
    normalized.maximumFractionDigits ??
    Math.max(normalized.minimumFractionDigits ?? 0, INTL_DEFAULT_MAX_FRACTION_DIGITS)
  );
}

function getFormatter(options: NumberInputFormatOptions): Intl.NumberFormat {
  const key = `${options.minimumFractionDigits ?? ""}|${options.maximumFractionDigits ?? ""}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    // AI: fixed locale and no grouping on purpose — localised separators are
    // out of scope, and the parser accepts no grouping separators.
    formatter = new Intl.NumberFormat("en-US", {
      useGrouping: false,
      minimumFractionDigits: options.minimumFractionDigits,
      maximumFractionDigits: options.maximumFractionDigits,
    });
    formatterCache.set(key, formatter);
  }
  return formatter;
}

/**
 * Text displayed for `value` while the field is not being edited.
 *
 * @example
 * formatNumber(null)                                                  // ""
 * formatNumber(1.5)                                                   // "1.5"
 * formatNumber(1.5, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) // "1.50"
 */
export function formatNumber(
  value: number | null,
  formatOptions?: NumberInputFormatOptions
): string {
  if (value === null) return "";

  const normalized = normalizeFormatOptions(formatOptions);
  if (!normalized) return String(value);

  return getFormatter(normalized).format(value);
}
