import type { InputHTMLAttributes } from "react";

/**
 * Visual style variants for the Input component.
 * Each variant uses a different combination of background, border, and text tokens.
 */
export type InputVariant = 
  | "outline"   // Visible border, transparent background (default)
  | "filled"    // Subtle background fill, minimal border
  | "flushed"   // Bottom border only (Material Design style)
  | "unstyled"; // No default styles, for custom implementations

/**
 * Size variants affecting height, padding, and font size.
 * Values follow an 8px grid system with touch-target optimized heights.
 */
export type InputSize = 
  | "sm"   // 36px total height - compact interfaces
  | "md"   // 44px total height - default, iOS touch target
  | "lg";  // 52px total height - spacious layouts

/**
 * Border radius variants for corner curvature.
 * Independent of size and variant for maximum flexibility.
 */
export type InputRadius = 
  | "none"  // 0px - sharp corners
  | "sm"    // 4px - subtle rounding
  | "md"    // 8px - standard (default)
  | "lg"    // 12px - pronounced rounding
  | "full"; // 9999px - pill/capsule shape

/**
 * Label positioning relative to the input field.
 * Affects component layout and animation behavior.
 */
export type InputLabelPlacement = 
  | "outside"       // Above input, left-aligned (default, classic form style)
  | "outside-top"   // Above input with larger gap
  | "outside-left"  // Left of input (horizontal form layout)
  | "inside";       // Inside input with floating animation (Material Design)

/**
 * Native HTML input types supported by the component.
 * Restricted to text-based input types only.
 */
export type InputType = 
  | "text"      // Default text input
  | "password"  // Password with visibility toggle
  | "email"     // Email with native validation
  | "search"    // Search input with browser styling
  | "tel"       // Telephone number
  | "url";      // URL with native validation

/**
 * Props for the Input component.
 * Extends native input attributes while restricting certain props to maintain consistency.
 * 
 * @example
 * ```tsx
 * <Input
 *   variant="outline"
 *   size="md"
 *   value={value}
 *   onChange={(e) => setValue(e.target.value)}
 *   isInvalid={!!error}
 * />
 * ```
 */
export interface InputProps 
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>, 
    "size" | "type" // Override these with custom types
  > {
  
  // ========== Visual Configuration ==========
  
  /**
   * Visual style variant.
   * @default "outline"
   */
  variant?: InputVariant;
  
  /**
   * Size affecting height, padding, and font size.
   * - sm: 36px height, compact spacing
   * - md: 44px height, standard spacing (default)
   * - lg: 52px height, spacious spacing
   * @default "md"
   */
  size?: InputSize;
  
  /**
   * Border radius controlling corner curvature.
   * Works independently of size and variant.
   * @default "md"
   */
  radius?: InputRadius;
  
  /**
   * Input type restricting keyboard and validation behavior.
   * When type="password", a visibility toggle button is automatically added.
   * @default "text"
   */
  type?: InputType;
  
  // ========== Icons and Loading ==========
  
  /**
   * Icon element to display on the left side of the input.
   * Input padding adjusts automatically to prevent text overlap.
   * 
   * @example
   * ```tsx
   * <Input leftIcon={<SearchIcon />} placeholder="Search..." />
   * ```
   */
  leftIcon?: React.ReactNode;
  
  /**
   * Icon element to display on the right side of the input.
   * Compatible with password toggle (rightIcon appears to the left of toggle).
   * 
   * @example
   * ```tsx
   * <Input rightIcon={<CheckIcon />} placeholder="Username" />
   * ```
   */
  rightIcon?: React.ReactNode;
  
  /**
   * Shows a loading spinner in the rightIcon slot.
   * Compatible with password toggle (spinner appears to the left of toggle).
   * Does not block user input.
   * @default false
   */
  isLoading?: boolean;
  
  // ========== Validation States ==========
  
  /**
   * Indicates the input value is invalid.
   * Sets aria-invalid="true" and applies error border styling.
   * Should be used in conjunction with HelperText component for error messages.
   * @default false
   */
  isInvalid?: boolean;
  
  // ========== Testing ==========
  
  /**
   * ID for testing (default: `ui-input-${id}`).
   * Used for E2E tests with Playwright.
   * 
   * @example
   * ```tsx
   * <Input testId="email-input" />
   * // In test: page.locator('[data-testid="email-input"]')
   * ```
   */
  testId?: string;
}

/**
 * Props for the Label component.
 * Separate component for maximum flexibility in form layouts.
 * 
 * @example
 * ```tsx
 * <Label htmlFor="email" isRequired>Email Address</Label>
 * <Input id="email" type="email" />
 * ```
 */
export interface LabelProps {
  /**
   * Label text content.
   */
  children: React.ReactNode;
  
  /**
   * ID of the associated input element.
   * Creates proper label-input association for accessibility.
   */
  htmlFor?: string;
  
  /**
   * Unique ID for the label element.
   * Used with aria-labelledby for enhanced accessibility.
   */
  id?: string;
  
  /**
   * Positioning of the label relative to the input.
   * @default "outside-top"
   */
  placement?: InputLabelPlacement;
  
  /**
   * Enables floating label animation (Material Design pattern).
   * Only applies when placement="inside".
   * @default false
   */
  isFloating?: boolean;
  
  /**
   * Shows required field indicator (asterisk) and applies the
   * `ui-label--required` state class.
   * @default false
   */
  isRequired?: boolean;

