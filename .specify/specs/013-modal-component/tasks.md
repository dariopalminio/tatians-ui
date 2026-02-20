---
# Tasks: Modal Component

**Input**: Design documents from `/specs/013-modal-component/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 [P] Create Modal component directory structure in packages/ui/src/components/Modal/
- [ ] T002 [P] Create demo component file apps/demo/src/components/ModalDemo.tsx
- [ ] T003 [P] Create demo page file apps/demo/src/pages/ModalPage.tsx
- [ ] T004 [P] Add Modal entry to sidebar in apps/demo/src/App.tsx
- [ ] T005 [P] Add Modal stories file packages/ui/src/components/Modal/Modal.stories.tsx
- [ ] T006 [P] Add Modal test file packages/ui/src/components/Modal/Modal.test.tsx
- [ ] T007 [P] Add Modal CSS file packages/ui/src/components/Modal/Modal.css
- [ ] T008 [P] Add Modal export to packages/ui/src/index.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T009 [P] Install focus-trap-react in packages/ui (if not present)
- [ ] T010 [P] Configure Vitest and Playwright for modal tests in packages/ui and apps/demo
- [ ] T011 [P] Configure axe-core for accessibility tests in Modal.test.tsx
- [ ] T012 [P] Ensure TypeScript strict mode in tsconfig.json for packages/ui
- [ ] T013 [P] Configure ESLint and Prettier for Modal component files
- [ ] T014 [P] Add semantic CSS tokens to packages/ui/src/tokens/ for modal styling
- [ ] T014a Validate semantic CSS tokens usage in Modal.css
- [ ] T014b [P] Add unit test to ensure Modal uses only semantic CSS tokens (no hardcoded values)
- [ ] T015 [P] Add Modal testId prop support for E2E testing
- [ ] T015a [P] Add unit test for testId prop in Modal.test.tsx
- [ ] T016 [P] Add prefers-reduced-motion support to Modal.tsx
- [ ] T017 [P] Add demo usage to ModalDemo.tsx and ModalPage.tsx
- [ ] T018 [P] Add unit tests for Modal open/close, focus trap, inert background in Modal.test.tsx
- [ ] T019 [P] Add accessibility tests (axe-core) for Modal in Modal.test.tsx, including prefers-reduced-motion support

---

## Phase 3: User Story 1 - Open Modal Dialog (Priority: P1) 🎯 MVP

**Goal**: User can open a modal dialog with custom content, focus is trapped, background is inert.
**Independent Test**: Open modal, verify focus management, content display, and inert background.

### Implementation for User Story 1

- [ ] T020 [P] [US1] Implement Modal.tsx with props and focus trap logic in packages/ui/src/components/Modal/Modal.tsx
- [ ] T021 [P] [US1] Implement ModalContent.tsx in packages/ui/src/components/Modal/ModalContent.tsx
- [ ] T022 [P] [US1] Implement ModalHeader.tsx in packages/ui/src/components/Modal/ModalHeader.tsx
- [ ] T023 [P] [US1] Implement ModalBody.tsx in packages/ui/src/components/Modal/ModalBody.tsx
- [ ] T024 [P] [US1] Implement ModalFooter.tsx in packages/ui/src/components/Modal/ModalFooter.tsx
- [ ] T025 [US1] Add ARIA roles and keyboard navigation to Modal.tsx
- [ ] T026 [US1] Add demo usage to ModalDemo.tsx and ModalPage.tsx
- [ ] T027 [US1] Add unit tests for Modal open/close, focus trap, inert background in Modal.test.tsx
- [ ] T028 [US1] Add accessibility tests (axe-core) for Modal in Modal.test.tsx, including prefers-reduced-motion support

---

## Phase 4: User Story 2 - Modal Sizes & Placement (Priority: P2)

**Goal**: User can open modals in various sizes and placements, adapting to device and context.
**Independent Test**: Open modals with different size and placement props, verify correct rendering and behavior.

### Implementation for User Story 2

- [ ] T029 [P] [US2] Implement size prop handling in Modal.tsx
- [ ] T030 [P] [US2] Implement placement prop handling in Modal.tsx
- [ ] T031 [US2] Add responsive CSS classes for modal sizes and placements in Modal.css
- [ ] T032 [US2] Add demo for all modal sizes and placements in ModalDemo.tsx and ModalPage.tsx
- [ ] T033 [US2] Add unit tests for size and placement props in Modal.test.tsx

---

## Phase 5: User Story 3 - Modal Dismissal & Scroll Behavior (Priority: P3)

**Goal**: User can dismiss modal via overlay click or Esc key (unless disabled), modal content can be scrollable inside or outside.
**Independent Test**: Open modals with different dismissal and scrollBehavior props, verify expected behavior.

### Implementation for User Story 3

- [ ] T034 [P] [US3] Implement isDismissable and isKeyboardDismissDisabled props in Modal.tsx
- [ ] T035 [P] [US3] Implement scrollBehavior prop handling in Modal.tsx and Modal.css
- [ ] T036 [US3] Add demo for dismissal and scroll behavior in ModalDemo.tsx and ModalPage.tsx
- [ ] T036a Add performance test for modal open/close (<200ms) in Modal.test.tsx
- [ ] T036b [P] Add performance test for modal rendering in Modal.test.tsx
- [ ] T037 [US3] Add unit tests for dismissal and scrollBehavior in Modal.test.tsx

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T038 [P] Update documentation in Modal.stories.tsx, README.md, and CHANGELOG.md
- [ ] T039 Code cleanup and refactoring in Modal component files
- [ ] T040 Performance optimization for Modal open/close and rendering
- [ ] T041 [P] Additional unit and E2E tests for Modal in Modal.test.tsx and apps/demo/e2e/specs/components/
- [ ] T042 Security hardening for Modal (prevent focus hijacking, ARIA compliance)
- [ ] T043 Run quickstart.md validation for Modal usage

---

## Dependencies & Execution Order

- Setup (Phase 1): No dependencies - can start immediately
- Foundational (Phase 2): Depends on Setup completion - BLOCKS all user stories
- User Stories (Phase 3+): All depend on Foundational phase completion
  - User stories can proceed in parallel after Foundational
- Polish (Final Phase): Depends on all user stories being complete

### User Story Dependencies
- User Story 1 (P1): Can start after Foundational (Phase 2) - No dependencies on other stories
- User Story 2 (P2): Can start after Foundational (Phase 2) - Independently testable
- User Story 3 (P3): Can start after Foundational (Phase 2) - Independently testable

### Parallel Execution Examples
- All [P] tasks in Setup and Foundational can run in parallel
- All [P] tasks within each user story can run in parallel
- User stories can be implemented in parallel by different team members

---

## Implementation Strategy

- MVP first: Complete Setup, Foundational, and User Story 1
- Incremental delivery: Add User Story 2 and 3 independently
- Validate each story before moving to next

---

## Format Validation
- All tasks follow checklist format: `- [ ] TXXX [P?] [Story?] Description with file path`
- Each user story phase is independently testable
- Parallel opportunities are clearly marked
- MVP scope: User Story 1 (Open Modal Dialog)

---
