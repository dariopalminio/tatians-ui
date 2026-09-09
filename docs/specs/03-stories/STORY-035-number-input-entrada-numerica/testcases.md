---
type: testcases
id: STORY-035
slug: STORY-035-number-input-entrada-numerica-testcases
title: "Test Cases: Number Input — entrada numérica validada con stepper"
story: STORY-035
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-035-number-input-entrada-numerica
---

[[STORY-035-number-input-entrada-numerica]]

# Casos de Prueba: Number Input

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 18 |
| IT   | 2 |
| API  | 0 |
| E2E  | 5 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | Clic "+" incrementa value | value=1, min=1, max=10, step=1 | Clic "+" | onChange(2); aria-valuenow="2" | AC-1 |
| CT-002 | Component | Clic "+" dos veces → value=3 | value=1 | Clic "+" 2 veces | onChange(3) | AC-1 |
| CT-003 | Component | Clic "-" decrementa value | value=3 | Clic "-" | onChange(2) | AC-1 |
| CT-004 | Component | Botón "+" disabled en máximo | value=10, max=10 | Se monta | Botón "+" tiene atributo disabled | AC-2 |
| CT-005 | Component | Botón "-" disabled en mínimo | value=1, min=1 | Se monta | Botón "-" tiene atributo disabled | AC-2 |
| CT-006 | Component | Clamp al blur: valor > max | Escribe 15, max=10 | Blur | value clampeado a 10 | AC-2 |
| CT-007 | Component | Clamp al blur: valor < min | Escribe 0, min=1 | Blur | value clampeado a 1 | AC-2 |
| CT-008 | Component | role="spinbutton" y aria-valuemin/max/now | NumberInput min=1 max=10 value=5 | Se monta | role="spinbutton"; aria-valuemin="1"; aria-valuemax="10"; aria-valuenow="5" | requerimiento API |
| CT-009 | Component | ArrowUp aplica step | value=3, step=1 | ArrowUp en el campo | value=4 | requerimiento API |
| CT-010 | Component | ArrowDown aplica step | value=3, step=1 | ArrowDown en el campo | value=2 | requerimiento API |
| CT-011 | Component | aria-invalid="true" cuando isInvalid | `<NumberInput isInvalid />` | Se monta | aria-invalid="true" en el input | AC-2 |
| CT-012 | Component | errorMessage visible cuando isInvalid | `<NumberInput isInvalid errorMessage="Máx 10" />` | Se monta | "Máx 10" visible en el DOM | AC-2 |
| CT-013 | Component | isDisabled → campo y botones disabled | `<NumberInput isDisabled />` | Se monta | input y botones tienen atributo disabled | requerimiento API |
| CT-014 | Component | hideStepper oculta botones +/- | `<NumberInput hideStepper />` | Se monta | Botones +/- no están en el DOM | requerimiento API |
| CT-015 | Component | size="sm/md/lg" aplica clase | `<NumberInput size="sm" />` | Se monta | Clase `ui-number-input--sm` presente | requerimiento API |
| CT-016 | Component | data-testid="ui-number-input" por defecto | Sin testId | Se monta | `getByTestId("ui-number-input")` retorna el elemento | API pública |
| CT-017 | Component | testId personalizado | `testId="my-ni"` | Se monta | `getByTestId("my-ni")` retorna el elemento | API pública |
| CT-018 | Component | Accesibilidad axe-core | NumberInput con label y aria | axe-core | Sin violaciones WCAG 2.1 AA | criterio no funcional |
| IT-001 | Integration | NumberInput importado desde paquete | `import { NumberInput }` | Se renderiza en demo | Monta sin errores | design.md |
| IT-002 | Integration | NumberInput visible en demo | NumberInputDemo | Navega a `/number-input` | Funciona con stepper | requerimiento demo |
| E2E-001 | End-to-End | Incremento con stepper en demo | Demo value=1, max=10 | Clic "+" dos veces | Valor muestra 3 | AC-1 |
| E2E-002 | End-to-End | Botón "+" deshabilitado en máximo en demo | Demo value=10, max=10 | La página carga | Botón "+" visible deshabilitado | AC-2 |
| E2E-003 | End-to-End | Clamp en demo | Demo, escribe 15 (max=10) | Blur | Campo muestra 10 | AC-2 |
| E2E-004 | End-to-End | ArrowUp en demo | Campo enfocado, value=5 | ArrowUp | value=6 | requerimiento API |
| E2E-005 | End-to-End | isDisabled en demo | Demo con isDisabled | La página carga | Campo y botones deshabilitados visibles | requerimiento API |

## Notas de cobertura

- tasks.md no presente.
- 2 escenarios Gherkin: AC-1 (incremento/decremento) → E2E-001; AC-2 (clamp + disabled) → E2E-002, E2E-003.

## Test Cases Progress for STORY-035

- [ ] CT-001: Clic "+" incrementa value
- [ ] CT-002: Clic "+" dos veces → value=3
- [ ] CT-003: Clic "-" decrementa value
- [ ] CT-004: Botón "+" disabled en máximo
- [ ] CT-005: Botón "-" disabled en mínimo
- [ ] CT-006: Clamp al blur: valor > max
- [ ] CT-007: Clamp al blur: valor < min
- [ ] CT-008: role="spinbutton" y aria-valuemin/max/now
- [ ] CT-009: ArrowUp aplica step
- [ ] CT-010: ArrowDown aplica step
- [ ] CT-011: aria-invalid="true" cuando isInvalid
- [ ] CT-012: errorMessage visible cuando isInvalid
- [ ] CT-013: isDisabled → campo y botones disabled
- [ ] CT-014: hideStepper oculta botones +/-
- [ ] CT-015: size="sm/md/lg" aplica clase
- [ ] CT-016: data-testid="ui-number-input" por defecto
- [ ] CT-017: testId personalizado
- [ ] CT-018: Accesibilidad axe-core
- [ ] IT-001: NumberInput importado desde paquete
- [ ] IT-002: NumberInput visible en demo
- [ ] E2E-001: Incremento con stepper en demo
- [ ] E2E-002: Botón "+" deshabilitado en máximo en demo
- [ ] E2E-003: Clamp en demo
- [ ] E2E-004: ArrowUp en demo
- [ ] E2E-005: isDisabled en demo
