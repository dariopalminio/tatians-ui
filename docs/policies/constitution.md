---
alwaysApply: false
type: constitution
slug: constitution
title: "Constitución del Proyecto"
created: 2026-06-02
updated: 2027-01-01
version: 1.2.3
---

# Constitución del Proyecto

> Este documento establece los principios técnicos inamovibles del proyecto. Es la fuente de verdad para todos los agentes IA y miembros del equipo. Todo lo que aquí se define debe respetarse en el diseño e implementación de cualquier historia.
>
> Resume la constitución completa, [.specify/memory/constitution.md](../../.specify/memory/constitution.md), con los mismos principios y la misma numeración, y añade el stack técnico y las convenciones de trabajo. Si hubiera una diferencia, prevalece la completa.

---

## 📜 Project

### Purpose

Este documento sirve como fuente de la verdad (**single source of truth (SSOT)**) tanto para **agentes de IA** como para **desarrolladores humanos** que trabajan en este proyecto.

#### For AI Agents 🤖

- **Read this first** before any task
- **Follow these rules** for all code generation and file operations
- **Reference this document** when unsure about conventions
- **Do not override** these rules unless explicitly instructed

#### Para desarrolladores 👨‍💻

- **Comprende los estándares** antes de contribuir
- **Sigue estas pautas** para mantener la coherencia
- **Actualiza este documento** cuando cambien las reglas
- **Consúltalo** durante las revisiones de código

### Descripción general del proyecto

#### Visión

Tatians React UI Library es una librería de componentes React moderna y una librería bimodal AI-friendly, accesible y personalizable, diseñada como punto de partida para una librería de componentes para aplicaciones web de nivel empresarial y amigable con la IA.

El proyecto utiliza las mejores prácticas actuales en desarrollo frontend, incluyendo configuración de monorepo, testing automatizado y documentación con Storybook.

La librería busca habilitar el desarrollo rápido de aplicaciones web (React y Next.js) sin invertir tanto esfuerzo en desarrollo UI y facilitar el desarrollo asistido con IA.

#### Metáfora y productos semejantes
Esta librería es como HeroUI, más simple pero completa. Se inspira en productos tipo "React UI library" como: HeroUI, Ant Design (antd), Material UI (MUI) y Chakra UI.

---

## 🧱 Stack Tecnológico

<!-- Define el stack técnico del proyecto. Sé específico: lenguaje, versión, frameworks, runtime. -->

### Lenguaje principal

- **Lenguaje:** TypeScript 5.5.0 — target ES2020, strict mode, jsx react-jsx
- **Runtime / Entorno:** Node.js 24 LTS + pnpm 10.29.3 + Turborepo 1.9.6 (monorepo)

### Frameworks y librerías core

- **React:** 18.2.0 — UI rendering (peer dependency)
- **focus-trap-react:** 12.0.0 — Gestión accesible de foco (única excepción a Zero External Dependencies)
- **tsup:** 8.0.0 — Build/bundler (ESM + CJS + types + CSS)
- **Vitest:** 4.0.18 — Unit testing y coverage
- **Playwright:** 1.60.0 + **@cucumber/cucumber** 12.9.0 — E2E testing de la spec viva (`apps/react-demo`)
- **Storybook:** 7.6.21 — Documentación interactiva de componentes
- **Prettier:** 3.1.0 — Formateador de código
- **ESLint:** 8.57.1 — Linter (con @typescript-eslint ^8.60.1, react, react-hooks y jsx-a11y)
- **Vite + @vitejs/plugin-react:** 4.0.0 — Dev server para apps/react-demo y apps/storybook
- **axe-core / vitest-axe:** 4.11.1 / 0.1.0 — Accessibility testing en unit tests
- **@testing-library/react:** 14.0.0 — Utilidades de testing de componentes

### Infraestructura y despliegue

