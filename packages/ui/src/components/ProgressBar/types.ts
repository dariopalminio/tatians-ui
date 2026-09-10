/** Valid values for the ProgressBar `size` prop. */
export type ProgressBarSize = "sm" | "md" | "lg";

/** Valid values for the ProgressBar `color` prop. */
export type ProgressBarColor =
  | "default"
  | "primary"
  | "secondary"
  | "warning"
  | "danger"
  | "success";

/**
 * Internal context shared by the ProgressBar compound sub-components.
 * Not part of the public API.
 */
export interface ProgressBarContextValue {
  /** Progress value already clamped to the 0–100 range. */
  value: number;
  /** Resolved size variant of the root. */
  size: ProgressBarSize;
  /** Resolved color variant of the root. */
  color: ProgressBarColor;
}

/** Props for the root `ProgressBar` compound component. */
export interface ProgressBarProps {
  /**
   * Progress value in the 0–100 range. Values outside the range are clamped.
   * Required.
   */
  value: number;
  /**
   * Size variant of the track.
   * @default "md"
   */
  size?: ProgressBarSize;
  /**
   * Color variant of the fill.
   * @default "primary"
   */
  color?: ProgressBarColor;
  /** Accessible name when no visible label is rendered. */
  "aria-label"?: string;
  /** Id of the external element that labels this progress bar. */
  "aria-labelledby"?: string;
  /** Additional CSS classes applied to the root element. */
  className?: string;
  /**
   * Custom `data-testid` for E2E testing.
   * @default "ui-progress-bar"
   */
  testId?: string;
  /**
   * Composed anatomy: `ProgressBar.Track` (containing `ProgressBar.Fill`) and
   * optionally `ProgressBar.Output`. When no sub-components are provided the
   * root renders empty — the consumer owns the assembly.
   */
  children?: React.ReactNode;
}

/** Props for `ProgressBar.Track` — the background rail. */
export interface ProgressBarTrackProps {
  /** Additional CSS classes applied to the track element. */
  className?: string;
  /** Should contain `ProgressBar.Fill`. */
  children?: React.ReactNode;
}

/** Props for `ProgressBar.Fill` — the filled portion of the track. */
export interface ProgressBarFillProps {
  /** Additional CSS classes applied to the fill element. */
  className?: string;
}

/** Props for `ProgressBar.Output` — the textual percentage. */
export interface ProgressBarOutputProps {
  /** Additional CSS classes applied to the output element. */
  className?: string;
}
