---
type: improvement-log
story-id: STORY-037
improved: 2026-06-11
dimensions-improved: [N, V]
previous-score: 4.33
---

# Log de mejoras: STORY-037

## Resumen

- **Fecha:** 2026-06-11
- **Dimensiones mejoradas:** N, V
- **Score previo (FINVEST):** 4.33
- **Decisión previa:** APROBADA (mejora proactiva solicitada; gate APROBADA de /story-improve omitido manualmente)

## Cambios por dimensión

### N – Negociable (score previo: 3)

**Recomendación aplicada:** Evitar fijar el patrón de clases BEM (`ui-badge--<color>`) en los `Entonces`; preferir aserciones de comportamiento/visibilidad y dejar las clases a `design.md`.

**Cambio realizado:** El Scenario Outline pasó de aseverar `el indicador tiene las clases "ui-badge--<color>" y "ui-badge--<placement>"` a `el indicador se muestra con el color semántico "<color>" en la posición "<placement>"`. En Notas se reemplazó la descripción del patrón BEM por una nota que indica que props y nomenclatura de clases son intención de producto y su contrato se cierra en `design.md`.

### V – Valiosa (score previo: 3)

**Recomendación aplicada:** Anclar un beneficio observable (visibilidad inmediata de pendientes) en no funcionales.

**Cambio realizado:** Se añadió en Criterios no funcionales el bullet "Valor observable: el usuario percibe de un vistazo el número de elementos pendientes o el estado activo sobre el elemento sin abrirlo, reduciendo los pasos necesarios para detectar novedades en listas, tablas y menús".
