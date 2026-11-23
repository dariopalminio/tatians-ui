---
type: design
id: STORY-026
slug: STORY-026-switch-componente-basico-design
title: "Design: Implementar componente Switch básico (MVP)"
date: 2026-06-03
status: SPECIFY
substatus: DONE
parent: EPIC-002-fundation
related:
  - EPIC-002-fundation
  - STORY-027-switch-tamanios-label-icono-controlado-design
  - STORY-028-switch-controlado-descripcion-design
  - STORY-029-switch-icono-thumb-orientacion-design
---
[[STORY-026-switch-componente-basico]]


## Context

El proyecto tiene componentes de control binario (`Checkbox`) y compuestos (`Modal`). El `Switch` es el primer componente con `role="switch"` — semánticamente distinto de `role="checkbox"`: representa activación/desactivación inmediata, no una selección en formulario.

Fuentes de contexto técnico utilizadas:
- `docs/policies/constitution.md` — BEM, tokens `--ui-*`, restricciones ZED, Next.js compat
- `packages/ui/src/components/Checkbox/` — patrón de control binario de referencia
- `packages/ui/src/components/Modal/` — patrón de compound components de referencia
- `packages/ui/src/tokens/semantic-light.css` + `spacing.css` — tokens semánticos disponibles
- `packages/ui/src/components/Input/Label.tsx` — `Label` reutilizable que consume el story

**Trazabilidad de criterios de aceptación:**
- AC-1: alternancia visual on/off al hacer clic
- AC-2: alternancia con tecla `Space`
- AC-3: `isDisabled` — sin interacción, estilos de atenuación, sin evento
- AC-4: `defaultSelected=true`, etiqueta visible a la derecha, asociación aria

---

## Goals / Non-Goals

**Goals:**
- Definir la estructura de archivos y contratos de interfaz para `Switch` y sus 3 subcomponentes (`Switch.Control`, `Switch.Thumb`, `Switch.Content`)
- Especificar la estructura ARIA completa para WCAG 2.1 AA con `role="switch"`
- Documentar los tokens CSS semánticos a utilizar (sin hardcodear valores)
- Cubrir AC-1, AC-2, AC-3 y AC-4 con trazabilidad explícita

**Non-Goals:**
- Modo controlado (`isSelected` + `onChange`) — fuera del MVP
- Variantes de tamaño (`sm`, `lg`) — solo `medium` en MVP
- Variantes de color — color primario único en MVP
- `SwitchGroup` — fuera del alcance
- Internacionalización — los textos de etiqueta los provee el consumidor

---

## Decisions

### D-1: Composición — Dot notation vs. named exports planos
// satisface: AC-1, AC-2, AC-3, AC-4

**Elegido:** Dot notation (`Switch.Control`, `Switch.Thumb`, `Switch.Content`)

La historia especifica explícitamente el uso de dot notation en el ejemplo de uso. Se implementa asignando los subcomponentes como propiedades del objeto del componente raíz:
`Switch.Control = SwitchControl; Switch.Thumb = SwitchThumb; Switch.Content = SwitchContent;`

**Alternativa rechazada — Named exports planos** (como `Modal`, `ModalContent`, `ModalHeader`):
Los subcomponentes de Modal se importan por separado. Igualmente válido, pero la historia prescribe dot notation. Cambiar la decisión requeriría actualizar el story.

**Alternativa rechazada — Render props** (como `ModalContent` usa `children(onClose)`):
Innecesariamente complejo para este caso. El estado se comparte via Context sin render props.

---

### D-2: Elemento HTML del control interactivo — `<button>` vs. `<input>` vs. `<div>`
// satisface: AC-1, AC-2, AC-3

**Elegido:** `<button role="switch">` dentro de `SwitchControl`

El `<button>` recibe foco de teclado nativamente, el navegador convierte `Space` en `click` sin código adicional, y permite CSS reset limpio. El atributo `role="switch"` sobreescribe la semántica implícita de `button`. Alineado con WAI-ARIA Authoring Practices 1.2 — Switch Pattern.

**Alternativa rechazada — `<input type="checkbox" role="switch">`** (patrón Checkbox):
Introduce complejidad: el input debe ser invisible con `opacity:0; position:absolute` y el área de clic se superpone visualmente. La API del story muestra `Switch.Control` envolviendo `Switch.Thumb`, lo que implica que el control ES el track visible — no un input oculto debajo.

