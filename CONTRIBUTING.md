# Contributing to My React UI Library

## Local Development Setup

### Prerequisites
- Node.js 24 LTS, the version CI uses (minimum: 22.20)
- pnpm 10

### Getting Started

1. Clone the repository
2. Run `pnpm install`
3. Run `pnpm dev` to start development servers

### Development Workflow

#### Working in packages/ui
```bash
cd packages/ui
pnpm dev         # Start Vite dev server
pnpm build       # Build with tsup
pnpm test        # Run unit tests
```

#### Running Storybook
```bash
cd apps/storybook
pnpm storybook
```

#### Running Demo App
```bash
cd apps/react-demo
pnpm dev
```

### Testing

`pnpm install` enables the Git hooks: ESLint checks the staged files on each commit, and the
related unit tests run before each push. Pull requests run every check, including the full E2E
regression. See the [testing strategy](docs/guides/guide-testing-strategy.md).

**Unit Tests:**
```bash
pnpm test
pnpm test:related  # only the tests related to the changes of the branch
```

**E2E Tests** (they need the demo at `http://localhost:5173`, for example with `pnpm dev`):
```bash
pnpm test:e2e:smoke
pnpm test:e2e:regression
```

**Visual Tests** (they need Docker running):
```bash
pnpm test:visual
pnpm test:visual:update  # accept the current look as the new reference
```

### Code Quality

**Linting:**
```bash
pnpm lint
```

**Formatting:**
```bash
pnpm format
```

## Adding New Components

1. Create component in `packages/ui/src/components/<ComponentName>/`
2. Add TypeScript interface and stories
3. Add unit tests
4. Export from `packages/ui/src/index.ts`
5. Update Storybook if adding docs
6. Add one story to `apps/storybook/e2e/stories.ts` and run `pnpm test:visual:update`

### Component Structure
```
ComponentName/
├── ComponentName.tsx       # Component implementation
├── ComponentName.module.css # Styles
├── ComponentName.test.tsx   # Unit tests
├── ComponentName.stories.tsx # Storybook stories
└── index.ts               # Exports
```

## CSS Guidelines

- Use CSS Modules for component scoping
- Reference CSS variables for tokens (colors, spacing, etc.)
- No CSS-in-JS or inline styles in components
- Dark mode support via `prefers-color-scheme`

## Accessibility

All components must meet WCAG 2.1 AA standards:
- Proper ARIA attributes
- Keyboard navigation support
- Focus management
- Color contrast ratios
- Reduced motion support

## Commit Convention

Follow conventional commits:
```
feat: add new Button component
fix: resolve focus management issue
docs: update contribution guide
chore: update dependencies
```

## Before Submitting a PR

- [ ] Code lint passes (`pnpm lint`)
- [ ] Tests pass (`pnpm test`)
- [ ] Storybook stories updated
- [ ] Accessibility verified
- [ ] Commit messages follow convention
