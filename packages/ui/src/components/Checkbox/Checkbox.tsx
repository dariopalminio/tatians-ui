"use client";

import { forwardRef } from "react";
import type { CheckboxProps } from "./types";
import {
  CHECKBOX_CSS_CLASSES,
  VALID_SIZES,
  VALID_COLORS,
  VALID_RADII,
} from "./types";
import { useCheckboxGroupContext } from "../CheckboxGroup/CheckboxGroupContext";
import "./Checkbox.css";

/**
 * Reusable Checkbox component.
 * Allows users to select one or more items from a set.
 * When used inside a CheckboxGroup, state is coordinated via context.
 *
 * @see spec.md
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
    {
      value,
      isSelected: isSelectedProp = false,
      onValueChange: onValueChangeProp,
      size = "md",
      color: colorProp = "primary",
      radius = "md",
      lineThrough = false,
      isDisabled: isDisabledProp = false,
      ariaLabel,
      children,
      className,
      testId,
      ...restProps
    },
    ref
  ) {
    const groupContext = useCheckboxGroupContext();

    // Derive state from group context when inside a CheckboxGroup
    const inGroup = groupContext !== null && value !== undefined;
    const isSelected = inGroup
      ? groupContext.groupValues.includes(value)
      : isSelectedProp;
    const isDisabled = inGroup
      ? groupContext.isDisabled || isDisabledProp
      : isDisabledProp;
    const color = inGroup && groupContext.color ? groupContext.color : colorProp;

    // Runtime validation with fallback
    const safeSize = VALID_SIZES.includes(size) ? size : "md";
    const safeColor = VALID_COLORS.includes(color) ? color : "primary";
    const safeRadius = VALID_RADII.includes(radius) ? radius : "md";

    const defaultTestId = `generated-ui-checkbox-${safeColor}-${safeSize}-${safeRadius}`;


    if (process.env.NODE_ENV !== "production") {
      if (size !== safeSize) {
        console.warn(`Invalid Checkbox size: "${size}". Using default "md".`);
      }
      if (color !== safeColor) {
        console.warn(
          `Invalid Checkbox color: "${color}". Using default "primary".`
        );
      }
      if (radius !== safeRadius) {
        console.warn(
          `Invalid Checkbox radius: "${radius}". Using default "md".`
        );
      }
    }

    const handleChange = () => {
      if (isDisabled) return;

      if (inGroup) {
        groupContext.toggleValue(value);
      } else {
        onValueChangeProp?.(!isSelected);
      }
    };

    const rootClasses = [
      CHECKBOX_CSS_CLASSES.ROOT,
      isSelected && CHECKBOX_CSS_CLASSES.CHECKED,
      isDisabled && CHECKBOX_CSS_CLASSES.DISABLED,
      lineThrough && CHECKBOX_CSS_CLASSES.LINE_THROUGH,
      CHECKBOX_CSS_CLASSES[
        `SIZE_${safeSize.toUpperCase()}` as keyof typeof CHECKBOX_CSS_CLASSES
      ],
      CHECKBOX_CSS_CLASSES[
        `COLOR_${safeColor.toUpperCase()}` as keyof typeof CHECKBOX_CSS_CLASSES
      ],
      CHECKBOX_CSS_CLASSES[
        `RADIUS_${safeRadius.toUpperCase()}` as keyof typeof CHECKBOX_CSS_CLASSES
      ],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <label className={rootClasses} data-testid={testId || defaultTestId}>
        <input
          ref={ref}
          type="checkbox"
          className={CHECKBOX_CSS_CLASSES.INPUT}
          checked={isSelected}
          disabled={isDisabled}
          onChange={handleChange}
          aria-label={ariaLabel}
          aria-disabled={isDisabled}
          tabIndex={isDisabled ? -1 : undefined}
          {...restProps}
        />
        <span className={CHECKBOX_CSS_CLASSES.BOX}>
          <span className={CHECKBOX_CSS_CLASSES.ICON}></span>
        </span>
        {children && (
          <span className={CHECKBOX_CSS_CLASSES.LABEL}>{children}</span>
        )}
      </label>
    );
  }
);

Checkbox.displayName = "Checkbox";
