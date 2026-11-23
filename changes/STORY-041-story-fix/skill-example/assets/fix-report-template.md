---
type: fix-report
story: {{STORY_ID}}
title: "Fix Report: {{STORY_ID}}"
fix-status: {{FIX_STATUS}}
date: {{DATE}}
max-severity: {{MAX_SEVERITY}}
based-on: fix-directives.md
---

<!-- Referencias -->
[[{{STORY_SLUG}}]]

# Fix Report: {{STORY_ID}}

## Resumen

| Campo | Valor |
|-------|-------|
| Historia | {{STORY_ID}} — {{STORY_TITLE}} |
| Fix status | {{FIX_STATUS}} |
| Severidad máxima de origen | {{MAX_SEVERITY}} |
| Fecha | {{DATE}} |

| Métrica | Valor |
|---|---|
| Hallazgos bloqueantes | {{TOTAL_FINDINGS}} |
| Aplicados | {{TOTAL_APPLIED}} |
| Omitidos — referencia a policy | {{TOTAL_POLICY_REFS}} |
| Omitidos — sin objetivo | {{TOTAL_NO_TARGET}} |
| No aplicables (requieren reimplementación) | {{TOTAL_NOT_APPLICABLE}} |
| Fallidos | {{TOTAL_FAILED}} |

---

## Detalle por hallazgo

| # | Archivo:Línea | Dimensión | Severidad | Resultado | Archivos modificados | Nota |
|---|---------------|-----------|-----------|-----------|----------------------|------|
{{FINDINGS_TABLE}}

Valores de la columna **Resultado**:

| Valor | Significado |
|---|---|
| `aplicado` | La corrección se aplicó correctamente |
| `referencia` | El `Archivo:Línea` apunta a `docs/policies/**`: es la cita del criterio incumplido, no un objetivo de edición. Omitido por diseño |
| `sin-objetivo` | El hallazgo no declara archivo, así que no puede aplicarse automáticamente. Requiere tratamiento manual |
| `no-aplicable` | Exige rework sustancial de código. Corresponde a `/story-implement-tasks`, no a este skill |
| `fallido` | El subagente no pudo completar la corrección. Ver la nota |

---

## Auditoría de la lista blanca

**Resultado:** {{WHITELIST_RESULT}}

### Lista blanca declarada en `fix-directives.md`

{{WHITELIST_DECLARED}}

### Archivos efectivamente modificados

{{FILES_TOUCHED}}

{{WHITELIST_VIOLATIONS}}

> La lista blanca es vinculante: es la garantía de que una corrección no se convierte en un cambio de alcance encubierto. Si una corrección legítima necesita tocar un archivo fuera de ella, lo correcto es ampliar la lista en `fix-directives.md` de forma explícita, no saltársela.

---

## Siguiente acción

{{NEXT_ACTION}}
