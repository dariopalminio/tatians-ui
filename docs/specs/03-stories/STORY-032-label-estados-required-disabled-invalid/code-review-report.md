---
type: code-review-report
story: STORY-032
title: "Code Review Report: Label — estados required, disabled e invalid"
review-status: needs-changes
date: 2026-09-10
max-severity: MEDIUM
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

<!-- Referencias -->
[[STORY-032-label-estados-required-disabled-invalid]]

# Code Review Report: STORY-032

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-032 — Label — estados required, disabled e invalid |
| Review status | **needs-changes** |
| Severidad máxima detectada | MEDIUM |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ✓ analizado (24 casos — UT:0/CT:16/IT:2/API:0/E2E:6/EV:0) |
| Fecha | 2026-09-10 |

### Severidad por dimensión

| Dimensión | Severidad | Hallazgos |
|---|---|---|
| Calidad de Código | LOW | 5 |
| Cobertura de Requisitos | **MEDIUM** | 7 (1 MEDIUM + 3 LOW en tests + 3 LOW en testcases.md) |
| Integración y Arquitectura | LOW | 6 |
| Seguridad | ninguna | 0 (24 reglas evaluadas) |
| DoD CODE-REVIEW | MEDIUM | 2 criterios incumplidos (consecuencias del MEDIUM anterior) |

> **Tres de cuatro revisores aprobaron.** El único bloqueante es documental y no afecta al código de producción: `story.md` promete un comportamiento que el diseño decidió no implementar. Ver «Decisión final».

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | packages/ui/src/tokens/semantic-light.css:53-57 y CHANGELOG.md | La enumeración de consumidores afectados por la recalibración de `--ui-status-error` está incompleta: dice «los cuatro consumidores» y omite `.ui-radio-group--invalid .ui-radio-group__legend` (RadioGroup.css:74) y `.ui-code-block__dot--red` (Code.css:103). Este último es **el único donde el cambio reduce el contraste**: el punto decorativo se pinta sobre la cabecera oscura del code block y pasa de ~4.6:1 a ~3.6:1. Sigue por encima de 3:1 y es un adorno tipo semáforo sin función informativa, luego no incumple WCAG, pero el radio de impacto documentado no coincide con el real. | Completar la lista en el comentario CSS y en el CHANGELOG (6 reglas en 4 componentes), añadiendo la nota de que en `.ui-code-block__dot--red` el contraste baja y por qué se considera aceptable. |
| LOW | packages/ui/src/components/Input/Label.tsx:75 | `aria-label="required"` se aplica a un `<span>` sin `role`. ARIA-in-HTML no permite `aria-label` en elementos de rol `generic`; en la práctica los navegadores lo exponen (por eso CT-002 con `getByLabelText` y axe pasan), pero es un contrato frágil que depende del user agent. | Confirmar con el autor antes de tocarlo. Opción mínima: `role="img"` en el `<span>`, que legitima el `aria-label` sin cambiar el nombre accesible. Alternativa canónica: asterisco con `aria-hidden="true"` más texto visualmente oculto (requeriría una utilidad `sr-only`, hoy inexistente). |
| LOW | packages/ui/src/components/Input/Label.css:88-93 vs 113-115 | `.ui-label--inside.ui-label--floating` (0,2,0) gana a `.ui-label--invalid` (0,1,0): un label flotante en estado inválido se pinta con el color de foco, no con el de error. Ningún CT ni E2E cubre la combinación. | No bloquea (ningún AC cubre `placement="inside"` + `isInvalid`). Dejar constancia en `Label.css` de que la combinación no está soportada, o resolverla en historia aparte con su test. |
| LOW | packages/ui/src/components/Input/Label.stories.tsx:158 | `<Input value="Wrong value" />` sin `onChange`, `readOnly` ni `disabled`: React emite en desarrollo el warning «You provided a `value` prop to a form field without an `onChange` handler», visible en la consola de Storybook. `LabelDemo.tsx:76` resuelve el mismo caso con `readOnly`, así que la story es inconsistente con su propia demo. | Añadir `readOnly` o sustituir `value` por `defaultValue` en la story `AllStates`. |
| LOW | Los 10 archivos de código de la historia | `npx prettier --check` falla, lo que impide dar por cumplido el criterio de DoD «pasa el linter y el formateador sin errores». **Es deuda preexistente de ámbito repositorio, no de esta historia**: los mismos comandos fallan sobre archivos que la historia no toca (`ProgressBar/*.tsx`, `Input.tsx`, `HelperText.tsx`, `semantic-dark.css`) y no existe ningún `.prettierrc*` en la raíz. | No bloquear el merge por esto. Abrir un `chore: format` independiente que fije la configuración de Prettier y formatee el repositorio en un solo commit. |

