
![Tatians-UI](./assets/logo/tatians-ui-image-logo-v1.png)
# Librería Tatians UI

Librería de componentes React y Next Js, diseñada como punto de partida para una librería de componentes para aplicaciones web y AI-Friendly.

**Visión**:
"Las librerías UI tradicionales fueron diseñadas para humanos, no para IA. Tatians UI rediseña la relación entre desarrollador, librería e IA, haciendo que el código sea visible, editable y comprensible por agentes autónomos."

## ❌ **El Problemas**

- **Código invisible** – Componentes en `node_modules` (minificados). La IA no puede ver su funcionamiento interno.

- **APIs complejas** – Cientos de props por componente que la IA debe "adivinar".

- **CSS-in-JS runtime** – Estilos que dependen de lógica en ejecución. La IA no puede optimizarlos.

- **Código "alquilado"** – El código es de la librería, no del desarrollador. La IA no puede modificarlo directamente.

- **IA no aprende** – La IA solo ve patrones de *uso*, no patrones de *implementación*.

- **Overrides complejos** – Modificar componentes requiere luchar contra estilos encapsulados.

- **Tree-shaking ineficiente** – La IA no puede optimizar código que no entiende.

- **🐢 Pérdida de tiempo en UI** – Desarrolladores invierten horas en ajustar, overridear y luchar contra librerías en lugar de construir valor de negocio.


## ✅ **La Solución**

| Problema | Solución |
|----------|----------|
| Código invisible | Archivos fuente visibles y editables |
| APIs complejas | API mínima y predecible |
| CSS-in-JS runtime | CSS plano + tokens (zero runtime) |
| Código "alquilado" | Componentes copiables (`npx tatians-ui add`) |
| IA no aprende | IA puede leer implementación real |
| Overrides complejos | Edición directa del código fuente |
| Tree-shaking ineficiente | Código optimizable por IA |
| 🐢 Tiempo perdido en UI | El desarrollador se enfoca en negocio, no en luchar con la librería |


## 📦 Estructura
La estructura principal del proyecto es la siguiente:

```
tatians-ui/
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
│   ├── react-demo/            # Example Vite + React app and browser fixture
│   │   └── tests/e2e/         # Step definitions, Page Objects and hooks
│   └── storybook/             # Component documentation
├── specs/                     # Living specifications for the library
│   └── features/              # Executable Gherkin scenarios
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

Las especificaciones vivas se versionan en `specs/`. Los `.feature` de `specs/features/` son la única fuente de verdad: contienen los requisitos y todos sus escenarios ([guía](docs/guides/guide-organize-living-spec.md)). Cucumber ejecuta los escenarios E2E con las definiciones de pasos de `apps/react-demo`, que muestra los componentes de `packages/ui` en el navegador.

```bash
# Unit tests
pnpm test

# E2E (Cucumber BDD + Playwright) — requiere el demo servido en :5173 (pnpm dev)
pnpm test:e2e              # todos los escenarios E2E, excepto @wip
pnpm test:e2e:smoke        # camino feliz crítico
pnpm test:e2e:sanity       # smoke + variantes y errores de validación
pnpm test:e2e:regression   # regresión completa
pnpm test:e2e:changed      # features cambiadas vs la rama base (auto o E2E_BASE_REF)

# Una sola feature (perfil single: los demás perfiles fijan paths)
cd apps/react-demo
pnpm test:e2e:single ../../specs/features/data-entry/enter-values/input.feature

