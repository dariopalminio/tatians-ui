"use client";

import type { LabelProps } from "./types";
import { LABEL_CSS_CLASSES } from "./types";
import "./Label.css";

/**
 * Label component for form inputs with support for multiple placements
 * including floating Material Design animation.
 * 
 * @example
 * ```tsx
 * <Label htmlFor="email" isRequired>Email Address</Label>
 * <Input id="email" type="email" />
 * ```
 */
export function Label({
  children,
  htmlFor,
  id,
  placement = "outside-top",
  isFloating = false,
  isRequired = false,
  className = "",
}: LabelProps) {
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
