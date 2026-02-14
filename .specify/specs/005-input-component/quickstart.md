# Input Component Quick Start Guide

**Component**: Input  
**Package**: `@tatians-react-ui-lib/ui`  
**Version**: 1.0.0  
**Generated**: 2026-02-14

---

## Overview

The **Input** component is a production-ready, accessible text input abstraction that extends the native HTML `<input>` element with enhanced styling, validation, icons, and state management. It follows the controlled component pattern and integrates seamlessly with the library's design token system and theming.

### Key Features

✅ **4 Visual Variants**: outline, filled, flushed, unstyled  
✅ **3 Size Options**: sm (36px), md (44px), lg (52px)  
✅ **Flexible Label Positioning**: outside, outside-left, inside (floating Material Design)  
✅ **Icon Slots**: left and right icon support  
✅ **Password Visibility Toggle**: Automatic eye icon for password inputs  
✅ **Loading State**: Async validation support with spinner  
✅ **Full Accessibility**: WCAG 2.1 AA compliant, keyboard navigation, screen reader support  
✅ **Theming**: Responds to light/dark mode automatically  
✅ **TypeScript**: Fully typed with comprehensive interfaces  
✅ **Next.js Compatible**: Works with App Router (React Server Components)

---

## Installation

The Input component is included in the main UI package:

```bash
# Using pnpm (recommended)
pnpm add @tatians-react-ui-lib/ui

# Using npm
npm install @tatians-react-ui-lib/ui

# Using yarn
yarn add @tatians-react-ui-lib/ui
```

### Import

```typescript
import { Input } from "@tatians-react-ui-lib/ui";
import "@tatians-react-ui-lib/ui/styles.css"; // Required: includes all component styles
```

### TypeScript Types

```typescript
import type { InputProps, InputSize, InputVariant } from "@tatians-react-ui-lib/ui";
```

---

## Basic Usage

### Simple Text Input

```tsx
import { Input } from "@tatians-react-ui-lib/ui";

function ContactForm() {
  return (
    <Input 
      label="Email Address" 
      type="email" 
      placeholder="john@example.com"
    />
  );
}
```

### Controlled Component Pattern

The Input component follows React's controlled component pattern. The parent component manages the value state:

```tsx
import { useState } from "react";
import { Input } from "@tatians-react-ui-lib/ui";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form>
      <Input
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      
      <Input
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      
      <button type="submit">Sign In</button>
    </form>
  );
}
```

---

## Visual Variants

### Outline (Default)

Visible border with transparent background. Classic form style.

```tsx
<Input 
  variant="outline" 
  label="Username" 
/>
```

### Filled

Subtle background fill with minimal border. Modern, clean aesthetic.

```tsx
<Input 
  variant="filled" 
  label="Search" 
/>
```

### Flushed

Bottom border only (Material Design style). Minimalist appearance.

```tsx
<Input 
  variant="flushed" 
  label="Email" 
/>
```

### Unstyled

No default styles. For complete custom styling control.

```tsx
<Input 
  variant="unstyled" 
  label="Custom Input" 
  className="my-custom-input"
/>
```

---

## Sizes

### Small (36px)

Compact spacing for dense UIs or dashboards.

```tsx
<Input 
  size="sm" 
  label="Compact Input" 
/>
```

### Medium (44px) - Default

Standard size optimized for touch targets (iOS guideline: 44px minimum).

```tsx
<Input 
  size="md" 
  label="Standard Input" 
/>
```

### Large (52px)

Spacious layout for high emphasis or accessibility-focused interfaces.

```tsx
<Input 
  size="lg" 
  label="Large Input" 
/>
```

---

## Label Positioning

### Outside (Default)

Label above input, left-aligned. Classic form layout.

```tsx
<Input 
  label="Full Name" 
  labelPlacement="outside" 
/>
```

### Outside-Left

Label to the left of input. Horizontal form layout.

```tsx
<Input 
  label="Age" 
  labelPlacement="outside-left" 
/>
```

### Inside (Floating)

