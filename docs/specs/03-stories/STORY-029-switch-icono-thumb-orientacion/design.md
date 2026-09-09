---
type: design
id: STORY-029
slug: STORY-029-switch-icono-thumb-orientacion-design
title: "Design: Switch con icono en thumb y orientación de grupo"
story: STORY-029
created: 2026-06-07
updated: 2026-06-07
related:
  - STORY-029-switch-icono-thumb-orientacion
  - STORY-026-switch-componente-basico
  - STORY-027-switch-tamanios-posicion-etiqueta
  - STORY-028-switch-controlado-descripcion
---
[[STORY-026-switch-componente-basico-design]]
[[STORY-027-switch-tamanios-posicion-etiqueta-design]]
[[STORY-028-switch-controlado-descripcion-design]]
[[STORY-029-switch-icono-thumb-orientacion]]

## Context

El componente `Switch` de STORY-026 renderiza un thumb circular fijo sin posibilidad de incluir contenido visual en su interior. STORY-029 extiende ese componente en dos direcciones ortogonales:

1. **Icono en el thumb** — `SwitchThumb` acepta un nodo React opcional (`thumbIcon`) que se centra dentro del círculo del thumb. El icono es puramente decorativo desde el punto de vista de la accesibilidad.
2. **Grupo con orientación** — `SwitchGroup` es un nuevo componente de layout que organiza múltiples `Switch` en fila (horizontal) o columna vertical (por defecto).

Ambas extensiones son completamente independientes entre sí y de las historias hermanas STORY-027 y STORY-028. Un `Switch` sin `thumbIcon` y sin `SwitchGroup` conserva el comportamiento exacto de STORY-026.

**Stack relevante:** React 18 + TypeScript strict, CSS plano + CSS Variables (`--ui-*`), BEM, sin dependencias de runtime.

**Archivos afectados:**
- `packages/ui/src/components/Switch/types.ts` — añadir `SwitchThumbProps` y `SwitchGroupProps`
- `packages/ui/src/components/Switch/SwitchThumb.tsx` — aceptar `thumbIcon`, modificar render para centrar el icono; añadir `display: flex` al thumb
- `packages/ui/src/components/Switch/Switch.css` — añadir flex al `.ui-switch__thumb`, añadir regla `.ui-switch__thumb-icon` con `--_thumb-icon-size`, añadir `.ui-switch-group` y `.ui-switch-group--horizontal`
- `packages/ui/src/components/Switch/SwitchGroup.tsx` — **nuevo archivo**: componente wrapper de layout
- `packages/ui/src/components/Switch/index.ts` — añadir re-export de `SwitchGroup`
- `packages/ui/src/components/Switch/Switch.tsx` — añadir `Switch.Group = SwitchGroup` al Object.assign

## Goals / Non-Goals

**Goals:**
- Definir la prop `thumbIcon` en `SwitchThumb` y su renderizado accesible dentro del thumb
- Diseñar el componente `SwitchGroup` con los dos modos de orientación usando tokens `--ui-spacing-*`
- Garantizar retrocompatibilidad: `<Switch.Thumb />` sin `thumbIcon` y `<Switch>` fuera de un grupo se comportan exactamente como en STORY-026
- Definir los valores de `--_thumb-icon-size` para los tres tamaños de STORY-027 (con valor por defecto para el tamaño medium)

**Non-Goals:**
- Modo controlado (`isSelected`, `onChange`) — pertenece a STORY-028
- Tamaños y posición de etiqueta — pertenece a STORY-027
- `SwitchGroup` con propagación de estado (ej. `isDisabled` compartido entre switches del grupo)
- Icono en la etiqueta o fuera del thumb — solo se diseña el icono dentro del thumb

## Decisions

### Decisión 1 — Prop `thumbIcon`: en `SwitchThumb` o en `SwitchRoot`

**Problema:** El icono aparece visualmente dentro del thumb. El consumidor puede querer pasarlo desde el root (`<Switch thumbIcon={...}>`) o directamente al subcomponente (`<Switch.Thumb thumbIcon={...} />`).

