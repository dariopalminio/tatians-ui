---
type: design
id: STORY-027
slug: STORY-027-switch-tamanios-posicion-etiqueta-design
title: "Design: Switch con variantes de tamaño y posición de etiqueta"
story: STORY-027
created: 2026-06-07
updated: 2026-06-07
related:
  - STORY-027-switch-tamanios-posicion-etiqueta
  - STORY-026-switch-componente-basico
---
[[STORY-026-switch-componente-basico-design]]
[[STORY-027-switch-tamanios-posicion-etiqueta]]


## Context

El componente `Switch` de STORY-026 está implementado como componente compound (uncontrolled) con un único tamaño fijo (40×22px track, 18px thumb) y la etiqueta siempre a la derecha. Las dimensiones están hardcodeadas como píxeles en `Switch.css`.

STORY-027 extiende ese componente para soportar tres tamaños (`small`, `medium`, `large`) y cuatro posiciones de etiqueta (`right`, `left`, `top`, `bottom`), además de formalizar el uso sin etiqueta mediante `aria-label`.

**Stack relevante:** React 18 + TypeScript strict, CSS plano + CSS Variables (`--ui-*`), BEM, sin dependencias de runtime.

**Archivos afectados:**
- `packages/ui/src/components/Switch/types.ts` — ampliar interfaces `SwitchProps`
- `packages/ui/src/components/Switch/Switch.tsx` — aplicar clases BEM de tamaño y placement en el root
- `packages/ui/src/components/Switch/Switch.css` — **modificar** las reglas base `.ui-switch__control` y `.ui-switch__thumb` para consumir CSS custom properties (`--_track-w`, `--_track-h`, `--_thumb-size`, `--_thumb-translate`) en lugar de valores píxel literales; añadir los modificadores BEM de tamaño y placement. La modificación es retrocompatible: los valores por defecto definidos en `.ui-switch` son idénticos a los hardcodeados actuales (track 40×22px, thumb 18px)

## Goals / Non-Goals

**Goals:**
- Definir las interfaces TypeScript para las props nuevas `size` y `labelPlacement`
- Establecer los valores CSS concretos (dimensiones, translateX) para cada tamaño
- Definir la estrategia CSS para cada posición de etiqueta respetando el modelo de flex del root actual
- Garantizar que `aria-label` forwarding funciona correctamente cuando no hay `Switch.Content`
- Mantener compatibilidad retroactiva con todo el API de STORY-026

**Non-Goals:**
- Modo controlado (`isSelected`, `onChange`) — pertenece a STORY-028
- Icono en thumb (`thumbIcon`) — pertenece a STORY-029
- Animaciones de transición de posición de etiqueta
- Nuevos tokens en `spacing.css` o `typography.css` — se reutilizan los existentes

## Decisions

### Decisión 1 — Estrategia CSS para variantes de tamaño

**Problema:** las dimensiones actuales (`40px`, `22px`, `18px`) son literales hardcodeados en `.ui-switch__control` y `.ui-switch__thumb`. Para soportar tres tamaños sin duplicar toda la regla base hay que parametrizarlos.

**Opción A — CSS custom properties en modificadores de bloque (elegida)**
Cada modificador de tamaño (`ui-switch--small`, `ui-switch--large`) redeclara las custom properties `--_track-w`, `--_track-h`, `--_thumb-size`, `--_thumb-translate` en el scope del bloque. Las reglas base consumen esas variables. El tamaño `medium` usa los valores por defecto definidos en `.ui-switch` (sin modificador adicional).

```
.ui-switch {
  --_track-w: 40px;  --_track-h: 22px;
  --_thumb-size: 18px;  --_thumb-translate: 18px;
}
.ui-switch--small  { --_track-w: 28px; --_track-h: 16px; --_thumb-size: 12px; --_thumb-translate: 12px; }
.ui-switch--large  { --_track-w: 52px; --_track-h: 28px; --_thumb-size: 24px; --_thumb-translate: 24px; }
.ui-switch__control { width: var(--_track-w); height: var(--_track-h); }
.ui-switch__thumb   { width: var(--_thumb-size); height: var(--_thumb-size); }
.ui-switch--checked .ui-switch__thumb { transform: translateX(var(--_thumb-translate)); }
```

