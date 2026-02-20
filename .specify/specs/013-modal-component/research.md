# Research: Modal Component

## Decision: Use focus-trap-react for focus management
- Rationale: Proven accessible implementation, minimal bundle size (~2.5KB), avoids complex keyboard event handling.
- Alternatives considered: Custom focus trap (higher maintenance, risk of accessibility bugs), other libraries (larger size, less tested).

## Decision: Zero runtime styling, CSS variables, BEM classes
- Rationale: Constitution requires zero CSS-in-JS, maximizes performance, enables theming.
- Alternatives considered: styled-components, emotion (rejected, violates constitution).

## Decision: Modal sizes and placements via props
- Rationale: Flexible API, matches user stories, enables responsive design.
- Alternatives considered: Fixed modal size/placement (less flexible, not scalable).

## Decision: Accessibility-first (WCAG 2.2 AA)
- Rationale: Constitution mandates accessibility, modal must trap focus, support ARIA, keyboard navigation.
- Alternatives considered: Minimal accessibility (rejected, not allowed).

## Decision: Testing with Vitest, Playwright, axe-core
- Rationale: Constitution mandates unit, E2E, and accessibility testing.
- Alternatives considered: Only unit tests (insufficient coverage).

## Decision: Controlled/stateless/extensible styles pattern
- Rationale: Constitution requires stateless, controlled, extensible styles.
- Alternatives considered: Stateful modal (rejected, less flexible).

## Decision: Only one modal open at a time
- Rationale: Simplifies focus management, matches clarified spec.
- Alternatives considered: Modal stacking (rejected, increases complexity).

## Decision: Fallback to default for invalid props
- Rationale: Prevents crashes, improves resilience.
- Alternatives considered: Throw error (rejected, less user-friendly).

## Decision: Demo and Storybook coverage
- Rationale: Constitution requires demo app and Storybook for all components.
- Alternatives considered: No demo/Storybook (rejected, violates constitution).
