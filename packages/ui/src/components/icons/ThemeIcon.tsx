"use client";

import React from "react";
import "./ThemeIcon.css";

/**
 * Props for the ThemeIcon component.
 */
export interface ThemeIconProps extends React.SVGAttributes<SVGSVGElement> {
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
 * A camera-style theme icon with filled and outline variants.
 */
export function ThemeIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  testId = "theme-icon",
  "aria-label": ariaLabel,
  ...props
}: ThemeIconProps) {
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const strokeColor = color || "currentColor";
  const strokeWidth = filled ? "2" : "1.5";
  const classNames = ["ui-theme-icon", className].filter(Boolean).join(" ");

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
      {filled ? (
        <>
          <path d="M7.5 6.5h3l1-1.5h3l1 1.5h2.5A2.5 2.5 0 0 1 20.5 9v8A2.5 2.5 0 0 1 18 19.5H6A2.5 2.5 0 0 1 3.5 17V9A2.5 2.5 0 0 1 6 6.5h1.5z" fill={strokeColor} fillOpacity="0.18" />
          <rect x="3.5" y="6.5" width="17" height="13" rx="2.5" />
          <path d="M8 6.5l1.1-2h5.8l1.1 2" />
          <circle cx="12" cy="13" r="3.2" />
          <circle cx="12" cy="13" r="1.2" fill={strokeColor} />
          <circle cx="17" cy="10" r="0.9" fill={strokeColor} />
        </>
      ) : (
        <>
          <rect x="3.5" y="6.5" width="17" height="13" rx="2.5" />
          <path d="M8 6.5l1.1-2h5.8l1.1 2" />
          <circle cx="12" cy="13" r="3.6" />
          <circle cx="12" cy="13" r="1.6" />
          <circle cx="17" cy="10" r="0.8" />
        </>
      )}
    </svg>
  );
}
