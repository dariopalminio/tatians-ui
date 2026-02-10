# Tatians React UI Library — Production Monorepo

Librería de componentes React y Next Js, diseñada como punto de partida para una librería de componentes para aplicaciones web.


## 📦 Estructura

```
tatians-react-ui-lib/
├── packages/
│   └── ui/                    # Main UI component library
│       ├── src/
│       │   ├── components/    # Reusable UI components
│       │   ├── theme/         # Design tokens & theming
│       │   ├── utils/         # Utility functions
│       │   └── index.ts       # Public API
│       ├── vite.config.ts     # Vite dev config
│       └── tsup.config.ts     # Production build config
├── apps/
│   ├── demo/                  # Example Vite + React app
│   ├── storybook/             # Component documentation
│   └── e2e/                   # E2E tests (Playwright)
├── package.json               # Root workspace config
├── pnpm-workspace.yaml        # pnpm workspace
├── turbo.json                 # Turborepo pipeline
└── tsconfig.base.json         # Shared TypeScript config
```

## 🚀 Getting Started

### Install dependencies
```bash
pnpm install
```

### Development
```bash
# Run dev servers for all packages
pnpm dev

# Or run specific package
cd packages/ui
pnpm dev
```

### Build
```bash
pnpm build
```

### Testing
```bash
# Unit tests
pnpm test

# E2E tests
pnpm exec playwright test
```

### Storybook
```bash
cd apps/storybook
pnpm storybook
```

## 🎯 Tecnologías claves

- **Monorepo**: Turborepo + pnpm workspaces
- **Build**: tsup (library) + Vite (apps)
- **Testing**: Vitest (unit) + Cypress (e2e)
- **Documentation**: Storybook 7
- **Styling**: CSS Modules + CSS Variables
- **Language**: TypeScript (strict mode)
- **Accessibility**: WCAG 2.1 AA ready

## 📐 Arquitectura

### packages/ui
The core UI library with:
- **Components**: Accessible, reusable React components
- **Theme**: CSS variable tokens for theming (light/dark)
- **Utils**: Helper functions and hooks
- **Exports**: ES Modules, CommonJS, TypeScript declarations

### Aplicación Demo (apps/demo)
Vite + React application demonstrating library usage.

### apps/storybook
Component playground and documentation with Storybook 7.

## 🧪 Estrategia de pruebas

- **Unit Tests**: Vitest + React Testing Library (components/utils)
- **E2E Tests**: Cypress (demo app interactions)
- **Accessibility**: Built-in a11y addon in Storybook

## 🎨 Sistema de Diseño (Design System)

- **CSS plano**: Component-scoped styling
- **CSS Variables**: Token-based theming (colors, spacing, radius)
- **No Runtime CSS**: Zero CSS-in-JS overhead

## 📋 Requirements Met

✅ Turborepo + pnpm workspaces  
✅ React 18+ & Next.js 14+ compatible  
✅ Vite for local development  
✅ tsup for production builds  
✅ Storybook 7 as consuming app  
✅ CSS plano + CSS Variables  
✅ TypeScript strict mode  
✅ Accessibility-ready structure  
✅ Server Components compatible  
✅ Unit + E2E testing  
