# Quickstart: Alert Component

**Import**:
```tsx
import { Alert } from "@tatians-react-ui-lib/ui";
```

**Basic Usage**:
```tsx
<Alert title="This is an alert" description="Thanks for subscribing!" />
```

**Color Variants**:
```tsx
{["default", "primary", "secondary", "success", "warning", "danger"].map(color => (
  <Alert key={color} color={color} title={`This is a ${color} alert`} />
))}
```

**Visual Variants**:
```tsx
{["solid", "bordered", "flat", "faded"].map(variant => (
  <Alert key={variant} color="secondary" title={`This is a ${variant} variant alert`} variant={variant} />
))}
```

**Radius**:
```tsx
<Alert radius="lg" title="Rounded alert" />
```

**Visibility Control**:
```tsx
<Alert isVisible={visible} onVisibleChange={setVisible} onClose={() => ...} />
```

**Custom Styles & Slots**:
```tsx
<Alert customStyles={{ title: "my-title-class" }} />
```

---

Ver demo app y Storybook para ejemplos completos.
