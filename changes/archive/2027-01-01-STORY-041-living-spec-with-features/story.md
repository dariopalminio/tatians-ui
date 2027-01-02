---
alwaysApply: false
type: technical-story
id: STORY-041
slug: STORY-041-living-spec-with-features
title: "Living spec with features"
status: COMPLETED
substatus: DONE
parent: EPIC-002-fundation
created: 2026-11-24
updated: 2027-01-01
related:
  - EPIC-002-fundation
---

# 📖 Historia: Living spec with features

Como desarrollador de la librería @tatians-react-ui-lib/ui, quiero que las especificaciones vivas (features) estén en la raíz del proyecto (specs/features/) para que reflejen el contrato de la librería y no estén acopladas a una app demo específica.

## ✅ Criterios de aceptación

### Ubicación de las especificaciones vivas “specs/features/”:

specs/features/

### Estructura organizativa de features (Living spec)

specs/features/
  <domain-name>/
    <capability-name>/
      <feature-name>.feature

### Todos los Tests E2E pasan

pnpm test:e2e
pnpm test:e2e:smoke
pnpm test:e2e:sanity
pnpm test:e2e:regression
pnpm test:e2e:headed
pnpm test:e2e:debug
pnpm test:e2e:single

## 📎 Notas / contexto adicional

### Objetivo: Mover “apps/react-demo/test/e2e/features” a “specs/features/”

Contexto: Debido a que el sistema que estamos especificando es la librería (packages/ui), no la app de demostración (apps/react-demo). En esta librería de componentes, apps/react-demo es un entorno de ejecución (fixture o sandbox), es como el "conejillo de indias" que permite ver y probar los componentes en un navegador real.

### Problemas: 
- Si pusiéramos los .feature dentro de apps/react-demo/test/e2e/features (como está ahora), estaríamos acoplando el contrato de comportamiento de tu librería a una de sus apps consumidoras. Si mañana decidimos hacer apps/vue-demo o apps/next-demo, tendríamos que duplicar o mover los features. 
- Quiero implementar Spec Driven Development con “Living Spec” donde los specs vivos viven en la raíz en “specs/” y los specs serían ejecutables como herramienta de testing.

### Solución: 
- Usar Cucumber para hacer ejecutables las especificaciones vivas “specs/features/”:
- Mover “apps/react-demo/test/e2e/features” a “specs/features/”. Al tener los .features en la raíz (specs/features/), la especificación es del sistema (la librería), y cualquier app puede ser el entorno de ejecución. Así, aunque los tests corren en el navegador a través de la app demo, el comportamiento que estaríamos validando es el del componente @tatians-react-ui-lib/ui. Ese es un contrato de la librería. La apps/react-demo solo proporciona el componente en pantalla para que Playwright/Cucumber puedan interactuar con él. Por lo tanto, el feature pertenece a la raíz (specs/), pero la implementación de los pasos y la ejecución del navegador pertenecen al entorno de pruebas (apps/react-demo/test/e2e/).
- Alineación perfecta con el SDD (Tool-Agnostic): Esta estructura refleja exactamente la separación de responsabilidades que buscabas:
- specs/ (Raíz): Es la Verdad Viva, agnóstica a la herramienta y al consumidor. Describe qué hace la librería.
- packages/ui/: Es el qué implementado (el código de los componentes).
- apps/react-demo/: Es el cómo se visualiza y se prueba (el entorno de ejecución).
- Mantener el nombre de folder “features”. En un enfoque SDD maduro, vamos a tener dos tipos de especificaciones:
- Especificaciones en Markdown (.md): El contrato conceptual. Definen el contexto, las reglas de negocio, las decisiones de diseño y los requisitos. (Ej. specs/auth/spec.md).
- Especificaciones en Gherkin (.feature): El contrato ejecutable. Definen los escenarios exactos que Cucumber validará contra el código.

### Conclusión
Mantener los .feature en la raíz (specs/features/) es la mejor decisión. Permite:
- Escalar: Añadir más apps demo en el futuro sin tocar las especificaciones.
- Mantener el foco: La especificación vive con el sistema (la librería), no con el demo.
- Ser coherente con SDD (Living Spec): La raíz es el contrato del producto; los paquetes y apps son detalles de implementación.

### Estructura de features folder

features/
├── demo-experience/
│   └── discover-library/
│       ├── home-ai.feature
│       ├── home-cta-routing.feature
│       ├── home-features-principles.feature
│       ├── home-footer.feature
│       ├── home-hero-a11y.feature
│       ├── home-hero.feature
│       └── home-showcase.feature
├── layout-and-navigation/
│   ├── configure-layout/
│   │   ├── layout-modes.feature
│   │   └── sidebar-none-mode.feature
│   ├── operate-sidebar/
│   │   ├── sidebar-icon-mode.feature
│   │   ├── sidebar-interactions.feature
│   │   ├── sidebar-overlay-mode.feature
│   │   └── sidebar-push-open.feature
│   ├── navigate-between-views/
│   │   ├── link.feature
│   │   └── menu.feature
│   └── keep-topbar-visible/
│       └── topbar-sticky-solid.feature
├── actions-and-dialogs/
│   ├── trigger-actions/
│   │   ├── button.feature
│   │   ├── button-group.feature
│   │   └── icon-buttons.feature
│   └── resolve-dialogs/
│       └── modal.feature
├── data-entry/
│   ├── enter-values/
│   │   ├── input.feature
│   │   ├── label.feature
│   │   ├── number-input.feature
│   │   └── textarea.feature
│   └── choose-options/
│       ├── checkbox.feature
│       ├── checkbox-group.feature
│       ├── radio.feature
│       ├── radio-group.feature
│       ├── select.feature
│       └── switch.feature
├── content-and-feedback/
│   ├── present-content/
│   │   ├── card.feature
│   │   ├── code.feature
│   │   └── divider.feature
│   └── communicate-with-users/
│       ├── alert.feature
│       ├── progress-bar.feature
│       ├── skeleton.feature
│       ├── spinner.feature
│       └── tooltip.feature
└── design-system/
    └── explore-visual-resources/
        ├── icons.feature
        └── theme.feature


