import { useProgressBarContext } from "./ProgressBarContext";
import type { ProgressBarOutputProps } from "./types";

/**
 * Textual representation of the progress value, rendered as `"{value}%"` with
 * the value rounded to the nearest integer.
 */
export function ProgressBarOutput({ className }: ProgressBarOutputProps) {
  const { value } = useProgressBarContext();
  const classes = ["ui-progress-bar__output", className].filter(Boolean).join(" ");

  return <output className={classes}>{`${Math.round(value)}%`}</output>;
}

ProgressBarOutput.displayName = "ProgressBarOutput";
