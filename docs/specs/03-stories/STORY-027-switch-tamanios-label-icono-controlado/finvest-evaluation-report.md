---
type: finvest-evaluation
story-id: STORY-022
finvest-score: 4.25
decision: DIVIDIR
evaluated: 2026-06-07
---

# Evaluación FINVEST — STORY-022

## Historia evaluada

> **STORY-022** — Extender Switch con tamaños, posicionamiento de etiqueta, modo controlado, descripción e iconos

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Sección `📖 Historia` presente; `Como` es rol específico y contextualizado; `Quiero` describe acción concreta; `Para` expresa beneficio real y medible |
| Criterios de aceptación | 5 | Sección `✅ Criterios de aceptación` presente; escenarios nombrados como subapartados `###`; al menos 1 escenario principal y 2 alternativos claramente etiquetados |
| Escenarios Gherkin | 5 | 6 bloques gherkin bien formados; 2 Scenario Outline con tabla `Ejemplos:`; `Dado/Cuando/Entonces/Y` correctamente usados en todos |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 2.0 + 1.5 + 1.5 = 5.0 / 5.0**

✅ Gateway superado — Se continúa con evaluación INVEST.

---

## Fase 2: Evaluación INVEST

_(F_score = 5.0 ≥ 2.5 — Se evalúan todas las dimensiones)_

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 4 | STORY-021 (Switch básico) ya está implementado; no hay bloqueo real para comenzar el desarrollo |
| **N** – Negociable | 4 | Documenta contrato de API (nombres de props, valores) sin prescribir implementación interna; apropiado para una librería de componentes |
| **V** – Valiosa | 4 | Valor claro para el desarrollador integrador: Switch adaptable a múltiples contextos sin lógica adicional; casos reales identificados |
| **E** – Estimable | 3 | Estimación gruesa posible (T-shirt: XL) pero con incertidumbre por el volumen de 8 áreas funcionales; requiere refinamiento |
| **S** – Small | ⚠️ 1 | 13 escenarios/filas totales (≥6 = Épica); cubre tamaños, label placement, sin etiqueta, modo controlado, modo no controlado, descripción e icono → Demasiado grande |
| **T** – Testeable | 5 | Scenario Outlines con tablas directamente automatizables; todos los `Entonces` verifican atributos concretos; cubre happy path, alternativo y outline |

**INVEST_Score = (4 + 4 + 4 + 3 + 1 + 5) / 6 = 21 / 6 = 3.50 / 5.0**

---

## Resultado Final

**F – Formato:** 5.0 / 5.0  
**I – Independencia:** 4 / 5  
**N – Negociable:** 4 / 5  
**V – Valiosa:** 4 / 5  
**E – Estimable:** 3 / 5  
**S – Small:** ⚠️ 1 / 5  
**T – Testeable:** 5 / 5  

**FINVEST Score: 4.25 / 5.0**  
**FINVEST Decisión: DIVIDIR**

> S = 1 activa la regla de decisión automática. El FINVEST Score de 4.25 confirma que la calidad de escritura es alta; el contenido es sólido y únicamente necesita ser particionado en historias más pequeñas.

---

## Comentarios y Recomendaciones

### ⚠️ S – Small (Score 1 — Crítico)

**Conteo detallado de escenarios y filas:**

| Escenario | Tipo | Filas/Instancias |
|---|---|:---:|
| Switch tamaño medium por defecto | Individual | 1 |
| Outline variantes de tamaño | small / medium / large | 3 |
| Outline posicionamiento etiqueta | right / left / top / bottom | 4 |
| Switch sin etiqueta (aria-label) | Alternativo | 1 |
| Modo controlado isSelected + onChange | Principal | 1 |
| Modo no controlado defaultSelected | Alternativo | 1 |
| Switch con descripción | Principal | 1 |
| Switch con icono en thumb | Principal | 1 |
| **Total** | | **13** |

**Recomendación — Dividir en 3 historias con `/story-split`:**

**Historia A — Tamaños y posicionamiento de etiqueta**
- Scope: prop `size` (small/medium/large) + prop `labelPlacement` (right/left/top/bottom) + switch sin etiqueta (`aria-label` obligatorio)
- Escenarios: ~5 filas de Outline → Score S esperado: 2

**Historia B — Modo controlado y descripción accesible**
- Scope: props `isSelected` + `onChange` (modo controlado) + prop `defaultSelected` (modo no controlado) + prop `description` con `aria-describedby`
- Escenarios: 4 escenarios → Score S esperado: 2–3

**Historia C — Iconos en thumb y orientación de grupo**
- Scope: prop `thumbIcon` + prop `orientation` para grupos (`horizontal`/`vertical`)
- Escenarios: 2–3 escenarios → Score S esperado: 3–4

### E – Estimable (Score 3 — Atención)

Con 8 áreas funcionales en una historia, cualquier estimación en puntos de historia será altamente variable entre miembros del equipo. Dividir la historia (recomendación anterior) resuelve este problema automáticamente, ya que cada sub-historia resultante será estimable con mayor precisión.

### I – Independencia (Score 4 — Aceptable)

La dependencia en STORY-021 es leve dado que el componente ya existe. Al dividir la historia, asegurarse de que Historia A (tamaños + placement) pueda desarrollarse sobre la base actual sin bloquear a B y C.
