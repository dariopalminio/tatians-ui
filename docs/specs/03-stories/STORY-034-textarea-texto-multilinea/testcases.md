---
type: testcases
id: STORY-034
slug: STORY-034-textarea-texto-multilinea-testcases
title: "Test Cases: Textarea — texto multilínea con estados y validación"
story: STORY-034
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-034-textarea-texto-multilinea
---

[[STORY-034-textarea-texto-multilinea]]

# Casos de Prueba: Textarea — texto multilínea con estados y validación

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 17 |
| IT   | 2 |
| API  | 0 |
| E2E  | 6 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | Label vinculado al textarea | `<Textarea label="Comentarios" />` | Se monta | `<label>` tiene `htmlFor` igual al `id` del textarea | AC-1 |
| CT-002 | Component | description vinculada vía aria-describedby | `<Textarea description="Máx 500" />` | Se monta | aria-describedby del textarea apunta al span de description | AC-1 |
| CT-003 | Component | Textarea controlado refleja value | `value="hola" onChange={fn}` | Se monta | El textarea tiene el valor "hola" | AC-1 |
| CT-004 | Component | onChange se invoca al escribir | Textarea controlado | Usuario escribe | onChange se invoca con el nuevo valor | AC-1 |
| CT-005 | Component | isInvalid → aria-invalid="true" | `<Textarea isInvalid />` | Se monta | El textarea tiene aria-invalid="true" | AC-2 |
| CT-006 | Component | isRequired → aria-required="true" | `<Textarea isRequired />` | Se monta | El textarea tiene aria-required="true" | AC-2 |
| CT-007 | Component | errorMessage visible cuando isInvalid | `<Textarea isInvalid errorMessage="Obligatorio" />` | Se monta | El texto "Obligatorio" está en el DOM | AC-2 |
| CT-008 | Component | description oculta cuando hay errorMessage | `<Textarea isInvalid description="Ayuda" errorMessage="Error" />` | Se monta | "Ayuda" no visible; "Error" visible | AC-2 |
| CT-009 | Component | errorMessage vinculado vía aria-describedby | `<Textarea isInvalid errorMessage="Error" />` | Se monta | aria-describedby apunta al span de errorMessage | AC-2 |
| CT-010 | Component | isDisabled → textarea disabled | `<Textarea isDisabled />` | Se monta | El textarea tiene atributo `disabled` | AC-3 |
| CT-011 | Component | isDisabled → no acepta input | Textarea disabled | Usuario intenta escribir | El valor no cambia | AC-3 |
| CT-012 | Component | isReadOnly → textarea readOnly | `<Textarea isReadOnly value="texto" />` | Se monta | El textarea tiene atributo `readOnly` | AC-3 |
| CT-013 | Component | isReadOnly → no acepta cambios | Textarea readonly | Usuario intenta editar | El valor no cambia | AC-3 |
| CT-014 | Component | size="sm/md/lg" aplica clase | `<Textarea size="sm" />` | Se monta | Clase `ui-textarea--sm` presente | AC-1 (non-func) |
| CT-015 | Component | data-testid="ui-textarea" por defecto | Sin testId | Se monta | `getByTestId("ui-textarea")` retorna el elemento | API pública |
| CT-016 | Component | testId personalizado | `testId="my-ta"` | Se monta | `getByTestId("my-ta")` retorna el elemento | API pública |
| CT-017 | Component | Accesibilidad axe-core sin violaciones | Textarea con label, states | axe-core | Sin violaciones WCAG 2.1 AA | criterio no funcional |
| IT-001 | Integration | Textarea importado desde paquete UI | `import { Textarea }` en apps/react-demo | Se renderiza | Monta sin errores | design.md Components |
| IT-002 | Integration | Textarea visible en demo con todos los estados | TextareaDemo | Navega a `/textarea` | Todos los estados visibles sin errores | requerimiento demo |
| E2E-001 | End-to-End | Textarea controlado con label en demo | Demo con label="Comentarios" y value | La página carga | Label visible; textarea con valor; description visible | AC-1 |
| E2E-002 | End-to-End | Textarea invalid con errorMessage en demo | Demo con isInvalid + errorMessage | La página carga | errorMessage visible; aria-invalid="true" en DOM | AC-2 |
| E2E-003 | End-to-End | isDisabled en demo | Demo con isDisabled | La página carga | Textarea deshabilitado visible | AC-3 (disabled) |
| E2E-004 | End-to-End | isReadOnly en demo | Demo con isReadOnly | La página carga | Textarea readonly visible | AC-3 (readOnly) |
| E2E-005 | End-to-End | Textarea isRequired en demo | Demo con isRequired | La página carga | aria-required="true" en DOM | AC-2 |
| E2E-006 | End-to-End | Usuario escribe en textarea en demo | Textarea habilitado en demo | Usuario escribe "Hola mundo" | El texto "Hola mundo" está en el textarea | AC-1 |

## Notas de cobertura

- tasks.md no presente.
- AC-3 tiene dos sub-escenarios Gherkin (disabled + readonly) → E2E-003 y E2E-004.
- CT-008 cubre la regla "description oculta cuando hay errorMessage" (AC-2).

## Test Cases Progress for STORY-034

- [ ] CT-001: Label vinculado al textarea
- [ ] CT-002: description vinculada vía aria-describedby
- [ ] CT-003: Textarea controlado refleja value
- [ ] CT-004: onChange se invoca al escribir
- [ ] CT-005: isInvalid → aria-invalid="true"
- [ ] CT-006: isRequired → aria-required="true"
- [ ] CT-007: errorMessage visible cuando isInvalid
- [ ] CT-008: description oculta cuando hay errorMessage
- [ ] CT-009: errorMessage vinculado vía aria-describedby
- [ ] CT-010: isDisabled → textarea disabled
- [ ] CT-011: isDisabled → no acepta input
- [ ] CT-012: isReadOnly → textarea readOnly
- [ ] CT-013: isReadOnly → no acepta cambios
- [ ] CT-014: size="sm/md/lg" aplica clase
- [ ] CT-015: data-testid="ui-textarea" por defecto
- [ ] CT-016: testId personalizado
- [ ] CT-017: Accesibilidad axe-core sin violaciones
- [ ] IT-001: Textarea importado desde paquete UI
- [ ] IT-002: Textarea visible en demo con todos los estados
- [ ] E2E-001: Textarea controlado con label en demo
- [ ] E2E-002: Textarea invalid con errorMessage en demo
- [ ] E2E-003: isDisabled en demo
- [ ] E2E-004: isReadOnly en demo
- [ ] E2E-005: Textarea isRequired en demo
- [ ] E2E-006: Usuario escribe en textarea en demo
