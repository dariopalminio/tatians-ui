"use client";

import type { LabelProps } from "./types";
import { LABEL_CSS_CLASSES } from "./types";
import "./Label.css";

/** data-testid rendered when the consumer does not provide one. */
const DEFAULT_TEST_ID = "ui-label";

/**
 * Label component for form inputs with support for multiple placements
 * including floating Material Design animation.
 *
 * The state props (`isRequired`, `isDisabled`, `isInvalid`) are additive and
 * combinable: each one contributes its own BEM modifier to the root `<label>`.
 * All of them default to `false`, so a `<Label>` without state props renders
 * exactly as it always did.
 *
 * @example
 * ```tsx
 * <Label htmlFor="email" isRequired>Email Address</Label>
 * <Input id="email" type="email" />
 * ```
 *
 * @example Invalid state paired with an error message
 * ```tsx
 * <Label htmlFor="password" isInvalid>Password</Label>
 * <Input id="password" type="password" isInvalid aria-describedby="password-error" />
 * <HelperText id="password-error" isError>Password is too short</HelperText>
 * ```
 */
export function Label({
  children,
  htmlFor,
  id,
  placement = "outside-top",
  isFloating = false,
  isRequired = false,
  isDisabled = false,
  isInvalid = false,
  hideRequiredIndicator = false,
  className = "",
  testId,
}: LabelProps) {
  // AI: placement values are hyphenated (`outside-top`) while the constant keys
  // are SCREAMING_SNAKE (`PLACEMENT_OUTSIDE_TOP`); hence the normalisation.
  const placementKey =
    `PLACEMENT_${placement.toUpperCase().replace(/-/g, "_")}` as keyof typeof LABEL_CSS_CLASSES;

  const classes = [
    LABEL_CSS_CLASSES.ROOT,
    LABEL_CSS_CLASSES[placementKey],
    isFloating && LABEL_CSS_CLASSES.FLOATING,
    isRequired && LABEL_CSS_CLASSES.STATE_REQUIRED,
    isDisabled && LABEL_CSS_CLASSES.STATE_DISABLED,
    isInvalid && LABEL_CSS_CLASSES.STATE_INVALID,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  // AI: the state class stays even when the indicator is hidden — hiding the
  // asterisk is a presentation choice, not a change of semantics.
  const showRequiredIndicator = isRequired && !hideRequiredIndicator;

  return (
    <label
      htmlFor={htmlFor}
      id={id}
      className={classes}
      data-testid={testId || DEFAULT_TEST_ID}
    >
      {children}
      {showRequiredIndicator && (
        <span className={LABEL_CSS_CLASSES.REQUIRED} aria-label="required">
          *
        </span>
      )}
    </label>
  );
}
