"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface SparklesIconProps extends BaseIconProps {}
export function SparklesIcon({ size = 24, color, className = "", testId = "sparkles-icon", "aria-label": ariaLabel, ...props }: SparklesIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