- **Base de datos:** N/A — la librería no maneja datos ni estado propio
- **Cloud / Hosting:** N/A — la librería no se despliega en la nube
- **Contenedores:** N/A — la librería no utiliza contenedores
- **CI/CD:** GitHub Actions — 4 jobs en paralelo (lint, test, build, e2e), pruebas visuales si cambian tokens, temas o layout, y `ci-ok`, que resume su resultado, sobre ubuntu-latest (e2e: ubuntu-24.04, por Playwright 1.60.0) + Node.js 24

---

## 📐 Convenciones de Código

<!-- Define las reglas de estilo y formato que todo el código debe seguir. -->

### Estilo y formato

- **Formateador:** Prettier 3.1.0 — aplica sobre `**/*.{ts,tsx,json,md,css}` vía `pnpm format`
- **Linter:** ESLint 8.57.1 en `packages/ui` y en la suite E2E. El hook `pre-commit` lo ejecuta sobre los archivos preparados
- **Convención de nombres:** PascalCase para componentes React y sus archivos (.tsx, .css, .test.tsx, .stories.tsx); camelCase para variables, funciones, props y hooks; BEM simplificado con prefijo `ui-` para clases CSS (ej. `ui-button`, `ui-button--primary`)
- **Longitud máxima de línea:** [TBD]

### Organización del código

- **Estructura de directorios:**
  ```
  packages/ui/        — Librería core (@tatians-react-ui-lib/ui v2.0.0)
  apps/react-demo/          — App de demostración (Vite + React, puerto 5173)
  apps/storybook/     — Documentación interactiva (Storybook 7, puerto 6006)
  packages/cli/       — CLI para copiado de componentes
  ```
  Cada componente sigue la estructura:
  ```
  components/ComponentName/
  ├── ComponentName.tsx
  ├── ComponentName.css
  ├── ComponentName.test.tsx
  ├── ComponentName.stories.tsx
  └── index.ts   ("use client" directive)
  ```
- **Convención de imports:** [TBD] — se recomienda: estándar → externos → internos
- **Tamaño máximo de función:** Sin límite estricto — funciones cortas y cohesivas siguiendo KISS/SRP

### Control de versiones

- **Branch principal:** `main`
- **Estrategia de branching:** Conventional Branch — `main` → `epic/name` → `feat/name`; prefijos: `epic/`, `feat/`, `fix/` (o `bugfix/`), `hotfix/`, `chore/`, `release/`
- **Formato de commits:** Conventional Commits — `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `test:`, `ci:`, `build:`, `perf:`, `style:`; `BREAKING CHANGE:` para cambios de API
- **Pull requests:** CI verde requerido (lint + test + build + e2e); [TBD] política de aprobaciones mínimas

---

## 📝 Estándares de Documentación

<!-- Define qué debe documentarse y cómo. -->

### Código

- **Comentarios:** Solo cuando el WHY no es obvio; no comentar el QUÉ; se permiten marcas `// AI:` para guiar a agentes
- **Docstrings / JSDoc:** Obligatorio en APIs públicas (props, hooks, funciones exportadas); todas las Props tipadas con interface/type
- **README:** Actualizar con cada feature significativa; CHANGELOG.md siguiendo Keep a Changelog

### Decisiones técnicas

- **ADRs (Architecture Decision Records):** [TBD]
- **Diseño de features:** Usando design.md del workflow SDD antes de implementar (story → design → tasks → implement)

---

## 🏗️ Metodologías de Diseño y Desarrollo

<!-- Define el proceso que el equipo sigue para diseñar e implementar. -->

### Proceso de desarrollo

- **Metodología:** SDD (Spec-Driven Development) con workflow story → design → tasks → implement; specs en `.specify/specs/{ID}-{name}/`
- **Testing:** TDD — red-green-refactor; cobertura mínima 60% por componente en packages/ui; unit tests con Vitest, E2E con Cucumber + Playwright; accessibility testing con axe-core obligatorio
- **Code review:** CI verde obligatorio (lint + test + build + e2e); revisión de cumplimiento de principios de constitución

### Patrones de arquitectura

