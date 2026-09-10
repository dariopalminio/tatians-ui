---
type: testcases
id: STORY-030
slug: STORY-030-spinner-variantes-tamano-color-testcases
title: "Test Cases: Spinner — variantes de tamaño y color"
story: STORY-030
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-030-spinner-variantes-tamano-color
---

<!-- Referencias -->
[[STORY-030-spinner-variantes-tamano-color]]

# Casos de Prueba: Spinner — variantes de tamaño y color

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 17 |
| IT   | 2 |
| API  | 0 |
| E2E  | 11 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | Renderizado por defecto sin props | Spinner importado y sin props | Se renderiza `<Spinner />` | Tiene clase `ui-spinner`, `ui-spinner--md`, `ui-spinner--default`; `role="status"`; `aria-label="Cargando"`; `data-testid="ui-spinner"` | AC-1 |
| CT-002 | Component | role y aria-label accesibles por defecto | Spinner sin props | Se renderiza en el DOM | El elemento raíz tiene `role="status"` y `aria-label="Cargando"` | AC-1 |
| CT-003 | Component | aria-label personalizable | `ariaLabel="Loading data"` | Se renderiza en el DOM | El elemento raíz tiene `aria-label="Loading data"` | AC-1 |
| CT-004 | Component | data-testid por defecto | Spinner sin prop testId | Se renderiza en el DOM | `screen.getByTestId("ui-spinner")` retorna el elemento | AC-1 |
| CT-005 | Component | data-testid personalizado | `testId="my-spinner"` | Se renderiza en el DOM | `screen.getByTestId("my-spinner")` retorna el elemento | AC-1 |
| CT-006 | Component | className adicional no altera BEM | `<Spinner className="custom-loader" />` | Se renderiza en el DOM | El root tiene `ui-spinner` Y `custom-loader`; no se eliminan clases BEM base | AC-2 |
| CT-007 | Component | size="sm" aplica clase correcta | `<Spinner size="sm" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--sm` | AC-3 |
| CT-008 | Component | size="md" aplica clase correcta | `<Spinner size="md" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--md` | AC-3 |
| CT-009 | Component | size="lg" aplica clase correcta | `<Spinner size="lg" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--lg` | AC-3 |
| CT-010 | Component | color="default" aplica clase correcta | `<Spinner color="default" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--default` | AC-4 |
| CT-011 | Component | color="primary" aplica clase correcta | `<Spinner color="primary" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--primary` | AC-4 |
| CT-012 | Component | color="secondary" aplica clase correcta | `<Spinner color="secondary" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--secondary` | AC-4 |
| CT-013 | Component | color="warning" aplica clase correcta | `<Spinner color="warning" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--warning` | AC-4 |
| CT-014 | Component | color="danger" aplica clase correcta | `<Spinner color="danger" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--danger` | AC-4 |
| CT-015 | Component | color="success" aplica clase correcta | `<Spinner color="success" />` | Se renderiza en el DOM | El root tiene la clase `ui-spinner--success` | AC-4 |
| CT-016 | Component | Accesibilidad sin violaciones WCAG 2.1 AA | `<Spinner />` | Se ejecuta auditoría axe-core | Sin violaciones de accesibilidad reportadas | AC-1, criterio no funcional |
| CT-017 | Component | No acepta children visibles | `<Spinner>texto</Spinner>` (si TS lo permite) | Se renderiza en el DOM | El componente no renderiza children; es indicador visual puro | design.md Non-Goals |
| IT-001 | Integration | Spinner disponible desde el paquete UI | `import { Spinner } from "@tatians-react-ui-lib/ui"` en apps/react-demo | Se importa y renderiza en SpinnerDemo | El componente se monta sin errores; animación visible | design.md Components |
| IT-002 | Integration | Spinner visible en apps/react-demo con todas las variantes | SpinnerDemo con size y color de todas las variantes | Se navega a `/spinner` en apps/react-demo | Todas las variantes de tamaño y color renderizan sin errores de consola | design.md Components |
| E2E-001 | End-to-End | Renderizado por defecto en demo | Usuario navega a `/spinner` en apps/react-demo | La página carga con `<Spinner />` sin props | Animación visible; `role="status"` presente; `aria-label="Cargando"` presente; tamaño mediano visible | AC-1 |
| E2E-002 | End-to-End | className adicional no rompe estilos | Spinner con `className="custom-loader"` en demo | La página carga | El spinner visible tiene la clase custom y mantiene la animación | AC-2 |
| E2E-003 | End-to-End | size="sm" visible en demo | Demo muestra spinner con `size="sm"` | La página carga | El spinner pequeño es visible en la pantalla | AC-3 (sm) |
| E2E-004 | End-to-End | size="md" visible en demo | Demo muestra spinner con `size="md"` | La página carga | El spinner mediano es visible en la pantalla | AC-3 (md) |
| E2E-005 | End-to-End | size="lg" visible en demo | Demo muestra spinner con `size="lg"` | La página carga | El spinner grande es visible en la pantalla | AC-3 (lg) |
| E2E-006 | End-to-End | color="default" visible en demo | Demo muestra spinner con `color="default"` | La página carga | El spinner con color default es visible | AC-4 (default) |
| E2E-007 | End-to-End | color="primary" visible en demo | Demo muestra spinner con `color="primary"` | La página carga | El spinner con color primary es visible | AC-4 (primary) |
| E2E-008 | End-to-End | color="secondary" visible en demo | Demo muestra spinner con `color="secondary"` | La página carga | El spinner con color secondary es visible | AC-4 (secondary) |
| E2E-009 | End-to-End | color="warning" visible en demo | Demo muestra spinner con `color="warning"` | La página carga | El spinner con color warning es visible | AC-4 (warning) |
| E2E-010 | End-to-End | color="danger" visible en demo | Demo muestra spinner con `color="danger"` | La página carga | El spinner con color danger es visible | AC-4 (danger) |
| E2E-011 | End-to-End | color="success" visible en demo | Demo muestra spinner con `color="success"` | La página carga | El spinner con color success es visible | AC-4 (success) |