**Verificaciones sin hallazgo:** sin `any`, props tipadas con JSDoc completo, función plana, `"use client"`, CSS plano, cero dependencias nuevas, `data-testid` por defecto; el REFACTOR **eliminó** una violación preexistente de la regla de solo-tokens-semánticos; el cambio de token global está acotado a una línea, con comentario, sin tocar `semantic-dark.css`, y `--ui-bg-danger`/`--ui-border-danger`/`--ui-action-danger` siguen en `error-500`, defendible porque bordes y fondos responden al umbral 3:1; ningún test asertaba el literal `#e53e3e`, luego el riesgo de regresión era bajo; sin secrets, `console.log`, `TODO`, `.only()` ni código muerto; sin problemas de performance; consistencia total con `ProgressBar`, `Input` y `HelperText`; backward-compatibility intacta.

**Veredicto:** approved — código limpio, coherente con sus hermanos, respeta los seis principios inamovibles, y la recalibración del token está mínimamente acotada, justificada con cifras correctas y documentada.

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

#### Trazabilidad AC → test

| AC / Requerimiento | Cobertura CT | Cobertura E2E | Veredicto |
|---|---|---|---|
| AC-1 — `isRequired`: `for`, asterisco, clase, lectores de pantalla | CT-001, CT-002, CT-012, CT-016 | E2E-001 | Cubierto |
| AC-2 — `isInvalid`: clase, color danger, texto legible | CT-003, CT-004 | E2E-002 | Cubierto (aserción de color indirecta) |
| AC-3 — Scenario Outline: 3 props → 3 clases | CT-005…CT-008 (+CT-009) | E2E-003/004/005 con los 3 ejemplos exactos | Cubierto |
| **Req. exclusión inteligente del asterisco** | CT-010 (prop) | E2E-006 (prop) | **Parcial — verifica un contrato distinto al redactado** |
| Req. demo con los tres estados junto a Input | — | los 6 E2E sobre `/label`; `LabelDemo.tsx` con 6 secciones | Cubierto |
| Req. Storybook con los tres estados | — | — | Cubierto en código, sin caso declarado |
| NF — accesibilidad WCAG 2.1 AA | CT-015 (axe-core) | — | Cubierto, con la limitación conocida de axe/happy-dom |
| NF — backward-compatibility | CT-011, CT-012, CT-013 | — | Cubierto |
| NF — tipado booleano con default `false` | `Label.tsx:38-41` | — | Cubierto por construcción |

#### Hallazgos — Cobertura de escenarios en tests

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| **MEDIUM** | story.md:61-63 vs Label.test.tsx:87-92 (CT-010) y label.feature:52-55 (E2E-006) | El requerimiento «exclusión inteligente del asterisco» está redactado como comportamiento **automático** (detección de `role="group"/"radiogroup"/"checkboxgroup"` y `data-slot="radio"/"checkbox"`). Lo implementado y testeado es otro contrato: la prop opt-in `hideRequiredIndicator`. Ningún test monta un `Label isRequired` dentro de esos contenedores — y no podría pasar, porque `Label.tsx:64` decide únicamente por props. El resultado observable prometido (nunca doble indicador en un grupo) **no está garantizado**. La degradación está documentada en `design.md:117-130` y `testcases.md:63`, pero `story.md` nunca se actualizó, así que la historia cerraría prometiendo un comportamiento que el código no tiene. *Atenuante*: hoy ningún componente de la librería importa `Label`, por lo que la duplicación no se manifiesta. | Vía (a), sin código: reescribir el requerimiento de `story.md:61-63` en términos de `hideRequiredIndicator` y mover la detección por DOM a una historia sucesora (`design.md:121` ya la propone). Vía (b), más cara: implementar la detección y añadir un CT con `<div role="radiogroup"><Label isRequired>…</Label></div>`. |
| LOW | Label.test.tsx:39-46 (CT-004) y label.feature:34 (E2E-002) | AC-2 exige texto «en color danger». CT-004 declara explícitamente que no verifica color (happy-dom no resuelve custom properties) y solo comprueba `toBeVisible()`. E2E-002 lo verifica indirectamente comparando el color computado contra el label por defecto: probaría verde con cualquier color distinto, no específicamente con el token de error. | Opcional: comparar contra otro elemento que ya use `--ui-status-error` en la misma página (p. ej. el `HelperText isError` que `LabelDemo.tsx:101` renderiza). |
| LOW | Label.test.tsx:25-29 (CT-002) y label.feature:25 (E2E-001) | El paso «el asterisco comunica el estado requerido a lectores de pantalla» se verifica por la presencia de `aria-label="required"` sobre un `<span>` sin `role`. La presencia del atributo no equivale a exposición real. La aserción es un proxy del requisito. | Registrar como deuda de accesibilidad; converge con el hallazgo 2 del Tech-Lead. |
| LOW | Label.test.tsx:18-23 (CT-001) | El `Dado` de AC-1 incluye `htmlFor="email"` y el primer `Entonces` exige `for="email"`, pero CT-001 no lo afirma: la comprobación vive en CT-012, que renderiza sin `isRequired`. Queda cubierto conjuntamente por CT-012 y E2E-001. Hueco de forma, no de fondo. | Añadir la aserción de `for` a CT-001 para que el escenario principal quede íntegro en un único caso. |

