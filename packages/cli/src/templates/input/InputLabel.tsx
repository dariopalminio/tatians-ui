"use client";

import type { InputLabelProps } from "./types";
import { LABEL_CSS_CLASSES } from "./types";
import "./InputLabel.css";

/**
 * InputLabel component for form inputs with support for multiple placements.
 *
 * @example
 * ```tsx
 * <InputLabel htmlFor="email" isRequired>Email Address</InputLabel>
 * <Input id="email" type="email" />
 * ```
 */
export function InputLabel({
  children,
  htmlFor,
  id,
  placement = "outside-top",
  isFloating = false,
  isRequired = false,
  className = "",
}: InputLabelProps) {
  const classes = [
    LABEL_CSS_CLASSES.ROOT,
    LABEL_CSS_CLASSES[`PLACEMENT_${placement.toUpperCase().replace(/-/g, "_")}` as keyof typeof LABEL_CSS_CLASSES],
    isFloating && LABEL_CSS_CLASSES.FLOATING,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label htmlFor={htmlFor} id={id} className={classes}>
      {children}
      {isRequired && (
        <span className={LABEL_CSS_CLASSES.REQUIRED} aria-label="required">
          *
        </span>
      )}
    </label>
  );
}