**Opción A — En `SwitchThumb` directamente (elegida)**
El consumidor coloca `<Switch.Thumb thumbIcon={<SunIcon />} />`. La prop vive en `SwitchThumb` y no necesita propagarse por contexto.

Ventaja: sin acoplamiento adicional en `SwitchContext`; la responsabilidad del icono queda donde vive visualmente — en el thumb. Sigue el patrón compound existente donde cada subcomponente es autosuficiente con sus propias props. El consumidor que no necesita icono sigue usando `<Switch.Thumb />` sin cambios.

**Opción B — En `SwitchRoot`, propagado vía contexto**
`SwitchProps` gana `thumbIcon?: React.ReactNode`. `SwitchRoot` lo propaga a `SwitchContext`. `SwitchThumb` lo lee del contexto.

Razón del rechazo: introduce acoplamiento en el contexto para un dato que solo afecta a un único subcomponente. El contexto crece innecesariamente (viola P11 — minimizar acoplamiento). El patrón compound de este proyecto está diseñado para que el consumidor controle el contenido de los subcomponentes directamente.

**Opción C — En ambos niveles (root + SwitchThumb con override local)**
Permite `thumbIcon` en `SwitchRoot` vía contexto y un override local en `SwitchThumb`.

Razón del rechazo: dos fuentes de verdad para la misma prop; semántica confusa para el consumidor (¿cuál tiene precedencia?). Complejidad innecesaria sin caso de uso demostrado (P12 — YAGNI).

// satisface: AC-1

---

### Decisión 2 — Centrado del icono dentro del thumb

**Problema:** El thumb es un elemento circular de tamaño fijo. El icono debe centrarse sin desbordarse del círculo, independientemente del nodo React que provea el consumidor.

**Opción A — `display: flex` en `.ui-switch__thumb` + wrapper `.ui-switch__thumb-icon` (elegida)**
El thumb se convierte en contenedor flex. El icono se envuelve en `<span className="ui-switch__thumb-icon" aria-hidden="true">` cuyas dimensiones quedan acotadas por `--_thumb-icon-size`.

```
.ui-switch__thumb      → display: flex; align-items: center; justify-content: center; overflow: hidden
.ui-switch__thumb-icon → width: var(--_thumb-icon-size); height: var(--_thumb-icon-size); display: flex; align-items: center; justify-content: center
```

`overflow: hidden` en el thumb garantiza que ningún icono oversized desborde el círculo. El `aria-hidden="true"` en el wrapper es explícito, aunque ya lo hereda del thumb padre.

Valores de `--_thumb-icon-size` (ratio 2/3 del tamaño del thumb):

| Talla (STORY-027)  | Thumb | Icono (`--_thumb-icon-size`) | Margen por lado |
|-------------------|-------|------------------------------|-----------------|
| small             | 12px  | 8px                          | 2px             |
| medium (default)  | 18px  | 12px                         | 3px             |
| large             | 24px  | 16px                         | 4px             |

**Opción B — Sin wrapper; icono directo como hijo del thumb**
El thumb con `display: flex` centraría el icono directamente sin span intermedio.

Razón del rechazo: sin bounding box, un icono grande podría desbordarse del thumb circular. El wrapper `.ui-switch__thumb-icon` actúa como constraining box de seguridad, evitando que el icono ocupe todo el thumb.

**Opción C — CSS `clip-path` en el thumb**
El thumb ya tiene `border-radius: var(--ui-radius-full)` con `overflow: hidden` para hacer el clipping.

Razón del rechazo: `overflow: hidden` ya garantiza el clipping necesario; `clip-path` adicional es sobreingeniería (P12).

// satisface: AC-1

---

### Decisión 3 — `SwitchGroup`: archivos en el directorio de Switch o directorio propio

**Problema:** ¿`SwitchGroup` vive como archivos adicionales en `components/Switch/` (accesible vía `Switch.Group`) o como un componente con su propio directorio `components/SwitchGroup/`?

**Opción A — Archivos en `components/Switch/` exportado como `Switch.Group` (elegida)**
`SwitchGroup.tsx` y su CSS viven en el directorio `components/Switch/`. Se añade al Object.assign en `Switch.tsx` como `Switch.Group = SwitchGroup`. El consumidor lo usa como `<Switch.Group orientation="horizontal">`.

