# Implementation Checklist: Componentes de Botones con Iconos

**Feature Branch**: `feat/006-icon-button-components`  
**Created**: 2026-02-14  
**Status**: In Progress

## Phase 1: Setup & Verification ✅

- [x] T001: Verify Button component structure exists
- [x] T002: Verify design tokens exist (--ui-action-*, --ui-fg-*, --ui-space-*)
- [x] T003: Verify test infrastructure (Vitest, Playwright)
- [x] T004: Create implementation checklist

**Notes**: Button component is well-structured. Disabled state uses opacity (0.5) instead of specific disabled tokens.

---

## Phase 2: Foundational Token Validation

- [ ] T005: Validate --ui-action-disabled token
- [ ] T006: Validate --ui-fg-disabled token
- [ ] T007: Validate --ui-space-sm token (✅ Exists)
- [ ] T008: Document token strategy

**Notes**: Disabled tokens not needed - existing implementation uses opacity for disabled state. --ui-space-sm validated (0.5rem / 8px).

---

## Phase 3: User Story 1 - Button isIconOnly (P1) 🎯

### Tests (TDD)
- [ ] T009: Test "renders icon only when isIconOnly is true"
- [ ] T010: Test "hides text and maintains aria-label"
- [ ] T011: Test "maintains 44x44px WCAG compliance"
- [ ] T012: Test "supports all existing props"
- [ ] T013: Test "console.warns on empty children"
- [ ] T014: Test "keyboard navigation works"

### Implementation
- [ ] T015: Extend ButtonProps with isIconOnly
- [ ] T016: Implement isIconOnly className logic
- [ ] T017: Implement empty children validation
- [ ] T018: Add CSS .ui-button--icon-only styles
- [ ] T019: Update Button exports
- [ ] T020: Add Storybook story
- [ ] T021: Add demo examples

---

## Phase 4: User Story 2 - ButtonGroup (P2)

### Tests (TDD)
- [ ] T022: Test "renders multiple buttons horizontally"
- [ ] T023: Test "accepts Button components as children"
- [ ] T024: Test "aligns with gap: 0"
- [ ] T025: Test "returns null when empty"
- [ ] T026: Test "propagates isDisabled"
- [ ] T027: Test "maintains individual button behavior"
- [ ] T028: Test "keyboard navigation"

### Implementation
- [ ] T029: Create ButtonGroup directory
- [ ] T030: Create ButtonGroup.tsx with cloneElement
- [ ] T031: Create ButtonGroup.css with flex layout
- [ ] T032: Add ButtonGroup.test.tsx
- [ ] T033: Implement isDisabled propagation
- [ ] T034: Add ButtonGroup.stories.tsx
- [ ] T035: Add demo examples
- [ ] T036: Export ButtonGroup with "use client"

---

## Phase 5: User Story 3 - MenuBarIcon (P3)

### Tests (TDD)
- [ ] T037: Test "renders SVG element"
- [ ] T038: Test "accepts filled prop"
- [ ] T039: Test "default size 24x24px"
- [ ] T040: Test "filled variant changes stroke-width"
- [ ] T041: Test "inherits currentColor"
- [ ] T042: Test "accepts size and className props"
- [ ] T043: Test "renders aria-label when provided"
- [ ] T044: Test "keyboard navigation in Button"

### Implementation
- [ ] T045: Create MenuBarIcon directory
- [ ] T046: Create MenuBarIcon.tsx with SVG
- [ ] T047: Implement filled/outline logic
- [ ] T048: Add size and color props
- [ ] T049: Create MenuBarIcon.css
- [ ] T050: Add MenuBarIcon.test.tsx
- [ ] T051: Add MenuBarIcon.stories.tsx
- [ ] T052: Export MenuBarIcon with "use client"
- [ ] T053: Add demo examples

---

## Phase 6: Integration & E2E Testing

- [ ] T054: Create icon-buttons.spec.ts E2E file
- [ ] T055: E2E test Button isIconOnly click interaction
- [ ] T056: E2E test 44x44px touch target
- [ ] T057: E2E test ButtonGroup alignment
- [ ] T058: E2E test ButtonGroup disabled propagation
- [ ] T059: E2E test MenuBarIcon in Button
- [ ] T060: E2E test keyboard navigation full flow

---

## Phase 7: Exports & Documentation

- [ ] T061: Export ButtonGroup from packages/ui/src/index.ts
- [ ] T062: Export MenuBarIcon from packages/ui/src/index.ts
- [ ] T063: Update ButtonProps export
- [ ] T064: Verify styles.css imports components
- [ ] T065: Build package and verify exports
- [ ] T066: Update README with new components

---

## Phase 8: Polish & Cross-Cutting Concerns

- [ ] T067: Run accessibility audit (axe-core)
- [ ] T068: Verify WCAG 2.1 AA compliance
- [ ] T069: Test dark mode theming
- [ ] T070: Test reduced motion support
- [ ] T071: Verify bundle size impact (<5KB per component)
- [ ] T072: Update CHANGELOG.md
- [ ] T073: Run full test suite and verify coverage ≥60%
- [ ] T074: Final constitution compliance check

---

## Success Validation

- [ ] All 74 tasks completed
- [ ] All tests passing (unit + E2E)
- [ ] Coverage ≥ 60%
- [ ] No TypeScript errors
- [ ] No accessibility violations
- [ ] Storybook builds successfully
- [ ] Demo app showcases all components
- [ ] Constitution principles verified