**Alternativa rechazada — `<div role="switch" tabIndex={0}>`:**
Requiere `onKeyDown` manual para capturar `Space` y `Enter`. El `<button>` resuelve esto de forma nativa y reduce el código.

---

### D-3: Asociación accesible de la etiqueta — `aria-labelledby` vs. `<label>` wrapping
// satisface: AC-4

**Elegido:** `aria-labelledby` del `<button>` apuntando al `id` del `SwitchContent`

El root `<Switch>` genera un ID estable mediante `useId()` (React 18, sin SSR mismatch). El `SwitchContent` recibe `id="{switchId}-content"`. El `<button>` en `SwitchControl` declara `aria-labelledby="{switchId}-content"`.

**Alternativa rechazada — `<label>` como elemento raíz:**
Un `<label>` que envuelve un `<button>` crea una zona muerta: el `<label>` con `htmlFor` o wrapping solo activa `<input>`, `<select>` y `<textarea>` — no activa `<button>`. Al hacer clic en el texto de la etiqueta, el switch no se togglearía. La alternativa de usar `<label>` con un `<input>` oculto aumenta la complejidad sin beneficio para el MVP.

---

### D-4: Gestión de estado — interno uncontrolled vs. controlled
// satisface: AC-1, AC-2, AC-3, AC-4

**Elegido:** `useState(defaultSelected ?? false)` en el componente raíz `Switch`

Para el MVP, el Switch es uncontrolled: el consumidor provee solo el estado inicial. El estado vive en el componente raíz y se distribuye via `SwitchContext`. `toggleChecked` es un no-op cuando `isDisabled=true`.

**Alternativa rechazada — Modo controlado (`isSelected` + `onChange`):**
Explícitamente fuera del scope del story. Puede añadirse en una historia futura (`FEAT-00X`) sin romper el contrato actual (prop aditiva backward-compatible).

---

## Estructura de archivos

| Archivo | Acción | Propósito | AC |
|---|---|---|---|
| `packages/ui/src/components/Switch/Switch.tsx` | Crear | Raíz compuesta, Context.Provider, dot notation, `useId` | AC-1…4 |
| `packages/ui/src/components/Switch/SwitchControl.tsx` | Crear | `<button role="switch">`, aria, foco, toggle | AC-1, AC-2, AC-3 |
| `packages/ui/src/components/Switch/SwitchThumb.tsx` | Crear | `<span>` visual del thumb deslizante | AC-1 |
| `packages/ui/src/components/Switch/SwitchContent.tsx` | Crear | `<span id>` contenedor de la etiqueta | AC-4 |
| `packages/ui/src/components/Switch/SwitchContext.tsx` | Crear | React Context — `isChecked`, `isDisabled`, `switchId`, `toggleChecked` | AC-1…4 |
| `packages/ui/src/components/Switch/types.ts` | Crear | Interfaces TypeScript públicas e internas | todos |
| `packages/ui/src/components/Switch/Switch.css` | Crear | Estilos BEM con tokens `--ui-*`, transiciones, disabled | AC-1, AC-3 |
| `packages/ui/src/components/Switch/Switch.stories.tsx` | Crear | Default, Checked, Disabled, WithLabel | todos |
| `packages/ui/src/components/Switch/Switch.test.tsx` | Crear | Vitest + @testing-library/react + vitest-axe | todos |
| `packages/ui/src/components/Switch/index.ts` | Crear | `"use client"` + exports públicos | todos |
| `packages/ui/src/index.ts` | Modificar | Añadir `Switch` y tipos al export público | todos |
| `apps/demo/src/components/SwitchDemo.tsx` | Crear | Demostración interactiva en la app demo | todos |
| `apps/demo/src/pages/SwitchPage.tsx` | Crear | Página completa en la demo app | todos |
| `apps/demo/src/App.tsx` | Modificar | Ruta `<Route path="/switch" element={<SwitchPage />} />` | todos |
| `apps/demo/src/components/SidebarDemo.tsx` | Modificar | Entrada de navegación al sidebar | todos |

---

## Interfaces TypeScript

