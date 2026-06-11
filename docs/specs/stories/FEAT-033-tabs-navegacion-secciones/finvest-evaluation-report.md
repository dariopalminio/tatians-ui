---
type: finvest-evaluation
story-id: FEAT-033
finvest-score: 4.33
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST

## Historia evaluada

> FEAT-033 — Tabs: navegación entre secciones con variantes, selección y accesibilidad

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Rol específico (desarrollador que organiza contenido intra-página), acción concreta y beneficio (alternar sin recargar, accesible) |
| Criterios de aceptación | 5 | Sección presente con Escenario principal + alternativo nombrados como `###` |
| Escenarios Gherkin | 5 | 3 bloques `gherkin`, incluye Scenario Outline con tabla `Ejemplos` y `Pero` |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

✅ F_score ≥ 2.5 → continúa a INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | Componente autónomo; sólo comparte tokens `--ui-*`, sin bloqueos |
| **N** – Negociable | 3 | Lista props/variantes concretas; deja espacio limitado para negociar el cómo |
| **V** – Valiosa | 3 | Valor de UX claro pero developer-facing y no cuantificado |
| **E** – Estimable | 4 | Alcance acotado y estimable por el equipo |
| **S** – Small | 3 | 2 escenarios + 1 outline (3 filas); en el borde superior de "pequeña ideal" |
| **T** – Testeable | 5 | Entonces verificables (aria-selected, role, clases) + tabla de datos |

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

- **N (3):** Para mejorar negociabilidad, mover la enumeración exhaustiva de props (`variant`, `size`, `color`, `orientation`) a `design.md` y dejar en la historia el "qué/para qué". Las variantes son intención de producto, no contrato cerrado en esta fase.
- **V (3):** Si se desea elevar el valor, anclar un beneficio medible (p. ej. reducción de profundidad de navegación o tiempo de cambio de sección) en los criterios no funcionales.
- **S (3):** Vigilar el crecimiento del Scenario Outline; si se añaden más variantes/orientaciones, considerar `/story-split` separando "navegación por teclado/a11y" de "variantes visuales".
