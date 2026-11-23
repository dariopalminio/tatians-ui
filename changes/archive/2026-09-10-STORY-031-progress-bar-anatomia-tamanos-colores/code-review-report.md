---
type: code-review-report
story: STORY-031
title: "Code Review Report: ProgressBar — anatomía compuesta, tamaños y colores"
review-status: approved
date: 2026-09-10
max-severity: LOW
reviewers:
  - tech-lead-reviewer
  - product-owner-reviewer
  - integration-reviewer
  - security-reviewer
---

<!-- Referencias -->
[[STORY-031-progress-bar-anatomia-tamanos-colores]]

# Code Review Report: STORY-031

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | STORY-031 — ProgressBar — anatomía compuesta, tamaños y colores |
| Review status | approved |
| Severidad máxima detectada | LOW |
| Revisores | Tech-Lead-Reviewer, Product-Owner-Reviewer, Integration-Reviewer, Security-Reviewer |
| testcases.md | ✓ analizado (28 casos — UT:0/CT:19/IT:2/API:0/E2E:7/EV:0) |
| Fecha | 2026-09-10 |

### Severidad por dimensión

| Dimensión | Severidad | Hallazgos |
|---|---|---|
| Calidad de Código | LOW | 5 |
| Cobertura de Requisitos | LOW | 7 (3 en tests + 4 en testcases.md) |
| Integración y Arquitectura | LOW | 6 (5 conformidad + 1 trazabilidad) |
| Seguridad | ninguna | 0 (24 reglas evaluadas) |
| DoD CODE-REVIEW | ninguna | 0 criterios incumplidos |

---

## Hallazgos por dimensión

### Calidad de Código (Tech-Lead-Reviewer)

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | packages/ui/src/components/ProgressBar/types.ts:17-24 | `ProgressBarContextValue` publica `size` y `color`, pero ningún sub-componente los consume: `ProgressBarOutput` sólo lee `value`, y `Track` / `Fill` no usan el contexto. Son datos muertos que además engordan las dependencias del `useMemo` en `ProgressBar.tsx:70-73`. Puede ser reserva deliberada: `design.md:75-78` prescribe exactamente esa forma del contexto. | Confirmar con el autor si `size`/`color` quedan como reserva para STORY-032 o pueden eliminarse; no eliminar en silencio durante esta revisión. |
| LOW | packages/ui/src/components/ProgressBar/ProgressBar.tsx:68 | El clamp `Math.max(0, Math.min(100, value))` **no protege contra `NaN`**: con `value={NaN}` se emite `aria-valuenow="NaN"` y `--ui-progress-bar-value: NaN%` (ARIA inválido). La postura defensiva es asimétrica: `size` y `color` sí se validan en runtime para consumidores JS (líneas 56-66), `value` no. | Opcional: `const safeValue = Number.isFinite(value) ? Math.max(MIN_VALUE, Math.min(MAX_VALUE, value)) : MIN_VALUE;`, con `console.warn` en dev igual que las otras props. |
| LOW | packages/ui/src/components/ProgressBar/ProgressBar.css:8 | Los tokens de componente se declaran sólo en `:root`, mientras los hermanos más cercanos usan `:root, [data-theme="light"], [data-theme="dark"]` (`Spinner.css:8`, `Skeleton.css:8`). Con el `ThemeProvider` actual (fija `data-theme` en `<html>`, el propio `:root`) el resultado es idéntico; sólo divergiría si un consumidor scopea el tema en un subárbol. `Input.css:6` usa el mismo patrón que ProgressBar, así que no hay precedente único. | Opcional: alinear con `Spinner.css` por ser el hermano más próximo, o dejarlo si se asume que el tema vive siempre en `<html>`. |
| LOW | packages/ui/src/components/ProgressBar/ProgressBar.stories.tsx:80,100,122,142 | Las stories `Sizes`, `Colors`, `RangeEdges` y `WithExternalLabel` declaran `args` que su `render: () => …` ignora por completo; los controles de `value`/`size`/`color` de `argTypes` no tienen efecto en esas stories. | Opcional: consumir `args` en el `render` con spread, o comentar que son stories de catálogo y los controles no aplican. |
| LOW | apps/react-demo/test/e2e/pages/ProgressBarPage.ts:60-69 | `fillRatioPercent` devuelve el centinela `-1` cuando falta el `boundingBox` o el track mide 0. El step de `progress-bar.steps.ts:33-37` lo interpretará como comparación de rango fallida, con un mensaje opaco (`expected -1 to be >= 57`) que oculta la causa real. | Opcional: lanzar `throw new Error("…track/fill sin boundingBox…")` en lugar del centinela (lanzar no es assertar, no viola `bdd-no-assert-in-page-object`). |

