# Data Model: Modal Component

## Entities

### Modal
- Props:
  - isOpen: boolean (controlled open state)
  - onOpenChange: (open: boolean) => void (controlled state handler)
  - isDismissable: boolean (overlay click closes modal)
  - isKeyboardDismissDisabled: boolean (Esc key closes modal)
  - size: "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "full"
  - placement: "auto" | "top" | "bottom" | "center" | "top-center" | "bottom-center"
  - scrollBehavior: "inside" | "outside"
  - backdrop: "transparent" | "opaque" | "blur"
  - testId?: string (for testing)
  - children: ReactNode

### ModalContent
- Props:
  - children: (onClose: () => void) => ReactNode

### ModalHeader
- Props:
  - className?: string
  - children: ReactNode

### ModalBody
- Props:
  - className?: string
  - children: ReactNode

### ModalFooter
- Props:
  - className?: string
  - children: ReactNode

## Relationships
- Modal contains ModalContent, which renders ModalHeader, ModalBody, ModalFooter
- Modal controls open state, focus trap, and dismissal

## Validation Rules
- size, placement, scrollBehavior, backdrop must be valid values; fallback to default if invalid
- Modal traps focus; if no tabbable elements, sets focus to modal container
- Only one modal open at a time

## State Transitions
- isOpen: false → true (modal opens, focus trap activates)
- isOpen: true → false (modal closes, focus trap deactivates)
