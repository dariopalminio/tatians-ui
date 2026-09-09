---
type: design
id: STORY-028
slug: STORY-028-switch-controlado-descripcion-design
title: "Design: Switch en modo controlado con descripción accesible"
story: STORY-028
created: 2026-06-07
updated: 2026-06-07
related:
  - STORY-028-switch-controlado-descripcion
  - STORY-026-switch-componente-basico
  - STORY-027-switch-tamanios-posicion-etiqueta
---
[[STORY-026-switch-componente-basico]]
[[STORY-026-switch-componente-basico-design]]
[[STORY-027-switch-tamanios-posicion-etiqueta]]
[[STORY-027-switch-tamanios-posicion-etiqueta-design]]
[[STORY-028-switch-controlado-descripcion]]

## Context

El componente `Switch` de STORY-026 implementa exclusivamente el patrón **uncontrolled**: gestiona su propio `boolean` con `useState(defaultSelected)`. No expone `isSelected` ni `onChange`, por lo que el estado nunca puede ser gobernado por un componente padre.

STORY-028 introduce dos extensiones independientes que comparten el mismo ciclo de implementación:

1. **Modo controlado** — el consumidor pasa `isSelected` + `onChange` y el padre gobierna el estado.
2. **Descripción accesible** — el consumidor pasa `description` y el texto queda vinculado al control mediante `aria-describedby`.

Ambas extensiones son **retrocompatibles**: un Switch sin `isSelected` ni `description` se comporta exactamente igual que en STORY-026.

**Stack relevante:** React 18 + TypeScript strict, CSS plano + CSS Variables (`--ui-*`), BEM, sin dependencias de runtime.

**Archivos afectados:**
- `packages/ui/src/components/Switch/types.ts` — ampliar `SwitchProps` y `SwitchContextValue`
- `packages/ui/src/components/Switch/Switch.tsx` — dualidad controlled/uncontrolled + renderizado de `<span>` de descripción
- `packages/ui/src/components/Switch/SwitchControl.tsx` — añadir `aria-describedby` cuando el contexto provea `descriptionId`
- `packages/ui/src/components/Switch/Switch.css` — añadir `.ui-switch__description` y modificador `.ui-switch--with-description`

Los cambios de STORY-028 son aditivos respecto a los de STORY-027 (que modifica `size`, `labelPlacement`, `ariaLabel`). No hay conflictos entre ellos.

## Goals / Non-Goals

**Goals:**
- Definir la dualidad controlled/uncontrolled en `SwitchRoot` sin introducir `useEffect` de sincronización
- Establecer el contrato de `onChange` y cuándo se llama
- Diseñar el renderizado y estilos del elemento de descripción
- Garantizar que `aria-describedby` se vincula exclusivamente al botón interactivo (no al `<div>` raíz)
- Mantener el comportamiento previo de STORY-026 intacto cuando no se pasan `isSelected` ni `description`

**Non-Goals:**
- Tamaños y posición de etiqueta — pertenece a STORY-027
- Icono en thumb (`thumbIcon`) — pertenece a STORY-029
- `description` como `React.ReactNode` (solo string en esta historia)
- Internacionalización del texto de descripción — responsabilidad del consumidor

## Decisions

### Decisión 1 — Patrón de dualidad controlled/uncontrolled

**Problema:** El mismo componente debe funcionar en dos modos: con estado interno (`useState`) cuando no se provee `isSelected`, y con estado externo cuando sí se provee.

**Opción A — Derivación directa (elegida)**
Detectar si `isSelected` está definido en el momento del render. Derivar `isChecked` a partir de esa detección:

```
isControlled = isSelected !== undefined
isChecked    = isControlled ? isSelected : internalState
```

`toggleChecked` bifurca su lógica: si `isControlled` → llamar `onChange(!isSelected)`; si no → llamar `setInternalState(prev => !prev)`.

Ventaja: sin `useEffect`, sin sincronización, sin bugs de batched updates. El valor se resuelve siempre en el render, como hace React con sus propios elementos controlados (`<input value={...} />`).

**Opción B — `useEffect` de sincronización**
Usar `useEffect(() => { setInternalState(isSelected) }, [isSelected])` para sincronizar la prop con el estado interno.

Razón del rechazo: produce renders adicionales, introduce lag de un ciclo, y es un anti-patrón reconocido para controlled components en React. Los propios docs de React desaconsejan este enfoque.

**Opción C — Dos hooks separados según el modo**
Usar una función de selección de hook: `isControlled ? useControlledState() : useUncontrolledState()`.

Razón del rechazo: React no permite llamar hooks condicionalmente. Requeriría un wrapper adicional innecesario.

// satisface: AC-1, AC-2

