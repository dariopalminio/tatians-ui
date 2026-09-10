---
type: testcases
id: STORY-027
slug: STORY-027-switch-tamanios-posicion-etiqueta-testcases
title: "Test Cases: Switch con variantes de tamaño y posición de etiqueta"
story: STORY-027
created: 2026-06-07
updated: 2026-06-07
related:
  - STORY-027-switch-tamanios-posicion-etiqueta
---

<!-- Referencias -->
[[STORY-027-switch-tamanios-posicion-etiqueta]]
[[STORY-027-switch-tamanios-posicion-etiqueta-design]]

# Casos de Prueba: Switch con variantes de tamaño y posición de etiqueta

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 2 |
| CT   | 11 |
| IT   | 1 |
| API  | 0 |
| E2E  | 5 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| E2E-001 | End-to-End | Switch tamaño small en demo | Switch con size="small" en SwitchDemo | se navega a la página del Switch en apps/react-demo | track visible de 28×16px, thumb de 12×12px, etiqueta con font-size sm | AC-1 (small) |
| E2E-002 | End-to-End | Switch tamaño medium en demo | Switch con size="medium" (default) en SwitchDemo | se navega a la página del Switch en apps/react-demo | track de 40×22px, thumb de 18×18px — idéntico al de STORY-026 | AC-1 (medium) |
| E2E-003 | End-to-End | Switch tamaño large en demo | Switch con size="large" en SwitchDemo | se navega a la página del Switch en apps/react-demo | track visible de 52×28px, thumb de 24×24px, etiqueta con font-size lg | AC-1 (large) |
| E2E-004 | End-to-End | Switch con etiqueta a la izquierda en demo | Switch con labelPlacement="left" y etiqueta "WiFi" en SwitchDemo | se navega a la página del Switch en apps/react-demo | etiqueta "WiFi" aparece a la izquierda del control; espaciado usa token --ui-spacing-* | AC-2 |
| E2E-005 | End-to-End | Switch sin etiqueta visible con aria-label en demo | Switch sin Switch.Content y con aria-label="Activar notificaciones" en SwitchDemo | se navega a la página del Switch en apps/react-demo | button tiene atributo aria-label="Activar notificaciones"; no existe elemento de etiqueta visible en el DOM | AC-3 |
| CT-001 | Component | size="small" agrega clase BEM | Switch con size="small" | renderiza el componente | root div contiene la clase "ui-switch--small"; NO contiene "ui-switch--large" | AC-1, Decisión 1 design |
| CT-002 | Component | size="large" agrega clase BEM | Switch con size="large" | renderiza el componente | root div contiene la clase "ui-switch--large"; NO contiene "ui-switch--small" | AC-1, Decisión 1 design |
| CT-003 | Component | size="medium" no agrega clase de tamaño | Switch con size="medium" (explícito) | renderiza el componente | root div NO tiene clase "ui-switch--small" ni "ui-switch--large" | AC-1, Decisión 1 design |
| CT-004 | Component | sin prop size — retrocompatibilidad STORY-026 | Switch sin prop size (igual que STORY-026) | renderiza el componente | root div no tiene clase de talla; DOM idéntico al de STORY-026 | AC-1, Decisión 1 design |
| CT-005 | Component | labelPlacement="left" agrega clase BEM | Switch con labelPlacement="left" | renderiza el componente | root div contiene "ui-switch--label-left"; NO tiene "ui-switch--label-top" ni "ui-switch--label-bottom" | AC-2, Decisión 3 design |
| CT-006 | Component | labelPlacement="top" agrega clase BEM | Switch con labelPlacement="top" | renderiza el componente | root div contiene "ui-switch--label-top" | AC-2, Decisión 3 design |
| CT-007 | Component | labelPlacement="bottom" agrega clase BEM | Switch con labelPlacement="bottom" | renderiza el componente | root div contiene "ui-switch--label-bottom" | AC-2, Decisión 3 design |
| CT-008 | Component | labelPlacement="right" / undefined no agrega clase | Switch con labelPlacement="right" (default) y otro sin la prop | renderiza ambos componentes | ningún root div tiene clase "ui-switch--label-left", "ui-switch--label-top" ni "ui-switch--label-bottom" | AC-2, Decisión 3 design |
| CT-009 | Component | aria-label prop → button usa aria-label, omite aria-labelledby | Switch con aria-label="Activar WiFi" sin Switch.Content | renderiza el componente | button tiene atributo aria-label="Activar WiFi"; NO tiene atributo aria-labelledby | AC-3, Decisión 4 design |
| CT-010 | Component | sin aria-label → button usa aria-labelledby | Switch con Switch.Content y sin prop aria-label | renderiza el componente | button tiene aria-labelledby apuntando al id del contenido; NO tiene atributo aria-label | AC-3, Decisión 4 design |
| CT-011 | Component | retrocompatibilidad completa — sin ninguna prop nueva | Switch sin size, labelPlacement ni aria-label (configuración STORY-026) | renderiza el componente | DOM, clases y atributos aria idénticos a STORY-026; sin regresión | AC-1, AC-2, AC-3 |
| UT-001 | Unit | ariaLabel fluye de SwitchRoot a SwitchControl | Switch compound con aria-label="X" → contexto intermedio | SwitchControl accede al contexto | context.ariaLabel === "X"; button renderiza aria-label="X" | Decisión 4 design, Interfaces design |
| UT-002 | Unit | sin ariaLabel, contexto no propaga el campo | Switch compound sin prop aria-label | SwitchControl accede al contexto | context.ariaLabel === undefined; button renderiza aria-labelledby (no aria-label) | Decisión 4 design, Interfaces design |
| IT-001 | Integration | flujo completo prop → contexto → atributo DOM | Switch compound completo (Root + Control + Thumb + Content) montado con aria-label en el root | árbol se monta | el button del SwitchControl tiene el aria-label del root (vía contexto); no tiene aria-labelledby; Switch.Content sigue visible (el aria-label no elimina el contenido) | AC-3, Decisión 4 design |

