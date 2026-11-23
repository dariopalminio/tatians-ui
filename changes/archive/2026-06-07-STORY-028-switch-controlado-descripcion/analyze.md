---
type: analyze
id: STORY-028
slug: STORY-028-analyze-report
title: "Analyze: Switch en modo controlado con descripción accesible"
story: STORY-028
design: STORY-028
testcases: STORY-028
created: 2026-06-10
updated: 2026-06-10
related:
  - STORY-028-switch-controlado-descripcion
---

<!-- Referencias -->
[[STORY-028-switch-controlado-descripcion]]

# Reporte de Coherencia: Switch en modo controlado con descripción accesible

## Resumen Ejecutivo

| Métrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ✓ | 3/3 ACs con caso de prueba |
| Alineación tareas → diseño | ⚠️ | no evaluada — tasks.md no presente |
| Cobertura diseño → tareas | ⚠️ | no evaluada — tasks.md no presente |
| Alineación con release EPIC-002-fundation | ⚠️ | Historia no listada explícitamente en release.md |
| Cumplimiento DoD — Fase PLAN | ⚠️ | 4/7 criterios ✓ (3 advertencias, 0 errores) |

**Estado general:** ⚠️ Advertencias (sin inconsistencias bloqueantes)

---

## Cobertura de Criterios de Aceptación

| AC | Descripción | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Modo controlado: isSelected + onChange → onChange invocado con nuevo valor; visual refleja solo la prop | ✓ | D-1 (dualidad controlled/uncontrolled), D-2 (contrato onChange), SwitchProps.isSelected/onChange, SwitchContextValue.isChecked/toggleChecked, Flujo AC-1 |
| AC-2 | Modo no controlado con defaultSelected → gestiona estado interno; clics alternan sin intervención del padre | ✓ | D-1 (isControlled=false cuando isSelected undefined), Flujo AC-2, SwitchContextValue.isChecked |
| AC-3 | Switch con descripción → texto visible, aria-describedby apuntando al elemento de descripción | ✓ | D-3 (layout con flex-wrap), D-4 (vinculación aria-describedby vía SwitchContext.descriptionId), SwitchProps.description, SwitchContextValue.descriptionId, Elemento descripción, Flujo AC-3 |

---

## Alineación Tareas ↔ Diseño

⚠️ tasks.md no presente — análisis de tareas omitido.

Ejecutar `/story-tasking STORY-028` para generar el plan de tareas y habilitar esta correlación.

---

## Cobertura Diseño → Tareas

⚠️ tasks.md no presente — análisis de cobertura de diseño omitido.

Elementos de diseño identificados en design.md que requerirán tarea de implementación:

| Componente / Interfaz | Sección en design.md | Tarea que lo implementa |
|---|---|---|
| `SwitchProps` — ampliar con `isSelected`, `onChange`, `description` | Interfaces | ⚠️ sin tarea (tasks.md ausente) |
| `SwitchContextValue` — ampliar con `isChecked` (efectivo) y `descriptionId?` | Interfaces | ⚠️ sin tarea (tasks.md ausente) |
| `SwitchRoot` (Switch.tsx) — dualidad controlled/uncontrolled + renderizado `<span>` descripción | D-1, D-3, Decisión 1, Decisión 3 | ⚠️ sin tarea (tasks.md ausente) |
| `SwitchControl.tsx` — añadir `aria-describedby` condicional | D-4, Decisión 4 | ⚠️ sin tarea (tasks.md ausente) |
| `Switch.css` — añadir `.ui-switch__description` y `.ui-switch--with-description` | D-3, Decisión 3 | ⚠️ sin tarea (tasks.md ausente) |
| `SwitchDemo.tsx` — ejemplo controlado con valor externo y ejemplo con descripción | Requerimiento story.md línea 63 | ⚠️ sin tarea (tasks.md ausente) |
| `Switch.stories.tsx` — controles para `isSelected` y `description` | Requerimiento story.md línea 66 | ⚠️ sin tarea (tasks.md ausente) |

---

## Cobertura de ACs en Testcases

| AC | Descripción | Cubierto en testcases.md | Escenarios |
|---|---|---|---|
| AC-1 | Modo controlado: isSelected + onChange | ✓ | E2E-001 (happy path E2E), UT-003 (toggleChecked llama onChange), CT-001/CT-002 (aria-checked refleja prop), IT-002 (prop → contexto → DOM) |
| AC-2 | Modo no controlado con defaultSelected | ✓ | E2E-002 (happy path E2E), UT-004 (estado interno sin notificar padre), CT-003 (alternado por clic) |
| AC-3 | Switch con descripción accesible | ✓ | E2E-003 (happy path E2E), CT-004/CT-005/CT-006 (renderizado descripción), CT-007/CT-008 (aria-describedby), IT-001 (descriptionId fluye por contexto) |

---

## Alineación con Release

