---
type: finvest-evaluation
story-id: STORY-031
finvest-score: 4.42
decision: APROBADA
evaluated: 2026-06-11
---

# Evaluación FINVEST

## Historia evaluada

**STORY-031 — ProgressBar — anatomía compuesta, tamaños y colores**

> Como desarrollador que integra `@tatians-react-ui-lib/ui` en su aplicación React
> Quiero un componente `<ProgressBar>` con anatomía compuesta (`Track`, `Fill`, `Output`), variantes de tamaño y color, y visualización del valor porcentual
> Para comunicar el avance de operaciones determinadas de forma accesible y visualmente coherente con el sistema de diseño sin implementar la barra desde cero

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Sección `# 📖 Historia:` presente. Rol real (desarrollador consumidor), acción concreta (anatomía compuesta + variantes específicas), beneficio claro (accesibilidad + coherencia con el sistema de diseño). |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación` presente con escenario principal, escenario alternativo/error y escenario con datos, todos nombrados correctamente como subapartados `###`. |
| Escenarios Gherkin | 5 | 3 bloques ```gherkin correctos: escenario principal (Dado/Cuando/Entonces/Y con 4 Y), escenario alternativo (con `Pero`), Scenario Outline con tabla `Ejemplos` (tamaños). |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 2.0 + 1.5 + 1.5 = 5.00 / 5.0**

→ F_score ≥ 2.5: se evalúan dimensiones INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 5 | No depende de historias no entregadas. El componente `Label` ya existe en la librería. STORY-032 es la continuación (indeterminado + escala), no un prerrequisito. |
| **N** – Negociable | 4 | Especifica API pública (BEM, ARIA) como contrato de librería. La fórmula de cálculo del Output está en notas (contexto, no criterio), por lo que el cómo implementarlo sigue siendo negociable. |
| **V** – Valiosa | 4 | Valor claro para el desarrollador consumidor: progreso determinado accesible (WCAG 2.1 AA) coherente con el sistema de diseño sin implementar desde cero. |
| **E** – Estimable | 4 | El patrón de anatomía compuesta ya existe en la librería (Switch, Select). API completamente definida, subcomponentes claramente identificados. Estimable con confianza. |
| **S** – Small | 2 | GRANDE: 5 instancias de escenario (1 principal + 1 alternativo + 3 filas de Outline). El escenario principal tiene 4 `Y`s (múltiples Y) y hay una tabla de 3 filas. |
| **T** – Testeable | 4 | Escenarios directamente automatizables con @testing-library/react. Deducción: el título promete "tamaños y colores" pero no hay Scenario Outline para las 6 variantes de color (solo el escenario principal menciona `color="primary"` por defecto). |

**INVEST_Score = (5 + 4 + 4 + 4 + 2 + 4) / 6 = 23 / 6 = 3.83 / 5.0**

---

## Resultado Final

| Dimensión | Score |
|-----------|:-----:|
| **F** – Formato | 5.00 / 5.0 |
| **I** – Independencia | 5 / 5 |
| **N** – Negociable | 4 / 5 |
| **V** – Valiosa | 4 / 5 |
| **E** – Estimable | 4 / 5 |
| **S** – Small | 2 / 5 |
| **T** – Testeable | 4 / 5 |

**FINVEST Score: 4.42 / 5.0**
**FINVEST Decisión: APROBADA**

---

## Comentarios y Recomendaciones

### S – Small (score 2)

La historia tiene 5 instancias de escenario (2 regulares + 3 filas de Outline). El escenario principal suma complejidad con 4 `Y`s (7 pasos en total). Si la implementación de la anatomía compuesta (4 subcomponentes: Track, Fill, Output + el contenedor raíz) resulta más extensa de lo esperado en sprint, se puede extraer el Scenario Outline de colores a STORY-032 para reducir el scope.

### T – Testeable (score 4)

El título dice "tamaños **y colores**" pero no hay Scenario Outline para las 6 variantes de color (`default`, `primary`, `secondary`, `warning`, `danger`, `success`). Para mejorar a T=5, agregar antes de pasar a implementación:

```gherkin
Escenario: ProgressBar con color="<color>" aplica la clase CSS correcta
  Dado que renderizo <ProgressBar value={50} color="<color>" />
  Cuando el componente se monta en el DOM
  Entonces el contenedor tiene la clase "ui-progress-bar--<color>"
Ejemplos:
  | color     |
  | default   |
  | primary   |
  | secondary |
  | warning   |
  | danger    |
  | success   |
```

> **Nota de impacto:** añadir este Outline elevaría el total a 11 instancias de escenario (S → 1, decisión → DIVIDIR automático). La alternativa recomendada es mover los colores a STORY-032 y actualizar el título de esta historia a "ProgressBar — anatomía compuesta y tamaños", dejando la cobertura de colores en la historia siguiente.
