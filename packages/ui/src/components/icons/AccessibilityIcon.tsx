"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface AccessibilityIconProps extends BaseIconProps {}
export function AccessibilityIcon({ size = 24, color, className = "", testId = "accessibility-icon", "aria-label": ariaLabel, ...props }: AccessibilityIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <circle cx="16" cy="4" r="1" />
      <path d="m18 19 1-7-6 1" />
      <path d="m5 8 3-3 5.5 3-2.36 3.5" />
      <path d="M4.24 14.5a5 5 0 0 0 6.88 6" />
      <path d="M13.76 17.5a5 5 0 0 0-6.88-6" />
    </svg>
  );
}