# Filtrando por tag (PowerShell: usar comillas)
pnpm test:e2e -- --tags "@sidebar-push-open"
```
### Storybook
```bash
cd apps/storybook
pnpm storybook
```

## 🎯 Tecnologías claves

- **Monorepo**: Turborepo + pnpm workspaces
- **Build**: tsup (library) + Vite (apps)
- **Testing**: Vitest (unit) + Playwright (e2e)
- **Documentation**: Storybook
- **Styling**: CSS Plano + CSS Variables
- **Language**: TypeScript (strict mode)
- **Accessibility**: WCAG 2.1 AA ready

## 📐 Arquitectura

## 📘 Guías de Estilos y Theming

Para documentacion de consumo de estilos, alcance CSS y personalizacion de paleta:

- `packages/ui/README.md`: guia oficial para consumidores de `@tatians-react-ui-lib/ui`.
- `docs/architecture/css-scope.md`: reglas de alcance CSS (libreria vs demo).
- `apps/react-demo/README.md`: ejemplos practicos en la app demo.

### packages/ui
The core UI library with:
- **Components**: Accessible, reusable React components
  - **Button**: Color variants, sizes, icon-only mode (WCAG 44×44px touch targets)
  - **ButtonGroup**: Horizontal button container with seamless grouping and disabled propagation
  - **MenuBarIcon**: SVG hamburger menu icon with filled/outline variants
  - **Input**: Multi-variant text input with icons, loading states, password toggle
  - **Label**: Multi-placement label with floating Material Design style
  - **HelperText**: Helper text and error messages with accessibility support
  - **ThemeProvider**: Light/dark theme context provider
  - **ThemeToggle**: Theme switcher component
- **Theme**: CSS variable tokens for theming (light/dark)
- **Utils**: Helper functions and hooks
- **Exports**: ES Modules, CommonJS, TypeScript declarations

## 📚 Component API Documentation

### Input Component

Fully accessible text input component with multiple variants, sizes, icons, and states.

#### Basic Usage

```tsx
import { Input, Label, HelperText } from '@tatians-react-ui-lib/ui';

function MyForm() {
  const [email, setEmail] = useState('');
  
  return (
    <div>
      <Label htmlFor="email">Email Address</Label>
      <Input
        id="email"
        type="email"
        placeholder="you@example.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <HelperText>We'll never share your email</HelperText>
    </div>
  );
}
```

#### Input Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'outline' \| 'filled' \| 'flushed' \| 'unstyled'` | `'outline'` | Visual style variant |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size (36px, 44px, 52px heights) |
| `radius` | `'none' \| 'sm' \| 'md' \| 'lg' \| 'full'` | `'md'` | Border radius |
| `type` | `'text' \| 'email' \| 'password' \| 'search' \| 'tel' \| 'url'` | `'text'` | Input type |
| `leftIcon` | `React.ReactNode` | - | Icon on the left side |
| `rightIcon` | `React.ReactNode` | - | Icon on the right side |
| `isLoading` | `boolean` | `false` | Shows loading spinner |
| `isInvalid` | `boolean` | `false` | Error state with red border |
| `disabled` | `boolean` | `false` | Disabled state |
| `readOnly` | `boolean` | `false` | Read-only state |
| `testId` | `string` | - | data-testid for testing |

#### Label Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `htmlFor` | `string` | - | ID of associated input |
| `id` | `string` | - | Label ID for aria-labelledby |
| `placement` | `'outside' \| 'outside-top' \| 'outside-left' \| 'inside'` | `'outside-top'` | Label position |
| `isFloating` | `boolean` | `false` | Material Design floating label |
| `isRequired` | `boolean` | `false` | Shows asterisk indicator |

#### HelperText Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `isError` | `boolean` | `false` | Error styling with role="alert" |
| `id` | `string` | - | ID for aria-describedby |

#### Advanced Examples

```tsx
// With icons and loading state
<Input
  leftIcon={<SearchIcon />}
  isLoading
  placeholder="Searching..."
/>

// Password input with toggle
<Input
  type="password"
  placeholder="Enter password"
/>

// Error state with helper text
<div>
  <Label htmlFor="email-input" isRequired>Email</Label>
  <Input
    id="email-input"
    isInvalid
    aria-describedby="email-error"
  />
  <HelperText id="email-error" isError>
    Please enter a valid email
  </HelperText>
</div>

// All sizes
<Input size="sm" placeholder="Small" />
<Input size="md" placeholder="Medium" />
<Input size="lg" placeholder="Large" />

// All variants
<Input variant="outline" placeholder="Outline" />
<Input variant="filled" placeholder="Filled" />
<Input variant="flushed" placeholder="Flushed" />
<Input variant="unstyled" placeholder="Unstyled" />
```