  /**
   * Indicates the associated control is disabled.
   * Applies the `ui-label--disabled` state class (dimmed text, `not-allowed` cursor).
   * Purely presentational: the `disabled` attribute still belongs on the control itself.
   * @default false
   */
  isDisabled?: boolean;

  /**
   * Indicates the associated control holds an invalid value.
   * Applies the `ui-label--invalid` state class, which paints the text with the
   * `--ui-status-error` semantic token while keeping it fully legible.
   * Should be used together with `<Input isInvalid>` and an error `<HelperText>`.
   * @default false
   */
  isInvalid?: boolean;

  /**
   * Suppresses the asterisk indicator even when `isRequired` is `true`.
   * The `ui-label--required` state class is still applied, so the semantics stay
   * available to CSS and to the consumer.
   *
   * Use it when the surrounding context already communicates the required state
   * (for example a `CheckboxGroup` or `RadioGroup` that renders its own indicator),
   * to avoid showing a duplicated asterisk.
   * @default false
   */
  hideRequiredIndicator?: boolean;

  /**
   * Additional CSS classes to apply.
   */
  className?: string;

  /**
   * ID for testing.
   * Used for E2E tests with Playwright.
   *
   * @default "ui-label"
   * @example
   * ```tsx
   * <Label testId="signup-email-label" htmlFor="email">Email</Label>
   * // In test: page.locator('[data-testid="signup-email-label"]')
   * ```
   */
  testId?: string;
}

/**
 * Props for the HelperText component.
 * Used for error messages and helper text below the input.
 * 
 * @example
 * ```tsx
 * <Input id="password" isInvalid aria-describedby="password-error" />
 * <HelperText id="password-error" isError>
 *   Password must be at least 8 characters
 * </HelperText>
 * ```
 */
export interface HelperTextProps {
  /**
   * Helper text or error message content.
   */
  children: React.ReactNode;
  
  /**
   * Indicates this is an error message.
   * Sets role="alert" and aria-live="polite" for screen readers.
   * @default false
   */
  isError?: boolean;
  
  /**
   * ID for aria-describedby association with input.
   * Required when using with input validation.
   */
  id?: string;
  
  /**
   * Additional CSS classes to apply.
   */
  className?: string;
}

/**
 * BEM class name constants for the Input component.
 * Use these constants instead of hardcoded strings for consistency.
 */
export const INPUT_CSS_CLASSES = {
  // Base
  ROOT: "ui-input",
  FIELD: "ui-input__field",
  
  // Variants
  VARIANT_OUTLINE: "ui-input--outline",
  VARIANT_FILLED: "ui-input--filled",
  VARIANT_FLUSHED: "ui-input--flushed",
  VARIANT_UNSTYLED: "ui-input--unstyled",
  
  // Sizes
  SIZE_SM: "ui-input--sm",
  SIZE_MD: "ui-input--md",
  SIZE_LG: "ui-input--lg",
  
  // Radius
  RADIUS_NONE: "ui-input--radius-none",
  RADIUS_SM: "ui-input--radius-sm",
  RADIUS_MD: "ui-input--radius-md",
  RADIUS_LG: "ui-input--radius-lg",
  RADIUS_FULL: "ui-input--radius-full",
  
  // States
  INVALID: "ui-input--invalid",
  DISABLED: "ui-input--disabled",
  LOADING: "ui-input--loading",
  HAS_LEFT_ICON: "ui-input--has-left-icon",
  HAS_RIGHT_ICON: "ui-input--has-right-icon",
  
  // Icon elements
  ICON: "ui-input__icon",
  ICON_LEFT: "ui-input__icon--left",
  ICON_RIGHT: "ui-input__icon--right",
  RIGHT_ICONS: "ui-input__right-icons",
  
  // Password toggle
  PASSWORD_TOGGLE: "ui-input__password-toggle",
  
  // Loading spinner
  SPINNER: "ui-input__spinner",
  SPINNER_CIRCLE: "ui-input__spinner-circle",
} as const;

/**
 * BEM class name constants for the Label component.
 *
 * Note the deliberate asymmetry between `REQUIRED` and `STATE_REQUIRED`:
 * - `REQUIRED` is the BEM **element** `ui-label__required` — the `<span>` that
 *   paints the asterisk indicator.
 * - `STATE_REQUIRED` is the BEM **modifier** `ui-label--required` — the state
 *   hook on the root `<label>`.
 *
 * They are independent on purpose: `hideRequiredIndicator` removes the element
 * while keeping the modifier, so the required semantics stay available to CSS
 * and to consumers even when no asterisk is rendered.
 */
export const LABEL_CSS_CLASSES = {
  // Base
  ROOT: "ui-label",

  // Elements (`ui-label__*`)
  REQUIRED: "ui-label__required",

  // Placements
  PLACEMENT_OUTSIDE: "ui-label--outside",
  PLACEMENT_OUTSIDE_TOP: "ui-label--outside-top",
  PLACEMENT_OUTSIDE_LEFT: "ui-label--outside-left",
  PLACEMENT_INSIDE: "ui-label--inside",
  FLOATING: "ui-label--floating",

  // States (modifiers, `ui-label--*`)
  STATE_REQUIRED: "ui-label--required",
  STATE_DISABLED: "ui-label--disabled",
  STATE_INVALID: "ui-label--invalid",
} as const;

/**
 * BEM class name constants for the HelperText component.
 */
export const HELPER_TEXT_CSS_CLASSES = {
  ROOT: "ui-helper-text",
  ERROR: "ui-helper-text--error",
} as const;
