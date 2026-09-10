import type { ProgressBarFillProps } from "./types";

/**
 * Filled portion of the track. Stateless: its width comes from the
 * `--ui-progress-bar-value` custom property declared on the root, so the value
 * never has to travel down as a prop.
 */
export function ProgressBarFill({ className }: ProgressBarFillProps) {
  const classes = ["ui-progress-bar__fill", className].filter(Boolean).join(" ");

  return <div className={classes} />;
}

ProgressBarFill.displayName = "ProgressBarFill";