## Notas de cobertura

- **tasks.md no disponible:** no se añadieron casos derivados de tareas; la cobertura se derivó exclusivamente de story.md y design.md.
- **Scenario Outline AC-1:** las 3 filas del Scenario Outline (small, medium, large) generan 3 casos E2E independientes (E2E-001 a E2E-003) para trazabilidad 1-a-1 con Gherkin.
- **CSS custom properties no testeables en JSDOM:** la verificación de que `.ui-switch__control` usa `var(--_track-w)` en lugar de píxeles fijos no puede hacerse con JSDOM (no interpreta CSS). Los E2E en Chromium (Playwright) verifican las dimensiones visuales reales.
- **NF — área de clic WCAG small:** el tamaño small (28×16px) no cumple el mínimo de 44×44px de WCAG 2.1 AA §2.5.5. Esta limitación está documentada en design.md como trade-off consciente. No se genera caso de prueba de accessibility negativo — se documenta en Storybook y la demo como advertencia de uso.
- **NF — modificadores BEM aditivos:** CT-011 cubre la retrocompatibilidad general. CT-001 a CT-008 verifican que los modificadores no interfieren entre sí (cada clase se aplica solo cuando corresponde).
- **IT-001 vs CT-009:** CT-009 verifica el output DOM del componente (aria-label en button); IT-001 verifica el mecanismo de transporte (prop → contexto → button), incluyendo que Switch.Content permanece visible con aria-label. Son complementarios, no redundantes.

## Test Cases Progress for STORY-027

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->

- [ ] E2E-001: Switch tamaño small en demo
- [ ] E2E-002: Switch tamaño medium en demo
- [ ] E2E-003: Switch tamaño large en demo
- [ ] E2E-004: Switch con etiqueta a la izquierda en demo
- [ ] E2E-005: Switch sin etiqueta visible con aria-label en demo
- [x] CT-001: size="small" agrega clase BEM
- [x] CT-002: size="large" agrega clase BEM
- [x] CT-003: size="medium" no agrega clase de tamaño
- [x] CT-004: sin prop size — retrocompatibilidad STORY-026
- [x] CT-005: labelPlacement="left" agrega clase BEM
- [x] CT-006: labelPlacement="top" agrega clase BEM
- [x] CT-007: labelPlacement="bottom" agrega clase BEM
- [x] CT-008: labelPlacement="right" / undefined no agrega clase
- [x] CT-009: aria-label prop → button usa aria-label, omite aria-labelledby
- [x] CT-010: sin aria-label → button usa aria-labelledby
- [x] CT-011: retrocompatibilidad completa — sin ninguna prop nueva
- [x] UT-001: ariaLabel fluye de SwitchRoot a SwitchControl
- [x] UT-002: sin ariaLabel, contexto no propaga el campo
- [x] IT-001: flujo completo prop → contexto → atributo DOM
