"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface GlobeIconProps extends BaseIconProps {}
export function GlobeIcon({ size = 24, color, className = "", testId = "globe-icon", "aria-label": ariaLabel, ...props }: GlobeIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
      <path d="M2 12h20" />
    </svg>
  );
}