**Veredicto:** approved — el componente sigue fielmente los patrones ya establecidos en el repo (compound con `Object.assign` + contexto como `Switch`, validación defensiva de variantes y tokens semánticos como `Spinner`, BEM y `data-testid` como API pública), no introduce dependencias, secretos, duplicación relevante ni riesgos de performance.

---

### Cobertura de Requisitos (Product-Owner-Reviewer)

#### Trazabilidad AC → tests

| AC / Requerimiento | Escenario Gherkin | Cobertura | Estado |
|---|---|---|---|
| AC-1 | Anatomía completa con `value={60}`, Output, ARIA y defaults md/primary | CT-001, CT-002, CT-003, CT-005, CT-009…CT-015, CT-017, CT-018 · E2E-001, E2E-006 | Cubierto |
| AC-2 | Sin Label visible, con `aria-label` | CT-004 · E2E-002 | Cubierto |
| AC-3 | Scenario Outline — tamaños `sm`/`md`/`lg` | CT-006, CT-007, CT-008 · E2E-003/004/005 (3 ejemplos) | Cubierto |
| Req. demo | Ejemplo en la aplicación demo | `ProgressBarDemo.tsx` + `pages/ProgressBarPage.tsx` + `Route` (`App.tsx:57`) + `DemoSidebar.tsx:106`; los 7 E2E navegan a `/progress-bar` | Cubierto |
| Req. Storybook | Ejemplo en Storybook | `ProgressBar.stories.tsx` con 6 stories | Cubierto por artefacto, sin caso en `testcases.md` |
| No funcional — accesibilidad | `role`, `aria-value*`, `aria-label`/`aria-labelledby` | CT-001, CT-004, CT-005, CT-019 (axe-core) · E2E-001, E2E-002 | Cubierto |
| No funcional — transición CSS sin JS | Animación por transición CSS | E2E-007 (lee `transitionProperty`/`transitionDuration` del computed style) | Cubierto |
| No funcional — tipado strict | Valores inválidos → error de compilación | Sin test ni caso (garantía de tipos unión) | Ver hallazgos |
| No funcional — BEM | `ui-progress-bar`, `__track`, `__fill`, `__output`, `--{size}`, `--{color}` | CT-001, CT-006…CT-014 · E2E-001/003/004/005/006 | Cubierto |

