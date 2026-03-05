"use client";

import React from "react";
import "./ButtonGroupIcon.css";

export interface ButtonGroupIconProps extends React.SVGAttributes<SVGSVGElement> {
  filled?: boolean;
  size?: number | string;
  color?: string;
  className?: string;
  testId?: string;
  "aria-label"?: string;
}

export function ButtonGroupIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  testId = "button-group-icon",
  "aria-label": ariaLabel,
  ...props
}: ButtonGroupIconProps) {
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const strokeColor = color || "currentColor";
  const strokeWidth = filled ? "2" : "1.5";
  const classNames = ["ui-button-group-icon", className].filter(Boolean).join(" ");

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
      <rect x="3" y="7" width="8" height="10" rx="2" />
      <rect x="13" y="7" width="8" height="10" rx="2" />
    </svg>
  );
}
