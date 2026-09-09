"use client";

import "./Spinner.css";

/** Valid values for the `size` prop. */
export type SpinnerSize = "sm" | "md" | "lg";

/** Valid values for the `color` prop. */
export type SpinnerColor =
  | "default"
  | "primary"
  | "secondary"
  | "warning"
  | "danger"
  | "success";

const VALID_SIZES: SpinnerSize[] = ["sm", "md", "lg"];
const VALID_COLORS: SpinnerColor[] = [
  "default",
  "primary",
  "secondary",
  "warning",
  "danger",
  "success",
];

/**
 * Props for the Spinner component.
 */
export interface SpinnerProps {
  /**
   * Size variant.
   * Default: `"md"`.
   */
  size?: SpinnerSize;
  /**
   * Color variant. `"default"` inherits the surrounding text color via
   * `currentColor`; the other values map to the semantic `--ui-action-*`
   * tokens.
   * Default: `"default"`.
   */
  color?: SpinnerColor;
  /**
   * Accessible label announced to screen readers via `aria-label`.
   * Default: `"Cargando"`.
   */
  ariaLabel?: string;
  /**
   * Additional CSS classes applied to the root element.
   */
  className?: string;
  /**
   * Custom `data-testid` for E2E testing. Default: `"ui-spinner"`.
   */
  testId?: string;
}

/**
 * A stateless, purely visual loading indicator with size and color
 * variants. Animation is implemented with plain CSS (`@keyframes`) — no
 * JavaScript runtime is involved — and is disabled under
 * `prefers-reduced-motion: reduce`.
 *
 * The consumer controls when the spinner is shown; this component does not
 * manage any loading state of its own and does not accept `children`.
 *
 * @example
 * ```tsx
 * <Spinner />
 * <Spinner size="lg" color="primary" ariaLabel="Loading data" />
 * ```
 *
 * @see spec.md
 */
export function Spinner({
  size = "md",
  color = "default",
  ariaLabel = "Cargando",
  className,
  testId = "ui-spinner",
}: SpinnerProps) {
  const safeSize = VALID_SIZES.includes(size) ? size : "md";
  const safeColor = VALID_COLORS.includes(color) ? color : "default";

  if (process.env.NODE_ENV !== "production") {
    if (size !== safeSize) {
      console.warn(`Invalid Spinner size: "${size}". Using "md".`);
    }
    if (color !== safeColor) {
      console.warn(`Invalid Spinner color: "${color}". Using "default".`);
    }
  }

  const rootClass = [
    "ui-spinner",
    `ui-spinner--${safeSize}`,
    `ui-spinner--${safeColor}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span role="status" aria-label={ariaLabel} className={rootClass} data-testid={testId}>
      <svg
        className="ui-spinner__svg"
        viewBox="0 0 50 50"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle className="ui-spinner__track" cx="25" cy="25" r="20" strokeWidth="5" />
        <circle
          className="ui-spinner__indicator"
          cx="25"
          cy="25"
          r="20"
          strokeWidth="5"
          strokeDasharray="40 85.66"
        />
      </svg>
    </span>
  );
}

Spinner.displayName = "Spinner";
