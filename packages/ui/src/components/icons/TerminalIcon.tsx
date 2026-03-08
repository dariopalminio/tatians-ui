"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface TerminalIconProps extends BaseIconProps {}
export function TerminalIcon({ size = 24, color, className = "", testId = "terminal-icon", "aria-label": ariaLabel, ...props }: TerminalIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  );
}
