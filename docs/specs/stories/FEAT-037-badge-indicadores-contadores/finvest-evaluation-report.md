---
type: finvest-evaluation
story-id: FEAT-037
finvest-score: 4.33
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST

## Historia evaluada

> FEAT-037 — Badge: indicadores y contadores superpuestos

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Rol específico (desarrollador de listas/tablas/menús), acción y beneficio claros |
| Criterios de aceptación | 5 | Escenario principal + alternativo nombrados como `###` |
| Escenarios Gherkin | 5 | 3 bloques `gherkin` con `Pero` y Scenario Outline (`Ejemplos`) |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 → continúa a INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Componente autónomo que envuelve un hijo; sin bloqueos |
| **N** – Negociable | 3 | Enumera props y patrón de clases BEM con detalle |
| **V** – Valiosa | 3 | Valor de data-display claro pero developer-facing, no cuantificado |
| **E** – Estimable | 4 | Alcance acotado y estimable |
| **S** – Small | 3 | 2 escenarios + 1 outline (3 filas); pequeña ideal en el borde |
| **T** – Testeable | 5 | Entonces verificables (texto "99+", clases, color) + tabla de datos |

**INVEST_Score = (4 + 3 + 3 + 4 + 3 + 5) / 6 = 3.67 / 5.0**

---

## Resultado Final

**F – Formato:** 5.00 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 3 / 5
**V – Valiosa:** 3 / 5
**E – Estimable:** 4 / 5
**S – Small:** 3 / 5
**T – Testeable:** 5 / 5

**FINVEST Score:** 4.33 / 5.0
**FINVEST Decisión:** APROBADA

---

## Comentarios y Recomendaciones

- **N (3):** Evitar fijar el patrón de clases BEM (`ui-badge--<color>`) en los `Entonces`; preferir aserciones de comportamiento/visibilidad y dejar las clases a `design.md` para no acoplar la historia a la implementación.
- **V (3):** Anclar un beneficio observable (p. ej. visibilidad inmediata de pendientes) en no funcionales.
- **S (3):** Tamaño correcto; `showOutline` y animaciones bien diferidos a fuera de scope.
