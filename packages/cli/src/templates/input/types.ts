import type { InputHTMLAttributes } from "react";

/**
 * Visual style variants for the Input component.
 */
export type InputVariant =
  | "outline"
  | "filled"
  | "flushed"
  | "unstyled";

/**
 * Size variants affecting height, padding, and font size.
 */
export type InputSize =
  | "sm"
  | "md"
  | "lg";

/**
 * Border radius variants for corner curvature.
 */
export type InputRadius =
  | "none"
  | "sm"
  | "md"
  | "lg"
  | "full";

/**
 * Label positioning relative to the input field.
 */
export type InputLabelPlacement =
  | "outside"
  | "outside-top"
  | "outside-left"
  | "inside";

/**
 * Native HTML input types supported by the component.
 */
export type InputType =
  | "text"
  | "password"
  | "email"
  | "search"
  | "tel"
  | "url";

/**
 * Props for the Input component.
 */
export interface InputProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "size" | "type"
  > {
  /** Visual style variant. @default "outline" */
  variant?: InputVariant;
  /** Size affecting height, padding, and font size. @default "md" */
  size?: InputSize;
  /** Border radius. @default "md" */
  radius?: InputRadius;
  /** Input type. When type="password", a visibility toggle is added. @default "text" */
  type?: InputType;
  /** Icon element on the left side of the input. */
  leftIcon?: React.ReactNode;
  /** Icon element on the right side of the input. */
  rightIcon?: React.ReactNode;
  /** Shows a loading spinner in the right slot. @default false */
  isLoading?: boolean;
  /** Indicates the input value is invalid. @default false */
  isInvalid?: boolean;
  /** Custom data-testid. */
  testId?: string;
}

/**
 * Props for the InputLabel component.
 */
export interface InputLabelProps {
  children: React.ReactNode;
  htmlFor?: string;
  id?: string;
  /** @default "outside-top" */
  placement?: InputLabelPlacement;
  /** Enables floating label animation. @default false */
  isFloating?: boolean;
  /** Shows required field indicator. @default false */
  isRequired?: boolean;
  className?: string;
}

/**
 * Props for the InputHelperText component.
 */
export interface InputHelperTextProps {
  children: React.ReactNode;
  /** Indicates this is an error message. @default false */
  isError?: boolean;
  id?: string;
  className?: string;
}

/**
 * BEM class name constants for the Input component.
 */
export const INPUT_CSS_CLASSES = {
  ROOT: "ui-input",
  FIELD: "ui-input__field",
  VARIANT_OUTLINE: "ui-input--outline",
  VARIANT_FILLED: "ui-input--filled",
  VARIANT_FLUSHED: "ui-input--flushed",
  VARIANT_UNSTYLED: "ui-input--unstyled",
  SIZE_SM: "ui-input--sm",
  SIZE_MD: "ui-input--md",
  SIZE_LG: "ui-input--lg",
  RADIUS_NONE: "ui-input--radius-none",
  RADIUS_SM: "ui-input--radius-sm",
  RADIUS_MD: "ui-input--radius-md",
  RADIUS_LG: "ui-input--radius-lg",
  RADIUS_FULL: "ui-input--radius-full",
  INVALID: "ui-input--invalid",
  DISABLED: "ui-input--disabled",
  LOADING: "ui-input--loading",
  HAS_LEFT_ICON: "ui-input--has-left-icon",
  HAS_RIGHT_ICON: "ui-input--has-right-icon",
  ICON: "ui-input__icon",
  ICON_LEFT: "ui-input__icon--left",
  ICON_RIGHT: "ui-input__icon--right",
  RIGHT_ICONS: "ui-input__right-icons",
  PASSWORD_TOGGLE: "ui-input__password-toggle",
  SPINNER: "ui-input__spinner",
  SPINNER_CIRCLE: "ui-input__spinner-circle",
} as const;

/**
 * BEM class name constants for the InputLabel component.
 */
export const LABEL_CSS_CLASSES = {
  ROOT: "ui-label",
  REQUIRED: "ui-label__required",
  PLACEMENT_OUTSIDE: "ui-label--outside",
  PLACEMENT_OUTSIDE_TOP: "ui-label--outside-top",
  PLACEMENT_OUTSIDE_LEFT: "ui-label--outside-left",
  PLACEMENT_INSIDE: "ui-label--inside",
  FLOATING: "ui-label--floating",
} as const;

/**
 * BEM class name constants for the InputHelperText component.
 */
export const HELPER_TEXT_CSS_CLASSES = {
  ROOT: "ui-helper-text",
  ERROR: "ui-helper-text--error",
} as const;