Ventaja: una sola fuente de verdad por variante; las reglas base no se duplican.

**Opción B — Clases autónomas por variante** (patrón Button `ui-button--sm`)
Cada modificador repite todas las propiedades (`width`, `height`, etc.). Más verboso pero más explícito.

Razón del rechazo: las dimensiones del thumb y el `translateX` están acopladas matemáticamente (translateX = trackW - thumbSize - 2×offset); duplicarlas en tres bloques separados introduce riesgo de inconsistencia al modificar valores. La Opción A centraliza esa lógica.

// satisface: AC-1

---

### Decisión 2 — Valores concretos de dimensiones por tamaño

Derivados de la relación `translateX = trackWidth − thumbSize − 2×offset(2px)`:

| Tamaño | Track W | Track H | Thumb | translateX checked | Font-size etiqueta |
|--------|---------|---------|-------|--------------------|--------------------|
| small  | 28px    | 16px    | 12px  | 12px               | `--ui-font-size-sm` (14px) |
| medium | 40px    | 22px    | 18px  | 18px               | `--ui-font-size-md` (16px, default) |
| large  | 52px    | 28px    | 24px  | 24px               | `--ui-font-size-lg` (20px) |

El tamaño `small` produce un track de 28×16px → área de clic del `<button>` es 28×16px, inferior al mínimo WCAG 2.1 AA de 44×44px. Mitigación: el WCAG 2.1 AA §2.5.5 aplica al *target*, no al componente visual; el consumidor es responsable de proveer contexto de uso adecuado (ej. dentro de tabla compacta donde el clic en fila también activa el switch). Se documenta esta limitación en las notas de la demo.

// satisface: AC-1

---

### Decisión 3 — Estrategia CSS para posición de etiqueta

**Problema:** el root `.ui-switch` es un `inline-flex` con `align-items: center`. La etiqueta puede estar right (defecto), left, top o bottom, lo que requiere cambiar `flex-direction` y el orden del DOM o del layout.

**Opción A — Modificadores BEM en el root (elegida)**
Cuatro modificadores alteran `flex-direction` y opcionalmente `align-items`:
- `ui-switch--label-left`: `flex-direction: row-reverse`
- `ui-switch--label-top`: `flex-direction: column-reverse`
- `ui-switch--label-bottom`: `flex-direction: column`
- (right, default): sin modificador

Ventaja: sin cambio en el DOM; el orden de lectura de lectores de pantalla no se ve afectado porque el DOM siempre sigue el orden `Control → Content` (screen readers leen el DOM, no el layout visual).

**Opción B — Prop `labelPlacement` → inline style `flex-direction`**
Aplica el valor como `style` en el root. Rompería la convención del proyecto (no CSS-in-JS / no inline styles para layout).

Razón del rechazo: viola la restricción de "CSS plano + CSS Variables only" de la constitución.

**Opción C — Reordenar el DOM según `labelPlacement`**
El root renderiza `Content` antes que `Control` cuando `placement = left | top`. Rompería el orden natural de lectura accesible sin `aria-labelledby` adicional.

Razón del rechazo: complejidad innecesaria; la Opción A logra el mismo efecto visual sin tocar el DOM.

// satisface: AC-2

---

### Decisión 4 — Switch sin etiqueta y `aria-label`

**Problema:** cuando el consumidor no incluye `<Switch.Content>`, `SwitchControl` usa `aria-labelledby={switchId + "-content"}` que apunta a un elemento inexistente → el switch no tiene nombre accesible.

**Solución diseñada:**
- `SwitchProps` recibe `aria-label?: string` como prop explícita
- `SwitchRoot` propaga `aria-label` al `SwitchContext`
- `SwitchControl` aplica la lógica: si `aria-label` tiene valor → usarlo como atributo `aria-label` del botón y omitir `aria-labelledby`; si no → usar `aria-labelledby` como antes

**Alternativa considerada: pasar `aria-label` como HTML attribute estándar al root `<div>`**
Un `aria-label` en el `<div>` contenedor no ayuda porque el elemento interactivo es el `<button>` dentro. El atributo debe estar en el botón.