#### Hallazgos — Cobertura de escenarios en tests

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | packages/ui/src/components/ProgressBar/ProgressBar.test.tsx:29 | AC-1, paso «aplica el tamaño "md" por defecto»: la mitad del color sí se verifica (CT-010 renderiza sin `color` y asserta `ui-progress-bar--primary`), pero **el tamaño por defecto no**. CT-001 es el único test que omite `size` y sólo asserta `ui-progress-bar`, no `ui-progress-bar--md`; CT-007 pasa `size="md"` explícito y E2E-001 apunta a `progress-bar-anatomy`, que declara `size="md"` explícito. Ningún assert observa el default. | Añadir `expect(root).toHaveClass("ui-progress-bar--md")` a CT-001. |
| LOW | packages/ui/src/components/ProgressBar/ProgressBar.test.tsx:90 | AC-1, paso «importo ProgressBar y Label» / «incluyendo Label»: ningún test ni ejemplo del demo compone el `Label` real de la librería (`Input/Label.tsx`, el que `design.md:21` dice reutilizar). CT-005 usa un `<label id="lbl">` nativo. El comportamiento observable (nombre accesible vía `aria-labelledby`) queda verificado de forma equivalente: el hueco es de fidelidad al Gherkin, no de comportamiento. | Sustituir el `<label>` nativo de CT-005 por el `Label` de la librería, o añadir un ejemplo con `Label` en `ProgressBarDemo.tsx`. |
| LOW | packages/ui/src/components/ProgressBar/ProgressBar.test.tsx:0 | Criterio no funcional de tipado: no hay aserción de nivel de tipos (p. ej. `@ts-expect-error` sobre `size="xl"`). La garantía existe por los tipos unión, pero no está verificada. | Opcional: añadir un test de tipos con `// @ts-expect-error`. |

#### Hallazgos — Cobertura en testcases.md

| Severidad | AC / Escenario | Descripción | Recomendación |
|-----------|----------------|-------------|---------------|
| LOW | Requerimiento «componente en Storybook» | Ningún caso de `testcases.md` lo referencia (no hay casos EV ni manuales). El artefacto existe, pero `implement-report.md` marca la verificación visual como no realizada. | Añadir un caso EV/manual y verificarlo antes de VERIFY. |
| LOW | No funcional — tipado strict | `testcases.md` no incluye ningún caso con `Ref` al criterio de tipado. | Añadir un caso de tipos o declararlo explícitamente como no automatizable en «Notas de cobertura». |
| LOW | AC-1 (CT-001) | `testcases.md:33` describe la custom property sobre el `Fill`, mientras el test implementado y `design.md` la sitúan en el root. Ya registrada como discrepancia 1 en `implement-report.md`, pero la redacción sigue sin corregirse. | Corregir la redacción de CT-001 para que cite el root. |
| LOW | IT-001, IT-002 | Entradas pendientes `[ ]` en «Test Cases Progress» (`testcases.md:93-94`). Ninguna entrada `[!]`. Ambos flujos quedan cubiertos de facto por los 7 E2E; la causa es la ausencia de un `test_generator` de tipo `integration` en `sddf.config.yaml`. | Marcar los IT como cubiertos por E2E con nota explícita, o declarar el generador faltante. |

**Veredicto:** approved — los tres ACs derivados y ambos requerimientos están cubiertos de forma observable por 19 CT y 7 E2E, incluidos los tres ejemplos del Scenario Outline; los únicos huecos son aserciones débiles o menores que no comprometen el comportamiento esperado.

---

### Integración y Arquitectura (Integration-Reviewer)

#### Hallazgos — Conformidad estructural

