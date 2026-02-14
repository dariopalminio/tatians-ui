"use client";

import type { HelperTextProps } from "./types";
import { HELPER_TEXT_CSS_CLASSES } from "./types";
import "./HelperText.css";

/**
 * HelperText component for displaying helper text or error messages
 * below form inputs with proper ARIA support.
 * 
 * @example
 * ```tsx
 * <Input id="password" isInvalid aria-describedby="password-error" />
 * <HelperText id="password-error" isError>
 *   Password must be at least 8 characters
 * </HelperText>
 * ```
 */
export function HelperText({
  children,
  isError = false,
  id,
  className = "",
}: HelperTextProps) {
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