### `SwitchContextValue` (interno — no exportado)
// satisface: AC-1, AC-2, AC-3, AC-4
```
{
  isChecked:     boolean
  isDisabled:    boolean
  switchId:      string
  toggleChecked: () => void
}
```

### `SwitchProps` (API pública)
// satisface: AC-3, AC-4
```
{
  defaultSelected?: boolean      // estado inicial; default: false
  isDisabled?:      boolean      // deshabilita interacción y aplica atenuación
  testId?:          string       // data-testid; default: "ui-switch"
  children?:        ReactNode    // composición: Switch.Control + Switch.Content
  className?:       string
}
```

### `SwitchControlProps` (API pública)
// satisface: AC-1, AC-2, AC-3
```
{
  children?:  ReactNode    // recibe Switch.Thumb
  className?: string
}
```

### `SwitchThumbProps` (API pública)
// satisface: AC-1
```
{
  className?: string
}
```

### `SwitchContentProps` (API pública)
// satisface: AC-4
```
{
  children?:  ReactNode    // Label del consumidor
  className?: string
}
```

---

## Estructura DOM renderizada

```
<div
  class="ui-switch [ui-switch--checked] [ui-switch--disabled]"
  data-testid="ui-switch">                            ← Switch root (AC-4, testId)

  <button
    class="ui-switch__control"
    role="switch"
    aria-checked="true|false"                         ← AC-1, AC-2, AC-4
    aria-labelledby="{id}-content"                    ← AC-4: asociación etiqueta
    aria-disabled="true|false"                        ← AC-3
    tabIndex="0|-1"                                   ← AC-3: -1 si disabled
    disabled>                                         ← AC-3: HTML disabled

    <span class="ui-switch__thumb" />                 ← AC-1: posición visual

  </button>

  <span
    class="ui-switch__content"
    id="{id}-content">                                ← AC-4: fuente del label aria

    {children}   ← <Label> del consumidor

  </span>

</div>
```

---

## Tokens CSS semánticos a utilizar

| Propósito | Token | Origen |
|---|---|---|
| Track background (estado off) | `--ui-border-default` | `semantic-light.css` |
| Track background (estado on) | `--ui-action-primary` | `semantic-light.css` |
| Thumb background | `--ui-bg-surface-raised` | `semantic-light.css` |
| Focus ring | `--ui-border-focus` | `semantic-light.css` |
| Gap entre control y contenido | `--ui-space-sm` | `spacing.css` |
| Opacidad disabled | `0.5` (literal) | Consistente con `Checkbox.css` |
| Duración de transición | `150ms ease` (literal) | Consistente con `Checkbox.css` |
| Track border-radius | `--ui-radius-full` | `radius.css` — forma de píldora |

Dimensiones fijas del único tamaño (medium):

| Elemento | Propiedad | Valor |
|---|---|---|
| Track | `width` | `40px` |
| Track | `height` | `22px` |
| Thumb | `width` / `height` | `18px` |
| Thumb offset (off) | `translateX` | `2px` |
| Thumb offset (on) | `translateX` | `18px` (40 − 18 − 2×2 offsets) |

---

## BEM Classes

| Clase | Tipo | Descripción |
|---|---|---|
| `.ui-switch` | bloque raíz | contenedor `flex`, dirección row, `align-items: center` |
| `.ui-switch--checked` | modificador | estado activo (on) |
| `.ui-switch--disabled` | modificador | `opacity: 0.5; pointer-events: none; cursor: not-allowed` |
| `.ui-switch__control` | elemento | `<button>` track pill — CSS reset + posición relativa |
| `.ui-switch__thumb` | elemento | `<span>` círculo deslizante — transición `transform` |
| `.ui-switch__content` | elemento | `<span>` contenedor de etiqueta — `margin-left: --ui-space-sm` |

---

## Flujos clave

### Flujo 1: Clic en el control (AC-1)
1. Usuario hace clic en `SwitchControl` (`<button>`)
2. `button` emite `onClick`
3. `Switch` root invoca `toggleChecked` — `isDisabled` lo bloquea si es `true`
4. `isChecked` cambia → React re-renderiza
5. Clase `ui-switch--checked` se aplica/quita en el root div y en el control
6. Thumb cambia de posición via `transform: translateX` en CSS
7. `aria-checked` del `<button>` refleja el nuevo estado