---

### Decisión 2 — Contrato de `onChange`

**Problema:** Definir cuándo y con qué argumento se llama `onChange`.

**Solución diseñada:**
- `onChange` se invoca con el **nuevo valor** (`!isSelected`) cuando el usuario hace clic o presiona Space.
- Si `isDisabled = true`, `onChange` **no** se llama (coherente con el guard existente en `toggleChecked`).
- Si `isSelected` está definido pero `onChange` no se provee → el switch queda visualmente bloqueado (el padre debe proveer `onChange` para que la interacción funcione). No se lanza error, pero se registra un CR de usabilidad.

**Alternativa considerada:** llamar `onChange` con el valor actual (no el nuevo), para que el padre decida.
Razón del rechazo: viola el principio de mínima sorpresa — todos los callbacks de React (`onClick`, `onChange` en inputs) pasan el nuevo estado o el evento con el nuevo valor, no el anterior.

// satisface: AC-1

---

### Decisión 3 — Renderizado y layout de la descripción

**Problema:** La descripción (`description?: string`) debe aparecer debajo del par control+etiqueta dentro del contenedor `Switch`. El root actual es `display: inline-flex; align-items: center` — un flexbox de una sola fila. Añadir texto debajo requiere forzar un salto de línea.

**Opción A — `flex-wrap: wrap` con modificador BEM (elegida)**
Cuando hay descripción, `SwitchRoot` añade la clase `ui-switch--with-description` al root. El CSS de ese modificador activa `flex-wrap: wrap`. El elemento de descripción recibe `flex: 0 0 100%` para ocupar toda la segunda fila.

```
.ui-switch--with-description { flex-wrap: wrap; }
.ui-switch__description { flex: 0 0 100%; ... }
```

Ventaja: retrocompatible (sin modificador → sin wrap → sin cambio visual); el control y la etiqueta siguen en la primera fila; la descripción aparece en la segunda fila automáticamente.

**Opción B — Cambiar `.ui-switch` a `flex-direction: column`**
El root pasa a ser siempre una columna, con una fila interna para control+etiqueta y otra para la descripción.

Razón del rechazo: cambia el layout de todos los Switch, incluyendo los que no tienen descripción. Introduce un contenedor adicional. Incompatible con `labelPlacement` de STORY-027 que también manipula `flex-direction`.

**Opción C — Posición absolute de la descripción**
La descripción se posiciona debajo con `position: absolute; top: 100%`.

Razón del rechazo: requiere `position: relative` en el root, ocupa espacio fuera del flujo, y puede solaparse con contenido circundante.

// satisface: AC-3

---

### Decisión 4 — Vinculación `aria-describedby`

**Problema:** `SwitchControl` renderiza el `<button>` interactivo. El `aria-describedby` debe estar en el botón, no en el `<div>` raíz. `SwitchControl` no tiene acceso directo a las props del root — la comunicación pasa por `SwitchContext`.

**Solución diseñada:**
- `SwitchContextValue` gana el campo `descriptionId?: string`.
- `SwitchRoot` calcula `descriptionId = ${switchId}-description` si `description` está definido; si no, deja `descriptionId` como `undefined`.
- `SwitchControl` lee `descriptionId` del contexto y aplica `aria-describedby={descriptionId}` condicionalmente.

**Alternativa considerada:** Pasar `description` completo al contexto y que `SwitchControl` construya el ID.
Razón del rechazo: el control no necesita el texto de la descripción — solo el ID para referenciarla. Mínima superficie de contexto (P11).

// satisface: AC-3

---

## Interfaces

### `SwitchProps` (types.ts — ampliación)

```
SwitchProps {
  isSelected?: boolean                   // si presente → modo controlado    satisface AC-1
  onChange?: (checked: boolean) => void  // callback con el nuevo valor      satisface AC-1
  description?: string                   // texto secundario vinculado vía aria-describedby  satisface AC-3
  // ... props existentes de STORY-026 sin cambios
  // ... props de STORY-027 (size, labelPlacement, 'aria-label') independientes
}
```

### `SwitchContextValue` (types.ts — ampliación)

```
SwitchContextValue {
  isChecked: boolean          // valor efectivo (de prop o estado interno)  satisface AC-1, AC-2
  isDisabled: boolean         // sin cambio
  switchId: string            // sin cambio
  toggleChecked: () => void   // bifurca entre onChange y setState          satisface AC-1
  descriptionId?: string      // ID del <span> de descripción, si existe    satisface AC-3
  // ... campo ariaLabel de STORY-027 independiente
}
```

### `SwitchControl` — cambio en contrato de `aria-describedby`

