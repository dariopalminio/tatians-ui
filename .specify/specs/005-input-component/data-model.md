# Data Model: Input Component

**Feature**: Reusable Input Component  
**Generated**: 2026-02-14  
**Phase**: 1 (Design & Contracts)

## Overview

This document defines the type system, state model, and data flow for the Input component. The component follows React's controlled component pattern and is fully stateless, delegating all state management to the consuming application.

---

## Type Definitions

### Core Enums

```typescript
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
```

---

## Component Props Interface

### InputProps

```typescript
import type { InputHTMLAttributes } from "react";

/**
 * Props for the Input component.
 * Extends native input attributes while restricting certain props to maintain consistency.
 * 
 * @example
 * ```tsx
 * <Input
 *   label="Email Address"
 *   type="email"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   error={errors.email}
 *   required
 * />
 * ```
 */
export interface InputProps 
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>, 
    "size" | "type" | "disabled" // Override these with custom types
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
   * Label positioning relative to the input field.
   * - outside: Above input (classic form)
   * - outside-top: Above with larger gap
   * - outside-left: Left of input (horizontal form)
   * - inside: Inside with floating Material Design animation
   * @default "outside"
   */
  labelPlacement?: InputLabelPlacement;
  
  // ========== Content ==========
  
  /**
   * Input type restricting keyboard and validation behavior.
   * When type="password", a visibility toggle button is automatically added.
   * @default "text"
   */
  type?: InputType;
  
  /**
   * Label text displayed according to labelPlacement.
   * If omitted, aria-label should be provided for accessibility.
   */
  label?: string;
  
  /**
   * Helper text displayed below the input (normal state).
   * Overridden by error message when error prop is provided.
   */
  helperText?: string;
  
  /**
   * Error message displayed below the input.
   * When provided:
   * - Input border changes to error color
   * - aria-invalid="true" is set
   * - aria-describedby links to error message element
   */
  error?: string;
  
  /**
   * Placeholder text shown when input is empty.
   * Should not replace labels (accessibility violation).
   */
  placeholder?: string;
  
  // ========== Icon Slots ==========
  
  /**
   * Icon or element rendered on the left side of the input text.
   * Automatically adjusts input padding to prevent overlap.
   */
  leftIcon?: React.ReactNode;
  
  /**
   * Icon or element rendered on the right side of the input text.
   * For password inputs: renders to the left of the visibility toggle.
   * Overridden by loading spinner when isLoading=true.
   */
  rightIcon?: React.ReactNode;
  
  // ========== State Control ==========
  
  /**
   * Disables the input completely.
   * - Sets disabled attribute
   * - Sets aria-disabled="true"
   * - Prevents focus and all interactions
   * - Applies disabled styling (reduced opacity, not-allowed cursor)
   * Takes precedence over isReadOnly if both are true.
   * @default false
   */
  isDisabled?: boolean;
  
  /**
   * Makes the input read-only (focusable but not editable).
   * - Text is selectable and copyable
   * - Receives focus during keyboard navigation
   * - Does not trigger onChange events
   * - Maintains normal contrast (unlike disabled)
   * @default false
   */
  isReadOnly?: boolean;
  
  /**
   * Shows an animated loading spinner in the rightIcon slot.
   * - Input remains interactive (not disabled)
   * - Spinner positioned to the right of input text
   * - For password inputs: spinner appears left of visibility toggle
   * - Takes precedence over custom rightIcon
   * @default false
   */
  isLoading?: boolean;
  
  /**
   * Marks the field as required in forms.
   * - Displays * (asterisk) indicator next to label
   * - Sets required attribute on input element
   * - Does not perform validation (leave that to form libraries)
   * @default false
   */
  required?: boolean;
  
  // ========== Password-Specific ==========
  
  /**
   * Disables the automatic password visibility toggle button.
   * Only applies when type="password".
   * Use case: Custom security requirements or alternative toggle implementations.
   * @default false
   */
  disableVisibilityToggle?: boolean;
  
  // ========== Accessibility & Testing ==========
  
  /**
   * Custom data-testid for E2E testing.
   * If not provided, defaults to "ui-input".
   * @default "ui-input"
   */
  testId?: string;
  
  /**
   * ARIA label for screen readers when visible label is not provided.
   * Required if label prop is omitted (accessibility compliance).
   */
  "aria-label"?: string;
  
  /**
   * Additional ARIA describedby IDs to associate with the input.
   * Automatically includes error message ID when error prop is set.
   */
  "aria-describedby"?: string;
}
```

---

## Internal State Model

While the Input component is stateless from a data perspective (value is controlled by parent), it does maintain internal UI state:

