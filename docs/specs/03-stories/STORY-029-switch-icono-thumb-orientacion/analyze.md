---
type: analyze
id: STORY-029
slug: STORY-029-analyze-report
title: "Analyze: Switch con icono en thumb y orientacion de grupo"
story: STORY-029
design: STORY-029
testcases: STORY-029
created: 2026-06-10
updated: 2026-06-10
related:
  - STORY-029-switch-icono-thumb-orientacion
---

<!-- Referencias -->
[[STORY-029-switch-icono-thumb-orientacion]]

# Reporte de Coherencia: Switch con icono en thumb y orientacion de grupo

## Resumen Ejecutivo

| Metrica | Estado | Detalle |
|---|---|---|
| Cobertura de ACs en design.md | ✓ | 3/3 criterios cubiertos |
| Cobertura de ACs en testcases.md | ✓ | 3/3 ACs con caso de prueba |
| Alineacion tareas → diseño | ⚠️ | no evaluada — tasks.md no presente |
| Cobertura diseño → tareas | ⚠️ | no evaluada — tasks.md no presente |
| Alineacion con release EPIC-002-fundation | ✓ | Historia listada explicitamente en release.md (linea 56) |
| Cumplimiento DoD — Fase PLAN | ⚠️ | 4/7 criterios ✓ (3 advertencias, 0 errores) |

**Estado general:** ⚠️ Advertencias (sin inconsistencias bloqueantes)

---

## Cobertura de Criterios de Aceptacion

| AC | Descripcion | Cubierto en design.md | Elemento de diseño |
|---|---|---|---|
| AC-1 | Switch con icono en thumb: thumbIcon visible dentro del thumb, aria-hidden="true" | ✓ | D-1 (thumbIcon en SwitchThumb, no en Root), D-2 (flex+wrapper .ui-switch__thumb-icon), SwitchThumbProps.thumbIcon, SwitchThumb.tsx contrato de render, Flujo AC-1 |
| AC-2 | Grupo con orientation="horizontal": switches en fila, espaciado con tokens --ui-spacing-* | ✓ | D-3 (SwitchGroup como compound en directorio Switch), D-4 (flex+gap con tokens), D-5 (sin rol ARIA), SwitchGroupProps.orientation, SwitchGroup.tsx contrato de render, Flujo AC-2 |
| AC-3 | Grupo sin orientation: columna por defecto, ancho completo | ✓ | D-3, D-4 (flex-direction:column default, .ui-switch-group:not(--horizontal)>*{width:100%}), D-5, SwitchGroupProps (default vertical), Flujo AC-3 |

---

## Alineacion Tareas ↔ Diseño

⚠️ tasks.md no presente — analisis de tareas omitido.

Ejecutar `/story-tasking STORY-029` para generar el plan de tareas y habilitar esta correlacion.

---

## Cobertura Diseño → Tareas

⚠️ tasks.md no presente — analisis de cobertura de diseño omitido.

Elementos de diseño identificados en design.md que requeriran tarea de implementacion:

| Componente / Interfaz | Seccion en design.md | Tarea que lo implementa |
|---|---|---|
| `SwitchThumbProps` — ampliar con `thumbIcon?: React.ReactNode` | Interfaces | ⚠️ sin tarea (tasks.md ausente) |
| `SwitchGroupProps` — nueva interfaz con `orientation`, `children`, `className`, `testId` | Interfaces | ⚠️ sin tarea (tasks.md ausente) |
| `SwitchThumb.tsx` — render condicional con wrapper `.ui-switch__thumb-icon` | D-1, D-2, Flujo AC-1 | ⚠️ sin tarea (tasks.md ausente) |
| `SwitchGroup.tsx` — nuevo componente de layout (flex+gap+tokens) | D-3, D-4, Flujo AC-2, Flujo AC-3 | ⚠️ sin tarea (tasks.md ausente) |
| `Switch.css` — flex en thumb, `.ui-switch__thumb-icon`, `.ui-switch-group`, `.ui-switch-group--horizontal` | D-2, D-4 | ⚠️ sin tarea (tasks.md ausente) |
| `Switch.tsx` — Object.assign con `Switch.Group = SwitchGroup` | D-3, Interfaces compound | ⚠️ sin tarea (tasks.md ausente) |
| `index.ts` — re-export de SwitchGroup | D-3 | ⚠️ sin tarea (tasks.md ausente) |
| `SwitchDemo.tsx` — ejemplo thumbIcon (sol/luna) + grupo horizontal + grupo vertical | Requerimiento story.md linea 62 | ⚠️ sin tarea (tasks.md ausente) |
| `Switch.stories.tsx` — controles para `thumbIcon` y story de grupo con `orientation` | Requerimiento story.md linea 65 | ⚠️ sin tarea (tasks.md ausente) |

---

## Cobertura de ACs en Testcases

| AC | Descripcion | Cubierto en testcases.md | Escenarios |
|---|---|---|---|
| AC-1 | Switch con icono en thumb | ✓ | E2E-001 (happy path E2E), UT-001/UT-002 (render sin/con thumbIcon), CT-001 (aria-hidden en wrapper), CT-002 (no contamina accessible name), CT-003 (retrocompat), IT-001 (no interfiere aria-checked) |
| AC-2 | Grupo con orientation horizontal | ✓ | E2E-002 (happy path E2E), UT-004 (clase --horizontal), CT-005 (clase --horizontal presente), CT-008 (Switch.Group compound), IT-002 (independencia de estado) |
| AC-3 | Grupo vertical por defecto | ✓ | E2E-003 (happy path E2E), UT-003 (sin clase --horizontal), CT-004 (orientacion vertical sin modificador) |

---

## Alineacion con Release

**Release padre:** EPIC-002-fundation

