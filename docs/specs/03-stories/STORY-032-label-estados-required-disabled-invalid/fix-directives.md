---
type: fix-directives
story: STORY-032
title: "Fix Directives: STORY-032"
review-status: needs-changes
date: 2026-09-10
max-severity: MEDIUM
based-on: code-review-report.md
---

# Fix Directives: STORY-032

## Resumen de bloqueantes

- **Story:** STORY-032 — Label — estados required, disabled e invalid
- **Review status:** needs-changes
- **Severidad máxima:** MEDIUM
- **Total de hallazgos bloqueantes:** 3 (1 de agente + 2 consecuencias en el DoD)

> **Los tres hallazgos tienen una única causa.** El #1 es el defecto real; el #2 y el #3 son sus consecuencias mecánicas en el checklist del DoD (no puede haber «cero hallazgos MEDIUM» ni «revisión aprobada» mientras el #1 siga abierto). **Corregir el #1 cierra los tres.** No busques tres arreglos distintos.

## Instrucciones de corrección

| # | Archivo:Línea | Dimensión | Severidad | Hallazgo | Acción requerida |
|---|---------------|-----------|-----------|----------|-----------------|
| 1 | `docs/specs/03-stories/STORY-032-label-estados-required-disabled-invalid/story.md:61-63` | requirements-coverage | MEDIUM | El requerimiento «exclusión inteligente del asterisco» está redactado como comportamiento **automático**: el asterisco «NO debe mostrarse cuando el `Label` está asociado a un contenedor con `role="group"`, `role="radiogroup"` o `role="checkboxgroup"`, ni cuando el control tiene `data-slot="radio"` o `data-slot="checkbox"`». Lo implementado y testeado (CT-010, E2E-006) es un contrato distinto: la prop opt-in `hideRequiredIndicator`, que el consumidor debe pasar explícitamente. `Label.tsx:64` decide únicamente por props, así que ningún test podría montar un `Label isRequired` dentro de esos contenedores y ver desaparecer el asterisco. El resultado observable prometido —nunca doble indicador en un grupo— no está garantizado. La degradación **sí** está documentada en `design.md:117-130` y `testcases.md:63`, pero `story.md` nunca se actualizó, de modo que la historia cerraría prometiendo un comportamiento que el código no tiene. | Aplicar la vía **(a)**, que es la coherente con la decisión ya tomada y **no requiere tocar código**: reescribir el requerimiento de `story.md:61-63` en términos de la prop `hideRequiredIndicator`, describiendo el contrato real (el consumidor de grupo suprime el indicador explícitamente), y registrar la detección automática por `role`/`data-slot` como historia sucesora, tal y como `design.md:121` ya propone. Alternativa **(b)**, más cara: implementar la detección descrita con inspección del DOM y añadir un CT que renderice `<div role="radiogroup"><Label isRequired>…</Label></div>` afirmando la ausencia del asterisco — esto reabriría una decisión de diseño ya cerrada. |
| 2 | `docs/policies/definition-of-done-story.md:99` | DoD-CODE-REVIEW | MEDIUM | Criterio «Sin hallazgo bloqueante de severidad HIGH o MEDIUM» no cumplido. | Consecuencia directa del hallazgo #1. Se cierra al corregirlo; no requiere acción propia. |
| 3 | `docs/policies/definition-of-done-story.md:103` | DoD-CODE-REVIEW | MEDIUM | Criterio «Revisión de código aprobada (Review status approved)» no cumplido. | Consecuencia directa del hallazgo #1. Se cierra al reejecutar el review tras corregirlo; no requiere acción propia. |

## Lista blanca de archivos permitidos para modificar

Los siguientes archivos pueden ser modificados al aplicar las correcciones:

- `docs/specs/03-stories/STORY-032-label-estados-required-disabled-invalid/story.md` — hallazgo #1

> Los hallazgos #2 y #3 apuntan a `docs/policies/definition-of-done-story.md` solo como referencia del criterio incumplido. **Ese archivo NO debe modificarse**: es la política del proyecto, no el objeto de la corrección.

No deben modificarse archivos fuera de esta lista sin previa aprobación.

## Ciclo de corrección

1. Aplica la corrección indicada en el hallazgo #1.
2. Limita los cambios a los archivos de la lista blanca.
3. Re-ejecuta `/story-code-review STORY-032`.
4. Si el resultado es `approved`, la historia avanza a READY-FOR-VERIFY.

## Nota sobre el código implementado

**Ningún hallazgo bloqueante afecta al código de producción.** Los tres revisores restantes aprobaron: Tech-Lead (LOW), Integration (LOW) y Security (ninguna, 24 reglas evaluadas). Los 16 tests de componente y los 6 escenarios E2E pasan, la suite completa está en 893 tests sin regresiones, y la recalibración de `--ui-status-error` quedó verificada como correcta en capa, coherencia con el tema oscuro e impacto sobre los consumidores.

Lo que bloquea es exclusivamente que el texto de la historia promete un comportamiento que el diseño decidió no implementar.