- **Patrón principal:** Component Library — componentes como funciones puras (no React.FC), stateless por defecto, controlled component pattern; arquitectura bimodal AI-friendly
- **Gestión de estado:** Sin estado propio en la librería — el consumidor controla el estado; excepción: Context providers usan `useMemo` y `useCallback`
- **Comunicación entre módulos:** Exports directos desde `packages/ui/src/index.ts` (shallow namespace); no dependencias circulares

### Restricciones de diseño

- Respetar DESIGN.md
- No CSS-in-JS con runtime en `packages/ui` (prohibido styled-components, emotion, etc.) — solo CSS plano + CSS Variables
- No dependencias externas en runtime en `packages/ui` (excepción única: `focus-trap-react`)
- No usar `any` en TypeScript — strict mode no negociable
- No hardcodear valores visuales (colores, spacing, radius) — obligatorio usar tokens semánticos `--ui-*`
- No re-renders innecesarios — sin `memo`/`useCallback` por defecto en componentes UI
- No dependencias circulares entre módulos

---

## ✅ Principios Técnicos Inamovibles

Los principios que NO pueden violarse bajo ninguna circunstancia. Cada uno resume el del mismo número en la constitución completa.

- **I. Código limpio y robusto:** Alta cohesión y bajo acoplamiento; DRY, KISS y YAGNI; nombres descriptivos, funciones cortas y cláusulas de guarda.
- **II. Estándares de código:** PascalCase para componentes, camelCase para el resto, BEM para las clases. Componentes como funciones, no `React.FC`, con un directorio por componente.
- **III. Accessibility-First (WCAG 2.1 AA):** Todos los componentes deben cumplir WCAG 2.1 AA — navegación por teclado, gestión de foco, ARIA correcto, soporte para `prefers-reduced-motion`. Razón: la accesibilidad no es opcional.
- **IV. TypeScript Strict Mode:** `strict: true` obligatorio en todos los archivos TypeScript. Tipos explícitos para parámetros, sin `any`, exports de Props para cada componente público. Razón: previene bugs en compilación y habilita refactorización segura.
- **V. Test obligatorio:** Tests antes que la implementación (red-green-refactor), cobertura mínima del 60% por componente y tests de accesibilidad.
- **VI. Testing IDs como API pública:** Todo componente interactivo debe renderizar `data-testid` y aceptar prop `testId`. Patrón librería: `ui-{component}-{variant}`; patrón consumidor: `{scope}-{element}-{action}`. Razón: contrato estable para QA y E2E testing.
- **VII. CSS plano + Zero-Runtime Styling:** Prohibido CSS-in-JS en `packages/ui`; solo CSS plano, CSS Variables y BEM. Entry point único: `dist/styles.css`. Razón: minimiza bundle, maximiza performance, compatibilidad Next.js App Router.
- **VIII. Compatibilidad con Next.js:** Directiva `"use client"` en todos los componentes interactivos. Dual export ESM + CJS. React 18.2.0+ como peer dependency. Razón: maximiza alcance, Next.js es el framework dominante.
- **IX. Design Token Architecture (dos niveles):** Primitivos (`--ui-palette-{color}-{scale}`) — nunca usar directamente en componentes. Semánticos (`--ui-{category}-{purpose}`) — únicos permitidos en componentes.
- **X. Idioma:** Specs e historias en español; código, commits y props en inglés. En los `.feature`, el nombre y el texto normativo de cada `Rule:` van en español, y los escenarios y los pasos en inglés. La librería NO implementa i18n — textos visibles los provee el consumidor como props.
- **XI. Zero External Dependencies:** El paquete `packages/ui` no puede tener dependencias de runtime externas. Excepción única documentada: `focus-trap-react`. Razón: bundle size mínimo, compatibilidad garantizada, sin riesgo de breaking changes upstream.
- **XII. Versionado y releases:** Semver estricto: MAJOR → cambios incompatibles de API; MINOR → componentes/props nuevos (backward-compatible); PATCH → bug fixes, docs, refactoring sin cambio de API. Conventional Commits y Conventional Branch.
- **XIII. Librería bimodal AI-friendly:** Namespace superficial, anotaciones de tipo completas, comentarios `// AI:` estratégicos, estructura de archivos predecible y consistente en todos los componentes. CLI de componentes copiables: `npx tatians-ui add {componente}` genera boilerplate que el usuario puede editar (estilo shadcn/ui, archivos físicos sin motor de templates).
- **XIV. Test First y especificaciones vivas ejecutables:** El `.feature` es la única fuente de verdad de cada capacidad con interfaz de usuario. Se reproduce completo en la sección siguiente.
- **XV. Theming y Dark Mode:** `<ThemeProvider>` + `useTheme()` + `themeScript` anti-FOUC. Tema controlado por `data-theme="light|dark"` en `<html>`. Prioridad: localStorage → `prefers-color-scheme` → `light`.

