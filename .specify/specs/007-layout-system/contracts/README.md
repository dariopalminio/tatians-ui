# Type Contracts: Layout System

This directory contains TypeScript interface definitions that serve as the formal contract between the Layout System components and their consumers.

## Purpose

Type contracts provide:
1. **API Specification**: Clear definition of component props and context structure
2. **Type Safety**: Compile-time validation for consumers
3. **Documentation**: Self-documenting interfaces with JSDoc comments
4. **Contract Testing**: Basis for validating implementation matches specification

## Files

### `ComponentProps.ts`
Defines props interfaces for all five layout components:
- `AppLayoutProps` - Root container component
- `SidebarProps` - Navigation sidebar with collapse/drawer functionality
- `TopbarProps` - Header bar with sticky support
- `ContentProps` - Main content area
- `FooterProps` - Footer bar

### `LayoutContext.ts`
Defines the context API for coordinating layout state:
- `LayoutContextValue` - Context value structure
- `Breakpoint` - Responsive breakpoint type
- `BREAKPOINTS` - Breakpoint pixel thresholds

### `index.ts`
Central export point for all contracts

## Usage in Implementation

During implementation (Phase 2 - Tasks), these interfaces will be:

1. **Imported** into component files:
   ```typescript
   import type { SidebarProps } from './types';
   ```

2. **Applied** to component definitions:
   ```typescript
   export function Sidebar({
     children,
     collapsible = false,
     ...rest
   }: SidebarProps) {
     // Implementation
   }
   ```

3. **Exported** from package public API:
   ```typescript
   export type { SidebarProps } from './components/Sidebar/types';
   ```

4. **Validated** in tests:
   ```typescript
   const props: SidebarProps = { children: 'Test' };
   render(<Sidebar {...props} />);
   ```

## Contract Compliance

Implementation MUST:
- ✅ Accept all props defined in interfaces
- ✅ Use correct TypeScript types (no `any`)
- ✅ Provide default values where specified
- ✅ Export types from component public API
- ✅ Document deviations if interface needs adjustment

## Modification Guidelines

Changes to contracts should be rare and carefully considered:

- **Adding optional props**: MINOR version bump (backward compatible)
- **Adding required props**: MAJOR version bump (breaking change)
- **Removing props**: MAJOR version bump (breaking change)
- **Changing types**: Usually MAJOR (breaking), sometimes MINOR (if widening type)
- **Renaming props**: MAJOR version bump (breaking change)

Always update `CHANGELOG.md` to document contract changes.

## Relationship to Implementation

```
Contracts (Phase 1) → Implementation (Phase 2) → Tests validate contract compliance
```

These contracts are created **before** implementation to establish the design and ensure implementation matches specification (contract-first development).
