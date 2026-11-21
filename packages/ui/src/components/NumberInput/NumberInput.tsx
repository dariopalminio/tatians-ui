"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  type ChangeEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import { flushSync } from "react-dom";
import { Label } from "../Input/Label";
import { HelperText } from "../Input/HelperText";
import { INPUT_CSS_CLASSES } from "../Input/types";
import { useNumberInput } from "./useNumberInput";
import {
  NUMBER_INPUT_CSS_CLASSES,
  type NumberInputProps,
  type NumberInputSize,
  type NumberInputVariant,
} from "./types";
import "../Input/Input.css";
import "./NumberInput.css";

const VALID_SIZES: NumberInputSize[] = ["sm", "md", "lg"];
const VALID_VARIANTS: NumberInputVariant[] = ["outline", "filled", "flushed", "unstyled"];

/** Classes of `Input` applied to the control, so both share their visual system. */
const INPUT_VARIANT_CLASS: Record<NumberInputVariant, string> = {
  outline: INPUT_CSS_CLASSES.VARIANT_OUTLINE,
  filled: INPUT_CSS_CLASSES.VARIANT_FILLED,
  flushed: INPUT_CSS_CLASSES.VARIANT_FLUSHED,
  unstyled: INPUT_CSS_CLASSES.VARIANT_UNSTYLED,
};

const INPUT_SIZE_CLASS: Record<NumberInputSize, string> = {
  sm: INPUT_CSS_CLASSES.SIZE_SM,
  md: INPUT_CSS_CLASSES.SIZE_MD,
  lg: INPUT_CSS_CLASSES.SIZE_LG,
};

const ROOT_VARIANT_CLASS: Record<NumberInputVariant, string> = {
  outline: NUMBER_INPUT_CSS_CLASSES.VARIANT_OUTLINE,
  filled: NUMBER_INPUT_CSS_CLASSES.VARIANT_FILLED,
  flushed: NUMBER_INPUT_CSS_CLASSES.VARIANT_FLUSHED,
  unstyled: NUMBER_INPUT_CSS_CLASSES.VARIANT_UNSTYLED,
};

const ROOT_SIZE_CLASS: Record<NumberInputSize, string> = {
  sm: NUMBER_INPUT_CSS_CLASSES.SIZE_SM,
  md: NUMBER_INPUT_CSS_CLASSES.SIZE_MD,
  lg: NUMBER_INPUT_CSS_CLASSES.SIZE_LG,
};

