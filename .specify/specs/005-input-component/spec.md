# Feature Specification: Reusable Input Component

**title**: Reusable Input Component
**Feature Branch**: `feat/005-input-component`  
**Created**: 2026-02-14  
**Version**: 1.0.0 
**Status**: Completed 

# Specification: Reusable Input Component

## 1. Context and Purpose
This specification defines a fundamental `Input` component for the UI library. The goal is to standardize data entry throughout the application, ensuring visual consistency, native accessibility, and ease of use for developers. This component acts as an abstraction over the native HTML `<input>` element, enriching it with styling capabilities, validation, and icons, without sacrificing native semantics.

## Clarifications

### Session 2026-02-14
- Q: The specification mixes Spanish and English throughout. Should we use Spanish exclusively, English exclusively, or keep the mixed format? → A: Use English for all technical documentation and code; Spanish only for user-facing UI strings
- Q: For password inputs, what happens when a custom rightIcon is provided alongside the automatic visibility toggle button? → A: Allow both: render custom rightIcon to the left of the password toggle button (both visible)
- Q: When labelPlacement="inside", what is the exact animation behavior for the label? → A: Float label: Initially centered, moves to top-left corner and shrinks on focus/value (Material Design standard)
- Q: What are the specific height values for the size variants (sm, md, lg)? → A: sm=36px, md=44px, lg=52px (balanced, follows 8px grid with good touch targets)
- Q: Should the input support a loading state for async operations (e.g., API validation)? → A: Add optional isLoading prop that shows a spinner in the rightIcon slot, compatible with password toggle

## 2. User Stories

### Story 1: Data Entry and Control
**As** an end user,
**I want** to enter and modify text in a clearly identified field,
**So that** I can provide necessary information to the system (e.g., contact forms, search).

### Story 2: Visual Feedback and States
**As** a user,
**I want** to clearly distinguish whether a field is enabled, disabled, or read-only,
**So that** I know whether I'm expected to enter data, wait, or only copy existing information.

**Acceptance Criteria:**
*   [x] **Disabled State:** The input has reduced opacity and the cursor shows "not-allowed". It does not receive focus when navigating with Tab.
*   [x] **ReadOnly State:** The input appears as a normal text field (or with a subtly different background), the cursor is a text selection cursor ("text"), and the user **can** select it and copy its content.

### Story 3: Information Copying (ReadOnly Specific)
**As** a user handling sensitive or system-generated data (e.g., API Keys, transaction IDs),
**I want** a field that allows me to view and copy the value but prevents me from accidentally modifying it,
**So that** I can ensure data integrity without losing the ability to use it elsewhere.

**Acceptance Criteria:**
*   [x] When the `isReadOnly` property is set, the input allows keyboard navigation (is "focusable").
*   [x] The user can execute the copy command (Ctrl+C / Cmd+C) on the selected text.
*   [x] Attempting to type in the field does not alter the value and does not trigger change events (`onChange`).
*   [x] (Optional) Should maintain high color contrast (unlike `disabled`) to facilitate reading.

### Story 4: Accessibility and Inclusion
**As** a user navigating with keyboard or screen reader,
**I want** the field to correctly announce its label and errors,
**So that** I can complete forms without relying exclusively on vision.

### Story 5: Adaptability and Information Density
**As** a developer building interfaces with different information densities (e.g., dense dashboards vs. spacious marketing pages),
**I want** to configure the component size through a standardized property,
**So that** the form adjusts harmoniously to the available space and the visual hierarchy of the rest of the page.

**Acceptance Criteria**:
*   [x] **Size Scale**: The component must implement three mandatory size variants: small, medium, and large.
*   [x] **Vertical Consistency**: When placing multiple inputs of different sizes side by side (or in rows), they should align correctly with other interface elements using the same scale.
*   [x] **Visual Impact**: Changing the size should proportionally affect the total field height, internal spacing (padding), and typography size of the text and placeholder.

### Story 6: Password Entry and Security
**As** a user entering credentials or sensitive data,
**I want** characters to be hidden by default but have the option to reveal them momentarily,
**So that** I can protect my privacy from nearby observers ("shoulder surfing") while verifying I haven't made typing errors.

