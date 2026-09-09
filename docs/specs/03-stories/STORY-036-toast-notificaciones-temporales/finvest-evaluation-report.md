---
type: finvest-evaluation
story-id: STORY-036
finvest-score: 4.15
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST

## Historia evaluada

> STORY-036 — Toast: notificaciones temporales de feedback

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 4 | Estructura completa y correcta, pero el rol ("usuaria de una aplicación") es algo genérico |
| Criterios de aceptación | 5 | Escenario principal + alternativo nombrados como `###` |
| Escenarios Gherkin | 4 | 2 bloques `gherkin` bien formados con `Y`; sin tabla de Ejemplos ni `Pero` |

**F_score = (4 × 0.4) + (5 × 0.3) + (4 × 0.3) = 4.30 / 5.0**

✅ F_score ≥ 2.5 → continúa a INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Componente de presentación autónomo; el provider/cola queda fuera de scope |
| **N** – Negociable | 4 | Variantes/timeout descritos como intención en notas; abierto a conversación |
| **V** – Valiosa | 4 | Valor de UX claro y observable (feedback no bloqueante de acciones) |
| **E** – Estimable | 4 | Alcance del componente base bien acotado |
| **S** – Small | 4 | 2 escenarios, 4 pasos cada uno; muy pequeña |
| **T** – Testeable | 4 | Entonces verificables (role, aria-live, auto-dismiss); sin tabla de datos |

**INVEST_Score = (4 + 4 + 4 + 4 + 4 + 4) / 6 = 4.00 / 5.0**

---

## Resultado Final

**F – Formato:** 4.30 / 5.0
**I – Independencia:** 4 / 5
**N – Negociable:** 4 / 5
**V – Valiosa:** 4 / 5
**E – Estimable:** 4 / 5
**S – Small:** 4 / 5
**T – Testeable:** 4 / 5

**FINVEST Score:** 4.15 / 5.0
**FINVEST Decisión:** APROBADA

---

## Comentarios y Recomendaciones

- **F1 (4):** Especificar el rol (p. ej. "operador que guarda cambios en un panel") para elevar Formato a 5 y reforzar el contexto de uso.
- **F3/T (4→5):** Añadir un tercer escenario o Scenario Outline con tabla de Ejemplos por variante (success/error/warning/info) y/o un `Pero` en el alternativo (p. ej. "Pero el timeout se pausa al hacer hover").
- Mantener el provider global, placement y stacking fuera de scope como ya está documentado (historias hermanas dependientes).
