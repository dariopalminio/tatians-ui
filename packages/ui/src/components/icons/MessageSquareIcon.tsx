"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface MessageSquareIconProps extends BaseIconProps {}
export function MessageSquareIcon({ size = 24, color, className = "", testId = "message-square-icon", "aria-label": ariaLabel, ...props }: MessageSquareIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}
