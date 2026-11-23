---
type: improvement-log
story-id: STORY-039
improved: 2026-06-11
dimensions-improved: [N, V]
previous-score: 4.08
---

# Log de mejoras: STORY-039

## Resumen

- **Fecha:** 2026-06-11
- **Dimensiones mejoradas:** N, V
- **Score previo (FINVEST):** 4.08
- **Decisión previa:** APROBADA marginal (mejora proactiva solicitada; gate APROBADA de /story-improve omitido manualmente)

## Cambios por dimensión

### N – Negociable (score previo: 3)

**Recomendación aplicada:** Trasladar la anatomía de composición (`Dropdown.Trigger`/`Menu`/`Item`) y el ejemplo de uso a `design.md`; mantener en la historia el qué/para qué.

**Cambio realizado:** Se amplió la nota de composición en "Notas / contexto adicional" indicando que la anatomía de composición (`Dropdown.Trigger`/`Menu`/`Item`) y el inventario de props son intención de producto y su contrato se cierra en `design.md`.

### V – Valiosa (score previo: 3)

**Recomendación aplicada:** Anclar un beneficio observable (acciones de overflow accesibles en tablas/navbar) en no funcionales.

**Cambio realizado:** Se añadió en Criterios no funcionales el bullet "Valor observable: concentra las acciones de overflow accesibles en un solo punto (navbars, filas de tablas, listados), evitando saturar la interfaz con botones y habilitando navegación completa por teclado".

> Nota sobre S (2) y E (3): fuera del alcance N/V de esta pasada. Recomendación pendiente — si en planning la historia crece, aplicar `/story-split` separando (a) abrir/seleccionar de (b) teclado/typeahead + a11y, y documentar el spike de gestión de foco en `design.md`.
