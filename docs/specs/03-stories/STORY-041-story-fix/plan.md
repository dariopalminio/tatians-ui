# Cerrar el ciclo de corrección post-rechazo: nuevo skill `/story-fix` + estado `CODE-REVIEW/NEEDS-CHANGES`

## Context

Cuando `/story-code-review` rechaza una historia, genera `fix-directives.md`, intenta añadir una tarea a `tasks.md` y retrocede `story.md` a `READY-FOR-IMPLEMENT/DONE`. **Ese ciclo no se cierra**. Evidencia verificada de primera mano:

1. **El único consumidor de `fix-directives.md` es `story-implement-tasks`** (sub-flujo en `SKILL.md:421-442`). Ningún otro skill contiene siquiera la cadena.
2. **La tarea generada no la ve el parser que debería leerla.** `story-code-review:471-475` escribe `- [ ] Implementar fix-directives.md`, sin ID. `story-implement-tasks:276` solo recolecta pendientes con patrón `- [ ] T\d+` o `- [ ] \d+\.\d+` (formato canónico de `story-tasking:99`: `- [ ] T001 Descripción`). Resultado: `N_pendientes = 0` → salta el gate de salida anticipada de `:287` y el sub-flujo **nunca se alcanza**. El ciclo falla en su caso feliz.
3. **No hay puente de vuelta a `IMPLEMENT/DONE`**, que es lo que el review exige (`:118`). Su mensaje final (`:611`) pide reejecutar el review, lo cual es imposible sin un paso intermedio no documentado.
4. **Sin `tasks.md` no queda rastro accionable.** `story-code-review:478` omite la tarea «sin error»; `story-implement-tasks:66,127` exige `tasks.md` con fail-fast. Los proyectos planificados con `story-plan --only-testcases` (`story-plan:80`) —**incluido este**— no lo tienen.
5. **La vía natural es ciega.** `story-implement` acepta `READY-FOR-IMPLEMENT/DONE` pero declara (`:105`) guiarse «exclusivamente por `sddf.config.yaml` y `testcases.md`»: cerraría en `IMPLEMENT/DONE` sin corregir nada y el rechazo se perdería en silencio.

Además, el template promete un estado inexistente (`READY-FOR-VERIFY`, `fix-directives-template.md:39`) y la «lista blanca de archivos permitidos» se declara vinculante pero **ningún skill la lee ni la hace cumplir**.

**Decisión tomada (alternativa A + D):** la corrección post-rechazo no tiene dueño — vive escondida como sub-flujo dentro de un skill cuya precondición este proyecto no cumple. Se le da un skill propio, `/story-fix`, y un estado propio, `CODE-REVIEW/NEEDS-CHANGES`, que elimina el parche manual de frontmatter que hoy hace falta para reejecutar el gate.

---

## Cambio 1 — Nuevo skill `/story-fix`

**Archivos nuevos:** `.claude/skills/story-fix/SKILL.md` y `.claude/skills/story-fix/assets/fix-report-template.md`.

Sigue el frontmatter y la estructura de los skills hermanos (`name`, `description`, `triggers`, luego `## Objetivo` / `### Posicionamiento` / `## Entrada` / `## Parámetros` / `## Precondiciones` / `## Dependencias` / `## Flujo de ejecución` / `## Manejo de errores` / `## Salida`). Modelar sobre `story-code-review/SKILL.md`, que es el más cercano en forma.

**Precondiciones** (cualquiera de las dos):

| status | substatus | Caso |
|---|---|---|
| `CODE-REVIEW` | `NEEDS-CHANGES` | Camino normal tras el Cambio 2 |
| `READY-FOR-IMPLEMENT` | `DONE` **y** `fix-directives.md` presente | Compatibilidad con historias rechazadas antes de este cambio |

Además, `fix-directives.md` debe existir en `$STORY_DIR`; si no, detener con error descriptivo sin modificar nada.

**Flujo:**

