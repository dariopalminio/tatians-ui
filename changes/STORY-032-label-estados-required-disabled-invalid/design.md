---
alwaysApply: false
type: design
id: STORY-032
slug: STORY-032-label-estados-required-disabled-invalid-design
title: "Design: Label — estados required, disabled e invalid"
story: STORY-032
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-032-label-estados-required-disabled-invalid
---

<!-- Referencias -->
[[STORY-032-label-estados-required-disabled-invalid]]

## Context

El componente `Label` ya existe en `packages/ui/src/components/Input/Label.tsx` y `Label.css`. Actualmente solo tiene la prop `isRequired` que muestra un asterisco (`.ui-label__required`). Esta historia lo extiende con `isDisabled` e `isInvalid` y agrega las clases de estado correspondientes, manteniendo backward-compatibility total. El componente seguirá en el directorio `components/Input/` ya que no se mueve — es una extensión.

El comportamiento especial del asterisco (exclusión en contextos group/radio/checkbox) requiere inspección del DOM ascendente mediante `closest()` o un Context de React. Se elige `closest()` para mantener el componente stateless. // satisface: requerimiento de exclusión inteligente.

<!-- satisface: AC-1, AC-2, AC-3, requerimiento de exclusión -->

---

## Goals / Non-Goals

**Goals:**
- Añadir props `isDisabled?: boolean` e `isInvalid?: boolean` al `LabelProps` existente // satisface: AC-3
- Añadir clases BEM `ui-label--required`, `ui-label--disabled`, `ui-label--invalid` al `<label>` raíz según props activas // satisface: AC-1, AC-2, AC-3
- Color de estado invalid usando token semántico (no hardcodeado) // satisface: AC-2
- Lógica de exclusión del asterisco en contextos de grupo (role="group/radiogroup/checkboxgroup", data-slot="radio/checkbox") // satisface: requerimiento de exclusión
- Backward-compatibility: Label sin props de estado mantiene comportamiento actual

**Non-Goals:**
- No mover Label fuera de `components/Input/`
- No cambiar la lógica de placement (`outside`, `inside`, floating) existente
- No añadir estados visuales adicionales (focus, hover) — esos corresponden al control, no al Label

---

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `Label.tsx` | modificar | `packages/ui/src/components/Input/Label.tsx` | AC-1, AC-2, AC-3, exclusión |
| `Label.css` | modificar | `packages/ui/src/components/Input/Label.css` | AC-1, AC-2, AC-3 |
| `types.ts` (Input) | modificar | `packages/ui/src/components/Input/types.ts` — añadir props a `LabelProps` | AC-1, AC-2, AC-3 |
| `Label.test.tsx` | modificar | `packages/ui/src/components/Input/Label.test.tsx` | todos los ACs |
| `Label.stories.tsx` | crear/modificar | `packages/ui/src/components/Input/Label.stories.tsx` | requerimiento Storybook |
| `LabelDemo.tsx` | crear/modificar | `apps/react-demo/src/components/LabelDemo.tsx` | requerimiento demo |
| `LabelPage.tsx` | crear/modificar | `apps/react-demo/src/pages/LabelPage.tsx` | requerimiento demo |
| `App.tsx` | modificar | `apps/react-demo/src/App.tsx` — añadir `<Route path="/label">` si no existe | requerimiento demo |
| `SidebarDemo.tsx` | modificar | `apps/react-demo/src/components/SidebarDemo.tsx` — añadir entrada si no existe | requerimiento demo |

---

## Interfaces

### `LabelProps` (extensión)

```ts
// satisface: AC-1, AC-2, AC-3
export interface LabelProps {
  // Existente (sin cambio):
  children?: React.ReactNode;
  htmlFor?: string;
  id?: string;
  placement?: "outside" | "outside-top" | "outside-left" | "inside";
  isFloating?: boolean;
  isRequired?: boolean;    // ya existe — el asterisco existente se mantiene
  className?: string;

  // Nuevas props de estado:
  /** Estado disabled: aplica clase "ui-label--disabled" y opacidad reducida. Default: false. // satisface: AC-3 */
  isDisabled?: boolean;
  /** Estado invalid: aplica clase "ui-label--invalid" y color danger. Default: false. // satisface: AC-2, AC-3 */
  isInvalid?: boolean;
}
```

---

## CSS — Nuevas clases BEM y Tokens

### Clases nuevas a añadir en `Label.css`

```css
/* Estado: required — clase en el <label> raíz */
.ui-label--required {  /* satisface: AC-1 */
  /* sin cambio de color en el label raíz; el indicador visual ya lo maneja .ui-label__required */
}

/* Estado: disabled — clase en el <label> raíz  // satisface: AC-3 */
.ui-label--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* Estado: invalid — clase en el <label> raíz  // satisface: AC-2, AC-3 */
.ui-label--invalid {
  color: var(--ui-status-error);  /* token semántico — nunca hardcodeado */
}
```

### Token semántico usado

`--ui-status-error` (ya definido en `semantic-light.css`): `var(--ui-palette-error-500)`.

---

## Lógica de exclusión del asterisco (requerimiento de exclusión)

El asterisco (`isRequired`) NO se renderiza cuando el `<label>` detecta que está dentro de un contenedor de grupo. Implementación: `useRef` en el `<label>` + `useEffect` (o evaluación en render con `ref.current?.closest(...)`) para verificar el contexto. Sin embargo, dado que el componente es stateless y sin `useEffect`, la solución más simple es que el `<label>` HTML nativo no tiene acceso al DOM en SSR.