### Flujo 2: Teclado Space (AC-2)
1. `<button>` tiene foco (`tabIndex=0`)
2. Usuario presiona `Space`
3. Navegador dispara `click` nativo sobre el `<button>` (comportamiento estándar)
4. Continúa desde Flujo 1, paso 2

### Flujo 3: Switch deshabilitado (AC-3)
1. `isDisabled=true` → `toggleChecked` es no-op
2. `tabIndex=-1` → no recibe foco por teclado
3. `.ui-switch--disabled` → `opacity: 0.5; pointer-events: none`
4. `aria-disabled="true"` informa a lectores de pantalla
5. `disabled` HTML en el `<button>` impide la activación por puntero

### Flujo 4: Estado inicial on con etiqueta (AC-4)
1. `defaultSelected=true` → `useState(true)` → `isChecked=true` en el contexto
2. En mount: `aria-checked="true"`, clase `ui-switch--checked`, thumb en posición on
3. `SwitchContent` renderiza con `id="{id}-content"` y contiene el `<Label>`
4. `SwitchControl` tiene `aria-labelledby="{id}-content"` → lector de pantalla anuncia "Enable notifications, activado"

---

## Contratos de verificación

| # | Criterio | Método de verificación | AC |
|---|---|---|---|
| 1 | Thumb en posición off con `defaultSelected=false` | Verificar clase `ui-switch` sin `ui-switch--checked` | AC-1 |
| 2 | `aria-checked="true"` tras clic | Vitest: `fireEvent.click` → `getByRole('switch').getAttribute('aria-checked')` | AC-1 |
| 3 | Thumb alterna con Space | Vitest: `userEvent.keyboard('{Space}')` → verificar `aria-checked` | AC-2 |
| 4 | Estado no cambia con `isDisabled=true` | Vitest: `fireEvent.click` → `aria-checked` sigue igual | AC-3 |
| 5 | Clase `ui-switch--disabled` presente | Vitest: verificar `classList.contains('ui-switch--disabled')` | AC-3 |
| 6 | `defaultSelected=true` → `aria-checked="true"` en mount | Vitest: render con `defaultSelected=true` sin interacción | AC-4 |
| 7 | Etiqueta visible a la derecha | Playwright: screenshot + verificar texto visible junto al control | AC-4 |
| 8 | `aria-labelledby` apunta al `id` del `SwitchContent` | Vitest: verificar que `aria-labelledby` del button == `id` del span | AC-4 |
| 9 | Sin violaciones axe-core | `vitest-axe`: `expect(results).toHaveNoViolations()` | No-func |

---

## Risks / Trade-offs

- **Dot notation es un patrón nuevo en el proyecto.** El Modal usa named exports planos. La asignación de subcomponentes como propiedades del objeto de función requiere tipado explícito del tipo compuesto. Mitigación: definir el tipo como `typeof SwitchFn & { Control: typeof SwitchControl; Thumb: typeof SwitchThumb; Content: typeof SwitchContent }` en `types.ts`.

- **`useId()` requiere React 18.** El proyecto usa React 18.2.0 (declarado en `constitution.md`), por lo que `useId()` está disponible sin dependencias adicionales.

- **CSS reset del `<button>`** (fondo, borde, padding, apariencia nativa). Los estilos por defecto del `<button>` deben resetearse explícitamente en `.ui-switch__control` para que se vea como un track pill. Mitigación: incluir `background: none; border: none; padding: 0; cursor: pointer; appearance: none;` en el CSS.

- **`prefers-reduced-motion`:** La transición `transform` del thumb puede causar malestar. Mitigación: `@media (prefers-reduced-motion: reduce) { .ui-switch__thumb { transition: none; } }` — mismo patrón que `Checkbox.css`.

---

## Open Questions

1. ¿Debe `Switch` aceptar una prop `id` para permitir asociación externa via `<label htmlFor>` desde un label ubicado fuera del componente? No requerido por AC-4 en MVP, pero la adición futura no rompería el contrato actual.
2. ¿`SwitchContent` debe renderizar `<span>` (inline) o `<div>` (bloque)? Se propone `<span>` para mantener el container en flujo inline, consistente con el patrón de `Checkbox`.

---

## Registro de Cambios (CR)

Sin CRs detectados. Todos los criterios de aceptación tienen cobertura técnica en este diseño y son factibles con la arquitectura existente del proyecto.
