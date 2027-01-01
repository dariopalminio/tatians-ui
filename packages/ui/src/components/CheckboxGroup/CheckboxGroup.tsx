"use client";

import { useState, useCallback, useMemo, useId } from "react";
import type { ReactNode } from "react";
import type { CheckboxColor } from "../Checkbox/types";
import {
  CheckboxGroupContext,
  type CheckboxGroupContextValue,
} from "./CheckboxGroupContext";
import "./CheckboxGroup.css";

export const CHECKBOX_GROUP_CSS_CLASSES = {
  ROOT: "ui-checkbox-group",
  LABEL: "ui-checkbox-group__label",
  WRAPPER: "ui-checkbox-group__wrapper",
  DESCRIPTION: "ui-checkbox-group__description",
  HORIZONTAL: "ui-checkbox-group--horizontal",
  DISABLED: "ui-checkbox-group--disabled",
  INVALID: "ui-checkbox-group--invalid",
} as const;

export interface CheckboxGroupProps {
  /** Values selected by default (uncontrolled mode). */
  defaultValue?: string[];
  /** Currently selected values (controlled mode). Takes priority over defaultValue. */
  value?: string[];
  /** Callback invoked when selection changes. Receives the updated array of selected values. */
  onValueChange?: (value: string[]) => void;
  /** Visible label displayed above the group. */
  label?: string;
  /** When true, disables all Checkbox children. */
  isDisabled?: boolean;
  /** Layout orientation of the checkbox items. @default "vertical" */
  orientation?: "vertical" | "horizontal";
  /** When true, shows a required indicator and sets aria-required. */
  isRequired?: boolean;
  /** When true, applies invalid/error visual styling. */
  isInvalid?: boolean;
  /** Helper text displayed below the group. */
  description?: string;
  /** Semantic color propagated to all Checkbox children. */
  color?: CheckboxColor;
  /** Checkbox components and other content. */
  children?: ReactNode;
  /** Additional CSS class appended to the root element. */
  className?: string;
  /** Custom data-testid for E2E testing. @default "ui-checkbox-group" */
  testId?: string;
}

/**
 * CheckboxGroup groups multiple Checkbox components under a unified API.
 * Manages collective selection state, supports controlled/uncontrolled modes,
 * and propagates disabled/color state via React Context.
 */
export function CheckboxGroup({
  defaultValue = [],
  value,
  onValueChange,
  label,
  isDisabled = false,
  orientation = "vertical",
  isRequired = false,
  isInvalid = false,
  description,
  color,
  children,
  className,
  testId,
}: CheckboxGroupProps) {
  const [internalValue, setInternalValue] = useState<string[]>(defaultValue);

  const isControlled = value !== undefined;
  const currentValue = isControlled ? value : internalValue;

  const defaultTestId = "ui-checkbox-group";

  const toggleValue = useCallback(
    (checkboxValue: string) => {
      if (isDisabled) return;

      const newValue = currentValue.includes(checkboxValue)
        ? currentValue.filter((v) => v !== checkboxValue)
        : [...currentValue, checkboxValue];

      if (!isControlled) {
        setInternalValue(newValue);
      }

      onValueChange?.(newValue);
    },
    [currentValue, isControlled, isDisabled, onValueChange]
  );

  const labelId = useId();
  const descriptionId = useId();

  const contextValue = useMemo<CheckboxGroupContextValue>(
    () => ({
      groupValues: currentValue,
      isDisabled,
      color,
      toggleValue,
    }),
    [currentValue, isDisabled, color, toggleValue]
  );

  const rootClasses = [
    CHECKBOX_GROUP_CSS_CLASSES.ROOT,
    isDisabled && CHECKBOX_GROUP_CSS_CLASSES.DISABLED,
    isInvalid && CHECKBOX_GROUP_CSS_CLASSES.INVALID,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const wrapperClasses = [
    CHECKBOX_GROUP_CSS_CLASSES.WRAPPER,
    orientation === "horizontal" && CHECKBOX_GROUP_CSS_CLASSES.HORIZONTAL,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <CheckboxGroupContext.Provider value={contextValue}>
      {/* eslint-disable-next-line jsx-a11y/role-supports-aria-props -- aria-required is part of the documented contract of isRequired */}
      <div
        role="group"
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        aria-required={isRequired || undefined}
        aria-disabled={isDisabled || undefined}
        className={rootClasses}
        data-testid={testId || defaultTestId}
      >
        {label && (
          <span id={labelId} className={CHECKBOX_GROUP_CSS_CLASSES.LABEL}>
            {label}
            {isRequired && <span aria-hidden="true"> *</span>}
          </span>
        )}
        <div className={wrapperClasses}>{children}</div>
        {description && (
          <span
            id={descriptionId}
            className={CHECKBOX_GROUP_CSS_CLASSES.DESCRIPTION}
          >
            {description}
          </span>
        )}
      </div>
    </CheckboxGroupContext.Provider>
  );
}

CheckboxGroup.displayName = "CheckboxGroup";