Material Design floating label animation. Label starts centered, floats to top when focused or has value.

```tsx
<Input 
  label="Email" 
  labelPlacement="inside" 
/>
```

---

## Validation & Error Handling

### With Error Message

```tsx
const [email, setEmail] = useState("");
const [error, setError] = useState("");

function validateEmail(value: string) {
  if (!value) {
    setError("Email is required");
  } else if (!/\S+@\S+\.\S+/.test(value)) {
    setError("Please enter a valid email");
  } else {
    setError("");
  }
}

<Input
  label="Email"
  type="email"
  value={email}
  onChange={(e) => {
    setEmail(e.target.value);
    validateEmail(e.target.value);
  }}
  error={error}
  required
/>
```

### With Helper Text

```tsx
<Input
  label="Username"
  helperText="Must be 3-20 characters (letters, numbers, underscores)"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
/>
```

### Integration with React Hook Form

```tsx
import { useForm } from "react-hook-form";
import { Input } from "@tatians-react-ui-lib/ui";

function SignupForm() {
  const { register, formState: { errors }, handleSubmit } = useForm();

  return (
    <form onSubmit={handleSubmit (onSubmit)}>
      <Input
        label="Email"
        type="email"
        error={errors.email?.message}
        {...register("email", {
          required: "Email is required",
          pattern: {
            value: /\S+@\S+\.\S+/,
            message: "Invalid email format"
          }
        })}
      />
    </form>
  );
}
```

---

## Icons

### Left Icon

```tsx
import { SearchIcon } from "./icons";

<Input
  label="Search"
  leftIcon={<SearchIcon />}
  placeholder="Search products..."
/>
```

### Right Icon

```tsx
import { HelpCircleIcon } from "./icons";

<Input
  label="API Key"
  rightIcon={<HelpCircleIcon />}
  isReadOnly
  value={apiKey}
/>
```

### Multiple Icons (Password + Custom Icon)

For password inputs, custom rightIcon renders to the LEFT of the visibility toggle:

```tsx
import { InfoIcon } from "./icons";

<Input
  type="password"
  label="Password"
  rightIcon={<InfoIcon />} // Renders left of eye toggle
  helperText="Must be at least 8 characters"
/>
```

---

## Password Input

### With Automatic Visibility Toggle

```tsx
<Input
  type="password"
  label="Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  // Eye toggle automatically included
/>
```

### Disable Visibility Toggle

For high-security contexts where password should never be visible:

```tsx
<Input
  type="password"
  label="Master Password"
  disableVisibilityToggle
  value={masterPassword}
  onChange={(e) => setMasterPassword(e.target.value)}
/>
```

---

## Loading State

For async validation (e.g., checking username availability, API calls):

```tsx
const [username, setUsername] = useState("");
const { isLoading, error } = useUsernameAvailability(username);

<Input
  label="Username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  isLoading={isLoading}
  error={error}
  helperText={isLoading ? "Checking availability..." : "Choose a unique username"}
/>
```

**Note**: The input remains interactive during loading (not disabled). The loading spinner appears in the rightIcon slot.

---

## State Management

### Disabled

Completely non-interactive. Can't receive focus, can't be edited.

```tsx
<Input
  label="Account Type"
  value="Premium"
  isDisabled
/>
```

### Read-Only

Focusable and text can be selected/copied, but not editable. Useful for displaying system-generated values (IDs, API keys, etc.).

```tsx
<Input
  label="Transaction ID"
  value="TXN-2024-001234"
  isReadOnly
  helperText="Copy this ID for your records"
/>
```

### Required

Shows asterisk indicator and sets native required attribute.

```tsx
<Input
  label="Email"
  type="email"
  required
/>
```

---

## Accessibility

### With Visible Label (Preferred)

```tsx
<Input
  label="Email Address"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

### Without Visible Label (Use aria-label)

For inputs like search bars where a visible label might be redundant:

```tsx
<Input
  aria-label="Search products"
  placeholder="Search..."
  leftIcon={<SearchIcon />}