function joinClasses(...classes: Array<string | false | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Decorative plus / minus glyph of the stepper buttons. */
function StepperIcon({ action }: { action: "increment" | "decrement" }) {
  return (
    <svg
      className={NUMBER_INPUT_CSS_CLASSES.BUTTON_ICON}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 8h10" />
      {action === "increment" && <path d="M8 3v10" />}
    </svg>
  );
}

/**
 * Keeps the focus where it is when a stepper button is pressed, so pressing
 * "+" / "-" while typing does not blur (and commit) the field first: the step
 * itself resolves the pending text.
 */
function preventFocusLoss(event: MouseEvent<HTMLButtonElement>) {
  event.preventDefault();
}

/**
 * Numeric input with an increment / decrement stepper, min / max clamping and
 * decimal formatting, following the ARIA `spinbutton` pattern.
 *
 * - **Stepper**: "+" / "-" buttons, ArrowUp / ArrowDown and the mouse wheel
 *   (only while focused) apply `step`; PageUp / PageDown apply `largeStep`
 *   when configured.
 * - **Limits**: steps never leave `[min, max]`; typed values are clamped on
 *   blur, and each stepper button is disabled at its limit.
 * - **Typing**: the value is committed on blur. Non-numeric text is discarded
 *   and the last valid value restored; an emptied field commits `null`.
 * - **Value**: `number | null`, controlled (`value` + `onChange`) or
 *   uncontrolled (`defaultValue`). `onChange` only fires when the committed
 *   value changes.
 *
 * Shares the variants and sizes of `Input`, and renders its label and helper
 * text with `Label` and `HelperText`.
 *
 * @example Cart quantity (controlled, `null` treated as invalid)
 * ```tsx
 * const [quantity, setQuantity] = useState<number | null>(1);
 * const isEmpty = quantity === null;
 *
 * <NumberInput
 *   label="Cantidad"
 *   value={quantity}
 *   onChange={setQuantity}
 *   min={1}
 *   max={10}
 *   isRequired
 *   isInvalid={isEmpty || quantity === 10}
 *   errorMessage={isEmpty ? "Indica una cantidad" : "Cantidad máxima: 10"}
 *   testId="cart-quantity"
 * />
 * ```
 *
 * @example Decimals
 * ```tsx
 * <NumberInput
 *   label="Peso (kg)"
 *   defaultValue={1.5}
 *   step={0.25}
 *   formatOptions={{ minimumFractionDigits: 2, maximumFractionDigits: 2 }}
 * />
 * // displays "1.50"; "+" displays "1.75" and emits 1.75
 * ```
 */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
  function NumberInput(
    {
      value,
      defaultValue,
      onChange,
      min,
      max,
      step,
      largeStep,
      formatOptions,
      label,
      description,
      errorMessage,
      isDisabled = false,
      isReadOnly = false,
      isInvalid = false,
      isRequired = false,
      size = "md",
      variant = "outline",
      hideStepper = false,
      incrementAriaLabel = "Increment",
      decrementAriaLabel = "Decrement",
      id,
      name,
      placeholder,
      className,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      testId,
    },
    ref
  ) {
    const safeSize = VALID_SIZES.includes(size) ? size : "md";
    const safeVariant = VALID_VARIANTS.includes(variant) ? variant : "outline";

    useEffect(() => {
      if (process.env.NODE_ENV === "production") return;
      if (size !== safeSize) {
        console.warn(`Invalid NumberInput size: "${size}". Using "md".`);
      }
      if (variant !== safeVariant) {
        console.warn(`Invalid NumberInput variant: "${variant}". Using "outline".`);
      }
    }, [size, safeSize, variant, safeVariant]);

    const state = useNumberInput({
      value,
      defaultValue,
      onChange,
      min,
      max,
      step,
      largeStep,
      formatOptions,
      isDisabled,
      isReadOnly,
    });

    // React's useId() generates ids with colons (":r0:"), which break CSS selectors.
    const uid = useId().replace(/:/g, "");
    const baseId = `number-input-${uid}`;
    const inputId = id ?? baseId;
    const labelId = `${baseId}-label`;
    const helperId = `${baseId}-helper`;

    const rootTestId = testId ?? `ui-number-input-${safeVariant}`;

    const showError = isInvalid && Boolean(errorMessage);
    const helperText = showError ? errorMessage : description;

    // ── Refs ──────────────────────────────────────────────────────────────
    const inputRef = useRef<HTMLInputElement | null>(null);

    const setInputRef = useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      },
      [ref]
    );

    // ── Mouse wheel ──────────────────────────────────────────────────────
    // AI: React registers `wheel` as a passive listener, so an `onWheel` prop
    // cannot call preventDefault() and the page would scroll while the value
    // changes. A native non-passive listener is attached once; it reads the
    // latest render's handler from a ref to avoid re-subscribing.
    const wheelHandlerRef = useRef<(event: WheelEvent) => void>(() => {});

    useEffect(() => {
      wheelHandlerRef.current = (event: WheelEvent) => {
        const node = inputRef.current;
        if (!node || node.ownerDocument.activeElement !== node) return;
        if (isDisabled || isReadOnly || event.ctrlKey || event.deltaY === 0) return;

        event.preventDefault();
        // AI: wheel updates are not discrete events for React; flushSync makes
        // every notch render before the next one, so fast scrolling never steps
        // from a stale value.
        flushSync(() => {
          if (event.deltaY < 0) state.increment();
          else state.decrement();
        });
      };
    });

    useEffect(() => {
      const node = inputRef.current;
      if (!node) return undefined;

      const listener = (event: WheelEvent) => wheelHandlerRef.current(event);
      node.addEventListener("wheel", listener, { passive: false });
      return () => node.removeEventListener("wheel", listener);
    }, []);

    // ── Keyboard ─────────────────────────────────────────────────────────
    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      switch (event.key) {
        case "ArrowUp":
          event.preventDefault();
          state.increment();
          break;
        case "ArrowDown":
          event.preventDefault();
          state.decrement();
          break;
        case "PageUp":
          if (state.hasLargeStep) {
            event.preventDefault();
            state.incrementLarge();
          }
          break;
        case "PageDown":
          if (state.hasLargeStep) {
            event.preventDefault();
            state.decrementLarge();
          }
          break;
        default:
          break;
      }
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      state.setDraft(event.target.value);
    };

    // ── Classes ──────────────────────────────────────────────────────────
    const rootClasses = joinClasses(
      NUMBER_INPUT_CSS_CLASSES.ROOT,
      ROOT_SIZE_CLASS[safeSize],
      ROOT_VARIANT_CLASS[safeVariant],
      isDisabled && NUMBER_INPUT_CSS_CLASSES.DISABLED,
      isReadOnly && NUMBER_INPUT_CSS_CLASSES.READONLY,
      isInvalid && NUMBER_INPUT_CSS_CLASSES.INVALID,
      className
    );

    const controlClasses = joinClasses(
      INPUT_CSS_CLASSES.ROOT,
      INPUT_VARIANT_CLASS[safeVariant],
      INPUT_SIZE_CLASS[safeSize],
      INPUT_CSS_CLASSES.RADIUS_MD,
      isInvalid && INPUT_CSS_CLASSES.INVALID,
      isDisabled && INPUT_CSS_CLASSES.DISABLED,
      NUMBER_INPUT_CSS_CLASSES.CONTROL
    );

    return (
      <div className={rootClasses} data-testid={rootTestId}>
        {label && (
          <Label
            htmlFor={inputId}
            id={labelId}
            isRequired={isRequired}
            isDisabled={isDisabled}
            isInvalid={isInvalid}
            testId={`${rootTestId}-label`}
          >
            {label}
          </Label>
        )}

        <div className={controlClasses}>
          <input
            ref={setInputRef}
            id={inputId}
            name={name}
            type="text"
            inputMode="decimal"
            role="spinbutton"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            className={joinClasses(INPUT_CSS_CLASSES.FIELD, NUMBER_INPUT_CSS_CLASSES.FIELD)}
            value={state.inputText}
            placeholder={placeholder}
            disabled={isDisabled}
            readOnly={isReadOnly}
            aria-readonly={isReadOnly || undefined}
            aria-required={isRequired || undefined}
            aria-invalid={isInvalid || undefined}
            aria-valuemin={min}
            aria-valuemax={max}
            aria-valuenow={state.value ?? undefined}
            aria-describedby={helperText ? helperId : undefined}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            data-testid={`${rootTestId}-input`}
            onChange={handleChange}
            onBlur={state.commit}
            onKeyDown={handleKeyDown}
          />

          {!hideStepper && (
            <div className={NUMBER_INPUT_CSS_CLASSES.STEPPER}>
              <button
                type="button"
                className={joinClasses(
                  NUMBER_INPUT_CSS_CLASSES.BUTTON,
                  NUMBER_INPUT_CSS_CLASSES.BUTTON_DECREMENT
                )}
                tabIndex={-1}
                aria-label={decrementAriaLabel}
                aria-controls={inputId}
                disabled={!state.canDecrement}
                data-testid={`${rootTestId}-decrement`}
                onMouseDown={preventFocusLoss}
                onClick={state.decrement}
              >
                <StepperIcon action="decrement" />
              </button>
              <button
                type="button"
                className={joinClasses(
                  NUMBER_INPUT_CSS_CLASSES.BUTTON,
                  NUMBER_INPUT_CSS_CLASSES.BUTTON_INCREMENT
                )}
                tabIndex={-1}
                aria-label={incrementAriaLabel}
                aria-controls={inputId}
                disabled={!state.canIncrement}
                data-testid={`${rootTestId}-increment`}
                onMouseDown={preventFocusLoss}
                onClick={state.increment}
              >
                <StepperIcon action="increment" />
              </button>
            </div>
          )}
        </div>

        {helperText && (
          <HelperText id={helperId} isError={showError}>
            {helperText}
          </HelperText>
        )}
      </div>
    );
  }
);

NumberInput.displayName = "NumberInput";
