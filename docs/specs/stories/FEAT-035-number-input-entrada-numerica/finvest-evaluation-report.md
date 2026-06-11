---
type: finvest-evaluation
story-id: FEAT-035
finvest-score: 4.42
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST

## Historia evaluada

> FEAT-035 — Number Input: entrada numérica validada con stepper para cantidades de producto

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Rol de usuario real (comprador en el carrito), acción concreta y beneficio medible (cantidad válida sin errores) |
| Criterios de aceptación | 5 | Escenario principal + alternativo/error nombrados como `###` |
| Escenarios Gherkin | 5 | 2 bloques `gherkin` con valores concretos y `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 → continúa a INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Componente autónomo; testeable de forma aislada |
| **N** – Negociable | 3 | Requerimiento de API detallado (stepper, formatOptions, aria) |
| **V** – Valiosa | 4 | Valor de usuario final claro y cualitativamente observable (evitar errores de cantidad) |
| **E** – Estimable | 4 | Alcance acotado y estimable |
| **S** – Small | 4 | 2 escenarios, ~7 pasos; muy pequeña |
| **T** – Testeable | 4 | Gherkin con valores exactos y caso límite; sin tabla de Ejemplos |

**INVEST_Score = (4 + 3 + 4 + 4 + 4 + 4) / 6 = 3.83 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 3 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 4 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.42 / 5.0
**FINVEST Decisión:** APROBADA

---

## Comentarios y Recomendaciones

- **N (3):** El bloque "Comportamiento, accesibilidad y API" es extenso; trasladar el detalle de implementación (formatOptions, PageUp/PageDown) a `design.md` y dejar la intención en la historia.
- **T (4→5):** Para llegar a 5, añadir un Scenario Outline con tabla de Ejemplos para los casos de clamp (valor < min, valor > max, decimal) con datos concretos.
