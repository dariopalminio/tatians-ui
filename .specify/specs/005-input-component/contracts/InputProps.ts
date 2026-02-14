/**
 * TypeScript API Contract: Input Component Props
 * 
 * This file defines the complete public API surface for the Input component.
 * All types are exported for consumer use in their TypeScript projects.
 * 
 * @packageDocumentation
 */

import type { InputHTMLAttributes } from "react";

/**
 * Visual style variants for the Input component.
 * Each variant uses a different combination of background, border, and text design tokens.
 * 
 * @example
 * ```tsx
 * <Input variant="outline" /> // Default: visible border, transparent background
 * <Input variant="filled" />  // Subtle background fill, minimal border
 * <Input variant="flushed" /> // Bottom border only (Material Design style)
 * <Input variant="unstyled" /> // No default styles (for custom implementations)
 * ```
 */
export type InputVariant = 
  | "outline"   // Visible border, transparent background (default)
  | "filled"    // Subtle background fill, minimal border
  | "flushed"   // Bottom border only (Material Design style)
  | "unstyled"; // No default styles, for custom implementations

/**
 * Size variants affecting total height, padding, and font size.
 * Values follow an 8px grid system with touch-target optimized heights.
 * 
 * Height measurements:
 * - sm: 36px total height
 * - md: 44px total height (default, iOS touch target standard)
 * - lg: 52px total height
 * 
 * @example
 * ```tsx
 * <Input size="sm" /> // Compact spacing for dense UIs
 * <Input size="md" /> // Default, optimal for most forms
 * <Input size="lg" /> // Spacious, high emphasis
 * ```
 */
export type InputSize = 
  | "sm"   // 36px total height - compact interfaces
  | "md"   // 44px total height - default, iOS touch target
  | "lg";  // 52px total height - spacious layouts

/**
 * Border radius variants for corner curvature.
 * Independent of size and variant for maximum design flexibility.
 * 
 * @example
 * ```tsx
 * <Input radius="none" /> // Sharp rectangular corners
 * <Input radius="sm" />   // Subtle 4px rounding
 * <Input radius="md" />   // Standard 8px rounding (default)
 * <Input radius="lg" />   // Pronounced 12px rounding
 * <Input radius="full" /> // Pill-shaped (9999px)
 * ```
 */
export type InputRadius = 
  | "none"  // 0px - sharp corners
  | "sm"    // 4px - subtle rounding
  | "md"    // 8px - standard (default)
  | "lg"    // 12px - pronounced rounding
  | "full"; // 9999px - pill/capsule shape

/**
 * Label positioning relative to the input field.
 * Affects component layout, spacing, and animation behavior.
 * 
 * @example
 * ```tsx
 * <Input labelPlacement="outside" />      // Classic form: label above input
 * <Input labelPlacement="outside-top" />  // Label above with larger gap
 * <Input labelPlacement="outside-left" /> // Horizontal layout: label left of input
 * <Input labelPlacement="inside" />       // Material Design: floating label animation
 * ```
 */
export type InputLabelPlacement = 
  | "outside"       // Above input, left-aligned (default, classic form style)
  | "outside-top"   // Above input with larger gap
  | "outside-left"  // Left of input (horizontal form layout)
  | "inside";       // Inside input with floating animation (Material Design)

/**
 * Native HTML input types supported by the component.
 * Restricted to text-based input types only (no checkboxes, radio, file, etc.).
 * 
 * @remarks
 * When type="password", a visibility toggle button is automatically rendered
 * (unless disabled via `disableVisibilityToggle` prop).
 * 
 * @example
 * ```tsx
 * <Input type="text" />     // Default text input
 * <Input type="password" /> // Password with automatic visibility toggle
 * <Input type="email" />    // Email with native browser validation
 * <Input type="search" />   // Search input with native browser styling
 * <Input type="tel" />      // Telephone number (numeric keyboard on mobile)
 * <Input type="url" />      // URL with native browser validation
 * ```
 */
export type InputType = 
  | "text"      // Default text input
  | "password"  // Password with visibility toggle
  | "email"     // Email with native validation
  | "search"    // Search input with browser styling
  | "tel"       // Telephone number
  | "url";      // URL with native validation

