---
name: story-fix
description: >-
  Aplica las correcciones de fix-directives.md tras un rechazo de story-code-review,
  haciendo cumplir la lista blanca de archivos, y devuelve la historia a IMPLEMENT/DONE
  para reejecutar el gate. Usar cuando una historia queda en CODE-REVIEW/NEEDS-CHANGES.
  Invocar para "story-fix", "aplicar fix-directives", "corregir hallazgos del review",
  "arreglar rechazo de code review" o "remediar historia".
triggers:
  - story-fix
  - /story-fix
  - aplicar fix-directives
  - corregir hallazgos
  - corregir rechazo del code review
  - remediar historia
  - arreglar historia rechazada
---

## Objetivo

Cierra el ciclo de corrección entre un rechazo de `/story-code-review` y su reejecución. Es el **único dueño** de la lógica que consume `fix-directives.md`: lee los hallazgos bloqueantes, delega su corrección, verifica que no se tocó nada fuera de la lista blanca y devuelve la historia al estado que el gate exige.

**Qué hace este skill:**
- Verifica precondiciones antes de tocar nada (fail-fast ante estado o artefactos incorrectos)
- Parsea la tabla «Instrucciones de corrección» y la «Lista blanca de archivos permitidos» de `fix-directives.md`
- Delega cada hallazgo bloqueante a un subagente, pasándole la lista blanca como restricción dura
- **Hace cumplir la lista blanca**: audita el working tree antes y después, y bloquea si se modificó algo fuera de ella
- Genera `fix-report.md` con hallazgos aplicados, omitidos y archivos tocados
- Deja `story.md` en `IMPLEMENT/DONE` solo si todos los bloqueantes quedaron aplicados

**Qué NO hace este skill:**
- Ejecutar tests, builds ni linters — la verificación corresponde a `/story-verify`
- Reimplementar funcionalidad: si un hallazgo exige rework sustancial de código, lo marca como no aplicable y remite a `/story-implement-tasks`
- Reejecutar la revisión — eso lo decide el usuario invocando `/story-code-review`
- Borrar `fix-directives.md` — lo hace `story-code-review` en su Paso 4h cuando aprueba
- Modificar archivos de política (`docs/policies/**`), aunque aparezcan en la columna `Archivo:Línea`

### Posicionamiento

```
[story.md: CODE-REVIEW/NEEDS-CHANGES]   ← precondición requerida (viene de /story-code-review con bloqueantes)
     ↓
story-fix   → Aplica fix-directives.md y hace cumplir la lista blanca   ← aquí
     │   Al finalizar (todos aplicados):  story.md → IMPLEMENT/DONE
     │   Al finalizar (alguno sin aplicar): story.md → CODE-REVIEW/NEEDS-CHANGES (sin cambio)
     │   Violación de lista blanca:        story.md sin cambio, resultado `blocked`
     ↓
[story.md: IMPLEMENT/DONE]  →  /story-code-review (reejecución del gate)
──────────────────────────────────────────────────────────────────────────────────────
fix-directives.md     → What: hallazgos bloqueantes, acción requerida, lista blanca   [Requerido]
code-review-report.md → Why: contexto completo de la revisión que los originó          [Opcional]
fix-report.md         → Done: qué se aplicó, qué se omitió y por qué   ← aquí
```

---

## Entrada

| Artefacto | Ubicación | Requerido |
|---|---|---|
| `story.md` | `$SPECS_BASE/specs/03-stories/<STORY-NNN>/story.md` | ✓ obligatorio |
| `fix-directives.md` | `$SPECS_BASE/specs/03-stories/<STORY-NNN>/fix-directives.md` | ✓ obligatorio |
| `code-review-report.md` | `$SPECS_BASE/specs/03-stories/<STORY-NNN>/code-review-report.md` | opcional — aporta contexto al subagente |
| `constitution.md` | `$SPECS_BASE/policies/constitution.md` | opcional |

---

## Parámetros

| Parámetro | Tipo | Descripción |
|---|---|---|
| `{story_id}` | posicional | ID de la historia (ej. `STORY-032`) |
| `{story_path}` | posicional opcional | Ruta explícita al directorio; sobreescribe la resolución por glob |
| `--dry-run` | flag | Muestra los hallazgos y la lista blanca sin aplicar ninguna corrección |

Si no se proporciona ningún argumento, el skill lo solicita interactivamente.

---

## Precondiciones

El frontmatter de `story.md` debe cumplir alguna de estas condiciones:

