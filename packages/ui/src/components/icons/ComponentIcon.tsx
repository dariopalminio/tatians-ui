"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface ComponentIconProps extends BaseIconProps {}
export function ComponentIcon({ size = 24, color, className = "", testId = "component-icon", "aria-label": ariaLabel, ...props }: ComponentIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="M5.5 8.5 9 12l-3.5 3.5L2 12l3.5-3.5Z" />
      <path d="m12 2 3.5 3.5L12 9 8.5 5.5 12 2Z" />
      <path d="M18.5 8.5 22 12l-3.5 3.5L15 12l3.5-3.5Z" />
      <path d="m12 15 3.5 3.5L12 22l-3.5-3.5L12 15Z" />
    </svg>
  );
}
