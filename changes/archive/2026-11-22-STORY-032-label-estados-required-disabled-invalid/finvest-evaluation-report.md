---
type: finvest-evaluation
story-id: STORY-032
finvest-score: 4.25
decision: APROBADA
evaluated: 2026-06-11
---

# Evaluación FINVEST

## Historia evaluada

**STORY-032 — Label — estados required, disabled e invalid**

> Como desarrollador que construye formularios con `@tatians-react-ui-lib/ui`
> Quiero que el componente `<Label>` comunique visualmente los estados `isRequired`, `isDisabled` e `isInvalid` de su control asociado
> Para que los usuarios del formulario comprendan el estado de cada campo sin depender únicamente del control, mejorando la accesibilidad y la coherencia semántica del formulario

---

## Fase 1: Evaluación de Formato (F — Gateway)

| Componente | Score (1–5) | Observación |
|------------|:-----------:|-------------|
| Formato `Como/Quiero/Para` | 5 | Sección `# 📖 Historia:` presente. Rol real (desarrollador de formularios), acción concreta (extender Label con props de estado), beneficio para el usuario final (comprensión del estado + accesibilidad). |
| Criterios de aceptación | 5 | Sección `## ✅ Criterios de aceptación` presente con escenario principal, escenario alternativo/error, escenario con datos y requerimiento de exclusión, todos nombrados correctamente como subapartados `###`. |
| Escenarios Gherkin | 5 | 3 bloques ```gherkin correctos: escenario principal (Dado/Cuando/Entonces + 4 Y), escenario alternativo (con `Pero`), Scenario Outline con tabla `Ejemplos` (3 filas de estados). |

**F_score = (5 × 0.4) + (5 × 0.3) + (5 × 0.3) = 2.0 + 1.5 + 1.5 = 5.00 / 5.0**

→ F_score ≥ 2.5: se evalúan dimensiones INVEST.

---

## Fase 2: Evaluación INVEST

| Dimensión | Score (1–5) | Observación |
|-----------|:-----------:|-------------|
| **I** – Independencia | 5 | Extiende Label ya existente en la librería. Los consumidores mencionados (Input, Checkbox, RadioGroup, Switch) ya están entregados. Sin dependencias de historias no entregadas. |
| **N** – Negociable | 3 | El requerimiento de exclusión del asterisco pre-especifica mecanismos de detección DOM concretos: `role="group"`, `role="radiogroup"`, `role="checkboxgroup"`, `data-slot="radio"`, `data-slot="checkbox"`. Limita el espacio de negociación del cómo implementar la detección de contexto. |
| **V** – Valiosa | 4 | Valor claro para desarrollador (API limpia con props de estado) y usuario final (accesibilidad WCAG 2.1 AA). Backward-compatible — sin riesgo de regresión en consumidores existentes. |
| **E** – Estimable | 4 | El núcleo (3 props booleanas + 3 clases BEM + asterisco) es estimable con confianza. La lógica de exclusión por `role`/`data-slot` añade incertidumbre de implementación que requiere una investigación breve. |
| **S** – Small | 2 | GRANDE: 5 instancias de escenario (1 principal + 1 alternativo + 3 filas de Outline), con escenario principal de 4 `Y`s. El requerimiento de exclusión sin Gherkin añade complejidad de implementación no reflejada en el conteo de escenarios. |
| **T** – Testeable | 3 | Los 3 escenarios Gherkin cubren los estados básicos (isRequired, isInvalid, Outline de clases). Sin embargo, el requerimiento más complejo — exclusión inteligente del asterisco — carece de escenario Gherkin, dejando su comportamiento fuera de cobertura formal automatizable. |

**INVEST_Score = (5 + 3 + 4 + 4 + 2 + 3) / 6 = 21 / 6 = 3.50 / 5.0**

---

## Resultado Final

| Dimensión | Score |
|-----------|:-----:|
| **F** – Formato | 5.00 / 5.0 |
| **I** – Independencia | 5 / 5 |
| **N** – Negociable | 3 / 5 |
| **V** – Valiosa | 4 / 5 |
| **E** – Estimable | 4 / 5 |
| **S** – Small | 2 / 5 |
| **T** – Testeable | 3 / 5 |

**FINVEST Score: 4.25 / 5.0**
**FINVEST Decisión: APROBADA**

---

## Comentarios y Recomendaciones

### N – Negociable (score 3)

El requerimiento de exclusión del asterisco pre-decide la estrategia de implementación al listar los atributos DOM exactos a detectar (`role="group"`, `role="radiogroup"`, `role="checkboxgroup"`, `data-slot="radio"`, `data-slot="checkbox"`). Para dejar margen de negociación, reformular como comportamiento observable:

> "Cuando el `Label` esté dentro de un contenedor de grupo (`<CheckboxGroup>`, `<RadioGroup>`) que ya gestiona `isRequired`, el asterisco no debe duplicarse."

Y dejar al equipo la decisión de implementar la detección vía prop drilling, context de React o inspección DOM.

### T – Testeable (score 3)

El requerimiento de exclusión del asterisco (la funcionalidad más compleja de la historia) no tiene escenario Gherkin asociado. Antes de pasar a implementación, agregar:

```gherkin
### Escenario alternativo / error – Sin asterisco duplicado dentro de grupo

Dado que renderizo un <CheckboxGroup isRequired> con un <Label isRequired> interno
Cuando el componente se monta en el DOM
Entonces el Label no muestra asterisco (el grupo ya gestiona el indicador de requerido)
  Pero el contenedor del grupo sí comunica el estado requerido al asistente de lectores de pantalla
```

Sin este escenario, la regla de exclusión queda fuera de la cobertura automatizable, con alto riesgo de regresión dado que afecta directamente a CheckboxGroup, RadioGroup y Switch.

### S – Small (score 2)

5 instancias de escenario más el requerimiento de exclusión sin Gherkin representan scope moderado-alto. Si la detección DOM de contexto resulta más compleja de lo esperado durante el diseño, considerar extraer la lógica de exclusión del asterisco a una historia separada (p. ej. `STORY-032b`) que implemente la integración avanzada con componentes de grupo, entregando primero las 3 props base + clases BEM.