| Severidad | Archivo:Línea | Descripción | Recomendación |
|-----------|---------------|-------------|---------------|
| LOW | design.md:79 · packages/ui/src/components/ProgressBar/types.ts:17-24 | `ProgressBarContextValue` en `design.md` declara `trackId?: string`; la implementación omite el campo. Es opcional, interno y no lo consume ningún sub-componente, así que no rompe ningún contrato público. | Eliminar `trackId` de la interfaz en `design.md` o documentarlo como diferido a STORY-032. |
| LOW | design.md:61 · packages/ui/src/index.ts:215-226 | `design.md` dice que el barrel exporta «`ProgressBar` y `ProgressBarProps`»; la implementación exporta además `ProgressBarTrack`, `ProgressBarFill`, `ProgressBarOutput` y sus 4 tipos de props. La superficie es mayor que la diseñada, pero es exactamente la forma del bloque hermano de `Switch`, la convención real del proyecto. | Actualizar la fila de `packages/ui/src/index.ts` en `design.md`. |
| LOW | design.md:36 vs design.md:240 · ProgressBarOutput.tsx:12 | Goals sigue afirmando que el Output usa `Intl.NumberFormat`, mientras Risks resuelve explícitamente `${Math.round(value)}%` — que es lo implementado. Inconsistencia interna del propio documento. | Corregir la línea de Goals. |
| LOW | design.md:21 · ProgressBarDemo.tsx, ProgressBar.stories.tsx:145 | Context afirma que el `Label` existente «se reutiliza sin modificación», pero ninguna pieza lo usa: el demo resuelve el nombre accesible con `aria-label` y la story `WithExternalLabel` usa un `<label>` nativo. No hay fila de `Label` en Components Affected. | Retirar la mención de `design.md` o añadir un ejemplo que use el `Label` de la librería con `aria-labelledby`. |
| LOW | design.md:65 | (Desviación ya decidida; se reporta sólo porque el documento sigue sin corregirse) La fila de sidebar cita `apps/react-demo/src/components/SidebarDemo.tsx`, fichero inexistente; el sidebar real y correctamente modificado es `apps/react-demo/src/layout/DemoSidebar.tsx:106`. | Corregir la ruta en `design.md`. |

**Conformidad verificada sin hallazgos:** 16/16 filas de «Components Affected» materializadas, sin componentes nuevos sin documentar; contratos `ProgressBarProps`/`TrackProps`/`FillProps`/`OutputProps` con las firmas exactas del diseño y los defaults respetados; contrato ARIA completo y las 13 clases BEM coincidiendo 1-a-1 con el CSS; la decisión estructural clave (`--ui-progress-bar-value` en el root, `Fill` stateless) implementada tal cual; principios de la constitución cumplidos (CSS plano, sólo tokens semánticos —todos verificados como existentes—, cero dependencias, funciones planas, `"use client"`, `testId`, PascalCase, `prefers-reduced-motion`); consistencia total con los hermanos; e integración demo/E2E correcta, con los steps delegando en el Page Object (`bdd-no-page-in-given-when` cumplido).

#### Hallazgos — Trazabilidad de diseño en testcases.md

| Severidad | Test Case ID | Descripción | Recomendación |
|-----------|--------------|-------------|---------------|
| LOW | CT-001 | (Desviación ya decidida, pendiente de corrección documental) El «Entonces» ubica `--ui-progress-bar-value` en el `Fill`; `design.md` la centraliza en el root, que es lo implementado y lo que ya asumían CT-002/CT-017/CT-018. La referencia `AC-1` en sí es válida. | Reescribir el «Entonces» de CT-001 como «el root expone `--ui-progress-bar-value: 60%`». |

Sin referencias huérfanas: `AC-1`/`AC-2`/`AC-3` corresponden a los tres escenarios de `story.md` con la misma nomenclatura usada en `design.md`; IT-001/IT-002 llevan referencia de diseño válida a «Components Affected»; CT-019 y E2E-007 referencian criterios no funcionales que existen en `story.md`.

**Veredicto:** approved — la arquitectura implementada reproduce fielmente componentes, contratos, clases BEM, tokens y decisiones estructurales de `design.md`; los únicos hallazgos son inexactitudes documentales sin impacto funcional ni de integración.

---

### Seguridad (Security-Reviewer)

**Fuentes de checklist:** `docs/policies/code-security-checklist.md` (24 reglas evaluadas — 15 deterministas `sec-*` + 9 semánticas). No se encontró `security-audit/assets/security-checklist.md` bajo `skills/`, `.claude/skills/`, `.agents/skills/` ni `.github/skills/`; no se aplicó baseline embebido porque la fuente de política sí produjo reglas.

| Severidad | Archivo:Línea | Regla | Descripción | Recomendación |
|-----------|---------------|-------|-------------|---------------|
| — | — | — | Sin hallazgos de seguridad | — |