**Acceptance Criteria:**
*   [x] **Default Masking:** When using the component with `type="password"`, characters should render as dots or asterisks immediately.
*   [x] **Visibility Toggle:** Should include an interactive button (eye icon) inside the input (on the right) that allows toggling between viewing plain text and hiding it.
    *   *Behavior:* When clicked, the input `type` dynamically changes from `"password"` to `"text"` and vice versa.
*   [x] **Toggle Accessibility:** The password reveal button must be keyboard-operable (`Tab` + `Enter/Space`) and have a dynamically changing `aria-label` (e.g., "Show password" / "Hide password").
*   [x] **Password Managers:** The input must not block native browser functions or extensions for password auto-completion.

### Story 7: Layout Flexibility and Labels
**As** a designer laying out complex forms (e.g., dense admin panels vs. minimalist login forms),
**I want** to control the label position relative to the input field through a configuration property,
**So that** I can optimize vertical or horizontal space usage according to the page context without rewriting external CSS.

**Acceptance Criteria:**
*   [x] **Strict Positioning:** The component must alter its visual structure according to the chosen configuration, moving the DOM node or applying utility classes to relocate the label text.
*   [x] **Vertical Alignment:** In outside-left mode, the label text should be vertically aligned with the input text (baseline or center), not with the container's top edge.
*   [x] **Animation/Transition (Inside Mode):** If inside is selected, the label implements a floating label pattern (Material Design standard):
    *   Initial state (unfocused, empty): Label is centered vertically within the input, acts as placeholder
    *   Active state (focused or has value): Label animates to top-left corner of the input container, scales down to ~75% of original size
    *   Transition should be smooth (CSS transition ~200-300ms)
    *   Must maintain sufficient padding-top in the input to prevent text overlap with the floated label

## 3. Functional Requirements

### FR-01: Component Interface (API Surface)
The component must expose an interface that controls appearance and behavior without exposing the internal complexity of styles.
*   **Variants (`variant`):** Must support at least 4 visual styles:
    *   `outline`: Visible border (Default).
    *   `filled`: Background with subtle contrast.
    *   `flushed`: Bottom border only (material style).
    *   `unstyled`: No base styles, for total customization.
*   **Sizes (`size`):** Must support `sm` (compact), `md` (standard), and `lg` (large), affecting padding, font size, and total height:
    *   `sm`: 36px height (compact interfaces, high data density)
    *   `md`: 44px height (default, standard for most forms)
    *   `lg`: 52px height (spacious layouts, visual emphasis)
    *   These values follow an 8px grid system for consistency with the design system.
*   **Icon Slots:** Must allow injection of visual elements (icons) both to the left (`leftIcon`) and right (`rightIcon`) of the text.
*   **Edit Control:**
    *   `isDisabled` (boolean): Completely blocks interaction.
    *   `isReadOnly` (boolean): Allows focus and selection, blocks editing.
    *   `isLoading` (boolean): Shows a loading spinner in the rightIcon position. Compatible with password toggle (spinner appears to the left of toggle). Does not block user input.
    *   *Note:* If both `isDisabled` and `isReadOnly` are true, `isDisabled` takes precedence.
*   **Property `type`:**
    *   Must accept standard HTML values: `"text"`, `"password"`, `"email"`, `"search"`, `"tel"`, `"url"`.
    *   *Password Toggle Behavior:* If `type="password"`, the component automatically renders a visibility toggle button on the far right. If a custom `rightIcon` is also provided, it renders to the left of the password toggle (both icons are visible). The toggle can be disabled via `disableVisibilityToggle` prop if needed.
*   **Size Property (size):** The component must accept a configuration property for size that restricts values to a strict enumerated list. Required values:
    *  sm (Small): 36px total height. For compact interfaces or high data density.
    *  md (Medium): 44px total height. Default value. Standard for most forms.
    *  lg (Large): 52px total height. For interfaces with ample space or visual emphasis.
    ◦ Restriction: The type system must not allow arbitrary values outside this list to ensure design system consistency.
    ◦ Height values follow an 8px grid system and include border width in the total height calculation.
*   **Border Radius Property (radius):** The component must expose a property to control corner curvature. Required values (Scale) are:
    *  none: Completely straight corners (0px).
    *  sm: Subtle rounding.
    *  md: Standard rounding (default value).
    *  lg: Pronounced rounding.
    *  full: Complete semicircular borders ("capsule" or "pill" style).
    ◦ Restriction: This property must work independently of the chosen size or variant.
