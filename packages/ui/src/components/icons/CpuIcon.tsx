"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface CpuIconProps extends BaseIconProps {}
export function CpuIcon({ size = 24, color, className = "", testId = "cpu-icon", "aria-label": ariaLabel, ...props }: CpuIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <path d="M15 2v2" />
      <path d="M15 20v2" />
      <path d="M2 15h2" />
      <path d="M2 9h2" />
      <path d="M20 15h2" />
      <path d="M20 9h2" />
      <path d="M9 2v2" />
      <path d="M9 20v2" />
    </svg>
  );
}