/**
 * Props interface for the Input component.
 * 
 * Extends native HTML input attributes while overriding certain props
 * (size, type, disabled) to maintain design system consistency and type safety.
 * 
 * The component follows React's controlled component pattern:
 * - Value is managed by parent component
 * - All state changes are reported via callbacks (onChange, onFocus, etc.)
 * - Component itself is stateless regarding data
 * 
 * @example
 * **Basic controlled input:**
 * ```tsx
 * const [email, setEmail] = useState("");
 * 
 * <Input
 *   label="Email Address"
 *   type="email"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 * />
 * ```
 * 
 * @example
 * **With validation and error handling:**
 * ```tsx
 * <Input
 *   label="Username"
 *   value={username}
 *   onChange={handleUsernameChange}
 *   error={errors.username}
 *   helperText="Must be 3-20 characters"
 *   required
 * />
 * ```
 * 
 * @example
 * **Password input with automatic toggle:**
 * ```tsx
 * <Input
 *   type="password"
 *   label="Password"
 *   value={password}
 *   onChange={(e) => setPassword(e.target.value)}
 *   // Visibility toggle automatically included
 * />
 * ```
 * 
 * @example
 * **With icons and loading state:**
 * ```tsx
 * <Input
 *   label="Search users"
 *   leftIcon={<SearchIcon />}
 *   isLoading={isSearching}
 *   value={searchQuery}
 *   onChange={(e) => setSearchQuery(e.target.value)}
 * />
 * ```
 * 
 * @example
 * **Horizontal form layout:**
 * ```tsx
 * <Input
 *   label="Name"
 *   labelPlacement="outside-left"
 *   value={name}
 *   onChange={(e) => setName(e.target.value)}
 * />
 * ```
 * 
 * @example
 * **Material Design floating label:**
 * ```tsx
 * <Input
 *   label="Email"
 *   labelPlacement="inside"
 *   value={email}
 *   onChange={(e) => setEmail(e.target.value)}
 *   // Label floats to top when focused or has value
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
   * 
   * Controls the combination of background, border, and text styling.
   * Each variant uses different design tokens from the theme.
   * 
   * @default "outline"
   */
  variant?: InputVariant;
  
  /**
   * Size affecting height, padding, and font size.
   * 
   * Size scale:
   * - sm: 36px height, compact spacing (high-density UIs)
   * - md: 44px height, standard spacing (default, optimal touch target)
   * - lg: 52px height, spacious spacing (high emphasis, accessibility)
   * 
   * All sizes follow the 8px grid system for consistent alignment.
   * 
   * @default "md"
   */
  size?: InputSize;
  
  /**
   * Border radius controlling corner curvature.
   * 
   * Works independently of size and variant, allowing any combination.
   * Radius scale: none (0px) → sm (4px) → md (8px) → lg (12px) → full (9999px)
   * 
   * @default "md"
   */
  radius?: InputRadius;
  
  /**
   * Label positioning relative to the input field.
   * 
   * Options:
   * - outside: Above input, left-aligned (classic form style)
   * - outside-top: Above input with larger vertical gap
   * - outside-left: Left of input in horizontal layout
   * - inside: Inside input with Material Design floating animation
   * 
   * The "inside" option implements a floating label that:
   * - Starts centered vertically, acting as placeholder
   * - Floats to top-left and scales down to 75% when focused or has value
   * - Animates smoothly with 200-300ms transition
   * 
   * @default "outside"
   */
  labelPlacement?: InputLabelPlacement;
  
  // ========== Content ==========
  
  /**
   * Input type restricting keyboard behavior and validation.
   * 
   * Supported types: text, password, email, search, tel, url
   * 
   * **Special behavior for password:**
   * - Automatically renders an eye icon toggle button on the right
   * - Button allows toggling between masked and visible password
   * - Toggle is keyboard accessible (Tab + Space/Enter)
   * - Can be disabled via `disableVisibilityToggle` prop
   * 
   * @default "text"
   */
  type?: InputType;
  
  /**
   * Label text displayed according to `labelPlacement` setting.
   * 
   * **Accessibility requirement:**
   * If label is omitted, you must provide an `aria-label` prop
   * for screen reader users. Visible labels are always preferred.
   * 
   * @example
   * ```tsx
   * <Input label="Email Address" />
   * // OR
   * <Input aria-label="Search" placeholder="Search..." />
   * ```
   */
  label?: string;
  
  /**
   * Helper text displayed below the input in normal state.
   * 
   * Provides additional guidance or context about the expected input.
   * Automatically hidden when `error` prop is provided (error takes precedence).
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Username"
   *   helperText="Must be 3-20 characters"
   * />
   * ```
   */
  helperText?: string;
  
  /**
   * Error message displayed below the input.
   * 
   * When provided:
   * - Input border changes to semantic error color (red)
   * - Error message renders below input with role="alert"
   * - `aria-invalid="true"` is set on input element
   * - `aria-describedby` links input to error message
   * - Helper text is hidden (error takes precedence)
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Email"
   *   value={email}
   *   error={errors.email} // "Please enter a valid email address"
   * />
   * ```
   */
  error?: string;
  
  /**
   * Placeholder text shown when input is empty.
   * 
   * **Accessibility warning:**
   * Placeholder should NOT replace labels. Always provide a label or aria-label.
   * Placeholders are not reliably announced by screen readers.
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Email"
   *   placeholder="john@example.com"
   * />
   * ```
   */
  placeholder?: string;
  
  // ========== Icon Slots ==========
  
  /**
   * Icon or element rendered on the left side of the input text.
   * 
   * Automatically adjusts input padding to prevent text overlap with icon.
   * Common use cases: search icon, user icon, currency symbol.
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Search"
   *   leftIcon={<SearchIcon />}
   * />
   * ```
   */
  leftIcon?: React.ReactNode;
  
  /**
   * Icon or element rendered on the right side of the input text.
   * 
   * **Interaction with other features:**
   * - For password inputs: renders to the LEFT of the visibility toggle button
   * - When `isLoading=true`: loading spinner takes precedence (rightIcon hidden)
   * - Multiple icons are laid out with flexbox with 4px gap
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Amount"
   *   rightIcon={<DollarIcon />}
   * />
   * 
   * // Password with rightIcon: both visible
   * <Input
   *   type="password"
   *   rightIcon={<HelpIcon />} // Renders left of eye toggle
   * />
   * ```
   */
  rightIcon?: React.ReactNode;
  
  // ========== State Control ==========
  
  /**
   * Disables the input completely.
   * 
   * Effects:
   * - Sets native `disabled` attribute
   * - Sets `aria-disabled="true"`
   * - Prevents focus and all interactions
   * - Applies disabled styling (reduced opacity, not-allowed cursor)
   * - Input is not submitted in forms
   * 
   * **Takes precedence over `isReadOnly` if both are true.**
   * 
   * @default false
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Username"
   *   isDisabled={isLoading}
   * />
   * ```
   */
  isDisabled?: boolean;
  
  /**
   * Makes the input read-only (focusable but not editable).
   * 
   * Effects:
   * - User can focus, select, and copy text
   * - User cannot type or modify the value
   * - Does not trigger `onChange` events when user attempts to type
   * - Maintains normal contrast (unlike disabled)
   * - Receives focus during keyboard navigation (Tab key)
   * 
   * **Use case:** Displaying system-generated values (API keys, IDs, etc.)
   * that users need to copy but should not edit.
   * 
   * @default false
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Transaction ID"
   *   value={transactionId}
   *   isReadOnly
   * />
   * ```
   */
  isReadOnly?: boolean;
  
  /**
   * Shows an animated loading spinner in the rightIcon slot.
   * 
   * Effects:
   * - Renders spinning circle icon on the right side
   * - Input remains interactive (NOT disabled - user can still type)
   * - For password inputs: spinner appears left of visibility toggle
   * - Takes precedence over custom `rightIcon` (spinner replaces it)
   * - Announces loading state to screen readers via aria-live
   * 
   * **Use case:** Async validation (checking username availability,
   * validating against API, debounced search, etc.)
   * 
   * @default false
   * 
   * @example
   * ```tsx
   * const [username, setUsername] = useState("");
   * const { isLoading, error } = useUsernameAvailability(username);
   * 
   * <Input
   *   label="Username"
   *   value={username}
   *   onChange={(e) => setUsername(e.target.value)}
   *   isLoading={isLoading}
   *   error={error}
   *   helperText="Checking availability..."
   * />
   * ```
   */
  isLoading?: boolean;
  
  /**
   * Marks the field as required in forms.
   * 
   * Effects:
   * - Displays * (asterisk) indicator next to label
   * - Sets native `required` attribute on input element
   * - Browser may show validation message on form submit
   * 
   * **Note:** This component does not perform validation itself.
   * Use form libraries (React Hook Form, Formik, etc.) for validation logic.
   * 
   * @default false
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Email"
   *   type="email"
   *   required
   * />
   * ```
   */
  required?: boolean;
  
  // ========== Password-Specific ==========
  
  /**
   * Disables the automatic password visibility toggle button.
   * 
   * Only applies when `type="password"`.
   * 
   * **Use case:** Custom security requirements, alternative toggle
   * implementations, or contexts where password visibility should never be revealed.
   * 
   * @default false
   * 
   * @example
   * ```tsx
   * <Input
   *   type="password"
   *   label="Master Password"
   *   disableVisibilityToggle // No eye icon
   * />
   * ```
   */
  disableVisibilityToggle?: boolean;
  
  // ========== Accessibility & Testing ==========
  
  /**
   * Custom data-testid attribute for E2E testing.
   * 
   * If not provided, defaults to "ui-input".
   * Useful for targeting specific inputs in Playwright or Cypress tests.
   * 
   * @default "ui-input"
   * 
   * @example
   * ```tsx
   * <Input
   *   testId="login-email-input"
   *   label="Email"
   * />
   * 
   * // In test:
   * await page.getByTestId("login-email-input").fill("user@example.com");
   * ```
   */
  testId?: string;
  
  /**
   * ARIA label for screen readers when visible label is not provided.
   * 
   * **Required if `label` prop is omitted.**
   * Provides an accessible name for the input element.
   * 
   * @example
   * ```tsx
   * <Input
   *   aria-label="Search products"
   *   placeholder="Search..."
   *   leftIcon={<SearchIcon />}
   * />
   * ```
   */
  "aria-label"?: string;
  
  /**
   * Additional ARIA describedby IDs to associate with the input.
   * 
   * Automatically includes error message ID when `error` prop is set.
   * Use this to link additional descriptive elements.
   * 
   * @example
   * ```tsx
   * <Input
   *   label="Password"
   *   aria-describedby="password-requirements"
   * />
   * <div id="password-requirements">
   *   Must be at least 8 characters with 1 number and 1 special character.
   * </div>
   * ```
   */
  "aria-describedby"?: string;
}