**Vector específico analizado y descartado con evidencia — inyección de CSS por custom property inline:** `ProgressBar.tsx:84-86` construye `{"--ui-progress-bar-value": `${safeValue}%`}`. La cadena se arma **después** del clamp de `ProgressBar.tsx:68`, y `value` está tipado `number` en `types.ts:32` bajo TypeScript strict. Cualquier entrada no numérica (consumidor JS sin tipos) colapsa a `NaN`, produciendo como máximo `"NaN%"`. No existe camino por el que caracteres de control CSS (`;`, `}`, `url(`) sobrevivan hasta la declaración; además React aplica las custom properties vía `CSSStyleDeclaration.setProperty`, que no permite escapar de la declaración.

Verificaciones adicionales sin coincidencias: sin `innerHTML`, `dangerouslySetInnerHTML`, `document.write`, `eval`, `fetch` ni acceso a `localStorage`; el `locator.evaluate()` de `pages/ProgressBarPage.ts:53,82` recibe una función, no una cadena de código, y no interpola input externo; el único `process.env` es el guard `NODE_ENV !== "production"` y los `console.warn` sólo emiten el valor inválido de `size`/`color`; sin secretos, sin rutas absolutas, sin dependencias de runtime nuevas.

**Veredicto:** approved — el cambio no introduce exposición de seguridad y ninguna regla determinista ni semántica arrojó evidencia en archivo:línea.

---

### Nota de Tamaño de Cambio

⚠️ Nota informativa: tamaño de cambio elevado (19 archivos modificados). Considera ejecutar /story-split antes de futuras historias similares para reducir el alcance. Esta nota es informativa y no afecta la decisión de este review.

---

### Cobertura de Casos de Prueba (testcases.md)

28 casos especificados (UT:0 / CT:19 / IT:2 / API:0 / E2E:7 / EV:0). Estado del checklist «Test Cases Progress»: 26 en `[x]`, 2 en `[ ]` (IT-001, IT-002), ninguno en `[!]`.

**Cobertura de ACs (Product-Owner-Reviewer):** los tres ACs y ambos requerimientos están cubiertos; 4 hallazgos LOW — el requerimiento de Storybook sin caso registrado, el criterio de tipado sin caso ni `Ref`, la redacción de CT-001 desalineada con el root, e IT-001/IT-002 pendientes por ausencia de generador `integration`.

**Trazabilidad de diseño (Integration-Reviewer):** sin referencias huérfanas. Un único hallazgo LOW, el mismo CT-001. Los casos IT llevan referencia de diseño válida a «Components Affected».

---

## Decisión final

**review-status: approved**

Los cuatro revisores emitieron `approved`. La severidad máxima consolidada es **LOW** (Tech-Lead LOW, Product-Owner LOW, Integration LOW, Security ninguna) y la evaluación del DoD CODE-REVIEW no produjo ningún criterio en `❌`. No existe ningún hallazgo de severidad HIGH o MEDIUM que bloquee el merge.

Los 18 hallazgos LOW se reparten en tres grupos. El más numeroso son **inexactitudes documentales de `design.md` y `testcases.md`** (7 hallazgos): la redacción de CT-001 que sitúa la custom property en el `Fill`, el `trackId` diseñado y no implementado, el barrel export descrito de forma incompleta, la contradicción interna sobre `Intl.NumberFormat` entre Goals y Risks, la mención al `Label` que ninguna pieza usa, y la ruta obsoleta del sidebar. Todas describen el documento, no el código: la implementación siguió en cada caso la decisión vigente.

El segundo grupo son **aserciones que podrían reforzarse** (el tamaño `md` por defecto no está asertado en ningún test, el `Label` de la librería no se compone en ninguna prueba, el criterio de tipado no tiene verificación de nivel de tipos). El tercero son **mejoras opcionales de código**: el contexto publica `size`/`color` que nadie consume, el clamp no protege contra `NaN`, los `args` ignorados en cuatro stories, el selector de tokens divergente del hermano `Spinner`, y el centinela `-1` del Page Object que produce un mensaje de fallo opaco.

