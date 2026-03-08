"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface XIconProps extends BaseIconProps {}
export function XIcon({ size = 24, color, className = "", testId = "x-icon", "aria-label": ariaLabel, ...props }: XIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </svg>
  );
}