| Criterio | Estado | Detalle |
|---|---|---|
| Historia listada en release | ✓ | release.md linea 56: `Switch (FR-023), STORY-026, STORY-027, STORY-028, STORY-029` — STORY-029 listado explicitamente |
| Objetivo alineado con release | ✓ | El release apunta a completar el componente Switch como control booleano moderno para formularios/preferencias; STORY-029 lo enriquece visualmente con thumbIcon y mejora la organizacion de grupos, aportando directamente al objetivo |
| Restricciones del release respetadas | ✓ | Switch no esta en la lista de excluidos del MVP 1.0.0; no se introducen dependencias externas; no se modifica la API de STORY-026 (retrocompatibilidad garantizada) |

---

## Inconsistencias Detectadas

### INC-001 [WARNING]

- **Tipo:** E (DoD) — Criterio DoD PLAN no evaluable
- **Descripcion:** El DoD Criterio 2 requiere `tasks.md` con las tareas necesarias para la implementacion. `tasks.md` no existe en el directorio de la historia.
- **Archivo afectado:** `docs/specs/stories/STORY-029-switch-icono-thumb-orientacion/` — tasks.md ausente
- **Accion requerida:** Ejecutar `/story-tasking STORY-029` para generar el plan de tareas. Esto habilita ademas `/story-implement-tasks` como via de implementacion alternativa y completa los criterios DoD 2, 6 y 7.

### INC-002 [WARNING]

- **Tipo:** E (DoD) — Criterio DoD PLAN no evaluable
- **Descripcion:** El DoD Criterio 6 requiere que la demo en `apps/demo` este planificada (SwitchDemo.tsx + SwitchPage.tsx + Route + SidebarDemo). Sin `tasks.md`, no hay evidencia formal de planificacion mas alla del requerimiento en story.md (linea 62).
- **Archivo afectado:** story.md — seccion "Requerimiento: componente en la demo" (linea 62)
- **Accion requerida:** Incluir tareas de demo en `tasks.md` cuando se ejecute `/story-tasking STORY-029`.

### INC-003 [WARNING]

- **Tipo:** E (DoD) — Criterio DoD PLAN no evaluable
- **Descripcion:** El DoD Criterio 7 requiere que las Storybook stories esten planificadas (`Switch.stories.tsx` con controles para `thumbIcon` y story de grupo con `orientation`). Sin `tasks.md`, no hay evidencia formal de planificacion mas alla del requerimiento en story.md (linea 65).
- **Archivo afectado:** story.md — seccion "Requerimiento: componente en Storybook" (linea 65)
- **Accion requerida:** Incluir tarea de Storybook en `tasks.md` cuando se ejecute `/story-tasking STORY-029`.

---

## Recomendaciones

1. **[INC-001, INC-002, INC-003]** Ejecutar `/story-tasking STORY-029` para generar `tasks.md` con tareas de: implementacion de `SwitchThumb` (thumbIcon + flex), `SwitchGroup` (nuevo componente), `Switch.css` (flex thumb + thumb-icon + group), `types.ts` (SwitchThumbProps + SwitchGroupProps), `Switch.tsx` (Object.assign Group), `index.ts` (re-export), tests CT y E2E, demo y Storybook. Esto completara la cobertura DoD PLAN al 7/7 y habilitara `/story-implement-tasks`.

2. **[CR-001 — trade-off cross-feature]** Al implementar STORY-029, verificar si STORY-027 ya esta implementado. Si los selectores `.ui-switch--small` y `.ui-switch--large` existen en `Switch.css`, añadir `--_thumb-icon-size` a esos bloques existentes (8px para small, 16px para large) sin duplicar selectores. Documentado en design.md seccion "Registro de Cambios CR-001".

---

## Via de Implementacion Disponible

| Artefacto | Presente | Skill habilitado |
|---|---|---|
| testcases.md | ✓ | `/story-implement STORY-029` — disponible |
| tasks.md | ❌ | `/story-implement-tasks STORY-029` — no disponible (ejecutar `/story-tasking STORY-029` primero) |

---

## Cumplimiento DoD — Fase PLAN

| Criterio DoD | Estado | Severidad | Evidencia |
|---|---|---|---|
| La historia tiene un diseño asociado en `design.md` | ✓ | — | `design.md` presente con 5 decisiones tecnicas, interfaces `SwitchThumbProps`/`SwitchGroupProps` completas y 4 flujos clave (AC-1, AC-2, AC-3, retrocompat) |
| La historia tiene un `tasks.md` con las tareas necesarias | ⚠️ | WARNING | `tasks.md` ausente — criterio no evaluable sin el artefacto (regla: ⚠️ cuando tasks.md ausente) |
| Se planifican testcases para cada escenario de aceptacion | ✓ | — | `testcases.md` presente con 17 casos, 3 E2E trazables 1-a-1 con AC-1, AC-2, AC-3 |
| Se planifican test de componentes para componentes nuevos/modificados | ✓ | — | `testcases.md` contiene 8 casos CT para SwitchThumb (CT-001..CT-003) y SwitchGroup (CT-004..CT-008) |
| Se planifican test e2e para la demo y flujos criticos | ✓ | — | `testcases.md` contiene E2E-001 (thumbIcon), E2E-002 (horizontal), E2E-003 (vertical) cubriendo los 3 escenarios criticos |
| Los componentes tienen su demostracion en `apps/demo` planificada | ⚠️ | WARNING | Requerimiento declarado en story.md linea 62, pero sin `tasks.md` no hay planificacion formal de la tarea |
| Storybook stories para componentes nuevos planificadas | ⚠️ | WARNING | Requerimiento declarado en story.md linea 65, pero sin `tasks.md` no hay planificacion formal de la tarea |
