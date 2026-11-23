---
type: finvest-evaluation
story-id: STORY-039
finvest-score: 4.25
decision: APROBADA
evaluated: 2026-06-11
---
# Evaluación FINVEST (re-evaluación tras /story-improve)

## Historia evaluada

> STORY-039 — Dropdown: menú contextual de acciones

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Rol específico, acción y beneficio claros |
| Criterios de aceptación | 5 | Escenario principal + 2 alternativos nombrados como `###` |
| Escenarios Gherkin | 5 | 3 bloques `gherkin` con `Y`/`Pero` y aserciones ARIA concretas |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 5.00 / 5.0**

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Δ | Observación |
|-----------|:-----------:|:-:|-------------|
| **I** – Independencia | 4 | = | Usa Button (entregado); composición desacoplada |
| **N** – Negociable | 4 | ▲ +1 | Anatomía de composición/props declaradas intención de producto → `design.md` |
| **V** – Valiosa | 4 | ▲ +1 | Beneficio observable (overflow accesible centralizado) |
| **E** – Estimable | 3 | = | Gestión de foco/typeahead añaden incertidumbre (spike) |
| **S** – Small | 2 | = | 3 escenarios con pasos compuestos; sigue siendo la más grande |
| **T** – Testeable | 4 | = | Entonces verificables (role, aria-expanded, foco); sin tabla de datos |

**INVEST_Score = (4 + 4 + 4 + 3 + 2 + 4) / 6 = 3.50 / 5.0**

---

## Resultado Final

**FINVEST Score:** 4.25 / 5.0  (previo: 4.08)
**FINVEST Decisión:** APROBADA (marginal — vigilar tamaño)

---

## Comentarios y Recomendaciones

- N y V resueltas respecto a la evaluación previa.
- **Pendiente (fuera del alcance N/V):** S=2 y E=3. Si en planning la historia crece, aplicar `/story-split` separando (a) abrir/cerrar + seleccionar acción de (b) navegación por teclado/typeahead + a11y; documentar el spike de gestión de foco en `design.md` para firmar la estimación.
