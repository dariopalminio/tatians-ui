"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface Code2IconProps extends BaseIconProps {}
export function Code2Icon({ size = 24, color, className = "", testId = "code2-icon", "aria-label": ariaLabel, ...props }: Code2IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="m18 16 4-4-4-4" />
      <path d="m6 8-4 4 4 4" />
      <path d="m14.5 4-5 16" />
    </svg>
  );
}