```
Acceso al contexto: { descriptionId }
Si descriptionId está definido:
  → renderizar <button aria-describedby={descriptionId}>
Si no:
  → renderizar <button> sin aria-describedby   (comportamiento actual)
```

### Elemento de descripción — nuevo en `SwitchRoot`

```
Si description está definido:
  → renderizar <span id="${switchId}-description" className="ui-switch__description">
                 {description}
               </span>
  → como último hijo del <div> raíz
Si no:
  → no renderizar nada (sin impacto en DOM)
```

## Flujos Clave

### Flujo AC-1 — Modo controlado

```
Consumer: <Switch isSelected={value} onChange={setValue}>
  ↓
SwitchRoot: isControlled = (isSelected !== undefined) → true
  isChecked = isSelected   (estado desde prop, no desde useState)
  toggleChecked = () => onChange(!isSelected)
  rootClasses += isSelected ? "ui-switch--checked" : ""
  ↓
Contexto: { isChecked: value, toggleChecked: calls onChange }
  ↓
DOM: <button aria-checked={value}>  refleja el prop
  ↓
Usuario hace clic → SwitchControl.onClick → toggleChecked()
  → onChange(!value) se invoca en el padre
  → padre actualiza su estado → isSelected cambia → re-render → visual actualizado
```

### Flujo AC-2 — Modo no controlado (retrocompatible)

```
Consumer: <Switch defaultSelected={true}>   (sin isSelected)
  ↓
SwitchRoot: isControlled = (isSelected !== undefined) → false
  isChecked = internalState   (desde useState)
  toggleChecked = () => setInternalState(prev => !prev)
  ↓
Usuario hace clic → toggleChecked() → setInternalState → re-render
  El padre no recibe notificación (sin onChange)
```

### Flujo AC-3 — Switch con descripción

```
Consumer: <Switch description="Two-factor authentication adds extra security">
  ↓
SwitchRoot: descriptionId = "switch-r0-description"
  context.descriptionId = "switch-r0-description"
  rootClasses += "ui-switch--with-description"
  renders last child:
    <span id="switch-r0-description" class="ui-switch__description">
      Two-factor authentication adds extra security
    </span>
  ↓
SwitchControl: aria-describedby="switch-r0-description"
  ↓
DOM:
  <div class="ui-switch ui-switch--with-description">
    <button role="switch" aria-describedby="switch-r0-description">...</button>
    <span id="...-content">Label</span>
    <span id="switch-r0-description" class="ui-switch__description">
      Two-factor authentication...
    </span>
  </div>
  ↓
Lector de pantalla: anuncia "Label, switch, on. Two-factor authentication adds extra security."
```

### Flujo de interacción con modo controlado BLOQUEADO (sin onChange)

```
Consumer: <Switch isSelected={false}>   (sin onChange)
  ↓
SwitchRoot: isControlled = true
  toggleChecked = () => onChange?.(!isSelected)   → onChange es undefined → no-op
  ↓
Usuario hace clic → toggleChecked() → no-op
  → switch visualmente bloqueado en false
  → no hay error, pero el switch no responde
```

*CR-001 cubre este caso de uso.*

## Risks / Trade-offs

- **Switch controlado sin `onChange`:** Si el consumidor pasa `isSelected` sin `onChange`, el switch queda visualmente bloqueado. No es un error de runtime (React no lo impide), pero puede confundir al desarrollador. La mitigación en producción sería un warning en DEV mode — se documenta como CR-001 para decidir si se añade.
- **Descripción como string:** Limitar `description` a `string` (no `ReactNode`) simplifica la implementación y el `aria-describedby`. Si el consumidor necesita markup dentro de la descripción, deberá usar una solución externa. Esta restricción es consciente y revisable en una historia futura.
- **`flex-wrap` + `labelPlacement` (STORY-027):** Cuando STORY-027 aplica `flex-direction: column` (para `labelPlacement="bottom"`), el `flex-wrap: wrap` de la descripción podría interactuar de forma no prevista. STORY-027 y STORY-028 son historias hermanas; la integración de ambas debe probarse conjuntamente en la demo antes de marcar cualquiera de las dos como DONE.

## Open Questions

Sin preguntas abiertas en el scope de esta historia.

## Registro de Cambios (CR)

### CR-001
- **Tipo**: ambigüedad
- **Descripción**: El comportamiento cuando `isSelected` está definido pero `onChange` no se provee no está especificado en la historia. El switch queda bloqueado sin error visible.
- **Documento afectado**: story.md
- **Acción requerida**: Decidir si añadir un `console.warn` en DEV mode ("Switch is controlled but no onChange handler was provided"). Si se decide añadirlo, documentar en los criterios no funcionales de la historia. Si no, documentar explícitamente en Storybook y en la demo.