/>
```

### Linking Additional Descriptions

```tsx
<>
  <Input
    label="Password"
    type="password"
    aria-describedby="password-requirements"
  />
  
  <div id="password-requirements" className="text-sm text-muted">
    Password must contain:
    <ul>
      <li>At least 8 characters</li>
      <li>1 uppercase letter</li>
      <li>1 number</li>
      <li>1 special character</li>
    </ul>
  </div>
</>
```

---

## Advanced Patterns

### With Ref (Programmatic Focus)

```tsx
import { useRef } from "react";

function SearchForm() {
  const inputRef = useRef<HTMLInputElement>(null);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <>
      <Input
        ref={inputRef}
        label="Search"
        placeholder="Search products..."
      />
      <button onClick={focusInput}>Focus Search</button>
    </>
  );
}
```

### Debounced Input (Performance)

For expensive operations like API calls:

```tsx
import { useState, useEffect } from "react";
import { useDebounce } from "./hooks/useDebounce";

function UserSearch() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm, 500);

  useEffect(() => {
    if (debouncedSearchTerm) {
      // Perform API call
      searchUsers(debouncedSearchTerm);
    }
  }, [debouncedSearchTerm]);

  return (
    <Input
      label="Search Users"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      leftIcon={<SearchIcon />}
    />
  );
}
```

### Multi-Step Form with Validation

```tsx
function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    email: "",
    username: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  return (
    <>
      {step === 1 && (
        <Input
          label="Email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          error={errors.email}
          required
        />
      )}

      {step === 2 && (
        <Input
          label="Username"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          error={errors.username}
          required
        />
      )}

      {step === 3 && (
        <Input
          type="password"
          label="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          error={errors.password}
          required
        />
      )}
    </>
  );
}
```

---

## Styling Customization

### Using CSS Variables

Override design tokens globally or per-component:

```css
/* Global theme override */
:root {
  --ui-input-border-color: #3b82f6;
  --ui-input-focus-color: #2563eb;
}

/* Per-component override */
.my-custom-form .ui-input {
  --ui-input-border-radius: 12px;
}
```

### Custom Class Names

```tsx
<Input
  label="Custom Styled Input"
  className="my-custom-input"
/>
```

```css
/* Target specific elements */
.my-custom-input .ui-input__field {
  font-family: 'Courier New', monospace;
}

.my-custom-input .ui-input__label {
  font-weight: 600;
}
```

---

## E2E Testing

### With Default Test ID

```tsx
<Input label="Email" value={email} onChange={handleChange} />
```

```typescript
// In Playwright test:
await page.getByTestId("ui-input").fill("test@example.com");
```

### With Custom Test ID

```tsx
<Input 
  testId="login-email-input"
  label="Email"
  value={email}
  onChange={handleChange}
/>
```

```typescript
// In Playwright test:
await page.getByTestId("login-email-input").fill("user@example.com");
await page.getByTestId("login-email-input").press("Enter");
```

### Testing Password Toggle

```typescript
// Click the eye icon to reveal password
await page.locator(".ui-input__password-toggle").click();

// Verify input type changed to "text"
const inputType = await page.getByTestId("ui-input").getAttribute("type");
expect(inputType).toBe("text");
```

---

## Common Recipes

### Search Bar

```tsx
<Input
  aria-label="Search"
  placeholder="Search..."
  leftIcon={<SearchIcon />}
  variant="filled"
  size="sm"
/>
```

### Login Form

```tsx
<form onSubmit={handleLogin}>
  <Input
    label="Email"
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
  />
  
  <Input
    label="Password"
    type="password"
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    required
  />
  
  <button type="submit">Sign In</button>
</form>
```

### Settings Form (Horizontal Layout)

```tsx
<div className="settings-form">
  <Input
    label="Display Name"
    labelPlacement="outside-left"
    value={displayName}
    onChange={(e) => setDisplayName(e.target.value)}
  />
  
  <Input
    label="Email"
    labelPlacement="outside-left"
    type="email"
    value={email}
    isReadOnly
  />
  
  <Input
    label="API Key"
    labelPlacement="outside-left"
    value={apiKey}
    isReadOnly
    helperText="Read-only for security"
  />