| status | substatus | Caso |
|---|---|---|
| `CODE-REVIEW` | `NEEDS-CHANGES` | Camino normal desde `/story-code-review` |
| `READY-FOR-IMPLEMENT` | `DONE` | Compatibilidad con historias rechazadas antes de la introducción de `CODE-REVIEW/NEEDS-CHANGES`; requiere además que `fix-directives.md` exista |

Cualquier otro estado detiene la ejecución con error descriptivo **sin modificar ningún archivo**.

`fix-directives.md` debe existir en `$STORY_DIR` en ambos casos.

---

## Dependencias

- Skills: [`skill-preflight`]
- Subagentes: `general-purpose` (contrato ADR-0002), uno por hallazgo bloqueante

---

## Restricciones / Reglas

| Evento | status | substatus |
|--------|--------|-----------|
| Precondición requerida | `CODE-REVIEW` | `NEEDS-CHANGES` |
| Todos los bloqueantes aplicados | `IMPLEMENT` | `DONE` |
| Algún bloqueante sin aplicar | `CODE-REVIEW` | `NEEDS-CHANGES` (sin cambio) |
| Violación de lista blanca | sin cambio | sin cambio |

- **La lista blanca es vinculante, no orientativa.** Es la única garantía de que una corrección no se convierte en un cambio de alcance encubierto.
- **Los archivos bajo `docs/policies/**` nunca se modifican.** Cuando aparecen en `Archivo:Línea` son la referencia al criterio incumplido, no el objetivo de la edición.
- No ejecutar tests, builds ni linters.
- La ejecución es idempotente: `.tmp/story-fix/{story_id}/` se limpia al inicio.
- **Encoding**: todos los `.md` generados en **UTF-8 sin BOM**. Si aparecen caracteres como `Ã³` o `ðŸ“–`, es un error de codificación — corregirlo.

---

## Flujo de ejecución

### Paso 0 — Verificar entorno (`skill-preflight`)

Invocar `skill-preflight`. Si retorna `✗ Entorno inválido`, detener. Usar `$SPECS_BASE` en las rutas a artefactos y `$CLI_ROOT` en las rutas a skills.

### Paso 1 — Resolver historia y verificar precondiciones

#### 1a. Resolver el story_id

Si no se proporcionó argumento, preguntar:
```
¿Qué historia deseas corregir?
Proporciona el ID (ej. STORY-032) o la ruta completa al directorio.
```

#### 1b. Resolver el directorio

1. Ruta explícita `{story_path}` si se proporcionó
2. Glob `$SPECS_BASE/specs/03-stories/{story_id}-*/` — primera coincidencia

Si no se encuentra:
```
❌ No se encontró la historia {story_id} bajo $SPECS_BASE/specs/03-stories/
```
Detener.

#### 1c. Verificar artefactos

Comprobar `story.md` y `fix-directives.md`. Si falta alguno:
```
❌ Artefactos requeridos no encontrados en: <$STORY_DIR>/

   Faltantes:
   · <archivo>

Si la historia no fue rechazada por /story-code-review, no hay nada que corregir.
```
Detener **sin modificar ningún archivo**.

#### 1d. Verificar precondición de estado

Si no se cumple ninguna de las dos combinaciones válidas:
```
❌ La historia {story_id} no está en un estado válido para corrección.

   Estado actual: status: {valor} / substatus: {valor}

   /story-fix requiere uno de los siguientes estados:
   · CODE-REVIEW/NEEDS-CHANGES   → camino normal desde /story-code-review
   · READY-FOR-IMPLEMENT/DONE    → compatibilidad, con fix-directives.md presente

   Si la historia aún no ha sido revisada, ejecuta /story-code-review {story_id}.
```
Detener **sin modificar ningún archivo**.

Mostrar:
```
🔧 Iniciando corrección para: {story_id}
   Directorio: {ruta}
   Estado válido: {status}/{substatus} ✓
   fix-directives.md ✓ | code-review-report.md ✓/⏭️
```

---

### Paso 2 — Registrar estado del working tree

Ejecutar `git status --short` y registrar el resultado como `$TREE_BEFORE`.

Es la línea base para auditar la lista blanca en el Paso 5. Sin ella no es posible distinguir un archivo que ya estaba modificado antes de la corrección de uno que modificó un subagente.

Si el directorio no es un repositorio git:
```
⚠️ No es un repositorio git — la lista blanca no podrá auditarse automáticamente.
   Las correcciones se aplicarán, pero su cumplimiento deberá revisarse a mano.
```
Registrar `$WHITELIST_AUDITABLE = false` y continuar.

---

### Paso 3 — Parsear `fix-directives.md`

Extraer y registrar internamente:

