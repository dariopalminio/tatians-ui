import type { ProgressBarTrackProps } from "./types";

/** Background rail of the ProgressBar. Should contain `ProgressBar.Fill`. */
export function ProgressBarTrack({ className, children }: ProgressBarTrackProps) {
  const classes = ["ui-progress-bar__track", className].filter(Boolean).join(" ");

  return <div className={classes}>{children}</div>;
}

ProgressBarTrack.displayName = "ProgressBarTrack";
