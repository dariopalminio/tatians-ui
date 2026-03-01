---
# Tasks: Modal Component

**Input**: Design documents from `/specs/013-modal-component/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

## Phase 1: Setup (Shared Infrastructure)

- [x] T001 [P] Create Modal component directory structure in packages/ui/src/components/Modal/
- [x] T002 [P] Create demo component file apps/demo/src/components/ModalDemo.tsx
- [x] T003 [P] Create demo page file apps/demo/src/pages/ModalPage.tsx
- [x] T004 [P] Add Modal entry to sidebar in apps/demo/src/components/SidebarDemo.tsx and App.tsx
- [x] T005 [P] Add Modal stories file packages/ui/src/components/Modal/Modal.stories.tsx
- [x] T006 [P] Add Modal test file packages/ui/src/components/Modal/Modal.test.tsx
- [x] T007 [P] Add Modal CSS file packages/ui/src/components/Modal/Modal.css
- [x] T008 [P] Add Modal export to packages/ui/src/index.ts

---

## Phase 2: Foundational (Blocking Prerequisites)

- [x] T009 [P] Install focus-trap-react in packages/ui (if not present) — already present v12
- [x] T010 [P] Configure Vitest and Playwright for modal tests in packages/ui and apps/demo
- [x] T011 [P] Configure axe-core for accessibility tests in Modal.test.tsx
- [x] T012 [P] Ensure TypeScript strict mode in tsconfig.json for packages/ui
- [x] T013 [P] Configure ESLint and Prettier for Modal component files
- [x] T014 [P] Add semantic CSS tokens to packages/ui/src/tokens/ for modal styling — uses existing tokens
- [x] T014a Validate semantic CSS tokens usage in Modal.css
- [x] T014b [P] Add unit test to ensure Modal uses only semantic CSS tokens (no hardcoded values)
- [x] T015 [P] Add Modal testId prop support for E2E testing
- [x] T015a [P] Add unit test for testId prop in Modal.test.tsx
- [x] T016 [P] Add prefers-reduced-motion support to Modal.tsx (CSS @media rule)
- [x] T017 [P] Add demo usage to ModalDemo.tsx and ModalPage.tsx
- [x] T018 [P] Add unit tests for Modal open/close, focus trap, inert background in Modal.test.tsx
- [x] T019 [P] Add accessibility tests (axe-core) for Modal in Modal.test.tsx, including prefers-reduced-motion support

---

## Phase 3: User Story 1 - Open Modal Dialog (Priority: P1) 🎯 MVP

- [x] T020 [P] [US1] Implement Modal.tsx with props and focus trap logic
- [x] T021 [P] [US1] Implement ModalContent.tsx
- [x] T022 [P] [US1] Implement ModalHeader.tsx
- [x] T023 [P] [US1] Implement ModalBody.tsx
- [x] T024 [P] [US1] Implement ModalFooter.tsx
- [x] T025 [US1] Add ARIA roles and keyboard navigation to Modal.tsx
- [x] T026 [US1] Add demo usage to ModalDemo.tsx and ModalPage.tsx
- [x] T027 [US1] Add unit tests for Modal open/close, focus trap, inert background in Modal.test.tsx
- [x] T028 [US1] Add accessibility tests (axe-core) for Modal in Modal.test.tsx, including prefers-reduced-motion support

---

## Phase 4: User Story 2 - Modal Sizes & Placement (Priority: P2)

- [x] T029 [P] [US2] Implement size prop handling in Modal.tsx
- [x] T030 [P] [US2] Implement placement prop handling in Modal.tsx
- [x] T031 [US2] Add responsive CSS classes for modal sizes and placements in Modal.css
- [x] T032 [US2] Add demo for all modal sizes and placements in ModalDemo.tsx and ModalPage.tsx
- [x] T033 [US2] Add unit tests for size and placement props in Modal.test.tsx

---

## Phase 5: User Story 3 - Modal Dismissal & Scroll Behavior (Priority: P3)

- [x] T034 [P] [US3] Implement isDismissable and isKeyboardDismissDisabled props in Modal.tsx
- [x] T035 [P] [US3] Implement scrollBehavior prop handling in Modal.tsx and Modal.css
- [x] T036 [US3] Add demo for dismissal and scroll behavior in ModalDemo.tsx and ModalPage.tsx
- [x] T036a Add performance test for modal open/close (<200ms) in Modal.test.tsx
- [x] T036b [P] Add performance test for modal rendering in Modal.test.tsx
- [x] T037 [US3] Add unit tests for dismissal and scrollBehavior in Modal.test.tsx

---

## Phase 6: Polish & Cross-Cutting Concerns

- [x] T038 [P] Update documentation in Modal.stories.tsx
- [x] T039 Code cleanup and refactoring in Modal component files
- [ ] T040 Performance optimization for Modal open/close and rendering
- [ ] T041 [P] Additional E2E tests for Modal in apps/demo/e2e/specs/components/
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

- MVP first: Complete Setup, Foundational, and User Story 1 ✅
- Incremental delivery: Add User Story 2 and 3 independently ✅
- Validate each story before moving to next ✅

---

## Format Validation
- All tasks follow checklist format: `- [ ] TXXX [P?] [Story?] Description with file path`
- Each user story phase is independently testable
- Parallel opportunities are clearly marked
- MVP scope: User Story 1 (Open Modal Dialog) ✅
