"use client";

import React from "react";
import "./CheckboxGroupIcon.css";

export interface CheckboxGroupIconProps extends React.SVGAttributes<SVGSVGElement> {
  filled?: boolean;
  size?: number | string;
  color?: string;
  className?: string;
  testId?: string;
  "aria-label"?: string;
}

export function CheckboxGroupIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  testId = "checkbox-group-icon",
  "aria-label": ariaLabel,
  ...props
}: CheckboxGroupIconProps) {
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const strokeColor = color || "currentColor";
  const strokeWidth = filled ? "2" : "1.5";
  const classNames = ["ui-checkbox-group-icon", className].filter(Boolean).join(" ");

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
      <path d="M4 7h10" />
      <path d="M4 12h10" />
      <path d="M4 17h10" />
      <path d="M16 7l1.5 1.5L20 6" />
      <path d="M16 12l1.5 1.5L20 11" />
    </svg>
  );
}