</div>
```

### Async Validation

```tsx
function UsernameInput() {
  const [username, setUsername] = useState("");
  const [isChecking, setIsChecking] = useState(false);
  const [error, setError] = useState("");

  const checkUsername = async (value: string) => {
    setIsChecking(true);
    setError("");
    
    try {
      const available = await api.checkUsernameAvailability(value);
      if (!available) {
        setError("Username already taken");
      }
    } catch (err) {
      setError("Failed to check availability");
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <Input
      label="Username"
      value={username}
      onChange={(e) => {
        setUsername(e.target.value);
        checkUsername(e.target.value);
      }}
      isLoading={isChecking}
      error={error}
      helperText="Choose a unique username"
    />
  );
}
```

---

## Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile Safari (iOS 14+)
- ✅ Chrome Android

The component uses standard web APIs and CSS features with broad support. Floating label animation uses CSS transforms (GPU-accelerated).

---

## Performance Tips

1. **Debounce expensive operations**: For async validation or API calls, debounce the onChange handler (500ms recommended).

2. **Memoize icon components**: If passing complex icon components, memoize them to avoid re-renders.

   ```tsx
   const searchIcon = useMemo(() => <SearchIcon />, []);
   <Input leftIcon={searchIcon} />
   ```

3. **Form libraries**: Use React Hook Form or Formik for forms with many inputs to optimize re-renders.

4. **Controlled vs uncontrolled**: For simple forms, consider using `defaultValue` instead of `value` + `onChange` (uncontrolled) to reduce re-renders.

---

## Troubleshooting

### Input not receiving focus

**Issue**: Clicking input doesn't focus it.  
**Solution**: Check if `isDisabled` prop is set to `true`.

### Label not associated with input

**Issue**: Clicking label doesn't focus input.  
**Solution**: Ensure you're providing the `label` prop. If using custom markup, check `htmlFor` and `id` attributes match.

### Error message not announced by screen reader

**Issue**: Screen reader doesn't read error when it appears.  
**Solution**: The component automatically sets `role="alert"` and `aria-live="polite"` on error messages. Ensure you're passing the `error` prop as a string.

### Password toggle not working

**Issue**: Eye icon doesn't toggle password visibility.  
**Solution**: 
- Ensure `type="password"` is set
- Check if `disableVisibilityToggle` is not set to `true`
- Verify you're passing `value` and `onChange` props (controlled component)

### Floating label not animating

**Issue**: Label doesn't float when input is focused or has value.  
**Solution**: 
- Ensure `labelPlacement="inside"` is set
- Check that you're using controlled component pattern (value + onChange)
- Verify CSS is imported: `import "@tatians-react-ui-lib/ui/styles.css"`

---

## TypeScript Usage

### Typing Event Handlers

```tsx
import type { ChangeEvent } from "react";

const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value);
};

<Input onChange={handleChange} />
```

### Typing Ref

```tsx
import { useRef } from "react";

const inputRef = useRef<HTMLInputElement>(null);

<Input ref={inputRef} />
```

### Extending InputProps

```tsx
import type { InputProps } from "@tatians-react-ui-lib/ui";

interface CustomInputProps extends InputProps {
  customProp?: string;
}

function CustomInput(props: CustomInputProps) {
  const { customProp, ...inputProps } = props;
  return <Input {...inputProps} />;
}
```

---

## Related Components

- **Button**: For form submission actions
- **ThemeProvider**: For theming and dark mode support
- **ThemeToggle**: For allowing users to switch themes

---

## API Reference

For complete API documentation, see:
- [InputProps.ts](./contracts/InputProps.ts) - Full props interface with JSDoc
- [InputClasses.ts](./contracts/InputClasses.ts) - CSS class documentation
- [data-model.md](./data-model.md) - Type definitions and state model

---

## Support

For issues, questions, or contributions, please visit the project repository or consult the main documentation.

**Happy building! 🚀**
