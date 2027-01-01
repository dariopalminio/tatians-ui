import type { ReactNode } from "react";

/** Semantic colors of the indicator. */
export type BadgeColor = "default" | "primary" | "secondary" | "success" | "warning" | "danger";

/** Looks of the indicator: solid fill, soft fill, or softer fill with a border. */
export type BadgeVariant = "solid" | "flat" | "faded";

/** Corner of the child where the indicator sits. */
export type BadgePlacement = "top-right" | "top-left" | "bottom-right" | "bottom-left";

/** Shape of the indicator, not of the child. */
export type BadgeShape = "circle" | "rectangle";

export const VALID_COLORS: BadgeColor[] = [
  "default",
  "primary",
  "secondary",
  "success",
  "warning",
  "danger",
];

export const VALID_VARIANTS: BadgeVariant[] = ["solid", "flat", "faded"];

export const VALID_PLACEMENTS: BadgePlacement[] = [
  "top-right",
  "top-left",
  "bottom-right",
  "bottom-left",
];

export const VALID_SHAPES: BadgeShape[] = ["circle", "rectangle"];

/** Props for the Badge component. */
export interface BadgeProps {
  /**
   * Element that gets the indicator on one of its corners, such as an icon, an
   * avatar or a button. Without it, the indicator is shown on its own, in the
   * normal flow of the content.
   */
  children?: ReactNode;

  /**
   * Count or short text of the indicator. `0` is shown. Without `content` (or
   * with an empty string) and without `isDot`, there is no indicator.
   *
   * The indicator sticks out of the child and grows outwards with its text, so
   * leave some room around the child when the text is long.
   */
  content?: number | string;

  /**
   * Shows a round dot without text, even if there is `content`. Describe it with
   * `ariaLabel` when it conveys a status; otherwise it is decorative.
   * @default false
   */
  isDot?: boolean;

  /**
   * Highest count shown: above it, the indicator shows `{maxCount}+`. It applies
   * to numbers and to texts made only of digits, such as `"120"`.
   * @default 99
   */
  maxCount?: number;

  /**
   * Semantic color of the indicator.
   * @default "default"
   */
  color?: BadgeColor;

  /**
   * Look of the indicator within its color.
   * @default "solid"
   */
  variant?: BadgeVariant;

  /**
   * Corner of the child where the indicator sits. No effect without a child.
   * @default "top-right"
   */
  placement?: BadgePlacement;

  /**
   * Shape of the indicator: `circle` has fully rounded ends and `rectangle`,
   * slightly rounded corners. A dot is always round.
   * @default "circle"
   */
  shape?: BadgeShape;

  /**
   * Removes the indicator, also for assistive technology. The child stays
   * mounted and keeps its state.
   * @default false
   */
  isInvisible?: boolean;

  /**
   * Accessible description of the indicator, such as `"5 unread messages"`.
   * Screen readers get it instead of the visible text. Without it, they get the
   * visible text, and a dot is hidden from them.
   *
   * To have it read when a button or a link gets the focus, put the Badge
   * **inside** and name the icon, not the button: an `aria-label` on the button
   * replaces all its content, including this description.
   *
   * ```tsx
   * <button>
   *   <Badge content={5} ariaLabel="5 unread">
   *     <AlertIcon aria-label="Notifications" />
   *   </Badge>
   * </button>
   * // Accessible name of the button: "Notifications 5 unread"
   * ```
   *
   * If the Badge wraps the button instead, include the count in the name of the
   * button.
   */
  ariaLabel?: string;

  /** Extra CSS class for the root element. */
  className?: string;

  /**
   * `data-testid` of the root element; the indicator gets `{testId}-indicator`.
   * Pass your own when there are several Badges on the page.
   * @default "ui-badge"
   */
  testId?: string;
}