**Release padre:** EPIC-002-fundation

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en release | ⚠️ | release.md lista "Switch (FR-023), STORY-021, STORY-022" (línea 56) pero no menciona STORY-028 explícitamente. STORY-028 es un split de STORY-022 aplicando el Patrón 4 — es una sub-historia del Switch del release |
| Objetivo de la historia alineado con release | ✓ | El release apunta a completar el componente Switch como control booleano para formularios; STORY-028 extiende el Switch con modo controlado y descripción, contribuyendo directamente a ese objetivo |
| Restricciones del release respetadas | ✓ | No hay restricciones del release que esta historia viole. Los componentes excluidos explícitamente (MVP 1.0.0) no incluyen Switch en modo controlado |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** D — Desalineación con release
- **Descripción:** STORY-028 no está listada explícitamente en `docs/specs/releases/EPIC-002-fundation/release.md`. La entrada del release menciona "Switch (FR-023), STORY-021, STORY-022" pero no incluye STORY-028 ni STORY-029 (las historias de split).
- **Archivo afectado:** `docs/specs/releases/EPIC-002-fundation/release.md` — sección "Selección y Formularios", ítem Switch (línea 56)
- **Acción requerida:** Actualizar la entrada del Switch en release.md para listar los IDs de las historias de split: STORY-026, STORY-027, STORY-028, STORY-029.

### INC-002 [WARNING]

- **Tipo:** E (DoD) — Criterio DoD PLAN no evaluable
- **Descripción:** El DoD Criterio 2 requiere `tasks.md` con las tareas de implementación. `tasks.md` no existe en el directorio de la historia.
- **Archivo afectado:** `docs/specs/stories/STORY-028-switch-controlado-descripcion/` — tasks.md ausente
- **Acción requerida:** Ejecutar `/story-tasking STORY-028` para generar el plan de tareas. Esto habilita además `/story-implement-tasks` como vía de implementación alternativa.

### INC-003 [WARNING]

- **Tipo:** E (DoD) — Criterio DoD PLAN no evaluable
- **Descripción:** El DoD Criterio 6 requiere que la demo en `apps/demo` esté planificada (SwitchDemo.tsx + SwitchPage.tsx + Route + SidebarDemo). Sin `tasks.md`, no hay evidencia formal de planificación más allá del requerimiento en story.md (línea 63).
- **Archivo afectado:** story.md — sección "Requerimiento: componente en la demo" (línea 62)
- **Acción requerida:** Incluir tareas de demo en `tasks.md` cuando se ejecute `/story-tasking STORY-028`.

### INC-004 [WARNING]

- **Tipo:** E (DoD) — Criterio DoD PLAN no evaluable
- **Descripción:** El DoD Criterio 7 requiere que las Storybook stories estén planificadas (`Switch.stories.tsx` con controles para `isSelected` y `description`). Sin `tasks.md`, no hay evidencia formal de planificación más allá del requerimiento en story.md (línea 66).
- **Archivo afectado:** story.md — sección "Requerimiento: componente en Storybook" (línea 65)
- **Acción requerida:** Incluir tarea de Storybook en `tasks.md` cuando se ejecute `/story-tasking STORY-028`.

---

## Recomendaciones

1. **[INC-001]** Actualizar `docs/specs/releases/EPIC-002-fundation/release.md` línea 56: reemplazar `"Switch (FR-023), STORY-021, STORY-022"` por `"Switch (FR-023), STORY-026, STORY-027, STORY-028, STORY-029"` para reflejar el split de la feature.

2. **[INC-002, INC-003, INC-004]** Ejecutar `/story-tasking STORY-028` para generar `tasks.md` con tareas de: implementación de `SwitchRoot` (dualidad controlled/uncontrolled), `SwitchControl` (aria-describedby), `Switch.css` (descripción), `types.ts` (interfaces ampliadas), tests de componente (CT-001 a CT-009), tests unitarios (UT-001 a UT-006), tests de integración (IT-001, IT-002), E2E (E2E-001 a E2E-003), demo y Storybook. Esto completará la cobertura DoD PLAN y habilitará `/story-implement-tasks`.

---

## Vía de Implementación Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ✓ | `/story-implement STORY-028` — disponible |
| tasks.md | ❌ | `/story-implement-tasks STORY-028` — no disponible (ejecutar `/story-tasking STORY-028` primero) |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| La historia tiene un diseño asociado en `design.md` | ✓ | — | `design.md` presente con 4 decisiones técnicas, interfaces completas y 3 flujos clave |
| La historia tiene un `tasks.md` con las tareas necesarias | ⚠️ | WARNING | `tasks.md` ausente — criterio no evaluable sin el artefacto (regla: ⚠️ cuando tasks.md ausente) |
| Se planifican testcases para cada escenario de aceptación | ✓ | — | `testcases.md` presente con 20 casos, 3 E2E trazables 1-a-1 con AC-1, AC-2, AC-3 |
| Se planifican test de componentes para componentes nuevos/modificados | ✓ | — | `testcases.md` contiene 9 casos CT para SwitchRoot y SwitchControl |
| Se planifican test e2e para la demo y flujos críticos | ✓ | — | `testcases.md` contiene E2E-001, E2E-002, E2E-003 cubriendo los 3 escenarios críticos de la demo |
| Los componentes tienen su demostración en `apps/demo` planificada | ⚠️ | WARNING | Requerimiento declarado en story.md línea 63, pero sin `tasks.md` no hay planificación formal de la tarea |
| Storybook stories para componentes nuevos planificadas | ⚠️ | WARNING | Requerimiento declarado en story.md línea 66, pero sin `tasks.md` no hay planificación formal de la tarea |
