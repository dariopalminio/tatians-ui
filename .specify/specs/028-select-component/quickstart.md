# Quickstart: Select Component

## 1. Static options (single selection by default)

```tsx
import { Select, SelectItem } from '@tatians-react-ui-lib/ui';

const animals = [
  { key: 'cat', label: 'Cat' },
  { key: 'dog', label: 'Dog' },
  { key: 'lion', label: 'Lion' },
];

export function StaticSelectExample() {
  return (
    <Select
      label="Favorite Animal"
      placeholder="Select an animal"
      variant="bordered"
      defaultSelectedKeys={['cat']}
      description="Choose one option"
      testId="demo-select-static"
    >
      {animals.map((animal) => (
        <SelectItem key={animal.key}>{animal.label}</SelectItem>
      ))}
    </Select>
  );
}
```

Expected behavior:
- Label is always visible.
- Placeholder is shown only when there is no selection.
- Single selection keeps one selected key.

## 2. Dynamic options + controlled selection

```tsx
import React from 'react';
import { Select, SelectItem } from '@tatians-react-ui-lib/ui';

export function ControlledDynamicSelect({ options }: { options: Array<{ key: string; label: string }> }) {
  const [selected, setSelected] = React.useState<string>('');

  return (
    <Select
      label="Dynamic Source"
      placeholder="Pick one"
      selectedKeys={selected}
      onSelectionChange={setSelected}
      testId="demo-select-dynamic-controlled"
    >
      {options.map((option) => (
        <SelectItem key={option.key}>{option.label}</SelectItem>
      ))}
    </Select>
  );
}
```

Expected behavior:
- If `options` changes, invalid selected keys are automatically filtered.
- Controlled value stays synchronized with rendered selection.

## 3. Multiple selection mode

```tsx
import React from 'react';
import { Select, SelectItem } from '@tatians-react-ui-lib/ui';

export function MultipleSelectExample({ options }: { options: Array<{ key: string; label: string }> }) {
  const [selected, setSelected] = React.useState<Set<string>>(new Set());

  return (
    <Select
      label="Select many"
      selectionMode="multiple"
      selectedKeys={selected}
      onSelectionChange={setSelected}
      variant="flat"
      testId="demo-select-multiple"
    >
      {options.map((option) => (
        <SelectItem key={option.key}>{option.label}</SelectItem>
      ))}
    </Select>
  );
}
```

Expected behavior:
- `onSelectionChange` returns `Set<string>` in multiple mode.
- Selection supports toggle behavior.

## 4. Controlled open state

```tsx
import React from 'react';
import { Button, Select, SelectItem } from '@tatians-react-ui-lib/ui';

export function ControlledOpenSelect({ options }: { options: Array<{ key: string; label: string }> }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div>
      <Select
        label="Open Controlled"
        isOpen={open}
        onOpenChange={(nextOpen) => setOpen(nextOpen)}
        testId="demo-select-controlled-open"
      >
        {options.map((option) => (
          <SelectItem key={option.key}>{option.label}</SelectItem>
        ))}
      </Select>

      <Button testId="demo-select-toggle-open" onClick={() => setOpen((prev) => !prev)}>
        {open ? 'Close' : 'Open'}
      </Button>
    </div>
  );
}
```

Expected behavior:
- Open/close follows external state.
- `onOpenChange` is emitted on user interaction.