#### Hallazgos — Cobertura en testcases.md

| Severidad | AC / Escenario | Descripción | Recomendación |
|-----------|----------------|-------------|---------------|
| LOW | IT-001, IT-002 | Entradas `[ ]` pendientes en «Test Cases Progress»; ninguna `[!]`. Ambos flujos quedan cubiertos de hecho por los 6 E2E. Causa estructural: `sddf.config.yaml` no declara generador `integration` (mismo patrón en STORY-030 y STORY-031). | Marcarlos como cubiertos por delegación a E2E con nota explícita, o retipificarlos. |
| LOW | Requerimiento «componente en Storybook» | Único requerimiento sin fila en la tabla de casos y sin entrada en el checklist. Satisfecho en código (7 stories), pero sin verificación visual registrada. | Añadir un caso EV y marcarlo tras comprobación manual en `apps/storybook`. |
| LOW | CT-014 | `Entonces` ambiguo y columna `Ref` vacía. El test implementado sí es inequívoco. | Fijar la redacción al contrato implementado y referenciar el principio «Testing IDs como API pública». |

**Veredicto:** needs-changes — los tres escenarios Gherkin están cubiertos de forma observable por 16 CT y 6 E2E, pero el requerimiento de exclusión inteligente se cerró con un contrato distinto al redactado, sin que la historia se actualizara para reflejar el cambio de alcance.

---

