"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface ZapIconProps extends BaseIconProps {}
export function ZapIcon({ size = 24, color, className = "", testId = "zap-icon", "aria-label": ariaLabel, ...props }: ZapIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="M4 14h6l-1 9 10-12h-6l1-9-10 12z" />
    </svg>
  );
}