Ventaja: semánticamente coherente — el grupo agrupa switches, es inseparable de `Switch`. El patrón compound permite archivos adicionales en el directorio (ej. `types.ts`, hooks). Evita un directorio de componente de un solo archivo para un wrapper simple.

**Opción B — Directorio propio `components/SwitchGroup/`**
Directorio con estructura completa: `.tsx`, `.css`, `.stories.tsx`, `.test.tsx`, `index.ts`. Sigue estrictamente la convención de "un componente = un directorio".

Razón del rechazo: para un componente de layout simple (un div con dos clases CSS), la estructura completa de directorio resulta desproporcionada. `SwitchGroup` no tiene valor de uso independiente fuera del contexto de `Switch`. Las stories y tests se incluyen en los archivos ya existentes de `Switch`.

// satisface: AC-2, AC-3

---

### Decisión 4 — Layout del grupo y tokens de espaciado

**Problema:** Definir el CSS para los dos modos de orientación usando únicamente tokens `--ui-spacing-*`.

**Opción A — `display: flex` con `gap` (elegida)**

```
.ui-switch-group {
  display: flex;
  flex-direction: column;   /* default: vertical */
  gap: var(--ui-space-sm);  /* 8px entre switches en vertical */
}
.ui-switch-group--horizontal {
  flex-direction: row;
  align-items: flex-start;
  gap: var(--ui-space-md);  /* 16px entre switches en horizontal */
}
.ui-switch-group:not(.ui-switch-group--horizontal) > * {
  width: 100%;              /* ancho completo solo en modo vertical */
}
```

El `gap` usa tokens semánticos (`--ui-space-sm` y `--ui-space-md`), cumpliendo el criterio de "tokens CSS del tipo --ui-spacing-*". El `> *` con `not()` restringe el full-width al modo vertical sin afectar horizontal.

**Opción B — `margin` en los hijos**
Añadir `margin-bottom` a cada `<Switch>` cuando está dentro de un grupo.

Razón del rechazo: el espaciado entre hijos es responsabilidad del contenedor, no de los hijos. Añadir márgenes al `Switch` para que funcione en un grupo crearía efectos secundarios cuando se usa fuera de él (margin collapses, espacio extra no deseado).

**Opción C — CSS Grid**
Usar `grid` con `row-gap` / `column-gap` y `grid-auto-flow: column` para horizontal.

Razón del rechazo: para disposición lineal simple (fila o columna), `flex` es más semántico y directo. Grid aporta complejidad innecesaria (P12 — KISS).

// satisface: AC-2, AC-3

---

### Decisión 5 — Accesibilidad del grupo

**Problema:** ¿El contenedor de grupo necesita rol ARIA o estructura semántica especial?

**Solución diseñada:**
`SwitchGroup` renderiza un `<div>` sin rol ARIA adicional. Los switches dentro son `<button role="switch">` independientes con sus propias etiquetas. No existe relación semántica padre-hijo entre el grupo y los switches (a diferencia de `radiogroup` + `radio`, donde los radios son mutuamente excluyentes y el grupo tiene semántica de selección única).

Los switches son controles independientes (no mutuamente excluyentes), por lo que el agrupamiento es de layout, no de lógica de selección. No existe un rol ARIA estándar para "grupo de switches".

Si el consumidor necesita agrupar semánticamente los switches bajo un encabezado, debe envolver `Switch.Group` en un `<fieldset>` + `<legend>` o un heading, fuera del scope de este componente.

// satisface: AC-2, AC-3

---

## Interfaces

### `SwitchThumbProps` (types.ts — nuevo)

```
SwitchThumbProps {
  thumbIcon?: React.ReactNode  // nodo React centrado dentro del thumb; opcional   satisface AC-1
  className?: string
}
```

### `SwitchGroupProps` (types.ts — nuevo)

```
SwitchGroupProps {
  orientation?: 'horizontal' | 'vertical'  // @default 'vertical'   satisface AC-2, AC-3
  children: React.ReactNode
  className?: string
  testId?: string                           // @default 'ui-switch-group'
}
```

