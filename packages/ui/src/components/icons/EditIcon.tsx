"use client";

import React from "react";
import "./EditIcon.css";

/**
 * Props for the EditIcon component.
 */
export interface EditIconProps extends React.SVGAttributes<SVGSVGElement> {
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
   * @default "edit-icon"
   */
  "data-testid"?: string;

  /**
   * Accessible label for the icon.
   * When provided, role="img" is automatically added.
   */
  "aria-label"?: string;
}

/**
 * A pencil/edit icon component with filled and outline variants.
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
 * <EditIcon />
 * 
 * // Filled variant
 * <EditIcon filled />
 * 
 * // Custom size and color
 * <EditIcon size={32} color="#3b82f6" />
 * 
 * // Inside Button
 * <Button isIconOnly aria-label="Edit item">
 *   <EditIcon />
 * </Button>
 * ```
 */
export function EditIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  "data-testid": testId = "edit-icon",
  "aria-label": ariaLabel,
  ...props
}: EditIconProps) {
  // Normalize size to string (number -> "px", string -> passthrough)
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  
  // Use currentColor if no explicit color provided (for theme inheritance)
  const strokeColor = color || "currentColor";
  
  // Filled variant uses thicker stroke (2px), outline uses thinner (1.5px)
  const strokeWidth = filled ? "2" : "1.5";
  
  const classNames = ["ui-edit-icon", className].filter(Boolean).join(" ");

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
      <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
      <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
    </svg>
  );
}
