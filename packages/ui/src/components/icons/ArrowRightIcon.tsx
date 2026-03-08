"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface ArrowRightIconProps extends BaseIconProps {}
export function ArrowRightIcon({ size = 24, color, className = "", testId = "arrow-right-icon", "aria-label": ariaLabel, ...props }: ArrowRightIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
