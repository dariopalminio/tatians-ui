"use client";

import React, { useId } from "react";

/**
 * Props for the TatiansIcon component.
 */
export interface TatiansIconProps extends React.SVGAttributes<SVGSVGElement> {
  /**
   * Size of the icon in pixels or as a CSS length string.
   * Number values are automatically converted to "px".
   * @default 48
   */
  size?: number | string;

  /**
   * Additional CSS classes to apply to the SVG element.
   */
  className?: string;

  /**
   * Custom data-testid for E2E testing.
   * @default "tatians-ico"
   */
  testId?: string;

  /**
   * Accessible label for the icon.
   * When provided, role="img" is automatically added.
   * @default "Tatians UI logo"
   */
  "aria-label"?: string;
}

/**
 * Tatians UI brand icon (hexagonal logo with gradient).
 * Uses embedded gradients — does not inherit `currentColor`.
 */
export function TatiansIcon({
  size = 48,
  className = "",
  testId = "tatians-ico",
  "aria-label": ariaLabel = "Tatians UI logo",
  ...props
}: TatiansIconProps) {
  const id = useId().replace(/:/g, "");
  const gradMainId = `grad-main-${id}`;
  const gradCenterId = `grad-center-${id}`;
  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const classNames = ["ui-tatians-ico", className].filter(Boolean).join(" ");

  return (
    <svg
      className={classNames}
      width={sizeValue}
      height={sizeValue}
      viewBox="0 0 256 256"
      xmlns="http://www.w3.org/2000/svg"
      data-testid={testId}
      role="img"
      aria-label={ariaLabel}
      {...props}
    >
      <defs>
        <linearGradient id={gradMainId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#2F80ED" />
          <stop offset="50%"  stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#7C3AED" />
        </linearGradient>
        <radialGradient id={gradCenterId} cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </radialGradient>
      </defs>

      {/* Hexágono base */}
      <polygon
        points="128,20 210,70 210,170 128,220 46,170 46,70"
        fill={`url(#${gradMainId})`}
        stroke="white"
        strokeWidth="6"
        strokeLinejoin="round"
      />

      {/* Forma interior — estructura tipo sistema modular */}
      <path
        d="M128 50 L180 80 L180 150 L128 180 L76 150 L76 80 Z"
        fill="none"
        stroke="white"
        strokeWidth="4"
        opacity="0.9"
      />

      {/* Círculo central — componente UI */}
      <circle cx="128" cy="115" r="38" fill={`url(#${gradCenterId})`} />

      {/* Líneas tipo UI */}
      <rect x="105" y="100" width="46" height="6" rx="3" fill="white" opacity="0.9" />
      <rect x="110" y="115" width="36" height="6" rx="3" fill="white" opacity="0.8" />
      <rect x="115" y="130" width="26" height="6" rx="3" fill="white" opacity="0.7" />

      {/* Brillos */}
      <circle cx="180" cy="60" r="3"  fill="white" />
      <circle cx="195" cy="75" r="2"  fill="white" opacity="0.8" />
      <circle cx="170" cy="75" r="2"  fill="white" opacity="0.6" />
    </svg>
  );
}
