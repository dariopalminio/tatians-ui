# Demo App

Aplicación React de demostración para visualizar y probar los componentes de `@tatians-react-ui-lib/ui`.

## Requisitos

- Node.js 18+
- pnpm 9+

## Comandos

Desde la raíz del monorepo:

```bash
pnpm dev
```

Para ejecutar solo esta app:

```bash
cd apps/demo
pnpm dev
```

## Build

```bash
cd apps/demo
pnpm build
```

## E2E (Playwright)

```bash
cd apps/demo
pnpm test:e2e
```

Para ejecutar un spec específico:

```bash
cd apps/demo
npx playwright test e2e/specs/components/button.spec.ts
```

## Estructura de directorios (Código principal)

```text
apps/demo/
└── src/
	├── components/              # Demos reutilizables por componente
    │   ├── ComponentNameDemo.tsx      # Componente de demostración
    │   └── SidebarDemo.tsx # Entrada en menú lateral
	├── pages/                   # Páginas enrutables de cada demo
    │   └── ComponentNamePage.tsx # Página de demostración
	├── App.tsx                  # Definición de rutas y layout base
	├── main.tsx                 # Entry point de React
	└── main.css                 # Estilos globales de la demo, Rutas y menú lateral
```

## Estructura de directorios (Testing E2E)

```text
apps/demo/
└── e2e/
	├── pages/                   # Implementación del patrón Page Object
    │   └── ComponentNamePage.js # Abstracción de la página del componente demo (selectores y métodos)
	├── specs/
	│   ├── components/          # Specs E2E de componentes
	│   └── layout/              # Specs E2E del sistema de layout
	└── utils/                   # Utilidades compartidas (navegación, helpers)
```

## URL local

- `http://localhost:5173`
