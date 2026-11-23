---
type: testcases
id: STORY-032
slug: STORY-032-label-estados-required-disabled-invalid-testcases
title: "Test Cases: Label — estados required, disabled e invalid"
story: STORY-032
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-032-label-estados-required-disabled-invalid
---

<!-- Referencias -->
[[STORY-032-label-estados-required-disabled-invalid]]

# Casos de Prueba: Label — estados required, disabled e invalid

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 16 |
| IT   | 2 |
| API  | 0 |
| E2E  | 6 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | isRequired aplica clase y muestra asterisco | `<Label htmlFor="email" isRequired>Email</Label>` | Se monta en el DOM | El label tiene clase `ui-label--required`; hay un span con texto "*" y aria-label="required" | AC-1 |
| CT-002 | Component | isRequired muestra asterisco legible a lectores de pantalla | `<Label isRequired>Email</Label>` | Se monta en el DOM | El span del asterisco tiene `aria-label="required"` | AC-1 |
| CT-003 | Component | isInvalid aplica clase correcta | `<Label htmlFor="pass" isInvalid>Password</Label>` | Se monta en el DOM | El label tiene clase `ui-label--invalid` | AC-2, AC-3 |
| CT-004 | Component | isInvalid mantiene texto legible | `<Label isInvalid>Password</Label>` | Se monta en el DOM | El texto "Password" es visible en el DOM (no oculto) | AC-2 |
| CT-005 | Component | isDisabled aplica clase correcta | `<Label htmlFor="field" isDisabled>Field</Label>` | Se monta en el DOM | El label tiene clase `ui-label--disabled` | AC-3 |
| CT-006 | Component | isRequired=true → clase ui-label--required | `<Label isRequired>X</Label>` | Se monta en el DOM | El label tiene la clase `ui-label--required` | AC-3 |
| CT-007 | Component | isDisabled=true → clase ui-label--disabled | `<Label isDisabled>X</Label>` | Se monta en el DOM | El label tiene la clase `ui-label--disabled` | AC-3 |
| CT-008 | Component | isInvalid=true → clase ui-label--invalid | `<Label isInvalid>X</Label>` | Se monta en el DOM | El label tiene la clase `ui-label--invalid` | AC-3 |
| CT-009 | Component | Combinación isRequired + isInvalid | `<Label isRequired isInvalid>X</Label>` | Se monta en el DOM | El label tiene ambas clases `ui-label--required` y `ui-label--invalid`; asterisco visible | AC-1, AC-2, AC-3 |
| CT-010 | Component | hideRequiredIndicator suprime asterisco | `<Label isRequired hideRequiredIndicator>X</Label>` | Se monta en el DOM | No hay asterisco visible; clase `ui-label--required` SÍ se aplica | requerimiento exclusión |
| CT-011 | Component | Sin props de estado — backward-compat | `<Label htmlFor="field">Field</Label>` | Se monta en el DOM | Sin clases de estado; sin asterisco; comportamiento idéntico al actual | criterio backward-compat |
| CT-012 | Component | htmlFor pasa al atributo for del label | `<Label htmlFor="email">Email</Label>` | Se monta en el DOM | El atributo `for` del elemento es "email" | AC-1 |
| CT-013 | Component | Sin props de estado no agrega clases de estado | `<Label>Label text</Label>` | Se monta en el DOM | El elemento no tiene clases `ui-label--required`, `ui-label--disabled` ni `ui-label--invalid` | criterio backward-compat |
| CT-014 | Component | data-testid por defecto | `<Label>Label</Label>` | Se monta en el DOM | El elemento tiene `data-testid="ui-label"` (si aplica) o el test lo selecciona por role | — |
| CT-015 | Component | Accesibilidad sin violaciones WCAG 2.1 AA | `<Label isRequired isInvalid>Field</Label>` | Se ejecuta axe-core | Sin violaciones de accesibilidad | criterio no funcional |
| CT-016 | Component | isRequired sin hideRequiredIndicator muestra asterisco | `<Label isRequired>X</Label>` sin hideRequiredIndicator | Se monta en el DOM | El span del asterisco está presente | AC-1 |
| IT-001 | Integration | Label en contexto Input existente — sin regresión | `<Label htmlFor="email" isRequired />` junto a `<Input id="email" />` | Se renderiza el formulario | Input y Label coexisten sin errores; el asterisco es visible junto al label | criterio backward-compat |
| IT-002 | Integration | Label con estados visible en apps/react-demo | LabelDemo con los tres estados (required, disabled, invalid) | Se navega a `/label` en apps/react-demo | Los tres estados renderizan visualmente correctos junto a controles Input | requerimiento demo |
| E2E-001 | End-to-End | Label con isRequired en demo muestra asterisco | Demo con `<Label isRequired>Email</Label>` | La página `/label` carga | Asterisco visible junto al texto "Email"; aria-label="required" presente | AC-1 |
| E2E-002 | End-to-End | Label con isInvalid en demo aplica color danger | Demo con `<Label isInvalid>Password</Label>` | La página `/label` carga | El texto del label es visible; aplica estilo de color danger | AC-2 |
| E2E-003 | End-to-End | Label isRequired en demo | Demo con Label isRequired | La página `/label` carga | Clase `ui-label--required` presente en DOM | AC-3 (required) |
| E2E-004 | End-to-End | Label isDisabled en demo | Demo con Label isDisabled | La página `/label` carga | Clase `ui-label--disabled` presente en DOM | AC-3 (disabled) |
| E2E-005 | End-to-End | Label isInvalid en demo | Demo con Label isInvalid | La página `/label` carga | Clase `ui-label--invalid` presente en DOM | AC-3 (invalid) |
| E2E-006 | End-to-End | Exclusión del asterisco en demo | Demo con Label hideRequiredIndicator | La página `/label` carga | Sin asterisco visible en ese Label | requerimiento exclusión |

