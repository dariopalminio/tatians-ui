---
alwaysApply: false
type: design
id: STORY-035
slug: STORY-035-number-input-entrada-numerica-design
title: "Design: Number Input — entrada numérica validada con stepper"
story: STORY-035
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-035-number-input-entrada-numerica
---

[[STORY-035-number-input-entrada-numerica]]

## Context

Tatians UI tiene `Input` y `Label` existentes. `NumberInput` es un componente nuevo que implementa el patrón `spinbutton` de ARIA. El stepper requiere dos botones +/- y gestión de estado interno (uncontrolled) o externo (controlled). El clamp de valores asegura que el resultado siempre esté en [min, max]. // satisface: AC-1, AC-2.

## Goals / Non-Goals

**Goals:**
- Botones +/- que aplican `step` (default: 1) al `value` // satisface: AC-1
- Clamp de valor en [min, max]; botones deshabilitados al alcanzar límite // satisface: AC-2
- `role="spinbutton"`, `aria-valuemin/max/now`, `aria-invalid`, `aria-describedby` // satisface: AC-1, AC-2
- Teclado: ArrowUp/Down aplica step; el campo solo acepta dígitos y punto/coma decimal // satisface: requerimiento API
- Controlado (`value`/`onChange`) y no controlado (`defaultValue`) // satisface: requerimiento API
- Props: `label`, `description`, `errorMessage`, `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired`, `size`, `hideStepper` // satisface: requerimiento API
- `data-testid="ui-number-input"` por defecto; prop `testId`

**Non-Goals:**
- Long-press auto-incremento, PageUp/PageDown, formateo de moneda/i18n complejo, integración con formularios externos, step decimal complejo.

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `NumberInput` | crear | `packages/ui/src/components/NumberInput/NumberInput.tsx` | AC-1, AC-2 |
| `useNumberInput` (hook) | crear | `packages/ui/src/components/NumberInput/useNumberInput.ts` | AC-1, AC-2 |
| `types.ts` | crear | `packages/ui/src/components/NumberInput/types.ts` | — |
| `NumberInput.css` | crear | `packages/ui/src/components/NumberInput/NumberInput.css` | criterios no funcionales |
| `NumberInput/index.ts` | crear | `packages/ui/src/components/NumberInput/index.ts` | — |
| `NumberInput.stories.tsx` | crear | Storybook | Storybook |
| `NumberInput.test.tsx` | crear | Vitest | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar NumberInput, NumberInputProps | — |
| `NumberInputDemo.tsx` | crear | `apps/react-demo/src/components/` | demo |
| `NumberInputPage.tsx` | crear | `apps/react-demo/src/pages/` | demo |
| `App.tsx` | modificar | `<Route path="/number-input">` | demo |
| `SidebarDemo.tsx` | modificar | entrada | demo |

## Interfaces

```ts
export type NumberInputSize = "sm" | "md" | "lg";

export interface NumberInputProps {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;           // default: 1
  label?: string;
  description?: string;
  errorMessage?: string;
  size?: NumberInputSize;  // default: "md"
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  hideStepper?: boolean;   // default: false
  className?: string;
  testId?: string;
}
```

## CSS — BEM

```
ui-number-input              — contenedor
ui-number-input__label
ui-number-input__control     — wrapper del input + botones
ui-number-input__field       — el <input type="text" inputmode="decimal">
ui-number-input__stepper     — contenedor de botones
ui-number-input__btn-inc     — botón +
ui-number-input__btn-dec     — botón -
ui-number-input__helper      — description o errorMessage
ui-number-input--sm/md/lg
ui-number-input--disabled
ui-number-input--invalid
```

## Flujos Clave

### Flujo 1: Incremento y decremento (AC-1)
```
value=1, min=1, max=10, step=1
Clic "+" → value=2; nuevo "+" → value=3
Clic "-" → value=2
→ onChange(2); onChange(3); onChange(2)
```

### Flujo 2: Clamp en límite (AC-2)
```
value=10, max=10 → botón "+" deshabilitado
Usuario teclea 15 + blur → value clampeado a 10
isInvalid + errorMessage visible si se pasa value=11 externamente
```

### Flujo 3: Teclado
```
ArrowUp → value += step (con clamp)
ArrowDown → value -= step (con clamp)
```

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Tipo de input | `<input type="text" inputMode="decimal">` | `<input type="number">` | `type="number"` tiene comportamiento inconsistente en navegadores para formato; `type="text"` con inputMode da control total |
| Gestión del valor | hook `useNumberInput` | estado inline en componente | Separa lógica de UI; testeable de forma aislada |
| Clamp | al perder foco (blur) | en tiempo real al escribir | Permite al usuario escribir temporalmente valores fuera de rango antes de confirmar |

## Risks / Trade-offs

- El campo `type="text"` requiere validación manual de entrada no numérica; se filtra en `onChange` del input.
- El clamping al blur puede sorprender al usuario si escribe un valor fuera de rango — documentar.

## Open Questions

Sin preguntas abiertas.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | Clic "+" 2 veces desde value=1 → value=3 | CT | AC-1 |
| 2 | value=10, max=10 → botón "+" disabled | CT | AC-2 |
| 3 | role="spinbutton", aria-valuemin/max/now | CT + axe | requerimiento API |
| 4 | ArrowUp/Down aplica step | CT | requerimiento API |

## Registro de Cambios (CR)

Sin CRs detectados.