### `SwitchThumb` — contrato de render actualizado

```
Props: { thumbIcon?: React.ReactNode, className?: string }

Si thumbIcon está definido:
  → <span class="ui-switch__thumb [className]" aria-hidden="true">
       <span class="ui-switch__thumb-icon" aria-hidden="true">
         {thumbIcon}
       </span>
     </span>

Si thumbIcon no está definido:
  → <span class="ui-switch__thumb [className]" aria-hidden="true" />
     (comportamiento actual de STORY-026 — sin cambio)
```

### `SwitchGroup` — contrato de render

```
Props: { orientation = 'vertical', children, className?, testId? }

rootClasses = [
  'ui-switch-group',
  orientation === 'horizontal' && 'ui-switch-group--horizontal',
  className
].filter(Boolean).join(' ')

→ <div class={rootClasses} data-testid={testId ?? 'ui-switch-group'}>
    {children}
  </div>
```

### `Switch` compound — actualización del Object.assign

```
Switch.Control = SwitchControl   // sin cambio
Switch.Thumb   = SwitchThumb     // sin cambio en exportación, cambio interno
Switch.Content = SwitchContent   // sin cambio
Switch.Group   = SwitchGroup     // nuevo
```

---

## Flujos Clave

### Flujo AC-1 — Switch con icono en el thumb

```
Consumer:
  <Switch>
    <Switch.Control>
      <Switch.Thumb thumbIcon={<SunIcon />} />
    </Switch.Control>
    <Switch.Content>Tema claro</Switch.Content>
  </Switch>
  ↓
SwitchThumb: recibe thumbIcon=<SunIcon /> → thumbIcon definido → renderiza wrapper
  ↓
DOM:
  <div class="ui-switch">
    <button class="ui-switch__control" role="switch" aria-checked="false" aria-labelledby="switch-r0-content">
      <span class="ui-switch__thumb" aria-hidden="true">
        <span class="ui-switch__thumb-icon" aria-hidden="true">
          <svg .../>   ← SunIcon del consumidor
        </span>
      </span>
    </button>
    <span id="switch-r0-content" class="ui-switch__content">Tema claro</span>
  </div>
  ↓
CSS:
  .ui-switch__thumb       { display: flex; align-items: center; justify-content: center; overflow: hidden; }
  .ui-switch__thumb-icon  { width: var(--_thumb-icon-size); height: var(--_thumb-icon-size); }
  .ui-switch              { --_thumb-icon-size: 12px; }   /* medium default */
  ↓
Visual: thumb circular de 18px con icono centrado de 12px
Screen reader: ignora el thumb completo (aria-hidden="true" en el span padre)
               anuncia "Tema claro, switch, desactivado"
```

### Flujo AC-2 — Grupo con orientación horizontal

```
Consumer:
  <Switch.Group orientation="horizontal">
    <Switch>
      <Switch.Control><Switch.Thumb /></Switch.Control>
      <Switch.Content>WiFi</Switch.Content>
    </Switch>
    <Switch>
      <Switch.Control><Switch.Thumb /></Switch.Control>
      <Switch.Content>Bluetooth</Switch.Content>
    </Switch>
  </Switch.Group>
  ↓
SwitchGroup: orientation="horizontal"
  rootClasses = "ui-switch-group ui-switch-group--horizontal"
  ↓
DOM:
  <div class="ui-switch-group ui-switch-group--horizontal" data-testid="ui-switch-group">
    <div class="ui-switch">...</div>
    <div class="ui-switch">...</div>
  </div>
  ↓
CSS:
  .ui-switch-group             { display: flex; flex-direction: column; gap: var(--ui-space-sm); }
  .ui-switch-group--horizontal { flex-direction: row; align-items: flex-start; gap: var(--ui-space-md); }
  ↓
Visual: [Switch WiFi] [Switch Bluetooth] en fila con 16px de separación
```

### Flujo AC-3 — Grupo con orientación vertical (por defecto)

