---
type: finvest-evaluation
story-id: STORY-037
finvest-score: 4.50
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST (re-evaluación tras /story-improve)

## Historia evaluada

> STORY-037 — Badge: indicadores y contadores superpuestos

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Rol específico, acción y beneficio claros |
| Criterios de aceptación | 5 | Escenario principal + alternativo + Scenario Outline nombrados como `###` |
| Escenarios Gherkin | 5 | 3 bloques `gherkin` con `Pero` y `Ejemplos` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Δ | Observación |
|-----------|:-----------:|:-:|-------------|
| **I** – Independencia | 4 | = | Componente autónomo que envuelve un hijo |
| **N** – Negociable | 4 | ▲ +1 | Gherkin desacoplado de clases BEM; props/clases → `design.md` |
| **V** – Valiosa | 4 | ▲ +1 | Beneficio observable (detectar novedades de un vistazo) |
| **E** – Estimable | 4 | = | Alcance acotado |
| **S** – Small | 3 | = | 2 escenarios + outline; pequeña ideal |
| **T** – Testeable | 5 | = | Outline con tabla de datos; aserciones de comportamiento observable |

**INVEST_Score = (4 + 4 + 4 + 4 + 3 + 5) / 6 = 4.00 / 5.0**

---

## Resultado Final

**FINVEST Score:** 4.50 / 5.0  (previo: 4.33)
**FINVEST Decisión:** APROBADA

---

## Comentarios y Recomendaciones

- N y V resueltas. Los `Entonces` ahora aseveran color/posición observables en lugar de nombres de clase, desacoplando la spec de la implementación sin perder testeabilidad.
