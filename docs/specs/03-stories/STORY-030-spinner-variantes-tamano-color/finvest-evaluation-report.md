---
type: finvest-evaluation
story-id: STORY-030
finvest-score: 4.42
decision: DIVIDIR
evaluated: 2026-06-11
---

# Evaluación FINVEST

## Historia evaluada

**STORY-030 — Spinner — variantes de tamaño y color**

> Como desarrollador que integra `@tatians-react-ui-lib/ui` en su aplicación React
> Quiero un componente `<Spinner>` con variantes de tamaño (`sm`, `md`, `lg`) y color (`default`, `primary`, `secondary`, `warning`, `danger`, `success`)
> Para indicar estados de carga de forma visualmente consistente y accesible sin implementar animaciones desde cero

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Sección `# 📖 Historia:` presente. Rol real (desarrollador consumidor), acción concreta (componente con variantes específicas), beneficio claro y medible (consistencia visual + accesibilidad). |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación` presente con escenario principal, escenario alternativo/error y escenario con datos, todos nombrados correctamente como subapartados `###`. |
| Escenarios Gherkin | 5 | 4 bloques ```gherkin correctos: escenario principal (Dado/Cuando/Entonces/Y), escenario alternativo (con `Pero`), dos Scenario Outlines con tabla `Ejemplos`. |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 2.0 + 1.5 + 1.5 = 5.00 / 5.0**

→ F_score ≥ 2.5: se evalúan dimensiones INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 5 | Componente visual puro. No depende de ninguna historia no entregada. Los tokens CSS `--ui-*` ya están establecidos. Puede iniciarse sin bloqueos. |
| **N** – Negociable | 4 | La historia especifica la API pública (props, clases BEM, atributos ARIA) como contrato de librería, sin prescribir la estructura interna del SVG/HTML. La restricción a CSS puro es una convención arquitectónica del proyecto. |
| **V** – Valiosa | 4 | Valor claro y cualitativamente medible para el desarrollador consumidor: consistencia visual + accesibilidad WCAG 2.1 AA sin implementar animaciones propias. |
| **E** – Estimable | 4 | API completamente definida, variantes explícitas. Cualquier desarrollador con experiencia en React + CSS puede estimarlo con confianza. Sin incertidumbre técnica relevante. |
| **S** – Small | ⚠️ 1 | ÉPICA: 11 instancias de escenario al incluir filas de Scenario Outline (1 principal + 1 alternativo + 3 filas tamaños + 6 filas colores = 11 ≥ 6). Tabla de colores tiene 6 filas (señal de alerta ≥ 4). |
| **T** – Testeable | 5 | Todos los escenarios son directamente automatizables con `@testing-library/react`: comparaciones exactas de clases CSS, presencia de atributos ARIA, Scenario Outlines con tablas de valores concretos. |

**INVEST_Score = (5 + 4 + 4 + 4 + 1 + 5) / 6 = 23 / 6 = 3.83 / 5.0**

---

## Resultado Final

| Dimensión | Score |
|-----------|:-----:|
| **F** – Formato | 5.00 / 5.0 |
| **I** – Independencia | 5 / 5 |
| **N** – Negociable | 4 / 5 |
| **V** – Valiosa | 4 / 5 |
| **E** – Estimable | 4 / 5 |
| **S** – Small | ⚠️ 1 / 5 |
| **T** – Testeable | 5 / 5 |

**FINVEST Score: 4.42 / 5.0**
**FINVEST Decisión: DIVIDIR**

> S = 1 activa la regla automática de DIVIDIR, independientemente del FINVEST Score total (4.42).

---

## Comentarios y Recomendaciones

### S – Small ⚠️ (score 1 — regla automática DIVIDIR)

La historia acumula 11 instancias de escenario al incluir las filas de los Scenario Outlines (3 tamaños + 6 colores). Si bien la *complejidad de implementación* del componente Spinner es baja, la rúbrica FINVEST aplica la regla de DIVIDIR cuando el conteo supera 6.

**Propuesta de split:**

| Historia | Contenido | Instancias de escenario |
|----------|-----------|:-----------------------:|
| `STORY-030a` — Spinner base, tamaños y accesibilidad | Rendering default, `role`/`aria-label`, `className`, Outline tamaños (sm/md/lg), Demo + Storybook base | 2 regulares + 3 Outline = 5 |
| `STORY-030b` — Spinner variantes de color | Outline colores (default/primary/secondary/warning/danger/success), extensión visual en Storybook | 1 regular + 6 Outline = 7 |

> **Nota de contexto:** `STORY-030b` aún tendría 7 instancias (Score 1 en S por el Outline de 6 colores). Si se desea cumplimiento estricto, dividir los colores en dos grupos semánticos:
> - `STORY-030b`: colores base (default, primary, secondary)
> - `STORY-030c`: colores de estado (warning, danger, success)
>
> En la práctica, la implementación de todos los colores es trivial (6 clases BEM con tokens semánticos), por lo que el equipo puede aceptar `STORY-030b` con la deuda de S reconocida en el scoring, sin impacto real en la sprint velocity.
