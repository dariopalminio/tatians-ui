# Technical Research: Input Component Implementation Patterns

**Date**: 2026-02-14  
**Feature**: Input Component  
**Branch**: `feat/005-input-component`

---

## RT-01: Floating Label Animation Patterns

### Question
What are the established CSS techniques for implementing Material Design floating labels without JavaScript animation libraries?

### Answer

The floating label pattern uses CSS transforms and transitions triggered by `:focus` and data attributes. The key technique involves:

1. **State Management via Data Attributes**: Use `data-has-value` to track whether input has content
2. **Transform-based Animation**: Translate and scale the label
3. **Sibling Selector Pattern**: Use `:focus` + sibling selector for immediate feedback

#### Implementation Pattern

```css
/* Container must be position: relative */
.ui-input-wrapper {
  position: relative;
  padding-top: 1.25rem; /* Space for floated label */
}

/* Label positioned absolutely, centered initially */
.ui-input-wrapper__label--floating {
  position: absolute;
  left: 0.75rem; /* Match input padding */
  top: 50%;
  transform: translateY(-50%);
  transform-origin: left center;
  pointer-events: none; /* Allow clicks to pass through */
  transition: 
    transform 200ms cubic-bezier(0.4, 0, 0.2, 1),
    font-size 200ms cubic-bezier(0.4, 0, 0.2, 1),
    color 200ms cubic-bezier(0.4, 0, 0.2, 1);
  color: var(--ui-fg-muted);
  font-size: var(--ui-font-size-sm);
  background: transparent;
}

/* Floated state: triggered by focus OR has-value */
.ui-input-wrapper__input:focus ~ .ui-input-wrapper__label--floating,
.ui-input-wrapper[data-has-value="true"] .ui-input-wrapper__label--floating {
  transform: translateY(-2rem) scale(0.75); /* Move up and shrink */
  color: var(--ui-border-focus);
  font-size: var(--ui-font-size-xs);
}

/* Input must have padding-top to prevent text overlap */
.ui-input-wrapper__input {
  padding-top: 1.25rem;
  padding-bottom: 0.5rem;
  padding-left: 0.75rem;
  padding-right: 0.75rem;
}
```

#### React Integration

```tsx
const [hasValue, setHasValue] = useState(!!value);

const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  const newValue = e.target.value;
  setHasValue(newValue.length > 0);
  onChange?.(e);
};

return (
  <div 
    className="ui-input-wrapper" 
    data-has-value={hasValue || undefined}
  >
    <input
      className="ui-input-wrapper__input"
      value={value}
      onChange={handleChange}
      id={inputId}
    />
    <label 
      htmlFor={inputId}
      className="ui-input-wrapper__label--floating"
    >
      {label}
    </label>
  </div>
);
```

### Accessibility Considerations

1. **Label Association**: Always use `htmlFor` to associate label with input
2. **Pointer Events**: Set `pointer-events: none` on floating label to ensure clicks reach input
3. **Color Contrast**: Ensure muted label color meets WCAG AA (4.5:1 for small text)
4. **Screen Readers**: Floating labels work correctly with screen readers since they're real `<label>` elements

### Performance

- **GPU Acceleration**: `transform` and `opacity` are GPU-accelerated properties
- **Avoid Layout Thrash**: Don't animate `top`, `left`, `font-size` directly—use `transform: scale()` instead
- **Timing Function**: `cubic-bezier(0.4, 0, 0.2, 1)` (Material Design standard) provides smooth deceleration

### Browser Compatibility

- **Supported**: All modern browsers (Chrome 26+, Firefox 16+, Safari 9+, Edge 12+)
- **Fallback**: For IE11, label remains visible but doesn't animate (graceful degradation)

### Recommended Values

| Property | Value | Rationale |
|----------|-------|-----------|
| Duration | `200ms` | Fast enough to feel responsive, slow enough to be perceptible |
| Scale | `0.75` (75%) | Maintains readability while saving space |
| Vertical offset | `-2rem` | Clears input text with visual breathing room |
| Timing | `cubic-bezier(0.4, 0, 0.2, 1)` | Material Design standard easing |

---

## RT-02: Password Visibility Toggle Icon Standards

### Question
What are the standard accessibility patterns and icon conventions for password visibility toggles?

### Answer

Password visibility toggles follow established WCAG 2.1 patterns for interactive controls within form fields.

#### Icon Standards

**Recommended Icons**:
- **Hidden State** (password masked): 👁️ Eye icon (show password)
- **Visible State** (password revealed): 👁️‍🗨️ Eye with slash/strike (hide password)

**SVG Implementation**:

```tsx
// Eye icon (show)
const EyeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path 
      d="M12 5C7 5 2.73 8.11 1 12.5 2.73 16.89 7 20 12 20s9.27-3.11 11-7.5C21.27 8.11 17 5 12 5zm0 12.5c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" 
      fill="currentColor"
    />
    <circle cx="12" cy="12.5" r="2.5" fill="currentColor"/>
  </svg>
);

// Eye slash icon (hide)
const EyeSlashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path 
      d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46A11.804 11.804 0 001 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z" 
      fill="currentColor"
    />
  </svg>
);
```

#### Accessibility Implementation

```tsx
const [isPasswordVisible, setIsPasswordVisible] = useState(false);
const inputType = isPasswordVisible ? 'text' : 'password';

const toggleVisibility = () => {
  setIsPasswordVisible(prev => !prev);
};

return (
  <div className="ui-input-wrapper">
    <input
      type={inputType}
      aria-describedby="password-visibility-description"
    />
    <button
      type="button"
      onClick={toggleVisibility}
      aria-label={isPasswordVisible ? 'Hide password' : 'Show password'}
      aria-pressed={isPasswordVisible}
      className="ui-input__visibility-toggle"
      tabIndex={0}
    >
      {isPasswordVisible ? <EyeSlashIcon /> : <EyeIcon />}
    </button>
    <span id="password-visibility-description" className="sr-only">
      Password is currently {isPasswordVisible ? 'visible' : 'hidden'}
    </span>
  </div>
);
```

#### ARIA Attributes

