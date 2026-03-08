"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface MenuIconProps extends BaseIconProps {}
export function MenuIcon({ size = 24, color, className = "", testId = "menu-icon", "aria-label": ariaLabel, ...props }: MenuIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <line x1="4" x2="20" y1="12" y2="12" />
      <line x1="4" x2="20" y1="6" y2="6" />
      <line x1="4" x2="20" y1="18" y2="18" />
    </svg>
  );
}