#### Accessibility Features

- ✅ WCAG 2.1 AA compliant
- ✅ Full keyboard navigation support
- ✅ Screen reader friendly (ARIA attributes)
- ✅ Focus indicators with 4.5:1 contrast ratio
- ✅ 44×44px touch targets (password toggle)
- ✅ Semantic HTML (label association)
- ✅ Error announcements with role="alert"

### Aplicación Demo (apps/react-demo)
Vite + React application demonstrating library usage.

### apps/storybook
Component playground and documentation with Storybook 7.

## 🧪 Estrategia de pruebas

- **Unit Tests**: Vitest + React Testing Library (components/utils)
- **E2E Tests**: Cucumber BDD + Playwright (demo app interactions, `apps/react-demo/tests/e2e/`)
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

## 📋 Desarrollo con Spec-Driven Development (SDD) con GitHub Spec Kit

GitHub Spec Kit no es solo una herramienta de automatización; es un marco de trabajo que convierte tus especificaciones ("qué" quieres construir) en código ejecutable ("cómo" se construye), actuando como un control de versiones para tus decisiones técnicas.

Este proyecto utiliza **Spec-Driven Development** para garantizar calidad y consistencia.

### Requisitos Previos

Antes de instalar, asegúrate de tener lo siguiente en tu sistema:
* Sistema Operativo: Windows, macOS, o Linux.
* Python: Versión 3.11 o superior.
* Git: Instalado y configurado.
* Package Manager: uv (Recomendado por su velocidad y gestión de entornos aislados).
* Agente de IA: Acceso a GitHub Copilot, Claude, Gemini, u otro agente compatible en tu IDE (VS Code, Cursor) o Terminal.

### Instalación Permanente (Specify CLI) 

Esto instala la herramienta globalmente para usarla en cualquier proyecto.

```bash
uv tool install specify-cli --from git+https://github.com/github/spec-kit.git
```
Para verificar la instalación: 
```bash
specify check
```

### Instalación de un solo uso (Specify remoto)

Si solo quieres probarlo sin instalar nada, ejecutar specify dentro de tu proyecto directamente desde el repositorio sin necesidad de instalarla permanentemente:

```bash
uvx --from git+https://github.com/github/spec-kit.git specify init --here
```

Equivalente a:

```bash
python -m uvx --from git+https://github.com/github/spec-kit.git specify init NOMBRE_PROYECTO
```

### 🏗️ Inicialización del Proyecto

Para un Proyecto Nuevo ("Greenfield")
Crea una carpeta nueva con toda la estructura lista:

```bash
specify init NOMBRE_PROYECTO --ai copilot
```

(Reemplaza copilot por claude, cursor-agent, gemini, etc., según lo que uses).

Para un Proyecto Existente ("Brownfield")
Si ya tienes un repositorio (como tu caso actual con Scrum), usa la bandera --here dentro de tu carpeta raíz:

```bash
cd NOMBRE_PROYECTO
specify init --here --ai copilot
```

El sistema detectará si usas Windows (PowerShell) o Mac/Linux (Shell) y descargará los scripts adecuados.
Resultado: Verás una nueva carpeta oculta .specify en la raíz. No la borres, aquí viven tus templates y la memoria del proyecto

### 🔧 Inicializar un nuevo feature

```bash
# 1. Crear rama
git checkout -b feat/xxx-feature
```

### 🔄 Flujo de Trabajo: Los "Slash Commands"

