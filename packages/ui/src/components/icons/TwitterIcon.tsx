"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface TwitterIconProps extends BaseIconProps {}
export function TwitterIcon({ size = 24, color, className = "", testId = "twitter-icon", "aria-label": ariaLabel, ...props }: TwitterIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="M22 5.8c-.7.3-1.5.5-2.3.6a4 4 0 0 0 1.7-2.2c-.8.5-1.7.8-2.6 1A4 4 0 0 0 12 8.3c0 .3 0 .6.1.9A11.4 11.4 0 0 1 3.3 4.8a4 4 0 0 0-.5 2c0 1.4.7 2.7 1.9 3.4-.6 0-1.2-.2-1.8-.5v.1c0 2 1.4 3.6 3.3 4-.3.1-.7.2-1 .2-.3 0-.5 0-.8-.1.5 1.6 2.1 2.8 4 2.9A8 8 0 0 1 2 18.6 11.4 11.4 0 0 0 8.2 20c7.4 0 11.5-6.2 11.5-11.5v-.5A8 8 0 0 0 22 5.8z" />
    </svg>
  );
}
