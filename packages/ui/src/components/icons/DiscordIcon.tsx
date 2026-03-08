"use client";

import React from "react";
import { BaseIconProps, iconProps } from "./DemoIconBase";

export interface DiscordIconProps extends BaseIconProps {}
export function DiscordIcon({ size = 24, color, className = "", testId = "discord-icon", "aria-label": ariaLabel, ...props }: DiscordIconProps) {
  return (
    <svg viewBox="0 0 24 24" {...iconProps(size, color, className, testId, ariaLabel, props)}>
      <path d="M7 8a13 13 0 0 1 10 0" />
      <path d="M7 16a13 13 0 0 0 10 0" />
      <path d="M6.5 18c-1-1.5-1.8-3.6-2-6 0-2.7.9-5.2 2.6-7.3a16.2 16.2 0 0 1 4.3-1.2l.5 1.1M17.1 4.6l.5-1.1a16.2 16.2 0 0 1 4.3 1.2c1.7 2.1 2.6 4.6 2.6 7.3-.2 2.4-1 4.5-2 6" />
      <circle cx="9.5" cy="12" r="1" />
      <circle cx="14.5" cy="12" r="1" />
    </svg>
  );
}
