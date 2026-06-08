# Research - 022 App Demo Landing Page Refactor

## Decision 1: Refactor in place over rewrite
- Decision: Refactor existing landing files (`HomePage.tsx` + current section components) instead of replacing with a new page implementation.
- Rationale: The feature already has working code and route wiring. Refactor minimizes regression risk, keeps route behavior stable, and reduces implementation time.
- Alternatives considered:
  - Full rewrite of landing composition: Rejected due to high regression risk and duplicated migration effort.
  - Keep as-is with minimal tweaks: Rejected because current implementation does not fully satisfy clarified CTA/accessibility/content constraints.

## Decision 2: Keep AI section as static/mock content
- Decision: Implement AI section as visual-only content with static prompt/code preview and no dynamic generation.
- Rationale: Matches approved clarification (Option A) and avoids unnecessary backend/API complexity.
- Alternatives considered:
  - Local prompt simulation logic: Rejected as unnecessary complexity for current scope.
  - Real AI API integration: Rejected because outside scope and conflicts with current spec clarifications.

## Decision 3: CTA navigation contract is mixed internal/external
- Decision: Route "Get Started", "View Components", and "Get Started Now" to internal demo routes; route documentation CTA to external docs URL.
- Rationale: Matches approved clarification (Option B) and provides a conversion path without leaving the app for core exploration.
- Alternatives considered:
  - Internal-only CTA navigation: Rejected because docs CTA must be external.
  - External-only navigation: Rejected because it weakens in-app discovery flow.

## Decision 4: Enforce WCAG 2.2 AA via implementation + E2E checks
- Decision: Add semantic landmarks/headings, keyboard-focus visibility, and contrast-safe token usage; validate with Playwright + axe checks.
- Rationale: Accessibility requirement is explicit in spec and constitution principles.
- Alternatives considered:
  - Manual-only accessibility review: Rejected for insufficient repeatability.
  - Defer accessibility to later spec: Rejected due to explicit FR requirement.

## Decision 5: Reuse library tokens/theme and keep no extra UI libs
- Decision: Keep styling aligned with existing `--ui-*` tokens and current demo theme behavior; avoid introducing any new UI runtime package.
- Rationale: Aligns with FR-008/FR-013 and constitution principles around consistency and low runtime complexity.
- Alternatives considered:
  - Introduce utility framework plugin or extra UI package: Rejected by constraints.
  - Hardcoded color/spacing values in components: Rejected due to token architecture requirements.

## Decision 6: Landing-specific local components stay in `apps/demo/src/components`
- Decision: Any missing landing-only primitives (if needed during refactor) will be placed in `apps/demo/src/components`.
- Rationale: Matches approved clarification and preserves local ownership for demo-only UI artifacts.
- Alternatives considered:
  - Move all missing pieces immediately to `packages/ui`: Rejected because this feature focuses on demo landing refactor.
  - Use `components_demo` path: Rejected for this feature by explicit clarification.

## Decision 7: Remove redundant landing composition duplication
- Decision: Keep a single source of composition for landing sections (prefer `HomePage.tsx`) and avoid parallel duplicated orchestrators unless there is a clear reuse case.
- Rationale: Reduces maintenance overhead and avoids drift between two composition trees.
- Alternatives considered:
  - Maintain both `HomePage` and `MainLandingPage` as independent orchestrators: Rejected as duplication risk.
