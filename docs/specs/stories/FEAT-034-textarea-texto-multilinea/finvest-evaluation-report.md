---
type: finvest-evaluation
story-id: FEAT-034
finvest-score: 4.33
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST

## Historia evaluada

> FEAT-034 — Textarea: texto multilínea con estados y validación

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Rol específico (desarrollador de formularios de contenido largo), acción y beneficio claros |
| Criterios de aceptación | 5 | Escenario principal + alternativo/error nombrados como `###` |
| Escenarios Gherkin | 5 | 3 bloques `gherkin` con Scenario Outline (`Ejemplos`) y `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 → continúa a INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Componente autónomo; no depende de otra historia no entregada |
| **N** – Negociable | 3 | Define props y comportamiento de auto-resize con cierto detalle técnico |
| **V** – Valiosa | 3 | Valor real (capturar texto largo accesible) pero developer-facing, no cuantificado |
| **E** – Estimable | 4 | Alcance claro y estimable |
| **S** – Small | 3 | 2 escenarios + 1 outline (2 filas); pequeña ideal |
| **T** – Testeable | 5 | Entonces verificables (aria-invalid, aria-describedby, atributos) + tabla |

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

- **N (3):** El detalle de `minRows`/`maxRows`/`disableAutosize` puede vivir en `design.md`; la historia gana negociabilidad si se centra en "multilínea con validación accesible".
- **V (3):** Considerar un beneficio medible en no funcionales (p. ej. reducción de errores de envío por validación inline).
- **S (3):** Tamaño adecuado; mantener el contador de caracteres y variantes visuales fuera de scope como ya está documentado.
