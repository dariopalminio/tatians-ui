# Feature Specification: Tatians React UI Library — Project Specification

**Feature Branch**: `01-project-initial-structure`  
**Created**: 2026-02-10  
**Status**: Implemented 

## Project Overview
**Tatians React UI Library** es una librería de componentes React moderna, accesible y personalizable, diseñada como punto de partida para una librería de componentes para aplicaciones web de nivel empresarial.

El proyecto utiliza las mejores prácticas actuales en desarrollo frontend, incluyendo configuración de monorepo con Turborepo, testing automatizado y documentación con Storybook.

## Stack Tecnológico

### Runtime & Frameworks
- **React**: 18.2.0+
- **TypeScript**: 5.5.0+ (strict mode)
- **Node.js**: v18+ (recomendado)
- **Package Manager**: pnpm 8.0.0+

### Development Tools
- **Build Orchestration**: Turborepo 1.9.6+
- **Workspace Management**: pnpm workspaces
- **Component Bundler**: tsup (ESM + CJS)
- **Component Documentation**: Storybook 7.6+
- **Testing Framework**: Vitest 4.0+
- **E2E Testing**: Playwright 1.40+
- **Code Quality**: TypeScript, ESLint, Prettier

### Styling
- **CSS Modules** (default)
- **CSS Variables** (para temas)
- **Zero CSS-in-JS runtime**

## Estructura del Proyecto

```
tatians-react-ui-lib/
├── packages/
│   └── ui/                          # Librería de componentes pública
│       ├── src/
│       │   ├── components/          # Componentes reutilizables
│       │   │   └── Button/          # Componente Button (ejemplo)
│       │   ├── index.ts             # Punto de entrada
│       │   └── css.d.ts             # Tipos para CSS Modules
│       ├── vitest.config.ts
│       ├── vitest.setup.ts
│       ├── package.json
│       └── tsconfig.json
│
├── apps/
│   ├── storybook/                   # Documentación interactiva
│   │   ├── storybook-static/        # Build estático de Storybook
│   │   ├── package.json
│   │   └── tsconfig.json
│   │
│   └── demo/                        # Aplicación de demostración
│       ├── src/
│       │   ├── App.tsx
│       │   └── main.tsx
│       ├── e2e/                     # Tests E2E con Playwright
│       ├── vite.config.ts
│       ├── index.html
│       ├── package.json
│       └── tsconfig.json
│
├── turbo.json                       # Configuración de Turborepo
├── pnpm-workspace.yaml              # Workspace de pnpm
├── tsconfig.base.json               # TypeScript metatarjeta
├── package.json                     # Root
├── pnpm-lock.yaml
└── README.md
```

## Scripts Disponibles

### Root Level
```bash
pnpm dev      # Ejecutar dev en todos los paquetes
pnpm build    # Compilar todas las librerías y apps
pnpm lint     # Verificar código
pnpm test     # Ejecutar tests
pnpm format   # Formatear código
pnpm clean    # Limpiar builds y dependencias
```

### Packages/UI (Componentes)
```bash
pnpm dev      # Watch mode con tsup (reconstruye en cambios)
pnpm build    # Generar dist/ con ESM, CJS y .d.ts
```

### Apps/Demo
```bash
pnpm dev      # Servidor de desarrollo Vite
```

### Apps/Storybook
```bash
pnpm dev      # Servidor de desarrollo de Storybook
pnpm build    # Build estático en storybook-static/
```

## Componentes Disponibles

### Button
- Componente base para botones
- Variantes de estilo
- Estados accesibles
- Soporte para iconos

*Más componentes en desarrollo...*

## Principios de Diseño

### Accesibilidad
- WCAG 2.1 AA como mínimo
- Navegación por teclado
- Gestión de foco
- Atributos ARIA según estándares
- Soporte para movimiento reducido

### Code Quality
- TypeScript strict mode
- Testing unitario obligatorio
- Componentes documentados en Storybook

### Rendimiento
- Tree-shakeable (ES Modules)
- Zero-runtime CSS
- Code splitting automático
- Source maps en desarrollo

## Convenciones de Desarrollo

### Structure de Componentes
```
components/ComponentName/
├── ComponentName.tsx       # Lógica del componente
├── ComponentName.module.css # Estilos
├── ComponentName.stories.tsx # Historias de Storybook
├── ComponentName.test.tsx    # Tests unitarios
└── index.ts              # Exportación
```

### TypeScript
- Tipos estrictos
- Exportación de propiedades tipo `Props`
- JSDoc para APIs públicas

### Styling
- CSS Modules para escopeo local
- CSS Variables para temas
- Sin colores hardcodeados en componentes

### Testing
- Mínimo coverage: 80%
- Vitest para pruebas unitarias
- Playwright para E2E

## Build Output

El paquete `@tatians-react-ui-lib/ui` se exporta en:
- **ESM**: `dist/index.mjs` (default para bundlers modernos)
- **CJS**: `dist/index.cjs` (compatibilidad)
- **TypeScript**: `dist/index.d.ts` (tipos completos)

## Compatibilidad con Next.js

La librería es **totalmente compatible con Next.js 13.4+** (App Router):

### ✅ Características de compatibilidad:
- Todos los componentes incluyen directiva `"use client"`
- Exportación ESM/CJS dual para máxima compatibilidad
- CSS Modules nativamente soportados por Next.js
- Tipos TypeScript completos
- React 18.2.0+ como peer dependency

### 📦 Instalación en Next.js:

```bash
npm install @tatians-react-ui-lib/ui
# o
pnpm add @tatians-react-ui-lib/ui
```

### 🚀 Uso en aplicaciones Next.js:

```tsx
// app/page.tsx (Server Component - sin problemas)
import { Button } from '@tatians-react-ui-lib/ui';

export default function Home() {
  return (
    <div>
      <Button variant="primary">Click me</Button>
    </div>
  );
}
```

No requiere envolver en componentes cliente manualmente: la directiva `"use client"` está integrada en la librería.

## Developer Experience

1. **Local Development**
   - `pnpm dev` inicia todos los servidores (demo + storybook)
   - HMR habilitado en ambas apps

2. **Documentation**
   - Storybook en http://localhost:6006 (o similar)
   - Componentes dockerizados con historias interactivas

3. **Testing**
   - Tests unitarios: `pnpm test` en packages/ui
   - E2E Tests: Playwright en apps/demo/e2e

4. **Building**
   - Turborepo cachea compilaciones
   - Builds incrementables y deterministas
