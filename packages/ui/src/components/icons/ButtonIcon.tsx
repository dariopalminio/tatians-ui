"use client";

import React from "react";
import "./ButtonIcon.css";

export interface ButtonIconProps extends React.SVGAttributes<SVGSVGElement> {
  filled?: boolean;
  size?: number | string;
  color?: string;
  className?: string;
  testId?: string;
  "aria-label"?: string;
}

export function ButtonIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  testId = "button-icon",
  "aria-label": ariaLabel,
  ...props
}: ButtonIconProps) {
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const strokeColor = color || "currentColor";
  const strokeWidth = filled ? "2" : "1.5";
  const classNames = ["ui-button-icon", className].filter(Boolean).join(" ");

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
      <rect x="4" y="8" width="16" height="8" rx="4" />
      <circle cx="9" cy="12" r="1" />
    </svg>
  );
}
