---
type: finvest-evaluation
story-id: FEAT-038
finvest-score: 4.33
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST

## Historia evaluada

> FEAT-038 — Avatar: representación visual del usuario con fallback

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Rol específico (desarrollador que integra la librería), acción y beneficio claros |
| Criterios de aceptación | 5 | Escenario principal + alternativo/error nombrados como `###` |
| Escenarios Gherkin | 5 | 3 bloques `gherkin` con `Pero` y Scenario Outline (`Ejemplos`) |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 → continúa a INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Componente autónomo; el fallback no depende de otra historia |
| **N** – Negociable | 3 | Los `Entonces` fijan nombres de clases CSS, acoplando a la implementación |
| **V** – Valiosa | 3 | Valor claro (evitar imagen rota) pero developer-facing, no cuantificado |
| **E** – Estimable | 4 | Alcance acotado y estimable |
| **S** – Small | 3 | 2 escenarios + 1 outline (3 filas); pequeña ideal |
| **T** – Testeable | 5 | Entonces verificables (alt, iniciales "AP", onError) + tabla de datos |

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

- **N (3):** Los criterios afirman clases concretas (`ui-avatar--md`, `ui-avatar--circle`); reformular a comportamiento observable (tamaño/forma aplicados) y mover el contrato de clases a `design.md`.
- **V (3):** Añadir beneficio observable (consistencia de identidad de usuario / cero imágenes rotas) medible en no funcionales.
- **S (3):** Tamaño correcto; `AvatarGroup` (+N), `disabled` y variantes de color bien diferidos a fuera de scope.
