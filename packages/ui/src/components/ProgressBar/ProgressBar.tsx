"use client";

import { useMemo } from "react";
import { ProgressBarContext } from "./ProgressBarContext";
import { ProgressBarTrack } from "./ProgressBarTrack";
import { ProgressBarFill } from "./ProgressBarFill";
import { ProgressBarOutput } from "./ProgressBarOutput";
import type { ProgressBarColor, ProgressBarProps, ProgressBarSize } from "./types";
import "./ProgressBar.css";

const VALID_SIZES: ProgressBarSize[] = ["sm", "md", "lg"];
const VALID_COLORS: ProgressBarColor[] = [
  "default",
  "primary",
  "secondary",
  "warning",
  "danger",
  "success",
];

const MIN_VALUE = 0;
const MAX_VALUE = 100;

/**
 * Determinate progress indicator with a composed anatomy.
 *
 * The root owns the ARIA contract (`role="progressbar"`, `aria-valuenow`,
 * `aria-valuemin`, `aria-valuemax`) and publishes the progress as the
 * `--ui-progress-bar-value` custom property, which the fill consumes as its
 * width. The animation is a pure CSS transition — no JavaScript runtime.
 *
 * The consumer assembles the anatomy; a root rendered without
 * `ProgressBar.Track` / `ProgressBar.Fill` shows nothing but still exposes the
 * accessible progress information.
 *
 * @example
 * ```tsx
 * <ProgressBar value={60} aria-label="Descarga en progreso">
 *   <ProgressBar.Track>
 *     <ProgressBar.Fill />
 *   </ProgressBar.Track>
 *   <ProgressBar.Output />
 * </ProgressBar>
 * ```
 */
function ProgressBarRoot({
  value,
  size = "md",
  color = "primary",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  className,
  testId = "ui-progress-bar",
  children,
}: ProgressBarProps) {
  const safeSize = VALID_SIZES.includes(size) ? size : "md";
  const safeColor = VALID_COLORS.includes(color) ? color : "primary";

  if (process.env.NODE_ENV !== "production") {
    if (size !== safeSize) {
      console.warn(`Invalid ProgressBar size: "${size}". Using "md".`);
    }
    if (color !== safeColor) {
      console.warn(`Invalid ProgressBar color: "${color}". Using "primary".`);
    }
  }

  const safeValue = Math.max(MIN_VALUE, Math.min(MAX_VALUE, value));

  const contextValue = useMemo(
    () => ({ value: safeValue, size: safeSize, color: safeColor }),
    [safeValue, safeSize, safeColor]
  );

  const rootClasses = [
    "ui-progress-bar",
    `ui-progress-bar--${safeSize}`,
    `ui-progress-bar--${safeColor}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const rootStyle = {
    "--ui-progress-bar-value": `${safeValue}%`,
  } as React.CSSProperties;

  return (
    <ProgressBarContext.Provider value={contextValue}>
      <div
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={MIN_VALUE}
        aria-valuemax={MAX_VALUE}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        className={rootClasses}
        style={rootStyle}
        data-testid={testId}
      >
        {children}
      </div>
    </ProgressBarContext.Provider>
  );
}

ProgressBarRoot.displayName = "ProgressBar";

/**
 * Compound ProgressBar component with dot notation sub-components.
 * - `ProgressBar.Track`  — background rail
 * - `ProgressBar.Fill`   — filled portion, width driven by CSS
 * - `ProgressBar.Output` — textual percentage
 */
export const ProgressBar = Object.assign(ProgressBarRoot, {
  Track: ProgressBarTrack,
  Fill: ProgressBarFill,
  Output: ProgressBarOutput,
});