```typescript
/**
 * Internal state managed by the Input component.
 * Not exposed to consumers - purely for UI behavior.
 */
interface InternalInputState {
  /**
   * Whether the input currently has focus.
   * Used for:
   * - Applying .ui-input--focused class
   * - Triggering floating label animation (labelPlacement="inside")
   * - Showing focus ring
   */
  isFocused: boolean;
  
  /**
   * Whether the password is currently visible (type="password" only).
   * Toggles between:
   * - type="password" (hidden): showPassword = false
   * - type="text" (visible): showPassword = true
   */
  showPassword: boolean;
  
  /**
   * Generated unique ID for input element.
   * Used to link label (htmlFor) and error message (aria-describedby).
   * Format: "ui-input-{randomId}"
   */
  inputId: string;
  
  /**
   * Generated unique ID for error message element.
   * Used in aria-describedby to announce errors to screen readers.
   * Format: "ui-input-error-{randomId}"
   */
  errorId: string;
}
```

### State Initialization

```typescript
const [isFocused, setIsFocused] = useState(false);
const [showPassword, setShowPassword] = useState(false);
const inputId = useId(); // React 18 hook for unique IDs
const errorId = `${inputId}-error`;
```

---

## Validation Rules & Constraints

### Prop Validation

| Rule | Logic | Error Handling |
|------|-------|----------------|
| **Disabled vs ReadOnly** | If both `isDisabled` and `isReadOnly` are true, `isDisabled` wins | No error, graceful degradation |
| **Loading vs rightIcon** | If both `isLoading` and `rightIcon` are provided, loading spinner takes precedence | rightIcon is not rendered |
| **Password toggle + rightIcon** | Both can coexist: rightIcon renders left of toggle button | Layout handles both icons |
| **Label requirement** | If no `label` and no `aria-label`, log console warning | Component still renders, dev warning in development mode |
| **Type restriction** | Only allows text-based input types (text, password, email, etc.) | TypeScript enforces at compile time |
| **Inside label without label text** | If `labelPlacement="inside"` but no `label`, log warning | Falls back to outside placement behavior |

### State Transitions

#### Focus State

```
Unfocused (default)
  ↓ [User clicks input]
isFocused = true
  ↓ [Apply .ui-input--focused class]
  ↓ [If labelPlacement="inside" + hasValue=false]
  ↓ [Trigger floating label animation]
Focused
  ↓ [User tabs away or clicks outside]
isFocused = false
  ↓ [If labelPlacement="inside" + value.length > 0]
  ↓ [Keep label floated]
  ↓ [Else return label to placeholder position]
Unfocused
```

#### Password Toggle

```
Password Hidden (default: type="password")
  ↓ [User clicks eye icon OR presses Space/Enter on button]
showPassword = true
  ↓ [Change input type="text"]
  ↓ [Change icon to eye-slash]
  ↓ [Update aria-label to "Hide password"]
Password Visible
  ↓ [User clicks eye-slash icon OR presses Space/Enter]
showPassword = false
  ↓ [Change input type="password"]
  ↓ [Change icon to eye]
  ↓ [Update aria-label to "Show password"]
Password Hidden
```

#### Loading State

```
Normal State
  ↓ [isLoading prop changes to true]
Loading State
  ↓ [Render spinner in rightIcon slot]
  ↓ [Hide custom rightIcon if provided]
  ↓ [Input remains interactive (not disabled)]
  ↓ [Screen reader announces via aria-live="polite"]
  ↓ [isLoading prop changes to false]
Normal State
```

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────┐
│           Parent Component                  │
│  (Form, Page, Container)                    │
│                                             │
│  const [email, setEmail] = useState("")     │
│  const [error, setError] = useState("")     │
└──────────┬──────────────────────────────────┘
           │
           │ Props (value, onChange, error, etc.)
           ↓
┌──────────────────────────────────────────────┐
│          Input Component                     │
│                                              │
│  Props:                                      │
│  - value (controlled by parent)              │
│  - onChange callback                         │
│  - error message                             │
│  - isDisabled, isLoading, etc.               │
│                                              │
│  Internal State:                             │
│  - isFocused                                 │
│  - showPassword                              │
│  - inputId, errorId                          │
│                                              │
│  Computed Values:                            │
│  - hasValue = value.length > 0               │
│  - shouldFloatLabel = isFocused || hasValue  │
│  - actualInputType = showPassword            │
│      ? "text" : type                         │
└──────────┬───────────────────────────────────┘
           │
           │ DOM Events (onChange, onFocus, onBlur)
           ↓
┌──────────────────────────────────────────────┐
│       Native <input> Element                 │
│                                              │
│  - Receives focus                            │
│  - Accepts keyboard input                    │
│  - Triggers native validation                │
│  - Emits change events                       │
└──────────┬───────────────────────────────────┘
           │
           │ Event bubbles up
           ↓
┌──────────────────────────────────────────────┐
│     Component Event Handlers                 │
│                                              │
│  handleFocus() → setIsFocused(true)          │
│  handleBlur() → setIsFocused(false)          │
│  handleChange(e) → props.onChange(e)         │
│  togglePassword() → setShowPassword(!show)   │
└──────────┬───────────────────────────────────┘
           │
           │ Callback invoked
           ↓
