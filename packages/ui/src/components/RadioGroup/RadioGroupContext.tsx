"use client";

import { createContext, useContext } from "react";

/**
 * Context value provided by RadioGroup to its Radio children.
 */
export interface RadioGroupContextValue {
  /** Currently selected value in the group. */
  value?: string;
  /** Callback to notify the group of a selection change. */
  onChange: (value: string) => void;
  /** Whether the entire group is disabled. */
  isDisabled?: boolean;
  /** Whether the entire group is read-only. */
  isReadOnly?: boolean;
  /** Whether the entire group is in an invalid state. */
  isInvalid?: boolean;
  /** Whether a selection is required. */
  isRequired?: boolean;
  /** name attribute applied to all radio inputs in the group. */
  name?: string;
  /** Layout orientation. */
  orientation?: "vertical" | "horizontal";
  /** Visual variant inherited by all radios. */
  variant?: "primary" | "secondary";
}

export const RadioGroupContext =
  createContext<RadioGroupContextValue | null>(null);

/**
 * Returns the RadioGroup context if the Radio is inside a RadioGroup,
 * or null if used standalone.
 */
export function useRadioGroupContext(): RadioGroupContextValue | null {
  return useContext(RadioGroupContext);
}