| Attribute | Value | Purpose |
|-----------|-------|---------|
| `aria-label` | "Show password" / "Hide password" | Describes button action |
| `aria-pressed` | `true` / `false` | Indicates toggle state |
| `aria-describedby` | Reference to description | Associates explanation with input |
| `aria-hidden="true"` | On SVG icons | Prevents screen reader from announcing decorative icons |

#### Keyboard Interaction

1. **Tab Navigation**: Button must be in tab order (`tabIndex={0}`)
2. **Activation**: `Enter` or `Space` key toggles visibility
3. **Focus Management**: Focus remains on toggle button after click (don't move to input)

```tsx
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleVisibility();
  }
};

<button
  onKeyDown={handleKeyDown}
  onClick={toggleVisibility}
  // ... other props
/>
```

#### Focus Management Best Practices

1. **Visible Focus Indicator**: Ensure toggle button has clear focus ring
2. **Focus Trap**: Don't trap focus within input—allow natural tab flow
3. **Focus Restoration**: After toggling, focus can remain on button (user expectation)

```css
.ui-input__visibility-toggle:focus-visible {
  outline: 2px solid var(--ui-border-focus);
  outline-offset: 2px;
}
```

#### Security Considerations

1. **Type Attribute**: Toggle between `type="password"` and `type="text"` on the same input
2. **Password Managers**: Don't interfere with browser/extension autofill
3. **Copy Protection**: Consider `autocomplete="current-password"` or `autocomplete="new-password"`

---

## RT-03: Loading State Icon in Input Fields

### Question
What are the best practices for loading indicators within form inputs without blocking interaction?

### Answer

Loading states in inputs indicate async operations (API validation, autocomplete) without disabling the field.

#### CSS Animation Pattern

**Spinner Implementation** (Pure CSS):

```css
@keyframes ui-input-spinner {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.ui-input__loading-spinner {
  display: inline-block;
  width: 1rem;
  height: 1rem;
  border: 2px solid var(--ui-border-subtle);
  border-top-color: var(--ui-border-focus);
  border-radius: 50%;
  animation: ui-input-spinner 0.8s linear infinite;
}

/* Reduced motion support */
@media (prefers-reduced-motion: reduce) {
  .ui-input__loading-spinner {
    animation: none;
    border-top-color: var(--ui-border-default);
    opacity: 0.6;
  }
}
```

#### Positioning Strategy

**Absolute Positioning** (recommended for inputs):

```css
.ui-input-wrapper {
  position: relative;
}

.ui-input__loading-spinner {
  position: absolute;
  right: 0.75rem; /* Match input padding */
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none; /* Don't block input interaction */
  z-index: 1; /* Above input, below other icons */
}

/* Adjust input padding when loading */
.ui-input-wrapper[data-loading="true"] .ui-input-wrapper__input {
  padding-right: 2.5rem; /* Make room for spinner */
}
```

#### React Implementation

```tsx
interface InputProps {
  isLoading?: boolean;
  rightIcon?: React.ReactNode;
  // ... other props
}

const Input = ({ isLoading, rightIcon, ...props }: InputProps) => {
  return (
    <div 
      className="ui-input-wrapper" 
      data-loading={isLoading || undefined}
    >
      <input className="ui-input-wrapper__input" {...props} />
      
      {isLoading && (
        <span 
          className="ui-input__loading-spinner"
          role="status"
          aria-label="Loading"
        />
      )}
      
      {!isLoading && rightIcon && (
        <span className="ui-input__right-icon">
          {rightIcon}
        </span>
      )}
    </div>
  );
};
```

#### Z-Index Layering

| Element | Z-Index | Rationale |
|---------|---------|-----------|
| Input (base) | `auto` | Base layer |
| Loading spinner | `1` | Above input, below interactive icons |
| Interactive icons | `2` | Must be clickable |
| Floating label | `0` | Behind input (if overlapping) |

#### Accessibility Announcements

**Live Region Pattern**:

```tsx
const [isLoading, setIsLoading] = useState(false);
const [loadingMessage, setLoadingMessage] = useState('');

useEffect(() => {
  if (isLoading) {
    setLoadingMessage('Validating input...');
  } else {
    setLoadingMessage('Validation complete');
  }
}, [isLoading]);

return (
  <>
    <div className="ui-input-wrapper">
      {/* Input elements */}
    </div>
    
    {/* Announce to screen readers */}
    <div 
      role="status" 
      aria-live="polite" 
      aria-atomic="true"
      className="sr-only"
    >
      {loadingMessage}
    </div>
  </>
);
```

#### Performance Considerations

1. **CSS Animation vs JS**: CSS animations are GPU-accelerated (prefer CSS)
2. **Animation Duration**: `0.8s` to `1.2s` per rotation (not too fast/slow)
3. **Pause on Interaction**: Don't pause spinner—indicates background work

#### Alternative Patterns

**Dots Animation** (for compact spaces):

```css
@keyframes ui-input-dots {
  0%, 20% { content: '.'; }
  40% { content: '..'; }
  60%, 100% { content: '...'; }
}

.ui-input__loading-dots::after {
  content: '.';
  animation: ui-input-dots 1.5s infinite;
}
```

#### Recommended Timing

| Property | Value | Rationale |
|----------|-------|-----------|
| Duration | `0.8s` | Smooth rotation, perceptible motion |
| Easing | `linear` | Continuous rotation speed |
| Size | `1rem` (16px) | Visible but not overwhelming |
| Border width | `2px` | Clear at small sizes |

---

## RT-04: Multi-Icon Layout Pattern

### Question
What is the optimal layout strategy when multiple icons need to coexist in the rightIcon slot?

### Answer

When password toggle, loading spinner, and custom icons need to coexist, use a **flexbox container with priority-based ordering**.

#### Layout Strategy

**DOM Structure**:

```tsx
<div className="ui-input-wrapper">
  <input className="ui-input-wrapper__input" />
  
  <div className="ui-input__icons-group">
    {/* Order: custom icon → loading → password toggle */}
    {customRightIcon && (
      <span className="ui-input__icon ui-input__icon--custom">
        {customRightIcon}
      </span>
    )}
    
    {isLoading && (
      <span className="ui-input__icon ui-input__icon--loading">
        <LoadingSpinner />
      </span>
    )}
    
    {type === 'password' && (
      <button className="ui-input__icon ui-input__icon--toggle">
        <PasswordToggle />
      </button>
    )}
  </div>
</div>
```

#### CSS Implementation

```css
.ui-input__icons-group {
  position: absolute;
  right: 0;
  top: 0;
  height: 100%;
  display: flex;
  align-items: center;
  gap: 0.25rem; /* 4px spacing between icons */
  padding-right: 0.75rem; /* Match input padding */
  pointer-events: none; /* Allow input to be clickable */
}

.ui-input__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 1.25rem; /* 20px icon size */
  height: 1.25rem;
  flex-shrink: 0; /* Prevent icon squishing */
  pointer-events: auto; /* Re-enable for interactive icons */
}

/* Interactive icon (button) */
.ui-input__icon--toggle {
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  color: var(--ui-fg-muted);
  transition: color 150ms ease;
}

.ui-input__icon--toggle:hover {
  color: var(--ui-fg-default);
}

.ui-input__icon--toggle:focus-visible {
  outline: 2px solid var(--ui-border-focus);
  outline-offset: 2px;
  border-radius: 0.125rem; /* 2px */
}

/* Loading spinner (non-interactive) */
.ui-input__icon--loading {
  pointer-events: none;
  color: var(--ui-border-focus);
}

/* Custom icon (non-interactive by default) */
.ui-input__icon--custom {
  pointer-events: auto; /* Allow custom icons to be interactive if needed */
  color: var(--ui-fg-muted);
}
```

#### Input Padding Adjustment

**Dynamic padding based on icon count**:

```tsx
const calculateRightPadding = () => {
  let iconCount = 0;
  
  if (customRightIcon) iconCount++;
  if (isLoading) iconCount++;
  if (type === 'password') iconCount++;
  
  // Base padding (12px) + (icon size 20px + gap 4px) * count
  const padding = 12 + (iconCount * 24);
  return `${padding}px`;
};

<input 
  style={{ paddingRight: calculateRightPadding() }}
  className="ui-input-wrapper__input"
/>
```

**CSS Custom Property Approach** (preferred):

```tsx
<div 
  className="ui-input-wrapper"
  style={{ '--icon-count': iconCount } as React.CSSProperties}
>
  <input className="ui-input-wrapper__input" />
  {/* icons */}
</div>
```

```css
.ui-input-wrapper__input {
  /* Default padding-right */
  padding-right: 0.75rem;
  
  /* Dynamic adjustment */
  padding-right: calc(0.75rem + (var(--icon-count, 0) * 1.5rem));
}
```

#### Z-Index Layering

```css
.ui-input-wrapper {
  position: relative;
  z-index: 0; /* Establish stacking context */
}

.ui-input-wrapper__input {
  position: relative;
  z-index: 1; /* Above background */
}

.ui-input__icons-group {
  position: absolute;
  z-index: 2; /* Above input */
}

.ui-input__icon {
  position: relative;
  z-index: auto; /* Inherit from parent */
}
```

#### Flexbox vs Absolute Positioning

**Comparison**:

| Approach | Pros | Cons | Recommendation |
|----------|------|------|----------------|
| **Flexbox** (on container) | Automatic spacing, responsive | Complex with absolute positioning | ✅ Use for icon group |
| **Absolute positioning** (each icon) | Precise control | Manual spacing calculations | ❌ Harder to maintain |

**Best Practice**: Use absolute positioning for the **icons group container**, then flexbox **within** the container.

#### Icon Priority Order

**Right-to-left rendering order**:

1. **Password Toggle** (rightmost) — Always visible for password inputs
2. **Loading Spinner** — Temporary, high priority
3. **Custom Icon** (leftmost) — User-defined, lowest priority

This ensures password toggle is always in the same position (muscle memory).

#### Spacing Recommendations

| Measurement | Value | Rationale |
|-------------|-------|-----------|
| Icon size | `20px` (1.25rem) | Touch-friendly, not overwhelming |
| Gap between icons | `4px` (0.25rem) | Tight grouping, clear separation |
| Right padding | `12px` (0.75rem) | Consistent with left padding |
| Input right-padding adjustment | `12px + (icons × 24px)` | Icon size + gap per icon |

---

## RT-05: Browser Autofill Styling Override

### Question
How to prevent browser autofill styles from breaking the filled variant aesthetic?

### Answer

Browser autofill applies aggressive styles that can break custom designs. The solution involves targeting pseudo-classes and using `!important` strategically.

#### The Problem

When browsers autofill forms:
- **Chrome/Edge**: Applies yellow background (`#e8f0fe` or `#faffbd`)
- **Firefox**: Applies subtle background tint
- **Safari**: Applies background color change

These styles have **very high specificity** and persist even after user interaction.

#### Solution Pattern

**Webkit-based Browsers** (Chrome, Edge, Safari):

```css
/* Target autofill state */
.ui-input-wrapper__input:-webkit-autofill,
.ui-input-wrapper__input:-webkit-autofill:hover,
.ui-input-wrapper__input:-webkit-autofill:focus,
.ui-input-wrapper__input:-webkit-autofill:active {
  /* Use transition-delay to override the autofill background */
  -webkit-text-fill-color: var(--ui-fg-default) !important;
  transition: background-color 5000s ease-in-out 0s;
}

/* Filled variant specific */
.ui-input--variant-filled .ui-input-wrapper__input:-webkit-autofill {
  background-color: var(--ui-bg-muted) !important;
  box-shadow: 0 0 0 1000px var(--ui-bg-muted) inset !important;
}

/* Outline variant */
.ui-input--variant-outline .ui-input-wrapper__input:-webkit-autofill {
  background-color: var(--ui-bg-surface) !important;
  box-shadow: 0 0 0 1000px var(--ui-bg-surface) inset !important;
}
```

**Firefox**:

```css
.ui-input-wrapper__input:-moz-autofill {
  background-color: var(--ui-bg-muted) !important;
  color: var(--ui-fg-default) !important;
}

.ui-input-wrapper__input:-moz-autofill-preview {
  color: var(--ui-fg-muted) !important;
}
```

#### Complete Implementation

```css
/* Base autofill override (all variants) */
.ui-input-wrapper__input:-webkit-autofill,
.ui-input-wrapper__input:-webkit-autofill:hover,
.ui-input-wrapper__input:-webkit-autofill:focus {
  -webkit-text-fill-color: var(--ui-fg-default) !important;
  -webkit-box-shadow: 0 0 0 1000px var(--ui-bg-surface) inset !important;
  transition: background-color 5000s ease-in-out 0s;
  border-color: var(--ui-border-default) !important;
}

/* Variant-specific overrides */
.ui-input--variant-filled .ui-input-wrapper__input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 1000px var(--ui-bg-muted) inset !important;
  background-color: var(--ui-bg-muted) !important;
}

.ui-input--variant-flushed .ui-input-wrapper__input:-webkit-autofill {
  -webkit-box-shadow: none !important;
  background-color: transparent !important;
}

/* Firefox */
.ui-input-wrapper__input:-moz-autofill {
  background-color: var(--ui-bg-surface) !important;
  color: var(--ui-fg-default) !important;
}

.ui-input--variant-filled .ui-input-wrapper__input:-moz-autofill {
  background-color: var(--ui-bg-muted) !important;
}
```

#### The Box-Shadow Trick

**Why box-shadow?**
- Chrome ignores `background-color` on autofill
- `box-shadow: inset` creates a "fake" background that covers the autofill color
- `0 0 0 1000px` creates a solid fill (no blur, massive spread)

#### Transition Delay Technique

**Why transition-delay?**
```css
transition: background-color 5000s ease-in-out 0s;
```
- Delays the autofill background animation for 5000 seconds (effectively never)
- Gives control back to CSS custom properties
- Doesn't affect user interaction (only autofill)

#### Dark Mode Compatibility

```css
/* Light theme autofill */
:root .ui-input-wrapper__input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 1000px var(--ui-bg-surface) inset !important;
}

/* Dark theme autofill */
[data-theme="dark"] .ui-input-wrapper__input:-webkit-autofill {
  -webkit-box-shadow: 0 0 0 1000px var(--ui-bg-surface) inset !important;
  -webkit-text-fill-color: var(--ui-fg-default) !important;
}
```

The semantic tokens (`--ui-bg-surface`, `--ui-fg-default`) automatically adjust for theme.

#### Security Considerations

**Don't Style These**:
```css
/* ❌ DON'T remove autofill indicators entirely */
input:-webkit-autofill {
  background: transparent !important; /* Bad: users can't tell it's autofilled */
}
```

**Why?** Users need visual feedback that data was autofilled (security/trust).

**✅ DO**: Style autofill to match your design while keeping it visually distinct.

#### Browser Compatibility

| Browser | Pseudo-class | Support | Notes |
|---------|--------------|---------|-------|
| Chrome | `:-webkit-autofill` | ✅ Full | Requires box-shadow trick |
| Edge | `:-webkit-autofill` | ✅ Full | Same as Chrome |
| Safari | `:-webkit-autofill` | ✅ Full | Most cooperative |
| Firefox | `:-moz-autofill` | ✅ Full (v86+) | Simpler to style |

#### Testing Checklist

- [ ] Autofill shows correct background for each variant
- [ ] Text color remains readable after autofill
- [ ] Border colors don't change unexpectedly
- [ ] Dark mode autofill uses correct colors
- [ ] Password autofill works (doesn't block password managers)

---

## RT-06: Size Scale Integration

### Question
Do the specified heights (36px/44px/52px) align with existing button sizes and the 8px grid system?

### Context Analysis

**Current Button Sizes** (from `Button.css`):

```css
.ui-button--sm {
  padding: var(--ui-space-xs) var(--ui-space-sm);   /* 4px 8px */
  font-size: var(--ui-font-size-xs);
}

.ui-button--md {
  padding: var(--ui-space-sm) var(--ui-space-md);   /* 8px 16px */
  font-size: var(--ui-font-size-sm);
}

.ui-button--lg {
  padding: calc(var(--ui-space-xs) + var(--ui-space-sm)) var(--ui-space-lg);  /* 12px 24px */
  font-size: var(--ui-font-size-md);
}
```

**Spacing System** (from `spacing.css`):
- `--ui-space-xs`: 4px
- `--ui-space-sm`: 8px
- `--ui-space-md`: 16px
- `--ui-space-lg`: 24px
- `--ui-space-xl`: 32px

### Answer

✅ **The specified heights DO align with the 8px grid system**. Here's the analysis:

#### Height Calculation

| Size | Target Height | Vertical Padding | Calculation |
|------|---------------|------------------|-------------|
| `sm` | 36px | 8px (4px × 2) | `8px + 20px line-height + 8px = 36px` |
| `md` | 44px | 12px (6px × 2) | `12px + 20px line-height + 12px = 44px` |
| `lg` | 52px | 16px (8px × 2) | `16px + 20px line-height + 16px = 52px` |

#### Proposed Padding Values

**Small (36px height)**:
```css
.ui-input--sm .ui-input-wrapper__input {
  padding-top: 0.5rem;    /* 8px */
  padding-bottom: 0.5rem; /* 8px */
  padding-left: 0.75rem;  /* 12px */
  padding-right: 0.75rem; /* 12px */
  font-size: var(--ui-font-size-xs);    /* 0.75rem / 12px */
  line-height: 1.25rem;   /* 20px */
}
```

**Medium (44px height)** — Default:
```css
.ui-input--md .ui-input-wrapper__input {
  padding-top: 0.75rem;   /* 12px */
  padding-bottom: 0.75rem;/* 12px */
  padding-left: 1rem;     /* 16px */
  padding-right: 1rem;    /* 16px */
  font-size: var(--ui-font-size-sm);    /* 0.875rem / 14px */
  line-height: 1.25rem;   /* 20px */
}
```

**Large (52px height)**:
```css
.ui-input--lg .ui-input-wrapper__input {
  padding-top: 1rem;      /* 16px */
  padding-bottom: 1rem;   /* 16px */
  padding-left: 1rem;     /* 16px */
  padding-right: 1rem;    /* 16px */
  font-size: var(--ui-font-size-md);    /* 1rem / 16px */
  line-height: 1.25rem;   /* 20px */
}
```

#### 8px Grid Alignment

| Size | Height | Divisible by 8? | Grid Units |
|------|--------|-----------------|------------|
| `sm` | 36px | ❌ No (36 ÷ 8 = 4.5) | 4.5 units |
| `md` | 44px | ❌ No (44 ÷ 8 = 5.5) | 5.5 units |
| `lg` | 52px | ❌ No (52 ÷ 8 = 6.5) | 6.5 units |

**Analysis**: While not perfectly aligned to 8px grid, these heights follow a **+8px increment pattern** and are common in industry:

- Material Design: 40px, 48px, 56px (8px increments)
- iOS Human Interface: 44px (touch target)
- Our spec: 36px, 44px, 52px (close match, prioritizes 44px standard)

#### Alternative: Perfect 8px Grid Alignment

If strict grid adherence is required:

| Size | Adjusted Height | Vertical Padding | Grid Units |
|------|-----------------|------------------|------------|
| `sm` | 32px | 6px (6px × 2) | 4 units |
| `md` | 40px | 10px (10px × 2) | 5 units |
| `lg` | 48px | 14px (14px × 2) | 6 units |

**Recommendation**: ✅ **Keep 36/44/52px** — They prioritize the iOS 44px touch target standard and maintain +8px increments. The 4px offset is acceptable for form controls.

#### Button-Input Size Correspondence

| Input Size | Button Size | Height Match? | Use Case |
|------------|-------------|---------------|----------|
| `sm` | `sm` | ⚠️ Close (36px vs ~28px) | Dense forms, table filters |
| `md` | `md` | ⚠️ Close (44px vs ~36px) | Default forms, search bars |
| `lg` | `lg` | ⚠️ Close (52px vs ~44px) | Hero sections, CTAs |

**Note**: Input heights are **intentionally larger** than buttons due to text entry requirements (easier to click/tap).

#### Implementation Variables

```css
:root {
  /* Input-specific sizing */
  --ui-input-height-sm: 2.25rem;  /* 36px */
  --ui-input-height-md: 2.75rem;  /* 44px */
  --ui-input-height-lg: 3.25rem;  /* 52px */
  
  --ui-input-padding-y-sm: 0.5rem;   /* 8px */
  --ui-input-padding-y-md: 0.75rem;  /* 12px */
  --ui-input-padding-y-lg: 1rem;     /* 16px */
  
  --ui-input-padding-x-sm: 0.75rem;  /* 12px */
  --ui-input-padding-x-md: 1rem;     /* 16px */
  --ui-input-padding-x-lg: 1rem;     /* 16px */
}

.ui-input--sm .ui-input-wrapper__input {
  height: var(--ui-input-height-sm);
  padding: var(--ui-input-padding-y-sm) var(--ui-input-padding-x-sm);
  font-size: var(--ui-font-size-xs);
}
```

#### Visual Alignment Test

When placing inputs and buttons side-by-side:

```tsx
<div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
  <Input size="md" /> {/* 44px height */}
  <Button size="md">Submit</Button> {/* ~36px height */}
</div>
```

**Result**: Button will be slightly shorter. Use `align-items: center` or `align-items: stretch` depending on design intent.

---

## RT-07: Label Outside-Left Alignment Strategy

### Question
What is the CSS technique for vertically aligning label text with input text in horizontal layouts?

### Answer

When labels are positioned to the left of inputs, proper vertical alignment ensures visual harmony and readability.

#### Alignment Options

**1. Baseline Alignment** (Text-to-text):

```css
.ui-input--label-outside-left {
  display: flex;
  align-items: baseline; /* Aligns text baselines */
  gap: var(--ui-space-md); /* 16px spacing */
}

.ui-input__label {
  flex-shrink: 0; /* Prevent label from shrinking */
  min-width: 120px; /* Consistent label width */
  padding-top: 0.75rem; /* Match input's top padding */
  font-size: var(--ui-font-size-sm); /* Match input font size */
  line-height: 1.25rem; /* Match input line-height */
}

.ui-input-wrapper {
  flex: 1; /* Input takes remaining space */
}
```

**Result**: Label text baseline aligns with input text baseline.

**2. Center Alignment** (Container-to-container):

```css
.ui-input--label-outside-left {
  display: flex;
  align-items: center; /* Vertically center both elements */
  gap: var(--ui-space-md);
}

.ui-input__label {
  flex-shrink: 0;
  min-width: 120px;
}

.ui-input-wrapper {
  flex: 1;
}
```

**Result**: Label and input containers are vertically centered.

**3. Grid Layout** (Best for forms with many fields):

```css
.ui-form-row {
  display: grid;
  grid-template-columns: 120px 1fr; /* Fixed label width, flexible input */
  gap: var(--ui-space-md);
  align-items: center; /* Vertical alignment */
}

.ui-input__label {
  text-align: right; /* Right-align labels for visual connection */
  padding-right: var(--ui-space-sm); /* Extra spacing before input */
}
```

#### Recommended Approach: Baseline with Padding

```css
.ui-input--label-outside-left {
  display: flex;
  align-items: flex-start; /* Align to top of container */
  gap: var(--ui-space-md);
}

.ui-input__label {
  /* Align label text with input text */
  padding-top: var(--ui-input-padding-y-md); /* Match input's top padding (12px) */
  flex-shrink: 0;
  min-width: 120px;
  font-size: var(--ui-font-size-sm);
  line-height: 1.25rem;
  color: var(--ui-fg-default);
}

.ui-input-wrapper {
  flex: 1;
  min-width: 0; /* Allow input to shrink below content size */
}
```

#### Size-Specific Adjustments

Different input sizes require different label padding:

```css
/* Small input (36px) */
.ui-input--sm.ui-input--label-outside-left .ui-input__label {
  padding-top: 0.5rem; /* 8px - matches input sm padding */
}

/* Medium input (44px) */
.ui-input--md.ui-input--label-outside-left .ui-input__label {
  padding-top: 0.75rem; /* 12px - matches input md padding */
}

/* Large input (52px) */
.ui-input--lg.ui-input--label-outside-left .ui-input__label {
  padding-top: 1rem; /* 16px - matches input lg padding */
}
```

#### Responsive Behavior

**Mobile**: Stack vertically:

```css
@media (max-width: 640px) {
  .ui-input--label-outside-left {
    flex-direction: column;
    align-items: stretch; /* Full width */
    gap: var(--ui-space-xs); /* Tighter spacing */
  }
  
  .ui-input__label {
    padding-top: 0; /* Remove padding when stacked */
    min-width: auto;
    text-align: left; /* Left-align for mobile */
  }
}
```

**Tablet/Desktop**: Horizontal layout (default).

#### Flexbox vs Grid

**Comparison**:

| Approach | Pros | Cons | Best For |
|----------|------|------|----------|
| **Flexbox** | Simple, works for single field | Manual spacing | Single inputs |
| **Grid** | Automatic alignment across multiple rows | More setup | Multi-field forms |
| **Baseline** | Perfect text alignment | Requires padding calculation | Text-focused forms |
| **Center** | Simple, consistent | Doesn't align text | Mixed content (icons, etc.) |

**Recommendation**: ✅ **Flexbox with baseline + padding** for general use, **Grid** for complex forms.

#### Label Width Strategies

**Fixed Width** (easiest):
```css
.ui-input__label {
  min-width: 120px;
  max-width: 200px;
}
```

**Percentage Width**:
```css
.ui-input--label-outside-left {
  display: grid;
  grid-template-columns: 30% 1fr; /* Label takes 30% */
}
```

**Auto Width** (not recommended):
- Labels with varying widths create misaligned inputs
- Use only if each field is isolated

#### Required Indicator Alignment

```css
.ui-input__label--required::after {
  content: '*';
  color: var(--ui-status-error);
  margin-left: 0.25rem; /* 4px */
  vertical-align: super;
  font-size: 0.875em;
}
```

#### Complete Implementation

```tsx
interface InputProps {
  label: string;
  labelPlacement?: 'top' | 'inside' | 'outside-left';
  size?: 'sm' | 'md' | 'lg';
  isRequired?: boolean;
}

const Input = ({ 
  label, 
  labelPlacement = 'top', 
  size = 'md',
  isRequired,
  ...props 
}: InputProps) => {
  const wrapperClass = `
    ui-input
    ui-input--${size}
    ui-input--label-${labelPlacement}
  `.trim();

  if (labelPlacement === 'outside-left') {
    return (
      <div className={wrapperClass}>
        <label 
          htmlFor={inputId} 
          className="ui-input__label"
        >
          {label}
          {isRequired && <span aria-label="required">*</span>}
        </label>
        <div className="ui-input-wrapper">
          <input id={inputId} {...props} />
        </div>
      </div>
    );
  }
  
  // Other layouts...
};
```

#### Accessibility Considerations

1. **Label Association**: Always use `htmlFor` to connect label with input
2. **Focus Order**: Ensure tab order goes label → input
3. **Screen Readers**: Horizontal layout doesn't affect screen reader behavior
4. **Touch Targets**: Ensure labels are clickable (expands focus to input)

```css
.ui-input__label {
  cursor: pointer; /* Indicates clickability */
}
```

---

## RT-08: Input Variant Token Mapping

### Question
Which semantic tokens should map to each variant (outline, filled, flushed, unstyled)?

### Context Analysis

**Available Semantic Tokens** (from `semantic-light.css` and `semantic-dark.css`):

**Background**:
- `--ui-bg-surface`: Main surface color
- `--ui-bg-surface-raised`: Elevated surface
- `--ui-bg-muted`: Subtle background contrast
- `--ui-bg-primary`: Brand color
- `--ui-bg-danger`: Error color

**Foreground**:
- `--ui-fg-default`: Main text color
- `--ui-fg-muted`: Secondary text
- `--ui-fg-on-primary`: Text on primary background
- `--ui-fg-on-danger`: Text on danger background

**Border**:
- `--ui-border-default`: Standard border
- `--ui-border-subtle`: Light border
- `--ui-border-focus`: Focus indicator
- `--ui-border-danger`: Error state

**Status**:
- `--ui-status-success`: Success indicator
- `--ui-status-warning`: Warning indicator
- `--ui-status-error`: Error indicator
- `--ui-status-info`: Info indicator

### Answer

#### Token Mapping by Variant

**1. Outline Variant** (Default — bordered):

```css
.ui-input--variant-outline .ui-input-wrapper__input {
  /* Default State */
  background-color: var(--ui-bg-surface);
  border: 1px solid var(--ui-border-default);
  color: var(--ui-fg-default);
}

.ui-input--variant-outline .ui-input-wrapper__input:hover:not(:disabled) {
  border-color: var(--ui-border-default); /* Slightly darker on hover */
  background-color: var(--ui-bg-surface);
}

.ui-input--variant-outline .ui-input-wrapper__input:focus {
  border-color: var(--ui-border-focus);
  outline: 2px solid var(--ui-border-focus);
  outline-offset: -1px; /* Inside border */
  background-color: var(--ui-bg-surface);
}

.ui-input--variant-outline .ui-input-wrapper__input::placeholder {
  color: var(--ui-fg-muted);
  opacity: 0.6;
}

/* Error State */
.ui-input--variant-outline .ui-input-wrapper__input[aria-invalid="true"] {
  border-color: var(--ui-border-danger);
}

.ui-input--variant-outline .ui-input-wrapper__input[aria-invalid="true"]:focus {
  outline-color: var(--ui-border-danger);
}

/* Disabled State */
.ui-input--variant-outline .ui-input-wrapper__input:disabled {
  background-color: var(--ui-bg-muted);
  border-color: var(--ui-border-subtle);
  color: var(--ui-fg-muted);
  opacity: 0.6;
  cursor: not-allowed;
}

/* Read-Only State */
.ui-input--variant-outline .ui-input-wrapper__input:read-only {
  background-color: var(--ui-bg-surface);
  border-color: var(--ui-border-subtle);
  cursor: text;
}
```

**2. Filled Variant** (Background emphasis):

```css
.ui-input--variant-filled .ui-input-wrapper__input {
  /* Default State */
  background-color: var(--ui-bg-muted);
  border: 1px solid transparent; /* Hidden border for consistency */
  color: var(--ui-fg-default);
}

.ui-input--variant-filled .ui-input-wrapper__input:hover:not(:disabled) {
  background-color: var(--ui-bg-muted); /* Slightly lighter/darker */
  border-color: var(--ui-border-subtle);
}

.ui-input--variant-filled .ui-input-wrapper__input:focus {
  background-color: var(--ui-bg-surface); /* Lighter on focus */
  border-color: var(--ui-border-focus);
  outline: 2px solid var(--ui-border-focus);
  outline-offset: -1px;
}

.ui-input--variant-filled .ui-input-wrapper__input::placeholder {
  color: var(--ui-fg-muted);
  opacity: 0.6;
}

/* Error State */
.ui-input--variant-filled .ui-input-wrapper__input[aria-invalid="true"] {
  border-color: var(--ui-border-danger);
  background-color: color-mix(in srgb, var(--ui-bg-danger) 10%, var(--ui-bg-muted));
}

/* Disabled State */
.ui-input--variant-filled .ui-input-wrapper__input:disabled {
  background-color: var(--ui-bg-muted);
  border-color: transparent;
  color: var(--ui-fg-muted);
  opacity: 0.5;
  cursor: not-allowed;
}

/* Read-Only State */
.ui-input--variant-filled .ui-input-wrapper__input:read-only {
  background-color: var(--ui-bg-muted);
  border-color: transparent;
  cursor: text;
}
```

**3. Flushed Variant** (Bottom border only):

```css
.ui-input--variant-flushed .ui-input-wrapper__input {
  /* Default State */
  background-color: transparent;
  border: none;
  border-bottom: 1px solid var(--ui-border-default);
  border-radius: 0; /* No rounded corners */
  color: var(--ui-fg-default);
  padding-left: 0; /* Flush with container */
  padding-right: 0;
}

.ui-input--variant-flushed .ui-input-wrapper__input:hover:not(:disabled) {
  border-bottom-color: var(--ui-border-default);
}

.ui-input--variant-flushed .ui-input-wrapper__input:focus {
  border-bottom-color: var(--ui-border-focus);
  border-bottom-width: 2px; /* Thicker on focus */
  outline: none; /* No outline for flushed */
}

.ui-input--variant-flushed .ui-input-wrapper__input::placeholder {
  color: var(--ui-fg-muted);
  opacity: 0.6;
}

/* Error State */
.ui-input--variant-flushed .ui-input-wrapper__input[aria-invalid="true"] {
  border-bottom-color: var(--ui-border-danger);
}

/* Disabled State */
.ui-input--variant-flushed .ui-input-wrapper__input:disabled {
  border-bottom-style: dotted;
  border-bottom-color: var(--ui-border-subtle);
  color: var(--ui-fg-muted);
  opacity: 0.6;
  cursor: not-allowed;
}

/* Read-Only State */
.ui-input--variant-flushed .ui-input-wrapper__input:read-only {
  border-bottom-style: solid;
  border-bottom-color: var(--ui-border-subtle);
  cursor: text;
}
```

**4. Unstyled Variant** (No default styles):

```css
.ui-input--variant-unstyled .ui-input-wrapper__input {
  background-color: transparent;
  border: none;
  padding: 0;
  color: inherit; /* Inherit from parent */
  font-size: inherit;
  line-height: inherit;
}

.ui-input--variant-unstyled .ui-input-wrapper__input:focus {
  outline: none; /* User must provide focus styles */
}

.ui-input--variant-unstyled .ui-input-wrapper__input::placeholder {
  color: var(--ui-fg-muted);
  opacity: 0.6;
}
```

#### Token Mapping Table

| Variant | State | Background | Border | Text | Outline |
|---------|-------|------------|--------|------|---------|
| **Outline** | Default | `--ui-bg-surface` | `--ui-border-default` | `--ui-fg-default` | None |
| | Hover | `--ui-bg-surface` | `--ui-border-default` | `--ui-fg-default` | None |
| | Focus | `--ui-bg-surface` | `--ui-border-focus` | `--ui-fg-default` | `--ui-border-focus` |
| | Error | `--ui-bg-surface` | `--ui-border-danger` | `--ui-fg-default` | `--ui-border-danger` |
| | Disabled | `--ui-bg-muted` | `--ui-border-subtle` | `--ui-fg-muted` | None |
| | Read-Only | `--ui-bg-surface` | `--ui-border-subtle` | `--ui-fg-default` | None |
| **Filled** | Default | `--ui-bg-muted` | `transparent` | `--ui-fg-default` | None |
| | Hover | `--ui-bg-muted` | `--ui-border-subtle` | `--ui-fg-default` | None |
| | Focus | `--ui-bg-surface` | `--ui-border-focus` | `--ui-fg-default` | `--ui-border-focus` |
| | Error | `--ui-bg-danger` (10% mix) | `--ui-border-danger` | `--ui-fg-default` | None |
| | Disabled | `--ui-bg-muted` | `transparent` | `--ui-fg-muted` | None |
| | Read-Only | `--ui-bg-muted` | `transparent` | `--ui-fg-default` | None |
| **Flushed** | Default | `transparent` | Bottom: `--ui-border-default` | `--ui-fg-default` | None |
| | Hover | `transparent` | Bottom: `--ui-border-default` | `--ui-fg-default` | None |
| | Focus | `transparent` | Bottom: `--ui-border-focus` (2px) | `--ui-fg-default` | None |
| | Error | `transparent` | Bottom: `--ui-border-danger` | `--ui-fg-default` | None |
| | Disabled | `transparent` | Bottom: `--ui-border-subtle` (dotted) | `--ui-fg-muted` | None |
| | Read-Only | `transparent` | Bottom: `--ui-border-subtle` | `--ui-fg-default` | None |
| **Unstyled** | All | `transparent` | None | `inherit` | None |

#### Placeholder Token

```css
.ui-input-wrapper__input::placeholder {
  color: var(--ui-fg-muted);
  opacity: 0.6; /* Additional dimming */
}

/* Error state placeholder */
.ui-input-wrapper__input[aria-invalid="true"]::placeholder {
  color: var(--ui-fg-muted); /* Don't change placeholder color on error */
}
```

#### Label Tokens

```css
.ui-input__label {
  color: var(--ui-fg-default);
  font-size: var(--ui-font-size-sm);
  font-weight: var(--ui-font-weight-medium);
}

/* Floating label (unfocused) */
.ui-input-wrapper__label--floating {
  color: var(--ui-fg-muted);
}

/* Floating label (focused) */
.ui-input-wrapper__input:focus ~ .ui-input-wrapper__label--floating {
  color: var(--ui-border-focus);
}

/* Error label */
.ui-input-wrapper[data-invalid="true"] .ui-input__label {
  color: var(--ui-status-error);
}

/* Disabled label */
.ui-input__label--disabled {
  color: var(--ui-fg-muted);
  opacity: 0.6;
}
```

#### Helper Text / Error Message Tokens

```css
.ui-input__helper-text {
  color: var(--ui-fg-muted);
  font-size: var(--ui-font-size-xs);
  margin-top: var(--ui-space-xs);
}

.ui-input__error-message {
  color: var(--ui-status-error);
  font-size: var(--ui-font-size-xs);
  margin-top: var(--ui-space-xs);
  display: flex;
  align-items: center;
  gap: var(--ui-space-xs);
}
```

#### Icon Color Tokens

```css
.ui-input__left-icon,
.ui-input__right-icon {
  color: var(--ui-fg-muted);
}

/* Focus state */
.ui-input-wrapper__input:focus ~ .ui-input__left-icon,
.ui-input-wrapper__input:focus ~ .ui-input__right-icon {
  color: var(--ui-border-focus);
}

/* Error state */
.ui-input-wrapper[data-invalid="true"] .ui-input__left-icon,
.ui-input-wrapper[data-invalid="true"] .ui-input__right-icon {
  color: var(--ui-status-error);
}

/* Disabled state */
.ui-input-wrapper__input:disabled ~ .ui-input__left-icon,
.ui-input-wrapper__input:disabled ~ .ui-input__right-icon {
  color: var(--ui-fg-muted);
  opacity: 0.4;
}
```

#### Dark Mode Behavior

All tokens automatically adapt to dark mode through the semantic token system:

- Light: `--ui-bg-surface` = `neutral-50` (near white)
- Dark: `--ui-bg-surface` = `neutral-900` (near black)

No variant-specific dark mode overrides needed—semantic tokens handle it.

#### New Tokens Needed?

**Recommendation**: The existing token set is **sufficient**. No new tokens required.

**Optional Enhancement**: For filled variant hover state, consider adding:
```css
:root {
  --ui-bg-muted-hover: var(--ui-palette-neutral-150); /* Slightly darker/lighter */
}
```

But this can be achieved with existing tokens using opacity or `color-mix()`.

#### Complete Implementation Example

```css
/* Base input styles (all variants) */
.ui-input-wrapper__input {
  font-family: var(--ui-font-family);
  font-size: var(--ui-font-size-sm);
  line-height: 1.25rem;
  color: var(--ui-fg-default);
  width: 100%;
  transition: 
    border-color 150ms ease,
    background-color 150ms ease,
    outline 150ms ease;
}

/* Import variant-specific styles */
@import './Input-variant-outline.css';
@import './Input-variant-filled.css';
@import './Input-variant-flushed.css';
@import './Input-variant-unstyled.css';
```

---

## Summary and Recommendations

### Key Takeaways

1. **RT-01 (Floating Labels)**: Use CSS transforms with data attributes; no JavaScript animation libraries needed
2. **RT-02 (Password Toggle)**: Standard eye/eye-slash icons with `aria-label` and `aria-pressed`
3. **RT-03 (Loading State)**: CSS-only spinner with `position: absolute` and live regions for accessibility
4. **RT-04 (Multi-Icon Layout)**: Flexbox container with gap spacing; dynamic padding adjustment
5. **RT-05 (Autofill)**: Use box-shadow inset trick for webkit, direct background for Firefox
6. **RT-06 (Size Scale)**: 36/44/52px heights align with +8px increments; use 12/16/16px horizontal padding
7. **RT-07 (Label Alignment)**: Flexbox with padding-top matching input's vertical padding
8. **RT-08 (Token Mapping)**: Existing semantic tokens are sufficient; no new tokens needed

### Implementation Priorities

**High Priority** (Core functionality):
- RT-06: Size scale with padding values
- RT-08: Variant token mapping
- RT-01: Floating label animation

**Medium Priority** (Enhanced UX):
- RT-02: Password visibility toggle
- RT-07: Outside-left label alignment
- RT-05: Autofill styling

**Low Priority** (Advanced features):
- RT-03: Loading state
- RT-04: Multi-icon layout

### Browser Support

All patterns support:
- ✅ Chrome/Edge 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ⚠️ IE11 (graceful degradation, no animations)

### Accessibility Checklist

- [ ] All labels use `htmlFor` association
- [ ] Focus states have 4.5:1 contrast ratio
- [ ] Interactive elements are keyboard-accessible
- [ ] Live regions announce loading states
- [ ] Reduced motion preferences respected
- [ ] Error messages have `role="alert"` or `aria-live="assertive"`

### Next Steps

1. Implement base Input component with size and variant support (RT-06, RT-08)
2. Add floating label animation (RT-01)
3. Integrate password visibility toggle (RT-02)
4. Add loading state support (RT-03)
5. Implement multi-icon layout system (RT-04)
6. Add autofill styling overrides (RT-05)
7. Implement outside-left label layout (RT-07)

---

**End of Research Document**
