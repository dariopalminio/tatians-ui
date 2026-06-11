---
type: finvest-evaluation
story-id: FEAT-039
finvest-score: 4.08
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST

## Historia evaluada

> FEAT-039 — Dropdown: menú contextual de acciones

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Rol específico (desarrollador frontend que integra tatians-ui), acción y beneficio claros |
| Criterios de aceptación | 5 | Escenario principal + 2 alternativos nombrados como `###` |
| Escenarios Gherkin | 5 | 3 bloques `gherkin` con `Y`/`Pero` y aserciones ARIA concretas |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 → continúa a INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Usa Button como trigger (ya entregado, FEAT-002); composición desacoplada |
| **N** – Negociable | 3 | Define anatomía de composición y props con detalle técnico |
| **V** – Valiosa | 3 | Base para navbar/overflow; valor developer-facing, no cuantificado |
| **E** – Estimable | 3 | Panel flotante + gestión de foco + teclado + typeahead añaden incertidumbre |
| **S** – Small | 2 | 3 escenarios con pasos compuestos (varios `Cuando/Entonces` por escenario, >10 pasos) |
| **T** – Testeable | 4 | Entonces verificables (role=menu, aria-expanded, foco); sin tabla de Ejemplos |

**INVEST_Score = (4 + 3 + 3 + 3 + 2 + 4) / 6 = 3.17 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 3 / 5
**V – Valiosa:** 3 / 5
**E – Estimable:** 3 / 5
**S – Small:** 2 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.08 / 5.0
**FINVEST Decisión:** APROBADA (marginal — vigilar tamaño)

---

## Comentarios y Recomendaciones

- **S (2) — atención:** Es la historia más grande del lote. El escenario principal combina dos ciclos `Cuando/Entonces` (abrir + seleccionar). Recomendación: si en planning crece, aplicar `/story-split` separando: (a) abrir/cerrar + seleccionar acción, (b) navegación por teclado/typeahead + a11y. Por ahora es aceptable como una sola historia cohesiva.
- **E (3):** La gestión de foco, cierre por clic-fuera y typeahead pueden requerir un pequeño spike; documentarlo en `design.md` para firmar la estimación.
- **N (3):** Trasladar la anatomía de composición (`Dropdown.Trigger`/`Menu`/`Item`) y el ejemplo de uso a `design.md`; mantener en la historia el qué/para qué.
- **V (3):** Anclar un beneficio observable (acciones de overflow accesibles en tablas/navbar) en no funcionales.
