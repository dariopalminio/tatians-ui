# Demo App

Aplicación React de demostración para visualizar y probar los componentes de `@tatians-react-ui-lib/ui`.
En una librería de componentes `packages/ui/` , `apps/react-demo` es un entorno de ejecución (fixture o sandbox). Es el "conejillo de indias" que permite ver y probar los componentes en un navegador real.


## Requisitos

- Node.js 24 LTS, la versión del CI (mínimo: 22.20)
- pnpm 10

## Comandos

Desde la raíz del monorepo:

```bash
pnpm dev
```

Para ejecutar solo esta app:

```bash
cd apps/react-demo
pnpm dev
```

## Build

```bash
cd apps/react-demo
pnpm build
```

## E2E (Cucumber BDD + Playwright)

El runner es `cucumber-js`, configurado en [cucumber.cjs](./cucumber.cjs). Los hooks levantan su
propio Chromium pero **no sirven la app**: hace falta el demo corriendo en `http://localhost:5173`
(`pnpm dev`), o exportar `BASE_URL`.

```bash
cd apps/react-demo
pnpm test:e2e              # todos los escenarios E2E, excepto @wip
pnpm test:e2e:smoke        # camino feliz crítico
pnpm test:e2e:sanity       # smoke + variantes y errores de validación
pnpm test:e2e:regression   # regresión completa
pnpm test:e2e:headed       # con navegador visible
```

Para ejecutar una feature concreta hay que usar el perfil `single`: los demás perfiles fijan
`paths` y un argumento posicional **no** lo sobreescribe.

```bash
cd apps/react-demo
pnpm test:e2e:single ../../specs/features/actions-and-dialogs/trigger-actions/button.feature

# Filtrar por tag sí funciona en cualquier perfil
pnpm test:e2e -- --tags "@button and @smoke"
```

Calidad de la suite (mismas comprobaciones que ejecuta CI):

```bash
pnpm lint:e2e              # incluye las reglas bdd-* del guardrail
pnpm typecheck:e2e
```

## Estructura de directorios (Código principal)

```text
apps/react-demo/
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

Los archivos `.feature` forman parte de las especificaciones vivas de la raíz en `specs/features/<domain>/<capability>/`. `react-demo` sirve los componentes de `packages/ui` y proporciona las definiciones de pasos en las carpetas correspondientes bajo `tests/e2e/step_definitions/`. Los escenarios del dominio `demo-experience` también verifican recorridos propios de esta app.

```text
<repo>/
├── specs/features/
│   └── actions-and-dialogs/trigger-actions/button.feature
└── apps/react-demo/
    ├── cucumber.cjs             # Perfiles de ejecución
    └── tests/e2e/
        ├── step_definitions/
        │   └── actions-and-dialogs/trigger-actions/button.steps.ts
        ├── pages/               # Page Objects con localizadores y acciones
        ├── support/             # World de Cucumber y hooks
        └── utils/               # Configuración y funciones auxiliares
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
