# Quickstart: Link Component

## 1. Import from public API

```tsx
import { Link } from "@tatians-react-ui-lib/ui";
```

## 2. Basic semantic link

```tsx
<Link href="/settings">Settings</Link>
```

Expected behavior:
- Renders as semantic hyperlink.
- Supports keyboard activation and visible focus state.

## 3. External link mode

```tsx
<Link href="https://example.com/docs" isExternal>
  Open docs
</Link>
```

Expected behavior:
- Opens in a new tab.
- Applies external security safeguards (`noopener noreferrer`).

## 4. Visual variants and underline modes

```tsx
<Link href="/billing" color="primary" size="md" underline="hover">
  Billing details
</Link>
```

Expected behavior:
- Variant classes map to design tokens.
- Underline behavior changes according to configured mode.

## 5. Disabled precedence

```tsx
<Link href="/danger-zone" isExternal isDisabled>
  Danger zone
</Link>
```

Expected behavior:
- Disabled state blocks navigation.
- Disabled behavior prevails over external mode.

## 6. Polymorphic host injection (`as`)

```tsx
import { Link as RouterLink } from "react-router-dom";

<Link as={RouterLink} to="/dashboard">
  Dashboard
</Link>
```

Expected behavior:
- Delegates rendering/interaction to the injected router host.
- Preserves Link visual system and public `testId` contract.
