---
type: improvement-log
story-id: STORY-034
improved: 2026-06-11
dimensions-improved: [N, V]
previous-score: 4.33
---

# Log de mejoras: STORY-034

## Resumen

- **Fecha:** 2026-06-11
- **Dimensiones mejoradas:** N, V
- **Score previo (FINVEST):** 4.33
- **Decisión previa:** APROBADA (mejora proactiva solicitada; gate APROBADA de /story-improve omitido manualmente)

## Cambios por dimensión

### N – Negociable (score previo: 3)

**Recomendación aplicada:** El detalle de `minRows`/`maxRows`/`disableAutosize` puede vivir en `design.md`; centrar la historia en "multilínea con validación accesible".

**Cambio realizado:** Se añadió en Notas un bullet que indica que el inventario de props y el detalle del auto-resize (`minRows`/`maxRows`/`disableAutosize`) son intención de producto y su contrato se cierra en `design.md`.

### V – Valiosa (score previo: 3)

**Recomendación aplicada:** Considerar un beneficio medible (reducción de errores de envío por validación inline).

**Cambio realizado:** Se añadió en Criterios no funcionales el bullet "Valor observable: la validación inline (estado invalid + errorMessage accesible) permite corregir el contenido antes de enviar, reduciendo los envíos fallidos de formularios con campos de texto largo".
