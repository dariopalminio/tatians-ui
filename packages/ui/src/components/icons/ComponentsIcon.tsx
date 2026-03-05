"use client";

import React from "react";
import "./ComponentsIcon.css";

export interface ComponentsIconProps extends React.SVGAttributes<SVGSVGElement> {
  filled?: boolean;
  size?: number | string;
  color?: string;
  className?: string;
  testId?: string;
  "aria-label"?: string;
}

export function ComponentsIcon({
  filled = false,
  size = 24,
  color,
  className = "",
  testId = "components-icon",
  "aria-label": ariaLabel,
  ...props
}: ComponentsIconProps) {
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const strokeColor = color || "currentColor";
  const strokeWidth = filled ? "2" : "1.5";
  const classNames = ["ui-components-icon", className].filter(Boolean).join(" ");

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
      <rect x="3" y="3" width="8" height="8" rx="1" />
      <rect x="13" y="3" width="8" height="8" rx="1" />
      <rect x="3" y="13" width="8" height="8" rx="1" />
      <rect x="13" y="13" width="8" height="8" rx="1" />
    </svg>
  );
}