```
Consumer:
  <Switch.Group>   (sin orientation — usa 'vertical' por defecto)
    <Switch>...</Switch>
    <Switch>...</Switch>
  </Switch.Group>
  ↓
SwitchGroup: orientation="vertical" (default)
  rootClasses = "ui-switch-group"   (sin modificador adicional)
  ↓
DOM:
  <div class="ui-switch-group" data-testid="ui-switch-group">
    <div class="ui-switch" style="width:100%">...</div>
    <div class="ui-switch" style="width:100%">...</div>
  </div>
  ↓
CSS:
  .ui-switch-group                              { display: flex; flex-direction: column; gap: var(--ui-space-sm); }
  .ui-switch-group:not(.ui-switch-group--horizontal) > * { width: 100%; }
  ↓
Visual:
  [Switch 1 ──────────────────]
  [Switch 2 ──────────────────]
  apilados verticalmente con 8px (--ui-space-sm) de separación
```

### Flujo de retrocompatibilidad — Switch sin thumbIcon

```
Consumer (STORY-026 existente):
  <Switch.Thumb />   (sin thumbIcon)
  ↓
SwitchThumb: thumbIcon === undefined → render sin wrapper interno
  ↓
DOM: <span class="ui-switch__thumb" aria-hidden="true" />
  ↓
Comportamiento: idéntico a STORY-026
Nota: .ui-switch__thumb ahora tiene display:flex internamente, pero sin hijos el
      comportamiento visual es indistinguible del elemento block/inline original.
```

---

## Risks / Trade-offs

- **`--_thumb-icon-size` y STORY-027 (tallas):** Ambos declaran custom properties en los mismos selectores (`.ui-switch`, `.ui-switch--small`, `.ui-switch--large`). Si STORY-027 ya está implementado cuando se integra STORY-029, el implementador debe añadir `--_thumb-icon-size` a los bloques CSS existentes de STORY-027 sin recrearlos. Se documenta como CR-001.
- **`display: flex` en `.ui-switch__thumb`:** Esta modificación es backward-compatible — un thumb sin hijos (`SwitchThumb` sin `thumbIcon`) con `display: flex` se renderiza visualmente igual a un elemento sin flex, ya que no tiene hijos que distribuir. Ningún test existente de STORY-026 debería fallar.
- **`.ui-switch-group > *` con `width: 100%`:** El selector `> *` aplica a todos los hijos directos del grupo, no solo a `Switch`. Si el consumidor anida elementos no-Switch dentro del grupo (ej. un `<h3>` separador), también se expandirán a full width. Se documenta en Storybook como limitación de uso esperada.
- **Sin propagación de estado en el grupo:** `SwitchGroup` no propaga contexto a sus hijos. Un `isDisabled` global para todo el grupo requeriría añadir un `SwitchGroupContext` en una historia futura. Esta limitación es consciente (YAGNI) y revisable sin breaking changes (el context se añade sin modificar la API existente).
- **`thumbIcon` sin STORY-027 implementado:** Si STORY-029 se implementa antes que STORY-027, `--_thumb-icon-size` se define solo en `.ui-switch` con el valor medium (12px). El icono funcionará correctamente en medium; en small y large el icono tendrá siempre 12px (no se escala). No es un error — es un comportamiento degradado aceptable hasta que STORY-027 se integre.

---

## Open Questions

Sin preguntas abiertas en el scope de esta historia.

---

## Registro de Cambios (CR)

### CR-001
- **Tipo**: dependencia
- **Descripción**: `--_thumb-icon-size` debe declararse en los mismos bloques CSS que `--_thumb-size` de STORY-027 (`.ui-switch`, `.ui-switch--small`, `.ui-switch--large`). Si STORY-027 está implementado antes que STORY-029, el implementador de STORY-029 debe añadir la propiedad a los bloques existentes en lugar de crear nuevos selectores duplicados.
- **Documento afectado**: tasks.md de STORY-029
- **Acción requerida**: al redactar las tasks de STORY-029, incluir una verificación previa: si `.ui-switch--small` y `.ui-switch--large` ya existen en `Switch.css` (por STORY-027), añadir `--_thumb-icon-size` a esos bloques sin duplicar el selector.
