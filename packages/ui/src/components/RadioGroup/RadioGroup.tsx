"use client";

import { useState, useCallback, useMemo, useId, useRef } from "react";
import type { KeyboardEvent } from "react";
import type { RadioGroupProps } from "./types";
import {
  RadioGroupContext,
  type RadioGroupContextValue,
} from "./RadioGroupContext";
import "./RadioGroup.css";

/**
 * RadioGroup coordinates multiple Radio components, managing exclusive selection.
 * Supports controlled (`value`) and uncontrolled (`defaultValue`) modes.
 * Provides shared context for isDisabled, isReadOnly, isInvalid, name and more.
 *
 * @example
 * <RadioGroup label="Plan" value={plan} onChange={setPlan}>
 *   <Radio value="monthly">Monthly</Radio>
 *   <Radio value="annual">Annual</Radio>
 * </RadioGroup>
 */
export function RadioGroup({
  value: valueProp,
  defaultValue = "",
  onChange,
  isDisabled = false,
  isReadOnly = false,
  isInvalid = false,
  isRequired = false,
  name,
  orientation = "vertical",
  variant = "primary",
  label,
  description,
  errorMessage,
  children,
  testId = "ui-radio-group",
}: RadioGroupProps) {
  const isControlled = valueProp !== undefined;
  const [internalValue, setInternalValue] = useState(defaultValue);
  const currentValue = isControlled ? valueProp : internalValue;

  const groupRef = useRef<HTMLDivElement | HTMLFieldSetElement>(null);
  const labelId = useId();
  const descriptionId = useId();

  const handleChange = useCallback(
    (newValue: string) => {
      if (isDisabled || isReadOnly) return;
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onChange?.(newValue);
    },
    [isDisabled, isReadOnly, isControlled, onChange]
  );

  // ── Keyboard navigation (Arrow keys) ─────────────────────────────────────
  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement | HTMLFieldSetElement>) => {
      const isVertical = orientation === "vertical";
      const forward = isVertical
        ? event.key === "ArrowDown"
        : event.key === "ArrowRight";
      const backward = isVertical
        ? event.key === "ArrowUp"
        : event.key === "ArrowLeft";

      if (!forward && !backward) return;
      event.preventDefault();

      const container = groupRef.current;
      if (!container) return;

      // Collect all enabled radio inputs in the group
      const radios = Array.from(
        container.querySelectorAll<HTMLInputElement>(
          'input[type="radio"]:not([disabled])'
        )
      );
      if (radios.length === 0) return;

      const focused = document.activeElement as HTMLInputElement | null;
      const currentIndex = radios.findIndex((r) => r === focused);

      let nextIndex: number;
      if (forward) {
        nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % radios.length;
      } else {
        nextIndex =
          currentIndex === -1
            ? radios.length - 1
            : (currentIndex - 1 + radios.length) % radios.length;
      }

      const nextRadio = radios[nextIndex];
      nextRadio.focus();

      // Trigger selection change
      const nextValue = nextRadio.value;
      handleChange(nextValue);
    },
    [orientation, handleChange]
  );

  const contextValue = useMemo<RadioGroupContextValue>(
    () => ({
      value: currentValue,
      onChange: handleChange,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
      name,
      orientation,
      variant,
    }),
    [
      currentValue,
      handleChange,
      isDisabled,
      isReadOnly,
      isInvalid,
      isRequired,
      name,
      orientation,
      variant,
    ]
  );

  // ── Resolve children (ReactNode or render prop) ───────────────────────────
  const resolvedChildren =
    typeof children === "function" ? children(contextValue) : children;

  // ── CSS classes ───────────────────────────────────────────────────────────
  const rootClasses = [
    "ui-radio-group",
    isDisabled && "ui-radio-group--disabled",
    isInvalid && "ui-radio-group--invalid",
  ]
    .filter(Boolean)
    .join(" ");

  const wrapperClasses = [
    "ui-radio-group__wrapper",
    orientation === "horizontal"
      ? "ui-radio-group__wrapper--horizontal"
      : "ui-radio-group__wrapper--vertical",
  ].join(" ");

  // ── Shared ARIA props ─────────────────────────────────────────────────────
  const ariaProps = {
    "aria-required": isRequired ? ("true" as const) : undefined,
    "aria-disabled": isDisabled ? ("true" as const) : undefined,
    "aria-describedby": description ? descriptionId : undefined,
  };

  // ── Content ───────────────────────────────────────────────────────────────
  const content = (
    <>
      <div className={wrapperClasses}>{resolvedChildren}</div>
      {description && (
        <span id={descriptionId} className="ui-radio-group__description">
          {description}
        </span>
      )}
      {isInvalid && errorMessage && (
        <span className="ui-radio-group__error" role="alert">
          {errorMessage}
        </span>
      )}
    </>
  );

  return (
    <RadioGroupContext.Provider value={contextValue}>
      {label ? (
        // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- arrow keys bubble up from the radios, which hold the focus
        <fieldset
          ref={groupRef as React.RefObject<HTMLFieldSetElement>}
          className={rootClasses}
          data-testid={testId}
          aria-labelledby={labelId}
          onKeyDown={handleKeyDown}
          {...ariaProps}
        >
          <legend id={labelId} className="ui-radio-group__legend">
            {label}
            {isRequired && <span aria-hidden="true"> *</span>}
          </legend>
          {content}
        </fieldset>
      ) : (
        // eslint-disable-next-line jsx-a11y/interactive-supports-focus -- arrow keys bubble up from the radios, which hold the focus
        <div
          ref={groupRef as React.RefObject<HTMLDivElement>}
          role="radiogroup"
          className={rootClasses}
          data-testid={testId}
          onKeyDown={handleKeyDown}
          {...ariaProps}
        >
          {content}
        </div>
      )}
    </RadioGroupContext.Provider>
  );
}

RadioGroup.displayName = "RadioGroup";