**Decisión tomada:** La lógica de exclusión se implementa como función `shouldShowAsterisk(element)` que evalúa si el `<label>` tiene un `ref` con ancestro que tiene `role="group"`, `role="radiogroup"`, `role="checkboxgroup"`, o `data-slot="radio"/"checkbox"`. Esto requiere `useRef` + evaluación post-mount, por lo que el componente necesitará `"use client"` (ya tiene) y un pequeño estado local o se implementará vía `useEffect` que actualice un estado booleano.

**Alternativa más simple (elegida):** exponer una prop `hideRequiredIndicator?: boolean` que permite al consumidor (CheckboxGroup, RadioGroup) suprimir el asterisco explícitamente cuando ya lo manejan a nivel de grupo. Esto mantiene el componente stateless y evita DOM inspection. El DOM inspection queda como mejora futura (STORY-033+).

```ts
// Prop adicional en LabelProps:
/** Suprime el indicador de asterisco incluso cuando isRequired=true.
 *  Usar cuando el contexto padre (group/radiogroup) ya muestra el indicador. */
hideRequiredIndicator?: boolean;
```

// satisface: requerimiento de exclusión inteligente (vía prop explícita — stateless)

---

## Flujos Clave

### Flujo 1: Label con isRequired (AC-1)

```
<Label htmlFor="email" isRequired>Email Address</Label>
→ clases: "ui-label ui-label--outside-top ui-label--required"
→ renderiza asterisco: <span class="ui-label__required" aria-label="required">*</span>
→ <label for="email" class="...">Email Address <span>*</span></label>
```

### Flujo 2: Label con isInvalid (AC-2)

```
<Label htmlFor="password" isInvalid>Password</Label>
→ clases: "ui-label ui-label--outside-top ui-label--invalid"
→ color: var(--ui-status-error) desde CSS
→ texto legible y visible (contraste suficiente)
```

### Flujo 3: Aplicación de clase por estado (AC-3)

```
isRequired=true  → clase "ui-label--required"
isDisabled=true  → clase "ui-label--disabled"
isInvalid=true   → clase "ui-label--invalid"
Combinables: isRequired + isInvalid → "ui-label--required ui-label--invalid"
```

### Flujo 4: Exclusión del asterisco (requerimiento)

```
<CheckboxGroup isRequired>
  <Label isRequired hideRequiredIndicator>Opciones</Label>
  ...
</CheckboxGroup>
→ Label tiene isRequired=true PERO hideRequiredIndicator=true
→ asterisco NO se renderiza
→ clase "ui-label--required" SÍ se aplica (semántica CSS)
```

---

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Backward-compatibility | Todas las nuevas props tienen `default: false` | Props requeridas o cambio de firma | Cero breaking changes para consumidores existentes (Input, Checkbox, RadioGroup, Switch) |
| Color de invalid | `var(--ui-status-error)` | `var(--ui-palette-error-700)` directo | El story menciona `--ui-color-danger`; el token semántico equivalente en el proyecto es `--ui-status-error`; se mantiene consistencia con otros componentes |
| Exclusión del asterisco | Prop `hideRequiredIndicator` (stateless) | `closest()` con DOM inspection (con efecto) | Stateless es consistente con la arquitectura de la librería; el DOM inspection introduce complejidad innecesaria para un caso de uso que el consumidor puede resolver con la prop |
| Ubicación del Label | Se mantiene en `components/Input/` | Mover a `components/Label/` | El story dice explícitamente que no se reemplaza; moverlo rompe imports existentes |

---

## Risks / Trade-offs

- `hideRequiredIndicator` requiere que los componentes de grupo (CheckboxGroup, RadioGroup) pasen la prop al Label hijo. Si el consumidor no la usa, puede aparecer el asterisco duplicado — documentar en JSDoc.
- La clase `ui-label--required` en el `<label>` raíz no tiene estilos visuales propios (el color del asterisco ya lo maneja `.ui-label__required`). Es una clase semántica para selección CSS por parte del consumidor si lo necesita.

---

## Open Questions

Sin preguntas abiertas.

---

## Contratos de Verificación

| # | Criterio | Método de verificación | AC origen |
|---|---|---|---|
| 1 | `isRequired` → clase `ui-label--required` + asterisco visible + aria-label="required" | Unit test — `toHaveClass`, `getByText("*")` | AC-1 |
| 2 | `isInvalid` → clase `ui-label--invalid` | Unit test — `toHaveClass` | AC-2, AC-3 |
| 3 | `isDisabled` → clase `ui-label--disabled` | Unit test — `toHaveClass` | AC-3 |
| 4 | Cada prop → su clase CSS correcta (tabla 3 escenarios) | Unit test parametrizado | AC-3 |
| 5 | `hideRequiredIndicator=true` + `isRequired=true` → sin asterisco | Unit test | requerimiento exclusión |
| 6 | Sin props de estado → comportamiento sin cambio (backward-compat) | Unit test de regresión | criterio no funcional |
| 7 | Accesibilidad con axe-core (sin violaciones WCAG 2.1 AA) | Unit test + axe | criterio no funcional |

---

## Registro de Cambios (CR)

Sin CRs detectados.