## Notas de cobertura

- `tasks.md` no existe para esta historia — no se aplicó enriquecimiento desde tareas.
- Los 11 casos E2E son trazables 1-a-1 a los escenarios Gherkin de `story.md` (1 escenario principal + 1 alternativo + 3 ejemplos de size + 6 ejemplos de color).
- CT-017 es edge case: si `SpinnerProps` no incluye `children`, TypeScript rechazará la prop en compilación, por lo que el caso de prueba queda como verificación de tipado (no hay test de runtime para esto).
- Los criterios no funcionales de tipado TypeScript (valores inválidos → error de compilación) se verifican mediante el sistema de tipos, no tests de runtime; no se generan casos UT adicionales para ello.
- No aplican tipos API, UT, EV ni ST — no hay endpoints REST, funciones de módulo puro independientes, skills SDDF validados, ni gestores de estado en esta historia.

## Test Cases Progress for STORY-030

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->
- [x] CT-001: Renderizado por defecto sin props
- [x] CT-002: role y aria-label accesibles por defecto
- [x] CT-003: aria-label personalizable
- [x] CT-004: data-testid por defecto
- [x] CT-005: data-testid personalizado
- [x] CT-006: className adicional no altera BEM
- [x] CT-007: size="sm" aplica clase correcta
- [x] CT-008: size="md" aplica clase correcta
- [x] CT-009: size="lg" aplica clase correcta
- [x] CT-010: color="default" aplica clase correcta
- [x] CT-011: color="primary" aplica clase correcta
- [x] CT-012: color="secondary" aplica clase correcta
- [x] CT-013: color="warning" aplica clase correcta
- [x] CT-014: color="danger" aplica clase correcta
- [x] CT-015: color="success" aplica clase correcta
- [x] CT-016: Accesibilidad sin violaciones WCAG 2.1 AA
- [x] CT-017: No acepta children visibles
- [ ] IT-001: Spinner disponible desde el paquete UI
- [ ] IT-002: Spinner visible en apps/react-demo con todas las variantes
- [x] E2E-001: Renderizado por defecto en demo
- [x] E2E-002: className adicional no rompe estilos
- [x] E2E-003: size="sm" visible en demo
- [x] E2E-004: size="md" visible en demo
- [x] E2E-005: size="lg" visible en demo
- [x] E2E-006: color="default" visible en demo
- [x] E2E-007: color="primary" visible en demo
- [x] E2E-008: color="secondary" visible en demo
- [x] E2E-009: color="warning" visible en demo
- [x] E2E-010: color="danger" visible en demo
- [x] E2E-011: color="success" visible en demo