1. **Frontmatter**: `story`, `max-severity`, `date`.
2. **Tabla «Instrucciones de corrección»**: una entrada por fila con los campos `#`, `Archivo:Línea`, `Dimensión`, `Severidad`, `Hallazgo`, `Acción requerida` → `$FINDINGS`.
3. **Sección «Lista blanca de archivos permitidos»**: las rutas de archivo listadas → `$WHITELIST`.

**Clasificación de cada hallazgo:**

| Condición | Clasificación | Tratamiento |
|---|---|---|
| `Archivo:Línea` apunta a `docs/policies/**` | `referencia` | **No se edita.** Es la cita del criterio incumplido, no el objetivo. Se registra en el reporte como omitido por diseño. |
| `Archivo:Línea` vacío o `[archivo no especificado]` | `sin-objetivo` | No se puede aplicar automáticamente. Se registra como omitido, con el hallazgo íntegro para tratamiento manual. |
| Resto | `aplicable` | Se delega al subagente en el Paso 4. |

Mostrar:
```
📋 Fix directives cargadas:
   Hallazgos bloqueantes:  {N}
   · aplicables:           {N}
   · referencias a policy: {N}
   · sin objetivo:         {N}
   Lista blanca:           {N} archivo(s)
```

**Si `--dry-run`:** mostrar la tabla de hallazgos clasificados y la lista blanca, y terminar sin modificar nada.

**Si no hay hallazgos aplicables:**
```
ℹ️  Ningún hallazgo es aplicable automáticamente.
   Revisa fix-directives.md y aplícalos manualmente.
```
Generar igualmente `fix-report.md` documentando la situación y terminar sin cambiar el estado de `story.md`.

---

### Paso 4 — Aplicar correcciones (delegación)

Limpiar y recrear `.tmp/story-fix/{story_id}/`.

Para cada hallazgo `aplicable`, en orden de la tabla:

Mostrar: `[#{n}] → corrigiendo {archivo}...`

Lanzar un subagente vía `Agent` (`subagent_type: general-purpose`) cuyo prompt incluya:
- El hallazgo completo: `Archivo:Línea`, `Dimensión`, `Severidad`, `Hallazgo`, `Acción requerida`
- **La lista blanca como restricción dura**, con la instrucción explícita de no modificar ningún archivo fuera de ella y de reportar si la corrección lo exigiese
- El contexto de `story.md` y, si existe, la sección relevante de `code-review-report.md`
- La instrucción de **no ejecutar tests ni builds**
- La instrucción de guardar los `.md` en UTF-8 sin BOM

> **Por qué se delega en vez de editar mecánicamente.** La corrección rara vez es un reemplazo en `archivo:línea`: suele ser una reescritura de prosa que debe encajar con el texto circundante y con las decisiones ya tomadas en `design.md`. Un subagente con el hallazgo y la acción requerida produce una corrección que el gate volverá a aceptar; una sustitución ciega, no.

El subagente escribe su resultado en `.tmp/story-fix/{story_id}/{n}/results.json`:
```json
{
  "status": "ok | error | not-applicable",
  "finding": "{n}",
  "files_modified": ["..."],
  "summary": "qué se cambió",
  "message": "solo si status != ok"
}
```

**Tratamiento del resultado:**

| `status` | Acción |
|---|---|
| `ok` | Registrar como aplicado. Mostrar `[#{n}] ✓ corregido: {archivo}` |
| `not-applicable` | El hallazgo exige rework sustancial de código. Registrar como no aplicable con su `message` y **continuar con los siguientes**. Mostrar `[#{n}] ⏭️ requiere reimplementación — ver fix-report.md` |
| `error` | Registrar el fallo y **continuar con los siguientes**. Mostrar `[#{n}] ❌ {message}` |

No detener el bucle ante un fallo individual: es preferible aplicar los hallazgos que sí se pueden y reportar el resto con precisión.

---

### Paso 5 — Hacer cumplir la lista blanca

**Si `$WHITELIST_AUDITABLE = false`:** omitir este paso y anotarlo en el reporte.

Ejecutar `git status --short` de nuevo → `$TREE_AFTER`.

Calcular `$TOUCHED` = archivos presentes en `$TREE_AFTER` que no estaban en `$TREE_BEFORE`, o cuyo estado cambió.

Excluir de la comprobación los artefactos que este skill genera por diseño (`fix-report.md` y `.tmp/**`).

**Si algún archivo de `$TOUCHED` no está en `$WHITELIST`:**
```
🚫 Violación de la lista blanca — corrección abortada

   Archivos modificados fuera de la lista blanca:
   · <archivo>

   Lista blanca declarada en fix-directives.md:
   · <archivo>

   story.md NO se ha modificado. Revisa los cambios con `git diff` y decide si
   revertirlos o ampliar la lista blanca en fix-directives.md antes de reintentar.
```
Generar `fix-report.md` con resultado `blocked`, **no** actualizar `story.md`, y terminar.