0. Invocar `skill-preflight`; usar `$SPECS_BASE` y `$CLI_ROOT`.
1. Resolver `{story_id}` (glob `$SPECS_BASE/specs/03-stories/{story_id}-*/`) y verificar precondiciones.
2. Registrar el estado del working tree **antes** de tocar nada (`git status --short`), para poder auditar la lista blanca en el paso 5.
3. Parsear `fix-directives.md`: la tabla «Instrucciones de corrección» (`#`, `Archivo:Línea`, `Dimensión`, `Severidad`, `Hallazgo`, `Acción requerida`) y la sección «Lista blanca de archivos permitidos».
4. Para cada hallazgo, **delegar a un subagente** (contrato ADR-0002, `subagent_type: general-purpose`) pasándole el hallazgo, la acción requerida y la lista blanca como restricción dura. El subagente escribe su resultado en `.tmp/story-fix/{story_id}/{n}/results.json`.
   > **Por qué delegar y no editar mecánicamente:** el sub-flujo actual (`story-implement-tasks:434-438`) asume «aplicar la corrección en el archivo y línea especificados», lo que solo funciona para ediciones triviales. Las correcciones reales suelen ser reescrituras de prosa — el hallazgo de STORY-032 lo fue.
   > Los hallazgos cuyo `Archivo:Línea` apunta a `docs/policies/**` son **referencias al criterio incumplido, no objetivos de edición**: nunca deben modificarse. `/story-fix` debe reconocerlos y omitirlos, registrándolos en el reporte.
5. **Hacer cumplir la lista blanca**: comparar `git status --short` contra el estado del paso 2. Cualquier archivo modificado fuera de la lista se reporta como violación y el skill termina en `blocked` sin actualizar `story.md`. Esta es la capacidad que hoy no existe en ningún sitio.
6. Generar `fix-report.md` en `$STORY_DIR` desde el template: hallazgos aplicados, omitidos (con motivo) y archivos tocados.
7. Actualizar `story.md` → `IMPLEMENT/DONE` **solo si todos los hallazgos bloqueantes quedaron aplicados**; si alguno quedó sin aplicar, dejar `CODE-REVIEW/NEEDS-CHANGES` y decirlo.
8. Resumen final indicando el siguiente comando: `/story-code-review {story_id}`.

**Restricciones del skill** (documentarlas en su sección propia): no ejecuta tests ni builds; no reimplementa funcionalidad —si un hallazgo exige rework sustancial de código, lo marca como no aplicable y remite a `/story-implement-tasks`—; no borra `fix-directives.md` (eso lo hace `story-code-review` en su paso 4h al aprobar); todos los `.md` en UTF-8 sin BOM.

---

## Cambio 2 — Estado `CODE-REVIEW/NEEDS-CHANGES`

**Archivo:** `.claude/skills/story-code-review/SKILL.md`.

- **Paso 4g.2** (`:484-487`): el rechazo pasa a escribir `status: CODE-REVIEW` / `substatus: NEEDS-CHANGES` en vez de `READY-FOR-IMPLEMENT/DONE`.
- **Paso 4g.1** (`:471-478`): **eliminar** por completo el sub-paso que añade la tarea a `tasks.md`. Está roto (no casa con el parser) y queda superseded por `/story-fix`.
- Actualizar en el mismo archivo, para que no queden promesas desalineadas: la tabla de **Restricciones/Reglas** (fila de finalización con bloqueantes), el diagrama de **Posicionamiento**, la sección **Salida** y los dos mensajes del **Paso 7** y de `4g.2`, que deben nombrar `/story-fix {story_id}` como acción siguiente en lugar de sugerir reejecutar el review.

---

## Cambio 3 — Retirar el sub-flujo duplicado de `story-implement-tasks`

**Archivo:** `.claude/skills/story-implement-tasks/SKILL.md`. Al pasar la responsabilidad a `/story-fix`, este skill deja de conocer `fix-directives.md`:

- Quitar la fila `fix-directives.md` de la tabla **Entrada** (`:67`).
- Quitar `fix_directives_existe` del paso **2c** (`:284`) y la línea correspondiente del resumen de reanudación (`:301`).
- Quitar el bloque **«Detección de tarea especial»** y todo el **«Sub-flujo: Implementar fix-directives.md»** (`:410-443`), incluida la nota de diseño D-3.
- En la tabla de **Precondiciones** (`:87-92`), corregir las descripciones que hoy dicen «viene de story-code-review (rejection)»: tras el Cambio 2 los rechazos ya no llegan por aquí.

> Dejar el sub-flujo duplicado sería la vía rápida, pero garantiza divergencia: dos implementaciones de la misma lógica en dos skills. `/story-fix` pasa a ser el único dueño.

---

## Cambio 4 — Correcciones de coherencia

