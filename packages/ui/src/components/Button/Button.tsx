import "./Button.css";
import type { ColorVariant } from "../ThemeProvider/types";

/** Semantic color variants for the Button component */
export type ButtonColor = ColorVariant;

/** Size variants controlling padding and font size */
export type ButtonSize = "sm" | "md" | "lg";

/** Border radius variants */
export type ButtonRadius = "none" | "sm" | "md" | "lg" | "full";

/** Visual appearance variants */
export type ButtonAppearance = "solid" | "transparent";

const VALID_COLORS: ButtonColor[] = ["default", "primary", "secondary", "success", "warning", "danger"];
const VALID_SIZES: ButtonSize[] = ["sm", "md", "lg"];
const VALID_RADII: ButtonRadius[] = ["none", "sm", "md", "lg", "full"];
const VALID_APPEARANCES: ButtonAppearance[] = ["solid", "transparent"];

/**
 * Props for the Button component.
 * Extends native button attributes (excluding `disabled` — use `isDisabled` instead).
 */
export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> {
  /**
   * Semantic color variant. Supports 6 color variants:
   * - `default`: Neutral/fallback color
   * - `primary`: Primary brand color
   * - `secondary`: Secondary/accent color
   * - `success`: Success/confirmation indicator (green)
   * - `warning`: Warning/caution indicator (amber)
   * - `danger`: Danger/error indicator (red)
   *
   * Defaults to `"primary"`.
   */
  color?: ButtonColor;
  /** Size controlling padding and font size. Defaults to `"md"`. */
  size?: ButtonSize;
  /** Border radius variant. Defaults to `"md"`. */
  radius?: ButtonRadius;
  /** Visual appearance variant. Defaults to `"solid"`. */
  appearance?: ButtonAppearance;
  /** Whether the button is disabled. Sets `disabled` and `aria-disabled` on the element. */
  isDisabled?: boolean;
  /**
   * When true, renders only the icon (children) without text.
   * Maintains minimum 44x44px touch target for accessibility (WCAG 2.1 AA).
   * @default false
   */
  isIconOnly?: boolean;
  /** Custom data-testid for E2E testing. Overrides the default `ui-button-{color}`. */
  testId?: string;
}

/**
 * A stateless, controlled Button component.
 *
 * Renders a semantic `<button>` element with configurable color, size, radius,
 * and disabled state. All behavior is delegated to the parent via props.
 *
 * @example
 * ```tsx
 * <Button color="primary" size="md" radius="md" onClick={handleClick}>
 *   Click me
 * </Button>
 * ```
 */
export function Button({
  color = "primary",
  size = "md",
  radius = "md",
  appearance = "solid",
  isDisabled = false,
  isIconOnly = false,
  testId,
  className = "",
  children,
  ...rest
}: ButtonProps) {
  const resolvedColor = VALID_COLORS.includes(color) ? color : "primary";
  const resolvedSize = VALID_SIZES.includes(size) ? size : "md";
  const resolvedRadius = VALID_RADII.includes(radius) ? radius : "md";
  const resolvedAppearance = VALID_APPEARANCES.includes(appearance) ? appearance : "solid";

  const defaultTestId = `ui-button-${resolvedColor}`;

  // Warn in development if isIconOnly is true but children is empty
  if (process.env.NODE_ENV !== "production" && isIconOnly && !children) {
    console.warn(
      "Button with isIconOnly prop has no children. Consider providing an icon element or removing isIconOnly."
    );
  }

  const classNames = [
    "ui-button",
    `ui-button--${resolvedColor}`,
    `ui-button--appearance-${resolvedAppearance}`,
    `ui-button--${resolvedSize}`,
    `ui-button--radius-${resolvedRadius}`,
    isDisabled && "ui-button--disabled",
    isIconOnly && "ui-button--icon-only",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // Render placeholder when isIconOnly is true but no children provided
  const buttonContent = isIconOnly && !children ? (
    <div
      aria-hidden="true"
      className="ui-button__icon-placeholder"
    />
  ) : (
    children
  );

  return (
    <button
      {...rest}
      className={classNames}
      disabled={isDisabled}
      aria-disabled={isDisabled || undefined}
      data-testid={testId || defaultTestId}
    >
      {buttonContent}
    </button>
  );
}