**Si todos los archivos tocados están en la lista blanca:**
```
✅ Lista blanca respetada — {N} archivo(s) modificado(s)
```

---

### Paso 6 — Generar `fix-report.md`

Leer `assets/fix-report-template.md` como fuente de verdad de la estructura y completarlo con:
- Frontmatter: `story`, fecha actual, `fix-status` (`applied` | `partial` | `blocked`), `max-severity` heredada de `fix-directives.md`
- Resumen: total de hallazgos, aplicados, omitidos por referencia a policy, sin objetivo, no aplicables y fallidos
- Tabla de detalle por hallazgo con su resultado y los archivos tocados
- Resultado de la auditoría de lista blanca
- Siguiente acción

Guardar en `$STORY_DIR/fix-report.md`.

---

### Paso 7 — Actualizar `story.md`

**Si todos los hallazgos bloqueantes quedaron aplicados** (ninguno en `error`, `not-applicable` ni `sin-objetivo`):
- `status: IMPLEMENT`
- `substatus: DONE`
- `updated: {fecha actual}`

```
📋 Estado story.md: IMPLEMENT/DONE ✓
```

**Si quedó alguno sin aplicar:** no modificar el frontmatter.
```
⚠️ {N} hallazgo(s) sin aplicar — story.md permanece en CODE-REVIEW/NEEDS-CHANGES
   Resuélvelos manualmente y vuelve a ejecutar /story-fix {story_id}.
```

---

### Paso 8 — Resumen final

```
─────────────────────────────────────────────────────────────
 Fix: {story_id} — {story_title}
─────────────────────────────────────────────────────────────
 Hallazgos bloqueantes:  {N}
 · aplicados:            {N}
 · referencias a policy: {N}  (omitidos por diseño)
 · sin objetivo:         {N}
 · no aplicables:        {N}
 · fallidos:             {N}
─────────────────────────────────────────────────────────────
 Lista blanca: respetada ✓ / violada 🚫 / no auditable ⚠️
 Archivos modificados: {N}
─────────────────────────────────────────────────────────────

📄 Reporte: {$STORY_DIR}/fix-report.md
📋 Estado:  {story_id} → {nuevo_estado}

✅ Correcciones aplicadas — ejecuta /story-code-review {story_id} para reevaluar
```

O, si quedaron hallazgos sin aplicar:
```
⚠️ Corrección parcial: {N} hallazgo(s) requieren intervención manual.
   Consulta fix-report.md y resuélvelos antes de reejecutar el gate.
```

---

## Manejo de errores

| Condición | Mensaje | Acción |
|---|---|---|
| Historia no encontrada | `❌ No se encontró la historia {story_id}` | Detener |
| `story.md` o `fix-directives.md` ausente | `❌ Artefactos requeridos no encontrados` | Detener sin modificar nada |
| Estado inválido | `❌ La historia no está en un estado válido para corrección` | Detener sin modificar nada |
| No es repositorio git | `⚠️ La lista blanca no podrá auditarse automáticamente` | Continuar con `$WHITELIST_AUDITABLE = false` |
| Tabla de instrucciones vacía o no parseable | `❌ fix-directives.md no contiene una tabla «Instrucciones de corrección» legible` | Detener sin modificar nada |
| Ningún hallazgo aplicable | `ℹ️ Ningún hallazgo es aplicable automáticamente` | Generar reporte, no cambiar estado |
| Subagente retorna `error` | `[#{n}] ❌ {message}` | Registrar y continuar con los siguientes |
| Subagente retorna `not-applicable` | `[#{n}] ⏭️ requiere reimplementación` | Registrar, remitir a `/story-implement-tasks`, continuar |
| Archivo modificado fuera de la lista blanca | `🚫 Violación de la lista blanca — corrección abortada` | Reporte `blocked`, no actualizar `story.md` |

---

## Salida

| Artefacto | Condición |
|---|---|
| `$SPECS_BASE/specs/03-stories/<STORY-NNN>/fix-report.md` | Siempre que se llegue al Paso 6 |
| `story.md` actualizado a `IMPLEMENT/DONE` | Solo si todos los bloqueantes quedaron aplicados |
| `.tmp/story-fix/{story_id}/{n}/results.json` | Temporal, uno por hallazgo delegado |

`fix-directives.md` **no se borra**: lo elimina `story-code-review` en su Paso 4h cuando la reejecución del gate aprueba.
