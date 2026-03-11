/** Semantic color variants for the Link component */
export type LinkColor =
  | "foreground"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "danger";

/** Typography size variants */
export type LinkSize = "sm" | "md" | "lg";

/**
 * Controls when the underline decoration is displayed.
 * - `none`   — never shown.
 * - `hover`  — shown on pointer hover.
 * - `always` — always visible.
 * - `active` — shown on :active state.
 * - `focus`  — shown on :focus-visible.
 */
export type UnderlineMode = "none" | "hover" | "always" | "active" | "focus";

/**
 * Props for the Link component.
 *
 * Extends native anchor HTML attributes. Custom props take precedence over
 * native equivalents (e.g. `isExternal` overrides manually passed `target`/`rel`).
 */
export interface LinkProps
  extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "color"> {
  /**
   * Polymorphic host element or component (e.g. a React Router `Link`).
   * Defaults to `"a"`.
   */
  as?: React.ElementType;
  /**
   * Opens the link in a new tab and applies `rel="noopener noreferrer"` for
   * security. Has no effect when `isDisabled` is `true` or `href` is absent.
   */
  isExternal?: boolean;
  /**
   * Renders the link as a block element with a subtle hover translate effect.
   */
  isBlock?: boolean;
  /**
   * Disables navigation and interaction. Takes highest precedence over all
   * interactive states.
   */
  isDisabled?: boolean;
  /**
   * Appends a small external-link arrow icon after `children`.
   * Typically used together with `isExternal`.
   */
  showAnchorIcon?: boolean;
  /**
   * Semantic color variant. Defaults to `"primary"`.
   */
  color?: LinkColor;
  /**
   * Typography size variant. Defaults to `"md"`.
   */
  size?: LinkSize;
  /**
   * Underline display behavior. Defaults to `"hover"`.
   */
  underline?: UnderlineMode;
  /**
   * Custom `data-testid` for E2E testing. Defaults to `"ui-link"`.
   */
  testId?: string;
}
