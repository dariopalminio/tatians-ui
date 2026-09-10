---
alwaysApply: false
type: design
id: STORY-038
slug: STORY-038-avatar-representacion-usuario-design
title: "Design: Avatar — representación visual del usuario con fallback"
story: STORY-038
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-038-avatar-representacion-usuario
---

[[STORY-038-avatar-representacion-usuario]]

## Context

El Avatar muestra la imagen del usuario y, si ésta falla o no existe, usa un fallback en cascada: iniciales (`name`) → ícono genérico (SVG inline). El orden de prioridad es: imagen válida → iniciales → ícono genérico. El fallback se gestiona con el evento nativo `onError` de `<img>` y estado React local (`useAvatarFallback` hook). No requiere dependencias externas. // satisface: AC-1, AC-2, AC-3.

## Goals / Non-Goals

**Goals:**
- `src` + `alt` para mostrar imagen; `name` para derivar iniciales; fallback a ícono SVG genérico // satisface: AC-1, AC-2
- `size`: `sm`, `md` (default), `lg` // satisface: AC-3
- `shape`: `circle` (default), `square` // satisface: AC-3
- ARIA: `alt` en `<img>`; `aria-label` en el wrapper cuando no hay imagen // criterio no funcional
- `data-testid="ui-avatar"` por defecto; prop `testId`

**Non-Goals:**
- `AvatarGroup`, estado `disabled`, variantes de color/borde (`bordered`, `color`).

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `Avatar` | crear | `packages/ui/src/components/Avatar/Avatar.tsx` | AC-1, AC-2, AC-3 |
| `useAvatarFallback` hook | crear | `packages/ui/src/components/Avatar/useAvatarFallback.ts` | AC-2 |
| `getInitials` util | crear | `packages/ui/src/components/Avatar/Avatar.tsx` (función local) | AC-2 |
| `types.ts` | crear | `packages/ui/src/components/Avatar/types.ts` | — |
| `Avatar.css` | crear | `packages/ui/src/components/Avatar/Avatar.css` | AC-3, criterios no funcionales |
| `Avatar/index.ts` | crear | `packages/ui/src/components/Avatar/index.ts` | — |
| `Avatar.stories.tsx` | crear | Storybook | Storybook |
| `Avatar.test.tsx` | crear | Vitest | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar Avatar, AvatarProps | — |
| `AvatarDemo.tsx` | crear | `apps/react-demo/src/components/` | demo |
| `AvatarPage.tsx` | crear | `apps/react-demo/src/pages/` | demo |
| `App.tsx` | modificar | `<Route path="/avatar">` | demo |
| `SidebarDemo.tsx` | modificar | entrada | demo |

## Interfaces

```ts
export type AvatarSize  = "sm" | "md" | "lg";
export type AvatarShape = "circle" | "square";

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;       // "Ana Pérez" → "AP"
  size?: AvatarSize;   // default: "md"
  shape?: AvatarShape; // default: "circle"
  className?: string;
  testId?: string;
}
```

**`getInitials(name: string): string`** — extrae primera letra de cada token separado por espacio, máximo 2, en mayúsculas.

**`useAvatarFallback(src?: string)`** — hook con estado `{ hasFailed, handleError }`:
- Estado inicial: `hasFailed = false`
- `handleError`: setea `hasFailed = true` al recibir el evento `onError` de `<img>`
- Si `src` cambia, reinicia `hasFailed = false`

## CSS — BEM

```
ui-avatar                       — contenedor raíz (display:flex, align-items:center, justify-content:center)
ui-avatar--sm / --md / --lg     — tamaños (dimensiones fijas en tokens)
ui-avatar--circle               — border-radius: 50%
ui-avatar--square               — border-radius: var(--ui-radius-md) aprox.
ui-avatar__image                — <img> (width:100%, height:100%, object-fit:cover)
ui-avatar__initials             — span con texto de iniciales (font centrado)
ui-avatar__icon                 — SVG genérico de usuario
```

Tokens: `--ui-avatar-size-sm/md/lg`, `--ui-palette-neutral-*`, `--ui-radius-md`.

## Flujos Clave

### Flujo 1: Imagen válida (AC-1)
```
<Avatar src="cdn/ana.jpg" alt="Ana Pérez" />
→ useAvatarFallback: hasFailed=false
→ <div class="ui-avatar ui-avatar--md ui-avatar--circle" aria-label="Ana Pérez">
    <img class="ui-avatar__image" src="cdn/ana.jpg" alt="Ana Pérez" onError={handleError} />
  </div>
```

### Flujo 2: Fallback a iniciales (AC-2)
```
<Avatar src="cdn/roto.jpg" name="Ana Pérez" />
→ <img onError> dispara → hasFailed=true
→ <div class="ui-avatar ..." aria-label="Ana Pérez">
    <span class="ui-avatar__initials" aria-hidden="true">AP</span>
  </div>
```

### Flujo 3: Fallback a ícono genérico (AC-2)
```
<Avatar />  // ni src ni name
→ <div class="ui-avatar ...">
    <svg class="ui-avatar__icon" aria-hidden="true" />  // usuario SVG genérico
  </div>
```

### Flujo 4: size + shape (AC-3)
```
<Avatar name="Ana Pérez" size="sm" shape="square" />
→ clases: "ui-avatar ui-avatar--sm ui-avatar--square"
```

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Fallback | Hook `useAvatarFallback` con estado local | CSS `onerror` + `display:none` | Hook en React es más limpio, testeable y reactivo a cambios de `src` |
| Iniciales | Función pura `getInitials` local | Regex complejo | KISS — primera letra de cada palabra, máximo 2 tokens |
| Ícono genérico | SVG inline | FontIcon, emoji | Cero dependencias externas; invariante ante fuentes externas |
| `alt` / `aria-label` | `alt` en `<img>`; `aria-label` en wrapper cuando no hay imagen | Solo `aria-label` global | `alt` es el patrón semántico correcto para imágenes; el fallback necesita `aria-label` en el contenedor |

## Risks / Trade-offs

- Si `name` tiene formato no convencional (un solo token), `getInitials` devuelve solo la primera inicial.
- El consumer es responsable de pasar `alt` significativo; sin `alt` la imagen no es accesible.

## Open Questions

Sin preguntas abiertas.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | Imagen con src válido → `<img>` visible con `alt` | CT | AC-1 |
| 2 | `onError` → iniciales "AP" de "Ana Pérez" | CT con mock de onError | AC-2 |
| 3 | Sin src ni name → SVG genérico | CT | AC-2 |
| 4 | size + shape → clases CSS correctas | CT parametrizado | AC-3 |

## Registro de Cambios (CR)

Sin CRs detectados.
