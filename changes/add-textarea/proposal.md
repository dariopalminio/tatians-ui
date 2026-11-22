# Proposal

## Why

La librería ofrece campos de una sola línea (`Input`, `NumberInput`) pero ningún control multilínea, así que cada consumidor que necesita un campo de comentarios, descripción o notas arma su propio `<textarea>` con label, ayuda, error y ARIA a mano, de forma inconsistente y a menudo inaccesible. Un `<Textarea>` con validación inline accesible (estado inválido + `errorMessage`) permite corregir el contenido antes de enviar y reduce los envíos fallidos de formularios con texto largo (origen: STORY-034).

## What Changes

- Nuevo componente público `<Textarea>` en `@tatians-react-ui-lib/ui`, exportado desde el índice del paquete (ESM + CJS) con la directiva `"use client"`.
- Anatomía de campo: `label` visible asociado al control, `description` (texto de ayuda) y `errorMessage`, vinculados al control con `aria-describedby`.
- Estados `isRequired`, `isDisabled`, `isReadOnly` e `isInvalid` (todos `boolean`, por defecto `false`) con su semántica nativa/ARIA (`required`/`aria-required`, `disabled`, `readOnly`, `aria-invalid`).
- Uso controlado (`value` + `onChange`) y no controlado (`defaultValue`).
- Tamaños `sm`, `md` (por defecto) y `lg`; soporte de `placeholder`.
- Alto inicial por `minRows` (por defecto 3) y auto-resize hasta `maxRows`, desactivable con `disableAutosize`; respeta `prefers-reduced-motion`.
- `data-testid` público: `ui-textarea` por defecto en la raíz, sustituible con `testId`.
- Estilos solo con tokens semánticos `--ui-*` (borde, fondo, texto, foco, error); el estado inválido no depende solo del color.
- Ejemplos en la app demo (`TextareaDemo`, `TextareaPage`, ruta `/textarea`, entrada en la sidebar) y stories en Storybook para estados y tamaños.

**Fuera de alcance**: contador de caracteres con `maxLength`, variantes visuales (`flat`/`bordered`/`underlined`/`faded`), colores semánticos distintos de error, label flotante o posicionamiento de label, y `startContent`/`endContent`.

### Supuestos y decisiones registradas

- **Token de error**: la historia nombra `--ui-color-danger`, pero ese token no existe en `packages/ui/src/tokens`. Se asume el uso de los tokens semánticos de error ya existentes (`--ui-border-danger` para el borde, `--ui-status-error` para el texto del error) en lugar de crear un token nuevo. Idem para el foco: `--ui-border-focus`.
- **`errorMessage` sin `isInvalid`**: en coherencia con la spec `number-input`, `errorMessage` solo se muestra cuando `isInvalid` es `true`; en ese caso sustituye a `description`. Con `isInvalid=false`, se muestra `description` y no el error.
- **Sidebar de la demo**: la historia menciona `SidebarDemo.tsx`; el archivo real es `apps/react-demo/src/layout/DemoSidebar.tsx`.
- **`maxRows` ausente**: sin `maxRows`, el auto-resize crece sin límite superior; cuando el contenido supera `maxRows`, el control deja de crecer y permite desplazarse.
- **Formato de `data-testid`**: se usa `ui-textarea` (sin sufijo de variante) porque esta historia no introduce variantes visuales.
- El contrato definitivo de props y el mecanismo del auto-resize se cierran en `design.md` (fase de planificación), no en esta especificación.

## Capabilities

### New Capabilities
- `textarea`: campo de texto multilínea accesible con label, texto de ayuda, mensaje de error, estados (requerido, deshabilitado, solo lectura, inválido), uso controlado/no controlado, tamaños y auto-resize por filas.

### Modified Capabilities
- Ninguna.

## Impact

- **Código nuevo**: `packages/ui/src/components/Textarea/` (componente, tipos, CSS BEM, tests, stories, `index.ts`).
- **API pública**: `packages/ui/src/index.ts` exporta `Textarea` y sus tipos de props (adición, no rompe compatibilidad).
- **Reutilización**: se apoya en los componentes `Label`/`HelperText` y en el patrón de campo compuesto de `NumberInput`.
- **Demo**: `apps/react-demo/src/components/TextareaDemo.tsx`, `apps/react-demo/src/pages/TextareaPage.tsx`, `apps/react-demo/src/App.tsx`, `apps/react-demo/src/layout/DemoSidebar.tsx`.
- **Dependencias**: ninguna nueva en runtime.
