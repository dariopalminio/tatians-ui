# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `/specs/[###-feature-name]/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode)
**Primary Dependencies**: React 18.2+, focus-trap-react (for accessible focus management)
**Storage**: N/A (UI component, no persistent storage)
**Testing**: Vitest (unit), Playwright (E2E), axe-core (accessibility)
**Target Platform**: Web (React, Next.js 13.4+ compatible)
**Project Type**: Monorepo, UI library (packages/ui), demo app (apps/demo)
**Performance Goals**: Modal opens/closes in <200ms, no perceptible lag, bundle size <5KB for modal
**Constraints**: Zero runtime styling, no CSS-in-JS, WCAG 2.2 AA compliance, TypeScript strict, ZED (no external deps except focus-trap-react)
**Scale/Scope**: Library used in apps/demo, apps/storybook, scalable to 10k+ users

## Constitution Check

GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.

- ✅ Component names: PascalCase (Modal, ModalContent, etc.)
- ✅ CSS: BEM convention, zero runtime styling, CSS variables, no CSS-in-JS
- ✅ TypeScript strict mode: All files, explicit types, no any
- ✅ Accessibility: WCAG 2.2 AA, focus management, ARIA, keyboard navigation
- ✅ Testing: Unit (Vitest), E2E (Playwright), accessibility (axe-core), 60%+ coverage
- ✅ Demo: apps/demo with dedicated page and sidebar entry
- ✅ Storybook: .stories.tsx for all modal components
- ✅ No external runtime deps (except focus-trap-react)
- ✅ Controlled/stateless/extensible styles pattern
- ✅ Design tokens: Only semantic tokens via CSS variables
- ✅ Responsive: Modal adapts to viewport
- ✅ Export: All modal components from packages/ui/src/index.ts
- ✅ README, CHANGELOG, JSDoc for public APIs

No violations detected. All gates pass for modal component feature.

## Project Structure

### Documentation (this feature)

```text
.specify/specs/013-modal-component/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── ModalProps.ts
│   ├── ModalContentProps.ts
│   ├── ModalHeaderProps.ts
│   ├── ModalBodyProps.ts
│   ├── ModalFooterProps.ts
└── tasks.md
```

### Source Code (repository root)

```text
packages/ui/src/components/Modal/
├── Modal.tsx
├── ModalContent.tsx
├── ModalHeader.tsx
├── ModalBody.tsx
├── ModalFooter.tsx
├── Modal.css
├── Modal.stories.tsx
├── Modal.test.tsx
└── index.ts

apps/demo/src/components/ModalDemo.tsx
apps/demo/src/pages/ModalPage.tsx
```

**Structure Decision**: Modal component and subcomponents live in `packages/ui/src/components/Modal/` per constitution. Demo and page in `apps/demo/src/components/` and `apps/demo/src/pages/`.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
