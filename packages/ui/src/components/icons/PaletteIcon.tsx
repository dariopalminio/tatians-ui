"use client";

import React from "react";
import "./PaletteIcon.css";

/**
 * Props for the PaletteIcon component.
 */
export interface PaletteIconProps extends React.SVGAttributes<SVGSVGElement> {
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
   * @default "theme-icon"
   */
  testId?: string;

  /**
   * Accessible label for the icon.
   * When provided, role="img" is automatically added.
   */
  "aria-label"?: string;
}

/**
 * Theme icon rendered as a palette-style SVG.
 */
export function PaletteIcon({
  filled: _filled = false,
  size = 24,
  color,
  className = "",
  testId = "palette-icon",
  "aria-label": ariaLabel,
  ...props
}: PaletteIconProps) {
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const strokeColor = color || "currentColor";
  const strokeWidth = "2";
  const classNames = ["ui-palette-icon", className].filter(Boolean).join(" ");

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
      <circle cx="13.5" cy="6.5" r=".5" fill={strokeColor} />
      <circle cx="17.5" cy="10.5" r=".5" fill={strokeColor} />
      <circle cx="8.5" cy="7.5" r=".5" fill={strokeColor} />
      <circle cx="6.5" cy="12.5" r=".5" fill={strokeColor} />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.688-1.688h1.906c3.106 0 5.625-2.519 5.625-5.625 0-4.826-4.474-8.75-10-8.75Z" />
    </svg>
  );
}
