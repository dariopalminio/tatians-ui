"use client";

import React from "react";
import "./CloseIcon.css";

export interface CloseIconProps extends React.SVGAttributes<SVGSVGElement> {
  filled?: boolean;
  size?: number | string;
  color?: string;
  className?: string;
  testId?: string;
  "aria-label"?: string;
}

export function CloseIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  testId = "close-icon",
  "aria-label": ariaLabel,
  ...props
}: CloseIconProps) {
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const strokeColor = color || "currentColor";
  const strokeWidth = filled ? "2" : "1.5";
  const classNames = ["ui-close-icon", className].filter(Boolean).join(" ");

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
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
