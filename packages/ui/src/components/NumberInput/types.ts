import type { InputSize, InputVariant } from "../Input/types";

/**
 * Size variants for the NumberInput component.
 * Shares the scale of `Input` so both controls line up in the same form.
 * - sm: compact
 * - md: default
 * - lg: spacious
 */
export type NumberInputSize = InputSize;

/**
 * Visual style variants for the NumberInput component.
 * Shares the visual system of `Input`: `outline` (default), `filled`,
 * `flushed` and `unstyled`.
 */
export type NumberInputVariant = InputVariant;

/**
 * Decimal formatting applied to the displayed value while the field is not
 * being edited. Only the fraction-digit options are supported; currency,
 * percent and locale-specific separators are out of scope.
 *
 * @example
 * ```tsx
 * <NumberInput formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }} />
 * // 1.5 is displayed as "1.50"
 * ```
 */
export type NumberInputFormatOptions = Pick<
  Intl.NumberFormatOptions,
  "minimumFractionDigits" | "maximumFractionDigits"
>;

/**
 * Props for the NumberInput component.
 *
 * The value is `number | null`, where `null` means the field is empty.
 * The component is controlled when `value` is provided and uncontrolled
 * otherwise (`defaultValue`).
 *
 * @example
 * ```tsx
 * const [quantity, setQuantity] = useState<number | null>(1);
 *
 * <NumberInput
 *   label="Cantidad"
 *   value={quantity}
 *   onChange={setQuantity}
 *   min={1}
 *   max={10}
 *   isInvalid={quantity === null}
 *   errorMessage="Indica una cantidad"
 * />
 * ```
 */
export interface NumberInputProps {
  // ========== Value ==========

  /**
   * Current value (controlled mode). `null` renders an empty field.
   * When provided, the displayed value always reflects this prop and user
   * interactions only propose a new value through `onChange`.
   */
  value?: number | null;

  /**
   * Initial value (uncontrolled mode). Ignored when `value` is provided.
   * @default null
   */
  defaultValue?: number | null;

  /**
   * Called with the committed value every time it changes: on each stepper
   * press, arrow key, Page key or wheel step, and on blur after typing.
   * Receives `null` when the user empties the field.
   * Not called when the committed value equals the previous one.
   */
  onChange?: (value: number | null) => void;

  // ========== Limits and step ==========

  /**
   * Minimum allowed value. Steps and typed values are clamped to it, and the
   * decrement button is disabled when the value reaches it.
   */
  min?: number;

  /**
   * Maximum allowed value. Steps and typed values are clamped to it, and the
   * increment button is disabled when the value reaches it.
   */
  max?: number;

  /**
   * Amount added or subtracted by the stepper buttons, the arrow keys and the
   * mouse wheel. Must be a positive finite number.
   * @default 1
   */
  step?: number;

  /**
   * Larger amount applied by PageUp / PageDown while the field has focus.
   * When omitted, PageUp and PageDown do not change the value.
   */
  largeStep?: number;

  // ========== Formatting ==========

  /**
   * Fraction digits used to display the value while it is not being edited.
   * Committed values are also rounded to `maximumFractionDigits`.
   */
  formatOptions?: NumberInputFormatOptions;

  // ========== Labelling ==========

  /**
   * Visible label, associated with the field as its accessible name.
   * Without it, pass `aria-label` or `aria-labelledby`.
   */
  label?: string;

  /**
   * Helper text shown below the field and linked through `aria-describedby`.
   * Replaced by `errorMessage` while `isInvalid` is `true`.
   */
  description?: string;

  /**
   * Error text shown below the field only while `isInvalid` is `true`.
   */
  errorMessage?: string;

  // ========== States ==========

  /**
   * Disables the field and the stepper buttons and removes them from the tab
   * order. No interaction changes the value.
   * @default false
   */
  isDisabled?: boolean;

  /**
   * Keeps the field focusable and readable, but prevents editing by keyboard,
   * stepper or wheel. Sets `aria-readonly="true"`.
   * @default false
   */
  isReadOnly?: boolean;

  /**
   * Marks the value as invalid: sets `aria-invalid="true"`, applies the error
   * styling and shows `errorMessage`. Controlled by the consumer; clamping
   * never sets it automatically.
   * @default false
   */
  isInvalid?: boolean;

  /**
   * Marks the field as required: sets `aria-required="true"` and shows the
   * required indicator on the label.
   * @default false
   */
  isRequired?: boolean;

  // ========== Appearance ==========

  /**
   * Size of the control, matching the heights of `Input`.
   * @default "md"
   */
  size?: NumberInputSize;

  /**
   * Visual style of the control, matching the variants of `Input`.
   * @default "outline"
   */
  variant?: NumberInputVariant;

  /**
   * Hides the increment / decrement buttons. Arrow keys, Page keys and the
   * mouse wheel keep working.
   * @default false
   */
  hideStepper?: boolean;

  // ========== Stepper buttons ==========

  /**
   * Accessible name of the increment button.
   * @default "Increment"
   */
  incrementAriaLabel?: string;

  /**
   * Accessible name of the decrement button.
   * @default "Decrement"
   */
  decrementAriaLabel?: string;

  // ========== DOM and testing ==========

  /**
   * Id of the `<input>` element. Generated when omitted.
   */
  id?: string;

  /**
   * Name of the `<input>` element.
   */
  name?: string;

  /**
   * Placeholder shown while the field is empty.
   */
  placeholder?: string;

  /**
   * Additional CSS classes applied to the root element.
   */
  className?: string;

  /**
   * Accessible name for the field when no visible `label` is rendered.
   */
  "aria-label"?: string;

  /**
   * Id of an external element that labels the field.
   */
  "aria-labelledby"?: string;

  /**
   * Custom `data-testid` of the root element. Inner interactive parts derive
   * their ids from it: `{testId}-input`, `{testId}-increment`,
   * `{testId}-decrement` and `{testId}-label`.
   * @default `ui-number-input-${variant}`
   *
   * @example
   * ```tsx
   * <NumberInput testId="cart-quantity" />
   * // page.getByTestId("cart-quantity-increment")
   * ```
   */
  testId?: string;
}

/**
 * BEM class name constants for the NumberInput component.
 * The control element also receives the `INPUT_CSS_CLASSES` of `Input`
 * (root, variant, size, radius and state) so both share their visual system.
 */
export const NUMBER_INPUT_CSS_CLASSES = {
  // Base
  ROOT: "ui-number-input",

  // Elements
  CONTROL: "ui-number-input__control",
  FIELD: "ui-number-input__field",
  STEPPER: "ui-number-input__stepper",
  BUTTON: "ui-number-input__button",
  BUTTON_INCREMENT: "ui-number-input__button--increment",
  BUTTON_DECREMENT: "ui-number-input__button--decrement",
  BUTTON_ICON: "ui-number-input__button-icon",

  // Sizes
  SIZE_SM: "ui-number-input--sm",
  SIZE_MD: "ui-number-input--md",
  SIZE_LG: "ui-number-input--lg",

  // Variants
  VARIANT_OUTLINE: "ui-number-input--outline",
  VARIANT_FILLED: "ui-number-input--filled",
  VARIANT_FLUSHED: "ui-number-input--flushed",
  VARIANT_UNSTYLED: "ui-number-input--unstyled",

  // States
  DISABLED: "ui-number-input--disabled",
  READONLY: "ui-number-input--readonly",
  INVALID: "ui-number-input--invalid",
} as const;