## Notas de cobertura

- `tasks.md` no existe para esta historia — no se aplicó enriquecimiento desde tareas.
- CT-011 y CT-013 cubren backward-compatibility: sin props de estado, el Label mantiene comportamiento actual.
- CT-010 cubre el requerimiento de exclusión inteligente vía prop `hideRequiredIndicator`.
- El requerimiento de exclusión por DOM inspection (`closest()`) queda como mejora futura según design.md; el contrato actual se verifica vía prop explícita.
- E2E cubre los 3 escenarios Gherkin (AC-1, AC-2, AC-3) + el requerimiento de exclusión.

## Test Cases Progress for STORY-032

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->
- [x] CT-001: isRequired aplica clase y muestra asterisco
- [x] CT-002: isRequired muestra asterisco legible a lectores de pantalla
- [x] CT-003: isInvalid aplica clase correcta
- [x] CT-004: isInvalid mantiene texto legible
- [x] CT-005: isDisabled aplica clase correcta
- [x] CT-006: isRequired=true → clase ui-label--required
- [x] CT-007: isDisabled=true → clase ui-label--disabled
- [x] CT-008: isInvalid=true → clase ui-label--invalid
- [x] CT-009: Combinación isRequired + isInvalid
- [x] CT-010: hideRequiredIndicator suprime asterisco
- [x] CT-011: Sin props de estado — backward-compat
- [x] CT-012: htmlFor pasa al atributo for del label
- [x] CT-013: Sin props de estado no agrega clases de estado
- [x] CT-014: data-testid por defecto
- [x] CT-015: Accesibilidad sin violaciones WCAG 2.1 AA
- [x] CT-016: isRequired sin hideRequiredIndicator muestra asterisco
- [ ] IT-001: Label en contexto Input existente — sin regresión
- [ ] IT-002: Label con estados visible en apps/react-demo
- [x] E2E-001: Label con isRequired en demo muestra asterisco
- [x] E2E-002: Label con isInvalid en demo aplica color danger
- [x] E2E-003: Label isRequired en demo
- [x] E2E-004: Label isDisabled en demo
- [x] E2E-005: Label isInvalid en demo
- [x] E2E-006: Exclusión del asterisco en demo
