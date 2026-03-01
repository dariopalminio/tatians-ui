"use client";

import React from "react";
import "./AddIcon.css";

/**
 * Props for the AddIcon component.
 */
export interface AddIconProps extends React.SVGAttributes<SVGSVGElement> {
  /**
   * When true, uses thicker stroke (2px) for a bolder appearance.
   * When false, uses thinner stroke (1.5px) for a lighter outline.
   * @default false
   */
  filled?: boolean;

  /**
   * Size of the icon in pixels or as a CSS length string.
   * Number values are automatically converted to "px".
   * @default 24
   */
  size?: number | string;

  /**
   * Color of the icon.
   * Defaults to "currentColor" to inherit from parent.
   * @default undefined
   */
  color?: string;

  /**
   * Additional CSS classes to apply to the SVG element.
   */
  className?: string;

  /**
   * Custom data-testid for E2E testing.
   * @default "add-icon"
   */
  testId?: string;

  /**
   * Accessible label for the icon.
   * When provided, role="img" is automatically added.
   */
  "aria-label"?: string;
}

/**
 * A plus/add icon component with filled and outline variants.
 *
 * @example
 * ```tsx
 * <AddIcon />
 * <AddIcon filled />
 * <AddIcon size={32} color="#3b82f6" />
 * ```
 */
export function AddIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  testId = "add-icon",
  "aria-label": ariaLabel,
  ...props
}: AddIconProps) {
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const strokeColor = color || "currentColor";
  const strokeWidth = filled ? "2" : "1.5";
  const classNames = ["ui-add-icon", className].filter(Boolean).join(" ");

  return (
    <svg
      className={classNames}
      width={sizeValue}
      height={sizeValue}
      viewBox="0 0 24 24"
      fill="none"
      stroke={strokeColor}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      data-testid={testId}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      {...props}
    >
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