De todos ellos, el único con consecuencia funcional observable —aunque en un caso de uso que TypeScript ya impide— es el clamp sin guarda de `NaN`: un consumidor JavaScript sin tipos que pase `NaN` obtendría `aria-valuenow="NaN"`, que es ARIA inválido. Merece atención porque el componente sí valida defensivamente `size` y `color` para ese mismo público, de modo que la postura es asimétrica.

---

## Siguiente acción

La historia queda en `CODE-REVIEW/DONE` y está lista para la fase de verificación: ejecuta `/story-verify STORY-031`.

Recomendaciones opcionales, no bloqueantes para esta historia:

1. Corregir las inexactitudes de `design.md` (ruta del sidebar, `trackId`, barrel export, `Intl.NumberFormat` en Goals, mención al `Label`) y la redacción de CT-001 en `testcases.md`.
2. Añadir a CT-001 la aserción del tamaño por defecto (`ui-progress-bar--md`), el hueco de cobertura más concreto.
3. Considerar la guarda de `NaN` en el clamp, por coherencia con la validación de `size`/`color`.

---

## Cumplimiento DoD — Fase CODE-REVIEW

| # | Criterio | Estado | Severidad | Evidencia |
|---|----------|--------|-----------|-----------|
| 1 | Definition of Done para el estado IMPLEMENT es satisfactorio | ✓ | — | `implement-report.md` cierra con «sin criterios en ❌», `$DOD_BLOQUEADO = false`. Los ⚠️ registrados son deuda preexistente del repositorio, no de esta historia. |
| 2 | Se cumplen los estándares del proyecto (`constitution.md`) | ✓ | — | Tech-Lead e Integration verifican: TypeScript strict sin `any`, cero dependencias nuevas, CSS plano con sólo tokens semánticos (todos verificados como existentes), funciones planas, `"use client"`, `data-testid`/`testId`, BEM y WCAG 2.1 AA (CT-019 con axe-core, 0 violaciones). |
| 3 | Cada escenario Gherkin tiene correspondencia en el código | ✓ | — | `product-owner-report.md`: los 3 escenarios (principal, `aria-label`, outline de 3 tamaños) mapean a 19 CT y 7 E2E; sin steps indefinidos ni ambiguos. |
| 4 | Los componentes respetan la arquitectura de `design.md` | ✓ | — | `integration-report.md`: 16/16 filas de «Components Affected» materializadas, contratos de interfaz con firmas exactas, 13 clases BEM 1-a-1, y la decisión estructural clave (custom property en el root) implementada tal cual. Las cinco desviaciones son documentales (LOW). |
| 5 | Sin hallazgo bloqueante de severidad HIGH o MEDIUM | ✓ | — | Severidad máxima consolidada de los cuatro agentes: LOW. |
| 6 | Sin tareas pendientes en `tasks.md` | ✓ | — | No existe `tasks.md` para esta historia (la planificación usó `testcases.md`); no hay tareas pendientes que verificar. |
| 7 | Metadatos frontmatter de `story.md` completos y correctos con status y substatus actualizados | ✓ | — | Frontmatter con `type`, `id`, `slug`, `title`, `status`, `substatus`, `parent: EPIC-002-fundation`, `created`, `updated`, `related: [STORY-032]`. Actualizado a `CODE-REVIEW/DONE` por esta revisión. |
| 8 | El reporte de revisión de código (`code-review-report.md`) está creado o actualizado | ✓ | — | Este documento, generado el 2026-09-10. |
| 9 | Revisión de código aprobada (Review status approved) | ✓ | — | `review-status: approved` en el frontmatter de este reporte. |

**Resumen:** 9/9 criterios ✓