*   **Label Placement Property (labelPlacement):** The component must accept a required property (with a default value) that determines position. Required values are:
    *  outside: (Default value) The label appears above the input, left-aligned. Classic standard.
    *   outside-top: The label appears above but with greater separation or distinct visual hierarchy (according to design tokens).
    *  outside-left: The label appears to the left of the input (useful for horizontal layouts or profile settings).
    *  inside: The label renders inside the input container.
    ◦ Technical Restriction: The inside mode may require the input to automatically increase its height (pt padding-top) to accommodate the text. The implementation must handle this spacing calculation automatically.

### FR-02: State Management and Validation
The component must visually reflect state changes through explicit props:
*   **Error State (`error`):** If it receives an error message, the border should change to the semantic "danger/error" color and the message should render below the input.
*   **Loading State (`isLoading`):** If true, displays an animated spinner icon in the rightIcon slot. The input remains interactive (not disabled). If `type="password"`, the spinner appears to the left of the visibility toggle.
*   **Required Fields (`required`):** If true, should display a visual indicator (asterisk) on the label.
*   **Disabled (`disabled`) and Read-only (`readOnly`):** Must block user interaction and apply reduced opacity styles or specific cursor.

### FR-03: Composition and Events
*   **Event Propagation:** The component must expose all native HTML input events (e.g., `onChange`, `onBlur`, `onFocus`, `onKeyDown`).
*   **Forward Ref:** Must implement `forwardRef` to allow the parent component to obtain direct access to the input DOM node (necessary for programmatic focus management).

## 4. Non-Functional and Design Requirements

### NFR-01: Design Token Integration
The component must not use hardcoded values (e.g., `px`, hex codes). It must strictly consume design system tokens defined in the `Constitution` or Theming system:
*   Colors (semantic surface, border, and text).
*   Spacing (padding based on system scale).
*   Typography and Border radii.

### NFR-02: Accessibility (A11y)
*   Must comply with **WCAG 2.1 AA**.
*   If a `label` is provided, it must be linked to the input via `id` and `htmlFor`.
*   If there is an error message, the input must have `aria-invalid="true"` and `aria-describedby` pointing to the error message ID.

## 5. Edge Cases
These scenarios must be considered during implementation to avoid common bugs:
*   **Icons + Text:** Ensure that user-typed text does not visually overlap with left or right icons (there must be dynamic internal padding).
*   **Long Texts:** The `helperText` or `error` message should not break the layout if very long; they should wrap.
*   **Omitted Labels:** If the component is used without a visible label (e.g., in a search bar), it should support `aria-label` to maintain accessibility.
*   **Browser Autofill:** Browser styles for auto-completion (Chrome's default blue/yellow background) should not break the component's aesthetics (e.g., `filled` variant).
*   **Loading + Password Toggle:** When both `isLoading={true}` and `type="password"`, ensure proper spacing and z-index so both the spinner and eye icon are visible and clickable.
*   **Loading + Custom rightIcon:** The loading spinner should take precedence over custom rightIcon when `isLoading={true}`.

## 6. Acceptance Criteria (Checklist)
*   [x] The component correctly renders the 4 variants and 3 sizes.
*   [x] When passing `leftIcon`, the input text shifts to avoid overlap.
*   [x] The component is fully keyboard-navigable (Tab, visible focus ring).
*   [x] Colors automatically respond to theme changes (Light/Dark).
*   [x] The component respects the Design Token and Theming System.
*   [x] The component follows the simplified BEM class convention (`.ui-component`).
*   [x] The component is responsive (adapts to different viewports).
*   [x] All visual properties use CSS tokens (`--ui-*`).
*   [x] Loading state displays animated spinner in rightIcon slot without blocking input.
*   [x] Loading spinner is compatible with password toggle (both visible when active).
*   [x] Documented in Storybook.
*   [x] Usage examples in the demo app (`apps/demo/src/App.tsx`).
*   [x] The component is exported from `packages/ui/src/index.ts`.
*   [x] Unit tests exist covering error, disabled, readonly, and loading states.
*   [x] The component is documented with interactive examples (Storybook/Docs).
*   [x] README.md updated (if applicable to the component).

