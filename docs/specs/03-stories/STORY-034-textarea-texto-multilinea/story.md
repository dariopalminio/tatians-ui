---
alwaysApply: false
type: story
id: STORY-034
slug: STORY-034-textarea-texto-multilinea
title: "Textarea — texto multilínea con estados y validación"
status: READY-FOR-IMPLEMENT
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-11
updated: 2026-06-11
related:
  - EPIC-002-fundation
---
**FINVEST Score:** 4.50 / 5.0
**FINVEST Decisión:** APROBADA
---
[[EPIC-002-fundation]]

# 📖 Historia: Textarea — texto multilínea con estados y validación

**Como** desarrollador que construye formularios de contenido largo con `@tatians-react-ui-lib/ui`  
**Quiero** un componente `<Textarea>` multilínea con label, texto de ayuda, mensaje de error y estados (default, disabled, readonly, invalid, required)  
**Para** capturar texto extenso de forma accesible y consistente, reduciendo el tiempo de implementación de campos de comentarios, descripciones o notas

## ✅ Criterios de aceptación

### Escenario principal – Textarea controlado con label y ayuda

```gherkin
Dado que renderizo <Textarea label="Comentarios" description="Máximo 500 caracteres" value={value} onChange={...} />
Cuando el usuario escribe varias líneas de texto
Entonces el <textarea> refleja el valor controlado en cada cambio
  Y el <label> está asociado al control mediante htmlFor/id
  Y el texto de ayuda se vincula vía aria-describedby
```

### Escenario alternativo / error – Textarea inválido y requerido

```gherkin
Dado que renderizo <Textarea label="Mensaje" isRequired isInvalid errorMessage="El mensaje es obligatorio" />
Cuando el componente se monta
Entonces el control expone aria-invalid="true" y aria-required="true"
  Y el mensaje de error se muestra y se vincula vía aria-describedby
  Pero el texto de ayuda (description) se oculta cuando hay errorMessage
```

### Escenario con datos – Estados deshabilitado y solo lectura

```gherkin
Escenario: Textarea con prop "<prop>" aplica el comportamiento de estado correcto
  Dado que renderizo <Textarea label="Notas" <prop> value="texto" />
  Cuando el usuario intenta editar el contenido
  Entonces el control no acepta cambios del usuario
  Y el textarea expone el atributo "<atributo>"
Ejemplos:
  | prop         | atributo  |
  | isDisabled   | disabled  |
  | isReadOnly   | readOnly  |
```

### Requerimiento: anatomía y tokens

El componente DEBE renderizar `data-testid` por defecto (`ui-textarea`) y aceptar la prop `testId`. Usa exclusivamente tokens semánticos `--ui-*` para color de borde, fondo, texto, foco y estado invalid (`--ui-color-danger`); nada de valores visuales hardcodeados. Soporta tamaños (`sm`, `md`, `lg`) y `placeholder`. El alto base se controla con `minRows` (por defecto 3); el control crece hasta `maxRows` mediante auto-resize, deshabilitable con `disableAutosize`.

### Requerimiento: componente en la demo

DEBE incluir ejemplos en la app demo (`TextareaDemo.tsx` + `TextareaPage.tsx` + Route en `App.tsx` + entrada en `SidebarDemo.tsx`) cubriendo default, disabled, readonly, invalid con error y requerido.

### Requerimiento: componente en Storybook

DEBE incluir stories (`Textarea.stories.tsx`) para los estados y tamaños principales.

## ⚙️ Criterios no funcionales

* Accesibilidad (WCAG 2.1 AA): label asociado al control, `aria-invalid`, `aria-required` y `aria-describedby` (ayuda y error); el estado invalid no depende únicamente del color; soporta navegación por teclado y `prefers-reduced-motion` en el auto-resize.
* Tipado: componente como función pura (no `React.FC`), props tipadas con `interface`; `isRequired`, `isDisabled`, `isReadOnly`, `isInvalid` son `boolean` con default `false`.
* Compatibilidad: dual export ESM + CJS, directiva `"use client"`; soporta uso controlado (`value` + `onChange`) y no controlado (`defaultValue`).
* Valor observable: la validación inline (estado invalid + errorMessage accesible) permite corregir el contenido antes de enviar, reduciendo los envíos fallidos de formularios con campos de texto largo.

## 📎 Notas / contexto adicional

- El inventario de props y el detalle del auto-resize (`minRows`/`maxRows`/`disableAutosize`) son **intención de producto**; su contrato definitivo se cierra en `design.md`, no en los criterios de aceptación.
- Inspirado en el Textarea de HeroUI (label, placeholder, description, errorMessage, minRows/maxRows, disableAutosize, variantes).
- **Fuera de scope** de esta historia (posibles splits futuros): contador de caracteres visible con `maxLength`, variantes visuales avanzadas (`flat`/`bordered`/`underlined`/`faded`), colores semánticos no-danger, label flotante/posicionamiento de label, y `startContent`/`endContent`. Esta historia se centra en multilínea + estados + validación/error + accesibilidad para mantener INVEST "Small".
- El color de estado invalid usa el token `--ui-color-danger`; el foco usa el token de anillo de foco semántico de la librería.
