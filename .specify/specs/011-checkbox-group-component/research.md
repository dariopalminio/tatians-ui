# Research: CheckboxGroup Component

## Decision: React Context for state coordination
- Rationale: Permite que el grupo transmita estado y callbacks a los Checkbox hijos sin prop drilling, manteniendo la API limpia y extensible.
- Alternatives considered: Prop drilling, Redux, Zustand, useImperativeHandle. Rechazados por complejidad, coupling o incompatibilidad con controlled pattern.

## Decision: Zero External Dependencies (ZED)
- Rationale: Minimiza bundle, maximiza control y compatibilidad. Evita riesgos de breaking changes upstream.
- Alternatives considered: Usar librerías de utilidades (lodash, classnames), UI frameworks (Material UI, Chakra). Rechazados por política ZED.

## Decision: CSS variables + BEM classes
- Rationale: Permite theming, dark mode, y extensibilidad sin runtime JS. Compatible con Next.js y SSR.
- Alternatives considered: CSS-in-JS, styled-components, emotion. Rechazados por prohibición en constitución.

## Decision: Accessibility-first (WCAG 2.1 AA)
- Rationale: Requisito obligatorio. Garantiza usabilidad para todos los usuarios.
- Alternatives considered: Accesibilidad parcial, solo ARIA mínima. Rechazados por incumplimiento de constitución.

## Decision: Controlled/uncontrolled pattern
- Rationale: Permite integración flexible en formularios y apps. El modo controlado tiene prioridad.
- Alternatives considered: Solo controlado, solo no controlado. Rechazados por menor flexibilidad.

## Decision: Testing stack (Vitest, Playwright, axe-core)
- Rationale: Cumple gates de constitución, asegura calidad y accesibilidad.
- Alternatives considered: Jest, Cypress, manual testing. Rechazados por menor integración o cobertura.

## Decision: File structure
- Rationale: Seguir estándar de componentes: components/CheckboxGroup/ con .tsx, .css, .stories.tsx, .test.tsx, index.ts.
- Alternatives considered: Estructura monolítica, archivos dispersos. Rechazados por menor mantenibilidad.

## Decision: Handling non-Checkbox children
- Rationale: Renderizar pero ignorar en lógica de selección, para flexibilidad y robustez.
- Alternatives considered: Lanzar error, ignorar y no renderizar. Rechazados por menor UX y flexibilidad.

## Decision: Color propagation
- Rationale: El grupo propaga color a los Checkbox hijos, pero permite override individual.
- Alternatives considered: Solo color global, solo color individual. Rechazados por menor flexibilidad.

## Decision: Responsive and extensible styles
- Rationale: Permite adaptación a diferentes layouts y personalización por el consumidor.
- Alternatives considered: Estilos fijos, sin extensibilidad. Rechazados por menor usabilidad.