1. **`.claude/skills/story-code-review/assets/fix-directives-template.md`** — en «Ciclo de corrección» (`:34-39`): sustituir el estado inexistente `READY-FOR-VERIFY` por `CODE-REVIEW/DONE`, y nombrar `/story-fix {{STORY_ID}}` como el comando que aplica las correcciones (hoy dice «aplica las correcciones» sin decir quién ni cómo). Añadir que la lista blanca **se hace cumplir**, no es una recomendación.
2. **`.claude/skills/story-implement/SKILL.md`** — añadir un paso de verificación de precondición de estado, hoy inexistente: sus pasos 0–11 no leen el frontmatter salvo `11c`, así que puede ejecutarse sobre cualquier estado. Implementar además el `IMPLEMENT/IN-PROGRESS` inicial que su diagrama (`:52`) promete y nunca escribe. Debe **rechazar** `CODE-REVIEW/NEEDS-CHANGES` remitiendo a `/story-fix`.

---

## Fuera de alcance (detectado, no se toca)

- **Simetría con los otros gates (H11):** `story-verify:481-482` y `story-acceptance:406-407` también retroceden a `READY-FOR-IMPLEMENT/DONE`, pero sin generar `fix-directives.md`. `/story-fix` queda preparado para servirlos, pero extender esos dos gates es otra historia.
- **Estados huérfanos** `CODE-REVIEW/IN-PROGRESS`, `VERIFY/IN-PROGRESS` y `ACCEPTANCE/BLOCKED`: ningún skill los acepta como entrada, así que una ejecución interrumpida deja la historia sin salida.
- **Discrepancia de nomenclatura** `PLAN/IN-PROGRESS` (`story-plan:62`) vs `PLANNING/IN-PROGRESS` (`story-analyze:62`).
- Copia del paquete en `node_modules/.pnpm/agile-sddf@2.0.3/` (byte-idéntica): se regenera al instalar, no se edita.

---

## Verificación

Los skills SDDF operan sobre Markdown, así que se verifica comportamiento del pipeline, no build.

**Primero, limpiar el estado inconsistente de STORY-032.** Su `fix-directives.md` sigue en disco pero su hallazgo #1 ya fue corregido a mano, y el frontmatter se movió manualmente a `IMPLEMENT/DONE`. Ejecutar `/story-code-review STORY-032`: si aprueba, borra `fix-directives.md` en su paso 4h y deja una base limpia. **No sirve como caso de prueba del ciclo nuevo** precisamente porque su hallazgo ya está aplicado.

**Caso de prueba end-to-end** — provocar un rechazo real y recorrer el ciclo entero:

| # | Paso | Resultado esperado |
|---|---|---|
| 1 | Ejecutar `/story-code-review` sobre una historia con un hallazgo bloqueante real | `needs-changes`; `fix-directives.md` generado; `story.md` → **`CODE-REVIEW/NEEDS-CHANGES`**; el mensaje final nombra `/story-fix` |
| 2 | Comprobar `tasks.md` | **No** se añade ninguna tarea (paso 4g.1 eliminado) |
| 3 | Ejecutar `/story-fix {story_id}` | Aplica los hallazgos bloqueantes; genera `fix-report.md` |
| 4 | `git status --short` | Solo aparecen archivos de la lista blanca |
| 5 | Comprobar el frontmatter | `IMPLEMENT/DONE`, **sin edición manual** |
| 6 | Reejecutar `/story-code-review {story_id}` | `approved`; borra `fix-directives.md` (paso 4h) |
| 7 | `/story-verify {story_id}` | Precondición satisfecha; el ciclo completo queda cerrado |

**Casos negativos que deben cubrirse:**

| Caso | Resultado esperado |
|---|---|
| Historia **sin** `tasks.md` (el de este proyecto) | El ciclo funciona igual — es el criterio que descartaba la alternativa B |
| Corrección puramente documental | No se dispara maquinaria TDD ni se exige `design.md` |
| Hallazgo con `Archivo:Línea` en `docs/policies/**` | Se omite como referencia, no se modifica la política; queda registrado en `fix-report.md` |
| Un subagente toca un archivo fuera de la lista blanca | El skill termina en `blocked`, lo reporta y **no** actualiza `story.md` |
| `/story-fix` sobre una historia sin `fix-directives.md` | Error descriptivo, sin modificar nada |
| `/story-implement` sobre `CODE-REVIEW/NEEDS-CHANGES` | Rechazado, remitiendo a `/story-fix` (Cambio 4.2) |


