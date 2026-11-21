import { useEffect, useState } from "react";
import type { NumberInputFormatOptions } from "./types";
import {
  clampValue,
  formatNumber,
  getMaxFractionDigits,
  parseNumberText,
  roundTo,
  stepFrom,
  type StepDirection,
} from "./numberInputUtils";

/** Step applied when `step` is omitted or invalid. */
const DEFAULT_STEP = 1;

/** Options accepted by {@link useNumberInput}. */
export interface UseNumberInputOptions {
  value?: number | null;
  defaultValue?: number | null;
  onChange?: (value: number | null) => void;
  min?: number;
  max?: number;
  step?: number;
  largeStep?: number;
  formatOptions?: NumberInputFormatOptions;
  isDisabled?: boolean;
  isReadOnly?: boolean;
}

/** State and operations returned by {@link useNumberInput}. */
export interface UseNumberInputReturn {
  /** Committed value (`null` when empty). */
  value: number | null;
  /** Text to render in the field: the draft while editing, the formatted value otherwise. */
  inputText: string;
  /** `false` when the value reached `max`, or the field is disabled / read-only. */
  canIncrement: boolean;
  /** `false` when the value reached `min`, or the field is disabled / read-only. */
  canDecrement: boolean;
  /** `true` when a valid `largeStep` is configured (PageUp / PageDown are active). */
  hasLargeStep: boolean;
  /** Stores the text typed by the user without committing it. */
  setDraft: (text: string) => void;
  /** Commits the draft: empty → `null`, invalid → restored, valid → rounded and clamped. */
  commit: () => void;
  /** Adds `step`. */
  increment: () => void;
  /** Subtracts `step`. */
  decrement: () => void;
  /** Adds `largeStep`; no-op without it. */
  incrementLarge: () => void;
  /** Subtracts `largeStep`; no-op without it. */
  decrementLarge: () => void;
}

function isPositiveFinite(value: number | undefined): value is number {
  return value !== undefined && Number.isFinite(value) && value > 0;
}

/**
 * Warns once per prop change (not on every render) about props that the
 * component replaces with a safe fallback.
 */
function useInvalidPropWarnings({
  step,
  largeStep,
  min,
  max,
  formatOptions,
}: Pick<UseNumberInputOptions, "step" | "largeStep" | "min" | "max" | "formatOptions">) {
  const minimumFractionDigits = formatOptions?.minimumFractionDigits;
  const maximumFractionDigits = formatOptions?.maximumFractionDigits;

  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;

    if (step !== undefined && !isPositiveFinite(step)) {
      console.warn(`Invalid NumberInput step: "${step}". Using ${DEFAULT_STEP}.`);
    }
    if (largeStep !== undefined && !isPositiveFinite(largeStep)) {
      console.warn(
        `Invalid NumberInput largeStep: "${largeStep}". PageUp/PageDown are disabled.`
      );
    }
    if (min !== undefined && max !== undefined && min > max) {
      console.warn(
        `Invalid NumberInput limits: min (${min}) is greater than max (${max}). Values are clamped to max.`
      );
    }
    if (
      minimumFractionDigits !== undefined &&
      maximumFractionDigits !== undefined &&
      minimumFractionDigits > maximumFractionDigits
    ) {
      console.warn(
        `Invalid NumberInput formatOptions: minimumFractionDigits (${minimumFractionDigits}) is greater than maximumFractionDigits (${maximumFractionDigits}). Using ${minimumFractionDigits} for both.`
      );
    }
  }, [step, largeStep, min, max, minimumFractionDigits, maximumFractionDigits]);
}

/**
 * State logic of the NumberInput: controlled / uncontrolled value, the text
 * draft typed by the user, and the step / commit operations.
 *
 * - Controlled when `value !== undefined` (`null` is a controlled empty value).
 * - The draft only exists while the user is typing; otherwise the field shows
 *   the formatted committed value, so external `value` changes need no effect.
 * - `onChange` is only called when the committed value actually changes.
 * - Every operation is a no-op while `isDisabled` or `isReadOnly` is set.
 */
export function useNumberInput({
  value,
  defaultValue = null,
  onChange,
  min,
  max,
  step,
  largeStep,
  formatOptions,
  isDisabled = false,
  isReadOnly = false,
}: UseNumberInputOptions): UseNumberInputReturn {
  const [internalValue, setInternalValue] = useState<number | null>(defaultValue);
  const [draft, setDraftState] = useState<string | null>(null);

  useInvalidPropWarnings({ step, largeStep, min, max, formatOptions });

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;
  const isInteractive = !isDisabled && !isReadOnly;

  const safeStep = isPositiveFinite(step) ? step : DEFAULT_STEP;
  const safeLargeStep = isPositiveFinite(largeStep) ? largeStep : undefined;
  const maxFractionDigits = getMaxFractionDigits(formatOptions);

  /** Rounds a typed value to the display precision and clamps it. */
  const normalizeTyped = (typed: number): number => {
    const rounded =
      maxFractionDigits === undefined ? typed : roundTo(typed, maxFractionDigits);
    return clampValue(rounded, min, max);
  };

  const applyValue = (next: number | null) => {
    if (next === currentValue) return;
    if (!isControlled) setInternalValue(next);
    onChange?.(next);
  };

  /**
   * Value a step starts from: the pending draft when it is a valid number (or
   * empty), the committed value when the draft is invalid or absent.
   */
  const resolveStepBase = (): number | null => {
    if (draft === null) return currentValue;
    const parsed = parseNumberText(draft);
    if (parsed === "invalid") return currentValue;
    return parsed === null ? null : normalizeTyped(parsed);
  };

  const stepBy = (direction: StepDirection, size: number) => {
    if (!isInteractive) return;
    const next = stepFrom(resolveStepBase(), direction, size, {
      min,
      max,
      maxFractionDigits,
    });
    setDraftState(null);
    applyValue(next);
  };

  const setDraft = (text: string) => {
    if (!isInteractive) return;
    setDraftState(text);
  };

  const commit = () => {
    if (draft === null) return;
    const parsed = parseNumberText(draft);
    setDraftState(null);
    if (!isInteractive || parsed === "invalid") return;
    applyValue(parsed === null ? null : normalizeTyped(parsed));
  };

  const isAtMax = max !== undefined && currentValue !== null && currentValue >= max;
  const isAtMin = min !== undefined && currentValue !== null && currentValue <= min;

  return {
    value: currentValue,
    inputText: draft ?? formatNumber(currentValue, formatOptions),
    canIncrement: isInteractive && !isAtMax,
    canDecrement: isInteractive && !isAtMin,
    hasLargeStep: safeLargeStep !== undefined,
    setDraft,
    commit,
    increment: () => stepBy(1, safeStep),
    decrement: () => stepBy(-1, safeStep),
    incrementLarge: () => {
      if (safeLargeStep !== undefined) stepBy(1, safeLargeStep);
    },
    decrementLarge: () => {
      if (safeLargeStep !== undefined) stepBy(-1, safeLargeStep);
    },
  };
}
