"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface LayersIconProps extends BaseIconProps {}
export function LayersIcon({ size = 24, color, className = "", testId = "layers-icon", "aria-label": ariaLabel, ...props }: LayersIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m2.6 11.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9" />
      <path d="m2.6 16.08 8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9" />
    </svg>
  );
}