El flujo de trabajo con SDD es el siguiente:
```
📝 SPEC (qué)      →  🧠 PLAN (cómo)    →  ✅ TASKS (desglose)    →  💻 IMPLEMENTACIÓN
     ↑                      ↑                        ↑                          ↑
     └── Tú escribes        └── IA planifica        └── IA desglosa            └── IA ejecuta
          (historias)            (arquitectura)          (tareas atómicas)          (código)
```
Una vez inicializado, abrirás tu chat de IA (ej. GitHub Copilot Chat en VS Code) y usarás los siguientes comandos en orden.
GitHub Spec Kit guarda los artefactos de cada cambio en `.specify/specs/`. Las especificaciones vivas del producto se mantienen en `specs/`.

**Paso 1**: Definir las Reglas (/speckit.constitution)
Establece los principios no negociables (tu "Definition of Done").
* Comando: /speckit.constitution
* Prompt: "Define que usamos TypeScript estricto, no permitimos any, no usamos Tailwind CSS para estilos y requerimos 80% de cobertura de tests."
* Resultado: Crea .specify/memory/constitution.md. La IA leerá esto antes de escribir cualquier línea de código futura.
⚠️ Nota: Este paso es crítico para evitar que la IA tome atajos o escriba código que no cumpla con tus estándares. Es tu "Constitución" para el proyecto. Asegurate de editarlo y colocar la visión del proyecto, principios de programación, reglas de codificación, estándares de calidad, Definition of Done,etc. Cuanto más detallado, mejor.

**Paso 2**: Crear la Especificación (/speckit.specify)
Describe el "Qué" y el "Por qué" (User Story), sin detalles técnicos.
* Comando: /speckit.specify o /speckit.specify  idioma=es 
* Prompt: Escribe la historia de usuario que quieres contruir, por ejemplo: "Como desarrollador, quiero un componente Button que soporte un modo icon-only para interfaces compactas, para mejorar la usabilidad en dispositivos móviles."
* Resultado: Crea una carpeta nueva (ej. .specify/specs/002-button-component/spec.md) con historias de usuario y criterios de aceptación.

**Paso 3**: Aclarar Ambigüedades (/speckit.clarify) (Crítico)
La IA analiza tu spec y te hace preguntas (Edge Cases).
* Comando: /speckit.clarify
* Acción: La IA te preguntará: "¿El input debe soportar iconos a la derecha? ¿Qué pasa con el autocompletado del navegador?". Responde a estas preguntas en el chat.
* Resultado: Actualiza el spec.md con tus respuestas, reduciendo errores futuros.

**Paso 4**: Plan Técnico (/speckit.plan)
Define el "Cómo" (Stack tecnológico).
* Comando: /speckit.plan
* Prompt: "Usa React con hooks, Tailwind para los estilos y exporta el componente como default."
* Resultado: Genera plan.md, data-model.md (si aplica) y research.md en la misma carpeta.

**Paso 5**: Generar Tareas (/speckit.tasks)
Desglosa el plan en pasos atómicos de implementación.
* Comando: /speckit.tasks
* Resultado: Genera tasks.md. Aquí verás pasos como "Crear archivo X", "Escribir Test Y", "Implementar Z". Busca tareas marcadas con [P] que indican que se pueden hacer en paralelo.

**Paso 6**: Análisis de Calidad (/speckit.analyze) (Opcional pero recomendado)
Verifica la consistencia entre Spec, Plan y Tasks antes de codificar.
* Comando: /speckit.analyze
* Acción: Si encuentra discrepancias (ej. "El plan menciona Tests pero no hay tareas de testing"), te pedirá corregirlas.

**Paso 7**: Implementación (/speckit.implement)
La IA escribe el código.
* Comando: /speckit.implement
* Acción: La IA leerá tasks.md y ejecutará los comandos en tu terminal (crear archivos, instalar dependencias) y escribirá el código.
* Consejo: Mantén el archivo tasks.md abierto en el editor para dar contexto a Copilot


## 📄 Licencia

Este proyecto está licenciado bajo la **MIT License** - ver el archivo [LICENSE](LICENSE) para más detalles.


