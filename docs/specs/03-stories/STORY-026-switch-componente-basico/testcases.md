---
type: testcases
id: STORY-026
slug: STORY-026-switch-componente-basico-testcases
title: "Test Cases: Implementar componente Switch básico (MVP)"
story: STORY-026
created: 2026-06-03
updated: 2026-06-03
related:
  - STORY-026-switch-componente-basico
---

<!-- Referencias -->
[[STORY-026-switch-componente-basico]]

# Casos de Prueba: Implementar componente Switch básico (MVP)

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 3 |
| CT   | 13 |
| IT   | 2 |
| API  | 0 |
| E2E  | 4 |
| EV   | 0 |

**Total: 22 casos**

Herramientas por tipo:
- UT / CT / IT → Vitest + @testing-library/react + vitest-axe (`packages/ui/src/components/Switch/Switch.test.tsx`)
- E2E → Playwright (`apps/demo/e2e/specs/components/switch.spec.ts`)

---

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| UT-001 | Unit | toggleChecked cambia estado de false a true | Switch con `defaultSelected=false` montado | se invoca `toggleChecked()` | `isChecked` pasa a `true` en el contexto | D-4 |
| UT-002 | Unit | toggleChecked cambia estado de true a false | Switch con `defaultSelected=true` montado | se invoca `toggleChecked()` | `isChecked` pasa a `false` en el contexto | D-4 |
| UT-003 | Unit | toggleChecked es no-op cuando isDisabled | Switch con `isDisabled=true` montado | se invoca `toggleChecked()` | `isChecked` no cambia | AC-3, D-4 |
| CT-001 | Component | Switch renderiza en estado off por defecto | Sin props (o `defaultSelected=false`) | el componente se monta | raíz con clase `ui-switch`, sin `ui-switch--checked`, `data-testid="ui-switch"` | D-1, D-4 |
| CT-002 | Component | Switch renderiza en estado on con defaultSelected=true | `defaultSelected={true}` | el componente se monta | raíz tiene clase `ui-switch--checked`; botón tiene `aria-checked="true"` | AC-4, D-4 |
| CT-003 | Component | Switch renderiza estado disabled | `isDisabled={true}` | el componente se monta | raíz tiene clase `ui-switch--disabled`; botón tiene `disabled` y `aria-disabled="true"` | AC-3, D-2 |
| CT-004 | Component | SwitchControl tiene role="switch" y aria-checked inicial | Switch en estado off | el componente se monta | `getByRole('switch')` existe; `aria-checked="false"` | D-2 |
| CT-005 | Component | SwitchControl actualiza aria-checked tras clic | Switch con `defaultSelected=false` | se hace `fireEvent.click` en el botón | `aria-checked` cambia a `"true"`; clase `ui-switch--checked` aparece en raíz | AC-1, D-2 |
| CT-006 | Component | SwitchControl disabled bloquea foco e interacción | Switch con `isDisabled={true}` | el componente se monta | botón tiene `tabIndex={-1}`, `aria-disabled="true"`, `disabled` HTML; clic no cambia estado | AC-3, D-2 |
| CT-007 | Component | SwitchContent recibe id estable para aria-labelledby | Switch montado con SwitchContent | el componente se monta | el span de contenido tiene `id` que coincide con el `aria-labelledby` del botón | AC-4, D-3 |
| CT-008 | Component | Dot notation: subcomponentes accesibles como propiedades | Importación de `Switch` | se accede a `Switch.Control`, `Switch.Thumb`, `Switch.Content` | los tres son funciones/componentes válidos (no `undefined`) | D-1 |
| CT-009 | Component | testId por defecto es "ui-switch" | Sin prop `testId` | el componente se monta | `data-testid="ui-switch"` en el elemento raíz | Non-func |
| CT-010 | Component | testId acepta valor personalizado | `testId="my-switch"` | el componente se monta | `data-testid="my-switch"` en el elemento raíz | Non-func |
| CT-011 | Component | Sin violaciones WCAG en estado off (axe-core) | Switch en estado off con etiqueta | el componente se monta | `expect(await axe(container)).toHaveNoViolations()` | Non-func |
| CT-012 | Component | Sin violaciones WCAG en estado on (axe-core) | Switch en estado on con etiqueta | el componente se monta | `expect(await axe(container)).toHaveNoViolations()` | Non-func |
| CT-013 | Component | Sin violaciones WCAG en estado disabled (axe-core) | Switch con `isDisabled={true}` y etiqueta | el componente se monta | `expect(await axe(container)).toHaveNoViolations()` | Non-func |
| IT-001 | Integration | Cambio de estado en Switch se propaga al SwitchControl vía contexto | Árbol completo `Switch > Switch.Control > Switch.Thumb` montado | se hace clic en el botón | `aria-checked` del botón y clase `ui-switch--checked` del root coinciden después del cambio | D-1, D-4, D-2 |
| IT-002 | Integration | Contrato aria-labelledby: id de SwitchContent coincide exactamente con aria-labelledby del botón | Árbol completo con `Switch.Content` | el componente se monta | `getByRole('switch').getAttribute('aria-labelledby')` === `querySelector('.ui-switch__content').id` | AC-4, D-3 |
| E2E-001 | End-to-End | AC-1: alternancia visual on/off al hacer clic | Página `/switch` en la demo con Switch en estado off | el usuario hace clic en el control | el thumb se desplaza a la derecha; `aria-checked="true"` | AC-1 |
| E2E-002 | End-to-End | AC-2: alternancia con tecla Space | Página `/switch` con Switch enfocado | el usuario presiona `Space` | el switch alterna su estado; `aria-checked` refleja el nuevo valor | AC-2 |
| E2E-003 | End-to-End | AC-3: Switch deshabilitado no responde a clic ni Space | Página `/switch` con Switch `isDisabled=true` | el usuario hace clic y luego presiona Space | el estado no cambia; no se emite evento | AC-3 |
| E2E-004 | End-to-End | AC-4: estado inicial on y etiqueta "Enable notifications" visible | Página `/switch` con `defaultSelected=true` y etiqueta | el componente carga en el navegador | el thumb está a la derecha; `aria-checked="true"`; texto "Enable notifications" visible a la derecha del control | AC-4 |

---

## Notas de cobertura

- `tasks.md` no existe aún para STORY-021. No se generaron casos con Ref `T-NNN`. Los casos se derivaron exclusivamente desde `story.md` (ACs y Gherkin) y `design.md` (decisiones D-1 a D-4, estructura DOM y contratos).
- No hay casos API ni EV: el componente Switch es UI pura sin endpoints REST ni skills SDDF como sujeto.
- Los 3 casos axe-core (CT-011, CT-012, CT-013) cubren los tres estados del componente (off, on, disabled) — se ejecutan con `vitest-axe` como tests de componente, no como E2E, para mantener rapidez en el ciclo TDD.
- IT-002 es un contrato crítico de accesibilidad: si el id del `SwitchContent` no coincide con el `aria-labelledby` del botón, el lector de pantalla no anunciará la etiqueta. Este test falla temprano si `useId()` o la lógica de ID tiene un bug.
- Todos los E2E asumen que el demo server está corriendo en `http://localhost:5173` y que la ruta `/switch` existe (ver requerimiento de demo en `story.md`).
