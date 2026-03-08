"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface CheckCircle2IconProps extends BaseIconProps {}
export function CheckCircle2Icon({ size = 24, color, className = "", testId = "check-circle2-icon", "aria-label": ariaLabel, ...props }: CheckCircle2IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
