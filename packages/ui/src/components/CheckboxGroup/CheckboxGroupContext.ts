"use client";

import { createContext, useContext } from "react";
import type { CheckboxColor } from "../Checkbox/types";

export interface CheckboxGroupContextValue {
  groupValues: string[];
  isDisabled: boolean;
  color?: CheckboxColor;
  toggleValue: (value: string) => void;
}

export const CheckboxGroupContext =
  createContext<CheckboxGroupContextValue | null>(null);

export function useCheckboxGroupContext(): CheckboxGroupContextValue | null {
  return useContext(CheckboxGroupContext);
}