---

## 🧪 XIV. Test First y especificaciones vivas ejecutables

Todo comportamiento de negocio nuevo o modificado accesible desde una interfaz de usuario MUST contar con cobertura E2E mediante escenarios ejecutables expresados en Gherkin, derivados de los escenarios y criterios de aceptación de la specification correspondiente.

Los escenarios MUST definirse antes de implementar el comportamiento que verifican y MUST mantenerse actualizados como parte del mismo incremento. La automatización MUST demostrar, cuando sea técnicamente aplicable, que el comportamiento esperado no se satisface antes de su implementación (RED) y que se satisface después de ella (GREEN).

Los escenarios MUST describir comportamientos observables en lenguaje del dominio, mantenerse independientes de los detalles de implementación y constituir documentación viva del comportamiento del producto.

La cobertura MUST contemplar los flujos exitosos, alternativos, errores y casos límite pertinentes al alcance. Cada escenario MUST clasificarse por dominio, capacidad y tipo de escenario, conforme a los guardrails aplicables. Los escenarios E2E y `@manual` MUST indicar además su nivel de ejecución (`@smoke`, `@sanity` o `@regression`). Los escenarios `@api`, `@unit` y `@build` MUST NOT llevarlo, porque sus pruebas se ejecutan independientemente de esos filtros.

MUST mantenerse trazabilidad entre los requisitos funcionales, criterios de aceptación y escenarios ejecutables. Los escenarios existentes MUST reutilizarse o actualizarse cuando representen el mismo comportamiento, evitando duplicaciones.

Una implementación MUST NOT considerarse completa mientras falten los escenarios automatizados aplicables o existan fallos de comportamiento sin resolver. Los escenarios pendientes, manuales o no ejecutados MUST NOT presentarse como evidencia de verificación exitosa.

El `.feature` MUST ser la única fuente de verdad de cada capacidad con interfaz de usuario. MUST contener todos sus requisitos, uno por `Rule:` con su texto normativo, y todos sus escenarios. Un escenario que no se verifica en el navegador MUST indicar su nivel con `@api`, `@unit`, `@build` o `@manual`. Cada escenario automatizado de integración, unidad o build MUST tener un test con su mismo nombre. Los requisitos MUST NOT duplicarse en otro documento permanente. El `spec.md` de un cambio es una propuesta temporal.

Las pruebas E2E complementan y no sustituyen las pruebas unitarias, de componentes, integración, contratos u otras verificaciones pertinentes.

---

## Guardrails y reglas a seguir

- [Checklist de Seguridad de Código](code-security-checklist.md)
- [Definition of Done para Story](definition-of-done-story.md)
- [Checklist de pruebas unitarias de componentes de la librería](../guardrails/test-unit-components-checklist.md)
- [Checklist de pruebas E2E con Playwright y Cucumber para apps/react-demo](../guardrails/test-e2e-checklist.md)
- [Reglas de la especificación viva y verificación de escenarios](../guardrails/bdd-cucumber-checklist.md)
- [Guía de Cucumber.js para el monorepo](../guardrails/test-living-spec-cucumber-checklist.md)

**Version**: 1.2.3 | **Ratified**: 2026-02-10 | **Last Amended**: 2027-01-01
