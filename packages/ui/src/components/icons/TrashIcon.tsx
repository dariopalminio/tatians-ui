"use client";

import React from "react";
import "./TrashIcon.css";

/**
 * Props for the TrashIcon component.
 */
export interface TrashIconProps extends React.SVGAttributes<SVGSVGElement> {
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
   * @default "trash-icon"
   */
  "data-testid"?: string;

  /**
   * Accessible label for the icon.
   * When provided, role="img" is automatically added.
   */
  "aria-label"?: string;
}

/**
 * A trash/delete icon component with filled and outline variants.
 * 
 * Features:
 * - Two visual variants: filled (2px stroke) and outline (1.5px stroke)
 * - Customizable size (default 24px)
 * - Color inheritance via currentColor
 * - Accessibility support with aria-label
 * - Integration with theme system
 * 
 * @example
 * ```tsx
 * // Outline variant (default)
 * <TrashIcon />
 * 
 * // Filled variant
 * <TrashIcon filled />
 * 
 * // Custom size and color
 * <TrashIcon size={32} color="#ef4444" />
 * 
 * // Inside Button
 * <Button isIconOnly color="danger" aria-label="Delete item">
 *   <TrashIcon />
 * </Button>
 * ```
 */
export function TrashIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  "data-testid": testId = "trash-icon",
  "aria-label": ariaLabel,
  ...props
}: TrashIconProps) {
  // Normalize size to string (number -> "px", string -> passthrough)
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  
  // Use currentColor if no explicit color provided (for theme inheritance)
  const strokeColor = color || "currentColor";
  
  // Filled variant uses thicker stroke (2px), outline uses thinner (1.5px)
  const strokeWidth = filled ? "2" : "1.5";
  
  const classNames = ["ui-trash-icon", className].filter(Boolean).join(" ");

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
      <polyline points="3 6 5 6 21 6" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    </svg>
  );
}