┌──────────────────────────────────────────────┐
│        Parent Component                      │
│                                              │
│  setEmail(e.target.value)                    │
│  validateEmail(value)                        │
│  setError(validationError)                   │
└──────────────────────────────────────────────┘
```

---

## CSS Class State Mapping

The component applies CSS classes based on props and internal state:

```typescript
const inputClasses = [
  "ui-input",
  
  // Variant
  `ui-input--${variant}`,
  
  // Size
  `ui-input--${size}`,
  
  // States
  isFocused && "ui-input--focused",
  isDisabled && "ui-input--disabled",
  isReadOnly && "ui-input--readonly",
  error && "ui-input--error",
  isLoading && "ui-input--loading",
  
  // Label placement
  `ui-input--label-${labelPlacement}`,
  shouldFloatLabel && "ui-input--label-floating",
  
  // Additional props
  required && "ui-input--required",
  leftIcon && "ui-input--has-left-icon",
  rightIcon && "ui-input--has-right-icon",
  type === "password" && !disableVisibilityToggle && "ui-input--has-toggle",
]
  .filter(Boolean)
  .join(" ");
```

---

## Derived Values

Values computed from props and state:

```typescript
/**
 * Determines if the label should be in floating position.
 * Only applies when labelPlacement="inside".
 */
const shouldFloatLabel = 
  labelPlacement === "inside" && 
  (isFocused || value?.toString().length > 0);

/**
 * Determines the actual input type attribute value.
 * For password inputs, toggles between "password" and "text".
 */
const actualInputType = 
  type === "password" && showPassword 
    ? "text" 
    : type;

/**
 * Determines if the password toggle button should render.
 */
const showPasswordToggle = 
  type === "password" && 
  !disableVisibilityToggle;

/**
 * Determines if error message should be displayed.
 */
const showError = !!error && !isDisabled;

/**
 * Determines if helper text should be displayed.
 */
const showHelper = !!helperText && !error && !isDisabled;

/**
 * Counts number of right icons to calculate padding.
 */
const rightIconCount = 
  (rightIcon && !isLoading ? 1 : 0) + 
  (isLoading ? 1 : 0) + 
  (showPasswordToggle ? 1 : 0);

/**
 * Calculates dynamic right padding for input element.
 * Formula: base padding + (icon count × icon width + icon gap)
 */
const rightPadding = `calc(${basePadding} + ${rightIconCount * 28}px)`;
```

---

## Accessibility Data Model

### ARIA Attributes

```typescript
const ariaAttributes = {
  "id": inputId,
  "aria-label": label ? undefined : props["aria-label"],
  "aria-invalid": !!error,
  "aria-disabled": isDisabled,
  "aria-readonly": isReadOnly,
  "aria-required": required,
  "aria-describedby": [
    error && errorId,
    helperText && `${inputId}-helper`,
    props["aria-describedby"],
  ]
    .filter(Boolean)
    .join(" ") || undefined,
};
```

### Label Association

```typescript
// Label element
<label className="ui-input__label" htmlFor={inputId}>
  {label}
  {required && <span aria-hidden="true" className="ui-input__required-indicator">*</span>}
</label>

// Input element
<input id={inputId} {...ariaAttributes} />
```

### Error Announcement

```typescript
{error && (
  <p 
    id={errorId} 
    className="ui-input__error" 
    role="alert" 
    aria-live="polite"
  >
    {error}
  </p>
)}
```

---

## Type Exports

All types are exported from the component for consumer use:

```typescript
// packages/ui/src/components/Input/types.ts
export type {
  InputVariant,
  InputSize,
  InputRadius,
  InputLabelPlacement,
  InputType,
  InputProps,
};

// packages/ui/src/components/Input/index.ts
export { Input } from "./Input";
export type {
  InputVariant,
  InputSize,
  InputRadius,
  InputLabelPlacement,
  InputType,
  InputProps,
} from "./types";

// packages/ui/src/index.ts
export { Input } from "./components/Input";
export type {
  InputVariant,
  InputSize,
  InputRadius,
  InputLabelPlacement,
  InputType,
  InputProps,
} from "./components/Input";
```

---

## Summary

The data model for the Input component is designed with the following principles:

1. **Controlled Component Pattern**: Value and state managed by parent
2. **Type Safety**: Strict TypeScript types with no `any` usage
3. **Stateless Design**: Component doesn't maintain business data state
4. **Accessibility First**: ARIA attributes and proper semantics built into data model
5. **Composability**: Icons, labels, and states can be combined flexibly
6. **Performance**: Minimal internal state, computed values on demand
7. **Developer Experience**: Clear prop names, comprehensive JSDoc, TypeScript autocomplete

This model supports all 7 user stories while maintaining strict compliance with the Constitution's principles.
