"use client";

import type { InputHelperTextProps } from "./types";
import { HELPER_TEXT_CSS_CLASSES } from "./types";
import "./InputHelperText.css";

/**
 * InputHelperText component for displaying helper text or error messages below form inputs.
 *
 * @example
 * ```tsx
 * <Input id="password" isInvalid aria-describedby="password-error" />
 * <InputHelperText id="password-error" isError>
 *   Password must be at least 8 characters
 * </InputHelperText>
 * ```
 */
export function InputHelperText({
  children,
  isError = false,
  id,
  className = "",
}: InputHelperTextProps) {
  const classes = [
    HELPER_TEXT_CSS_CLASSES.ROOT,
    isError && HELPER_TEXT_CSS_CLASSES.ERROR,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      id={id}
      className={classes}
      role={isError ? "alert" : undefined}
      aria-live={isError ? "polite" : undefined}
    >
      {children}
    </div>
  );
}
