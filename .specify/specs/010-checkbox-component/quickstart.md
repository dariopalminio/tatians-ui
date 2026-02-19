# Quickstart: Checkbox Component

**Feature**: 010-checkbox-component  
**Date**: 2026-02-18

---

## Usage

### Basic controlled checkbox

```tsx
import { Checkbox } from "@tatians/ui";
import "@tatians/ui/styles.css";

function App() {
  const [accepted, setAccepted] = useState(false);

  return (
    <Checkbox isSelected={accepted} onValueChange={setAccepted}>
      I accept the terms and conditions
    </Checkbox>
  );
}
```

### Disabled states

```tsx
<Checkbox isDisabled>Unavailable option</Checkbox>
<Checkbox isDisabled isSelected>Already accepted</Checkbox>
```

### Size variants

```tsx
<Checkbox size="sm" isSelected onValueChange={handler}>Small</Checkbox>
<Checkbox size="md" isSelected onValueChange={handler}>Medium</Checkbox>
<Checkbox size="lg" isSelected onValueChange={handler}>Large</Checkbox>
```

### Color variants

```tsx
<Checkbox color="default" isSelected onValueChange={handler}>Default</Checkbox>
<Checkbox color="primary" isSelected onValueChange={handler}>Primary</Checkbox>
<Checkbox color="secondary" isSelected onValueChange={handler}>Secondary</Checkbox>
<Checkbox color="success" isSelected onValueChange={handler}>Success</Checkbox>
<Checkbox color="warning" isSelected onValueChange={handler}>Warning</Checkbox>
<Checkbox color="danger" isSelected onValueChange={handler}>Danger</Checkbox>
```

### Radius variants

```tsx
<Checkbox radius="none" isSelected onValueChange={handler}>Sharp</Checkbox>
<Checkbox radius="sm" isSelected onValueChange={handler}>Small</Checkbox>
<Checkbox radius="md" isSelected onValueChange={handler}>Medium</Checkbox>
<Checkbox radius="lg" isSelected onValueChange={handler}>Large</Checkbox>
<Checkbox radius="full" isSelected onValueChange={handler}>Circle</Checkbox>
```

### Line-through effect

```tsx
<Checkbox lineThrough isSelected={done} onValueChange={setDone}>
  Buy groceries
</Checkbox>
```

### Custom test ID

```tsx
<Checkbox testId="terms-checkbox" isSelected={accepted} onValueChange={setAccepted}>
  Accept
</Checkbox>
// In Playwright: page.locator('[data-testid="terms-checkbox"]')
```

---

## File Structure

```
packages/ui/src/components/Checkbox/
├── Checkbox.tsx          # Component implementation
├── Checkbox.css          # BEM styles with design tokens
├── Checkbox.test.tsx     # Vitest + RTL unit tests
├── Checkbox.stories.tsx  # Storybook documentation
├── types.ts              # TypeScript types and CSS class constants
└── index.ts              # "use client" + barrel exports
```

---

## Props API Summary

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isSelected` | `boolean` | `false` | Checked state |
| `onValueChange` | `(v: boolean) => void` | — | Toggle callback |
| `isDisabled` | `boolean` | `false` | Prevents interaction |
| `size` | `"sm" \| "md" \| "lg"` | `"md"` | Box dimensions |
| `color` | `CheckboxColor` | `"primary"` | Checked background color |
| `radius` | `CheckboxRadius` | `"md"` | Border radius |
| `lineThrough` | `boolean` | `false` | Strikethrough on label when checked |
| `children` | `ReactNode` | — | Label content |
| `className` | `string` | — | Style extension |
| `testId` | `string` | `"ui-checkbox"` | data-testid |
