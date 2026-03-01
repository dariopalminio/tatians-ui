"use client";

import type { DividerProps } from "./types";
import "./Divider.css";

/**
 * Divider component for visually separating sections of content.
 * Supports horizontal and vertical orientation, custom base element,
 * and full WCAG 2.1 AA accessibility compliance.
 *
 * @see spec.md
 */
export function Divider({
  orientation = "horizontal",
  as: Component = "hr",
  className,
  testId = "ui-divider",
  style,
  ...restProps
}: DividerProps) {
  const rootClass = [
    "ui-divider",
    `ui-divider--${orientation}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Component
      role="separator"
      aria-orientation={orientation}
      data-orientation={orientation}
      data-testid={testId}
      className={rootClass}
      style={style}
      {...restProps}
    />
  );
}

Divider.displayName = "Divider";
