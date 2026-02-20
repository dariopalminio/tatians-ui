# Quickstart: Modal Component

## Installation

1. Ensure you have the latest version of @tatians-react-ui-lib/ui installed:
   ```bash
   pnpm add @tatians-react-ui-lib/ui
   ```

2. Import modal components:
   ```tsx
   import {
     Modal,
     ModalContent,
     ModalHeader,
     ModalBody,
     ModalFooter,
     Button,
     useDisclosure,
   } from "@tatians-react-ui-lib/ui";
   ```

## Basic Usage

```tsx
const {isOpen, onOpen, onOpenChange} = useDisclosure();

<Button onPress={onOpen}>Open Modal</Button>
<Modal
  isDismissable={false}
  isKeyboardDismissDisabled={true}
  isOpen={isOpen}
  onOpenChange={onOpenChange}
>
  <ModalContent>
    {(onClose) => (
      <>
        <ModalHeader>Modal Title</ModalHeader>
        <ModalBody>
          <p>Custom content here.</p>
        </ModalBody>
        <ModalFooter>
          <Button color="danger" variant="light" onPress={onClose}>Close</Button>
          <Button color="primary" onPress={onClose}>Action</Button>
        </ModalFooter>
      </>
    )}
  </ModalContent>
</Modal>
```

## Sizes & Placement

```tsx
<Modal size="lg" placement="top-center" ... />
```

## Accessibility
- Modal traps focus, ARIA roles, keyboard navigation
- WCAG 2.2 AA compliant

## Testing
- Use `data-testid` prop for E2E tests

## Demo
- See `apps/demo/src/components/ModalDemo.tsx` and `apps/demo/src/pages/ModalPage.tsx`

## Storybook
- See `Modal.stories.tsx` in `packages/ui/src/components/`