Razón del rechazo: no satisfaría AC-3 (el control necesita el nombre, no el contenedor).

// satisface: AC-3

---

## Interfaces

### `SwitchProps` (types.ts — ampliación)

```
SwitchProps {
  size?: 'small' | 'medium' | 'large'         // @default 'medium'   satisface AC-1
  labelPlacement?: 'right' | 'left' | 'top' | 'bottom'  // @default 'right'    satisface AC-2
  'aria-label'?: string                         // obligatorio si no hay Switch.Content  satisface AC-3
  // ... props existentes de STORY-026 sin cambios
}
```

### `SwitchContextValue` (types.ts — ampliación)

```
SwitchContextValue {
  // ... campos existentes
  ariaLabel?: string    // forwarded desde SwitchProps  satisface AC-3
}
```

### `SwitchControl` (SwitchControl.tsx — lógica condicional)

```
Acceso al context: { ariaLabel }
Si ariaLabel está definido:
  → renderizar <button aria-label={ariaLabel}>   (omite aria-labelledby)
Si no:
  → renderizar <button aria-labelledby={switchId + "-content"}>  (comportamiento actual)
```

## Flujos Clave

### Flujo AC-1 — Renderizado con tamaño `small`

```
Consumidor: <Switch size="small">
  ↓
SwitchRoot: rootClasses += "ui-switch--small"
  ↓
DOM: <div class="ui-switch ui-switch--small">
  ↓
CSS: .ui-switch--small { --_track-w: 28px; --_thumb-size: 12px; --_thumb-translate: 12px; }
     .ui-switch__control { width: var(--_track-w); ... }
  ↓
Visual: track 28×16px, thumb 12×12px
```

### Flujo AC-2 — Etiqueta a la izquierda

```
Consumidor: <Switch labelPlacement="left">
  ↓
SwitchRoot: rootClasses += "ui-switch--label-left"
  ↓
DOM: <div class="ui-switch ui-switch--label-left">
       <button class="ui-switch__control"> ... </button>
       <span id="..." class="ui-switch__content"> Etiqueta </span>
     </div>
  ↓
CSS: .ui-switch--label-left { flex-direction: row-reverse; }
  ↓
Visual: [Etiqueta] [Control]   (DOM: Control primero, invertido visualmente)
  ↓
Screen reader: lee DOM → "Control (role=switch) → Etiqueta" sin cambio
```

### Flujo AC-3 — Switch sin etiqueta

```
Consumidor: <Switch aria-label="Activar notificaciones">
              <Switch.Control><Switch.Thumb /></Switch.Control>
            </Switch>
  ↓
SwitchRoot: propaga ariaLabel="Activar notificaciones" al contexto
  ↓
SwitchControl: detecta ariaLabel → <button aria-label="Activar notificaciones">
               (no añade aria-labelledby)
  ↓
DOM: <div class="ui-switch">
       <button role="switch" aria-label="Activar notificaciones" aria-checked="false">
         <span class="ui-switch__thumb" aria-hidden="true" />
       </button>
     </div>
  ↓
Screen reader: anuncia "Activar notificaciones, switch, off"
```

## Risks / Trade-offs

- **Area de clic en `small`:** el track 28×16px no cumple el mínimo de 44×44px de WCAG 2.1 AA §2.5.5 (Target Size). El consumidor debe asumir la responsabilidad del contexto de uso (ej. no usar `small` como único punto de activación sin target adicional). Se documenta en Storybook y en la demo.
- **`flex-direction: row-reverse` y lectores de pantalla:** los lectores de pantalla leen el orden DOM, no el visual. Como el DOM mantiene siempre `Control → Content`, no hay impacto en la experiencia accesible. El diseño no necesita modificar el orden DOM.
- **Retrocompatibilidad:** los consumidores que no pasen `size` ni `labelPlacement` recibirán el comportamiento exacto de STORY-026 (`medium`, `right`). No hay breaking changes.

## Open Questions

Sin preguntas abiertas. Las decisiones de diseño cubren todos los criterios de aceptación de AC-1, AC-2 y AC-3.
