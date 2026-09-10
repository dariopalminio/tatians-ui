---
alwaysApply: false
type: design
id: STORY-034
slug: STORY-034-textarea-texto-multilinea-design
title: "Design: Textarea — texto multilínea con estados y validación"
story: STORY-034
created: 2026-06-11
updated: 2026-06-11
status: PLANNING
substatus: IN-PROGRESS
related:
  - STORY-034-textarea-texto-multilinea
---

[[STORY-034-textarea-texto-multilinea]]

## Context

Tatians UI ya tiene `<Input>` con `Label`, `HelperText` y estados. `<Textarea>` reutiliza el mismo sistema de tokens, el componente `Label` existente y el patrón de composición de `Input`. El auto-resize (`minRows`/`maxRows`) se implementa con un `useEffect` que ajusta la altura del elemento `<textarea>` al cambiar el contenido. // satisface: AC-1, AC-2, AC-3.

## Goals / Non-Goals

**Goals:**
- Componente `<Textarea>` con `label`, `description`, `errorMessage`, `placeholder` // satisface: AC-1
- Estados: `isRequired`, `isDisabled`, `isReadOnly`, `isInvalid` + ARIA correspondiente // satisface: AC-2, AC-3
- Controlado (`value`/`onChange`) y no controlado (`defaultValue`) // satisface: AC-1
- Auto-resize: `minRows` (default 3), `maxRows`, `disableAutosize` // satisface: AC-1 (criterio no funcional)
- Tamaños `sm`, `md`, `lg`; tokens semánticos `--ui-*` // satisface: AC-1
- `data-testid="ui-textarea"` por defecto; prop `testId`

**Non-Goals:**
- Contador de caracteres, variantes avanzadas (flat/bordered/underlined/faded), colores semánticos no-danger, label flotante, `startContent`/`endContent`.

## Components Affected

| Componente | Acción | Ubicación | AC que satisface |
|---|---|---|---|
| `Textarea` | crear | `packages/ui/src/components/Textarea/Textarea.tsx` | AC-1, AC-2, AC-3 |
| `useAutoResize` (hook) | crear | `packages/ui/src/components/Textarea/useAutoResize.ts` | AC-1 (non-funcional) |
| `types.ts` | crear | `packages/ui/src/components/Textarea/types.ts` | — |
| `Textarea.css` | crear | `packages/ui/src/components/Textarea/Textarea.css` | criterios no funcionales |
| `Textarea/index.ts` | crear | `packages/ui/src/components/Textarea/index.ts` | — |
| `Textarea.stories.tsx` | crear | `packages/ui/src/components/Textarea/Textarea.stories.tsx` | Storybook |
| `Textarea.test.tsx` | crear | `packages/ui/src/components/Textarea/Textarea.test.tsx` | todos los ACs |
| `packages/ui/src/index.ts` | modificar | exportar `Textarea`, `TextareaProps` | — |
| `TextareaDemo.tsx` | crear | `apps/react-demo/src/components/TextareaDemo.tsx` | requerimiento demo |
| `TextareaPage.tsx` | crear | `apps/react-demo/src/pages/TextareaPage.tsx` | requerimiento demo |
| `App.tsx` | modificar | `<Route path="/textarea">` | requerimiento demo |
| `SidebarDemo.tsx` | modificar | entrada Textarea | requerimiento demo |

## Interfaces

```ts
export type TextareaSize = "sm" | "md" | "lg";

export interface TextareaProps {
  label?: string;
  description?: string;
  errorMessage?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  size?: TextareaSize;       // default: "md"
  minRows?: number;          // default: 3
  maxRows?: number;
  disableAutosize?: boolean; // default: false
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  className?: string;
  testId?: string;
}
```

## CSS — BEM y Tokens

```
ui-textarea                    — contenedor raíz (div)
ui-textarea__label             — label (usa Label component)
ui-textarea__control           — el elemento <textarea>
ui-textarea__helper            — texto de ayuda / errorMessage
ui-textarea--sm/md/lg          — tamaños
ui-textarea--disabled          — estado disabled
ui-textarea--readonly          — estado readonly
ui-textarea--invalid           — estado invalid
ui-textarea--required          — estado required
```

Tokens: `--ui-border-default`, `--ui-border-focus`, `--ui-border-danger`, `--ui-fg-default`, `--ui-fg-muted`, `--ui-status-error`.

## Flujos Clave

### Flujo 1: Textarea controlado con label y ayuda (AC-1)
```
<Textarea label="Comentarios" description="Máximo 500 caracteres" value={v} onChange={fn} />
→ <div class="ui-textarea">
    <Label htmlFor={id}>Comentarios</Label>
    <textarea id={id} aria-describedby={descId} value={v} onChange={fn} />
    <span id={descId} class="ui-textarea__helper">Máximo 500 caracteres</span>
  </div>
```

### Flujo 2: isInvalid + errorMessage (AC-2)
```
<Textarea isInvalid errorMessage="El mensaje es obligatorio" />
→ aria-invalid="true"; errorMessage visible; description oculta
→ aria-describedby apunta al errorMessage
```

### Flujo 3: isDisabled / isReadOnly (AC-3)
```
isDisabled=true → <textarea disabled>; aria-disabled no necesario (atributo nativo)
isReadOnly=true → <textarea readOnly>
```

## Decisions

| Decisión | Opción elegida | Alternativas rechazadas | Justificación |
|---|---|---|---|
| Auto-resize | `useEffect` que ajusta `style.height` del textarea | CSS solo con `field-sizing: content` | `field-sizing` no soportado en todos los browsers target; `useEffect` es portable |
| errorMessage vs description | errorMessage reemplaza description visualmente | Ambos visibles | Story dice "description se oculta cuando hay errorMessage" (AC-2) |
| ARIA para disabled | atributo nativo `disabled` | `aria-disabled` | Para `<textarea>` native `disabled` es suficiente y más accesible |

## Risks / Trade-offs

- `useEffect` para auto-resize corre después del primer paint; si el valor inicial es largo, hay un pequeño salto de altura en el primer render.

## Open Questions

Sin preguntas abiertas.

## Contratos de Verificación

| # | Criterio | Método | AC |
|---|---|---|---|
| 1 | Label vinculado al textarea (htmlFor/id) | CT | AC-1 |
| 2 | description vinculado vía aria-describedby | CT | AC-1 |
| 3 | aria-invalid + aria-required correctos | CT + axe | AC-2 |
| 4 | isDisabled → textarea disabled; no acepta input | CT | AC-3 |
| 5 | isReadOnly → textarea readOnly; no acepta cambios | CT | AC-3 |

## Registro de Cambios (CR)

Sin CRs detectados.