### Integración y Arquitectura (Integration-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | design.md:111 | Declara el token como `error-500` y la tabla Decisions no recoge la recalibración, pese a que el DoD IMPLEMENT pide documentar decisiones no previstas en `design.md`. | Actualizar el valor y añadir la decisión a la tabla. |
| LOW | design.md:57 | Cita `SidebarDemo.tsx`, inexistente; el código usa correctamente `layout/DemoSidebar.tsx`. | Corregir la ruta. |
| LOW | design.md — contrato `LabelProps` | `testId` ausente del contrato documentado. Superconjunto, no rompe nada. | Añadir la prop al contrato. |
| LOW | design.md:69 vs types.ts | `design.md` marca `children?` opcional; la implementación lo mantiene requerido. **La implementación es la correcta** (cambiarlo sería tocar la API existente); el diseño es el inexacto. | Corregir `design.md`. |
| LOW | semantic-light.css:53-57 y CHANGELOG | La lista de consumidores dice «cuatro»; el inventario real son 7 reglas — faltan `.ui-radio-group--invalid .ui-radio-group__legend` y `.ui-code-block__dot--red`. Solo la lista es incompleta; el código es correcto. Converge con el hallazgo 1 del Tech-Lead. | Completar la enumeración. |
| LOW | HelperText.css:20 | **Deuda preexistente con efecto visible**: conserva `--ui-palette-error-700` con fallback hardcodeado, la misma violación que la historia eliminó en el archivo hermano `Label.css`. Consecuencia: `LabelDemo.tsx` renderiza `Label isInvalid` (#cc2d2d) junto a `HelperText isError` (#a82424) — dos rojos distintos en el mismo bloque. | No bloquea. Conviene una historia de tokens que unifique los consumidores de error. |

**Conformidad verificada sin hallazgos:** todas las decisiones estructurales de `design.md` respetadas — `Label` se queda en `components/Input/`, `LabelProps` se extiende de forma puramente aditiva, modificadores BEM combinables, `ui-label--required` como hook semántico sin estilo propio, exclusión stateless conservando la clase de estado, función plana con `"use client"` y sin `any`. Los 7 «Contratos de Verificación» tienen CT asociado.

**La recalibración de `--ui-status-error` se validó en tres dimensiones:** capa correcta (solo `semantic-light.css`; ningún componente referencia primitivos — el refactor *eliminó* la única referencia directa); coherencia con `semantic-dark.css` (mantiene `error-400`, apropiado para fondo oscuro: la asimetría es la razón de ser de la capa semántica); e impacto sobre consumidores (barrido completo → 7 reglas en 4 archivos; seis son color de texto y todas suben a 5.28:1, la séptima es `background-color` decorativo sin requisito AA). No hay uso del token como fondo con texto encima.

**Trazabilidad:** sin referencias huérfanas. `AC-1/2/3`, `requerimiento exclusión`, `criterio backward-compat`, `criterio no funcional` y `requerimiento demo` resuelven todas a texto real de `story.md`/`design.md`.

**Veredicto:** approved — la arquitectura implementada es fiel a `design.md` en sus decisiones estructurales clave y el cambio de token está bien ubicado; los seis hallazgos son documentales o deuda preexistente.

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** `docs/policies/code-security-checklist.md` (24 reglas evaluadas — 15 deterministas + 9 semánticas). No existe `security-audit/assets/security-checklist.md` en el repo; no se aplicó baseline embebido.

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| — | — | — | Sin hallazgos de seguridad | — |

**Vector analizado y descartado con evidencia:** `Label.tsx:73` renderiza `children` como hijos JSX (React escapa texto, no interpreta markup) y `Label.tsx:68-71` asigna `htmlFor`/`id`/`className`/`data-testid` como atributos vía React, sin concatenación hacia HTML. Cero coincidencias de `dangerouslySetInnerHTML`, `innerHTML` o `document.write` en todo el alcance.

**Indexación dinámica segura** en `Label.tsx:47-48`: el prefijo literal `PLACEMENT_` impide alcanzar `Object.prototype`, es una lectura (no prototype pollution) y una clave inexistente cae en `undefined`, eliminada por `.filter(Boolean)`. `Label.css` y `semantic-light.css:58` solo cambian color, sin `url()`, `@import` ni `expression()`. `LabelPage.ts:49` usa `root.evaluate(fn)` con función, no string. Datos sintéticos correctos: dominio reservado `example.com`; `defaultValue="123"` es un valor de demo evidente.

**Veredicto:** approved — el cambio no introduce exposición de seguridad y ninguna regla arrojó evidencia en archivo:línea.

---

### Nota de Tamaño de Cambio

⚠️ Nota informativa: tamaño de cambio elevado (14 archivos modificados). Considera ejecutar /story-split antes de futuras historias similares para reducir el alcance. Esta nota es informativa y no afecta la decisión de este review.

---

### Cobertura de Casos de Prueba (testcases.md)

24 casos especificados (UT:0 / CT:16 / IT:2 / API:0 / E2E:6 / EV:0). Estado del checklist: 22 en `[x]`, 2 en `[ ]` (IT-001, IT-002), ninguno en `[!]`.

**Cobertura de ACs (Product-Owner-Reviewer):** AC-1, AC-2 y AC-3 cubiertos; el requerimiento de exclusión inteligente queda **parcial** (MEDIUM, ver arriba). Tres hallazgos LOW adicionales: IT-001/IT-002 pendientes por ausencia de generador `integration`, requerimiento de Storybook sin caso declarado, y redacción ambigua de CT-014 con `Ref` vacía.

**Trazabilidad de diseño (Integration-Reviewer):** sin referencias huérfanas; todas las referencias resuelven a texto real de `story.md`/`design.md`.

---

## Decisión final

**review-status: needs-changes**

Tres de los cuatro revisores aprobaron: Tech-Lead (LOW), Integration (LOW) y Security (ninguna, 24 reglas). El Product-Owner-Reviewer emitió `needs-changes` con **un único hallazgo MEDIUM**, y la evaluación del DoD CODE-REVIEW añade dos criterios en `❌` que son consecuencias mecánicas de ese mismo hallazgo, no defectos independientes.

**Ningún hallazgo bloqueante afecta al código de producción.** Los 16 tests de componente y los 6 escenarios E2E pasan, la suite completa está en 893 tests sin regresiones, la recalibración de `--ui-status-error` quedó verificada como correcta en capa, coherencia y consumidores, y el refactor eliminó una violación preexistente de la regla de tokens semánticos.

Lo que bloquea es que **`story.md` promete un comportamiento que el código no tiene**. El requerimiento de «exclusión inteligente del asterisco» está redactado como detección automática por `role`/`data-slot`, mientras lo implementado es la prop opt-in `hideRequiredIndicator`. La degradación fue una decisión de diseño deliberada y está documentada en `design.md` y `testcases.md` — pero la historia nunca se actualizó, así que cerraría afirmando una garantía inexistente: un consumidor que olvide pasar la prop verá el asterisco duplicado.

El atenuante es real: hoy ningún componente de la librería importa `Label`, así que la duplicación no se manifiesta. Pero el propósito del gate es que la historia describa lo entregado, y ahora mismo no lo hace.

**La corrección no requiere tocar código**: basta reescribir el requerimiento en términos de la prop y registrar la detección automática como historia sucesora, tal y como `design.md:121` ya propone.

Entre los 18 hallazgos LOW conviene destacar dos que nadie había registrado antes:

- **La recalibración del token afecta a más consumidores de los documentados**: son 7 reglas en 4 componentes, no 4. Y en `.ui-code-block__dot--red` el contraste **baja** (~4.6:1 → ~3.6:1). No incumple WCAG por ser un adorno decorativo sin función informativa, pero el radio de impacto declarado en el CHANGELOG y en el comentario CSS no coincide con el real.
- **`HelperText.css:20` conserva la misma violación de tokens que la historia acaba de eliminar en su archivo hermano**, con efecto visible: la propia página de demo muestra `Label isInvalid` y `HelperText isError` en dos rojos distintos.

---

## Siguiente acción

La historia retrocede a `READY-FOR-IMPLEMENT/DONE`. Consulta `fix-directives.md` para las instrucciones de corrección y vuelve a ejecutar `/story-code-review STORY-032` cuando estén aplicadas.

Recomendaciones opcionales para el mismo pase, no bloqueantes:

1. Completar la enumeración de consumidores del token en el comentario CSS y en el CHANGELOG, incluyendo la nota sobre `.ui-code-block__dot--red`.
2. Actualizar `design.md`: valor del token, decisión de recalibración, `testId` en el contrato, `children` requerido y la ruta del sidebar.
3. Añadir `readOnly` a la story `AllStates` para eliminar el warning de React en Storybook.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Definition of Done para el estado IMPLEMENT es satisfactorio | ✓ | — | `implement-report.md` cierra con «sin criterios en ❌», `$DOD_BLOQUEADO = false`. |
| 2 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Tech-Lead e Integration verifican: TypeScript strict sin `any`, cero dependencias nuevas, CSS plano con solo tokens semánticos (el refactor **eliminó** una violación preexistente), función plana, `"use client"`, `data-testid`/`testId`, BEM. El único ⚠️ es Prettier, deuda preexistente de todo el repositorio. |
| 3 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | Los tres escenarios Gherkin (AC-1, AC-2, AC-3) están cubiertos por 16 CT y 6 E2E; AC-3 reproduce literalmente la tabla `Ejemplos`. El hallazgo MEDIUM afecta a un **requerimiento**, no a un escenario Gherkin. |
| 4 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | `integration-report.md`: decisiones estructurales respetadas, extensión puramente aditiva, cambio de token en la capa correcta. Las seis desviaciones son documentales. |
| 5 | Sin hallazgo bloqueante de severidad HIGH o MEDIUM | ❌ | MEDIUM | Un hallazgo MEDIUM del Product-Owner-Reviewer. **Consecuencia del hallazgo #1 de `fix-directives.md`**, no un defecto independiente. |
| 6 | Sin tareas pendientes en `tasks.md` | ✓ | — | No existe `tasks.md` (la planificación usó `testcases.md`). |
| 7 | Metadatos frontmatter de `story.md` completos y correctos | ✓ | — | Frontmatter completo. Actualizado a `READY-FOR-IMPLEMENT/DONE` por esta revisión. |
| 8 | El reporte de revisión de código está creado o actualizado | ✓ | — | Este documento, generado el 2026-09-10. |
| 9 | Revisión de código aprobada (Review status approved) | ❌ | MEDIUM | `review-status: needs-changes`. **Consecuencia del hallazgo #1**, no un defecto independiente. |

**Resumen:** 7/9 criterios ✓ | 2 criterios ❌ (ambos consecuencia del único hallazgo MEDIUM)
