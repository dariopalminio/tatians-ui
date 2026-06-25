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
    ├── layout/
    │   ├── Layout.tsx		  # Layout base
    │   └── Sidebar.tsx
	├── App.tsx                  # Definición de rutas y layout base
	├── main.tsx                 # Entry point de React
	└── main.css                 # Estilos globales de la demo, Rutas y menú lateral
```

## Estructura de directorios (Testing E2E)

```text
apps/demo/test/
└── e2e/
	├── pages/                   # Implementación del patrón Page Object
    │   └── ComponentNamePage.js # Abstracción de la página del componente demo (selectores y métodos)
	├── specs/
	│   ├── components/          # Specs E2E de componentes
	│   └── layout/              # Specs E2E del sistema de layout
	└── utils/                   # Utilidades compartidas (navegación, helpers)
```


## Arquitectura de la aplicación

```
┌───────────────────────────────┐
│        React App Root         │
│          (main.tsx)           │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│        <BrowserRouter>        │
│   (routing con React Router)  │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│            <App />            │
└───────────────┬───────────────┘
                │
                ▼
┌──────────────────────────────────────────────────────────┐
│                    Layout (AppLayout)                    │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │                   <Topbar />                       │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │                   Main Area                        │  │
│  │                                                    │  │
│  │  ┌───────────────┐   ┌──────────────────────────┐  │  │
│  │  │  <Sidebar />  │   │        <Content>         │  │  │
│  │  │               │   │ padding="lg"             │  │  │
│  │  │               │   │ testId="main-content"    │  │  │
│  │  │               │   │                          │  │  │
│  │  │               │   │   ┌──────────────────┐   │  │  │
│  │  │               │   │   │    <Outlet />    │   │  │  │
│  │  │               │   │   │ (render rutas)   │   │  │  │
│  │  │               │   │   └─────────┬────────┘   │  │  │
│  │  │               │   │             │            │  │  │
│  │  │               │   │   ┌─────────▼────────┐   │  │  │
│  │  │               │   │   │   <Home />       │   │  │  │
│  │  │               │   │   │   <About />      │   │  │  │
│  │  │               │   │   │   <Dashboard />  │   │  │  │
│  │  │               │   │   └──────────────────┘   │  │  │
│  │  └───────────────┘   └──────────────────────────┘  │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
│  ┌────────────────────────────────────────────────────┐  │
│  │                    <Footer />                      │  │
│  └────────────────────────────────────────────────────┘  │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

## URL local

- `http://localhost:5173`

## Consumo de estilos de la libreria

En `src/main.tsx`, la demo importa primero los estilos de la libreria y luego estilos propios:

```tsx
import '@tatians-react-ui-lib/ui/styles.css';
import './main.css';
```

## Personalizacion de paleta (consumidor)

Hay dos casos de uso para apps consumidoras:

1. Usar la paleta de la libreria sin cambios: importar solo `@tatians-react-ui-lib/ui/styles.css`.
2. Redefinir paleta propia: importar un archivo de overrides despues de los estilos de libreria.

Ejemplo:

```tsx
import '@tatians-react-ui-lib/ui/styles.css';
import './app-brand.css';
import './main.css';
```

Ejemplo de `app-brand.css`:

```css
:root {
	--ui-palette-brand-500: #1d4ed8;
	--ui-palette-brand-600: #1e40af;
}

[data-theme='dark'] {
	--ui-palette-brand-500: #60a5fa;
}
```

Mas detalles: `packages/ui/README.md` y `docs/architecture/css-scope.md`.
