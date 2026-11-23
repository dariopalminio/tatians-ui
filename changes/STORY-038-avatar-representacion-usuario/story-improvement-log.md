---
type: improvement-log
story-id: STORY-038
improved: 2026-06-11
dimensions-improved: [N, V]
previous-score: 4.33
---

# Log de mejoras: STORY-038

## Resumen

- **Fecha:** 2026-06-11
- **Dimensiones mejoradas:** N, V
- **Score previo (FINVEST):** 4.33
- **Decisión previa:** APROBADA (mejora proactiva solicitada; gate APROBADA de /story-improve omitido manualmente)

## Cambios por dimensión

### N – Negociable (score previo: 3)

**Recomendación aplicada:** Los criterios afirmaban clases concretas (`ui-avatar--md`, `ui-avatar--circle`); reformular a comportamiento observable y mover el contrato de clases a `design.md`.

**Cambio realizado:** En el escenario principal se reemplazó `aplica el tamaño mediano por defecto (clase "ui-avatar--md") y forma circular (clase "ui-avatar--circle")` por `aplica el tamaño mediano y la forma circular por defecto`. El Scenario Outline pasó de aseverar `el elemento raíz tiene las clases "ui-avatar--<size>" y "ui-avatar--<shape>"` a `el avatar se muestra con el tamaño "<size>" y la forma "<shape>"`. En Notas se sustituyó la descripción del patrón BEM por una nota que indica que props y nomenclatura de clases son intención de producto y su contrato se cierra en `design.md`.

### V – Valiosa (score previo: 3)

**Recomendación aplicada:** Añadir beneficio observable (consistencia de identidad de usuario / cero imágenes rotas) medible en no funcionales.

**Cambio realizado:** Se añadió en Criterios no funcionales el bullet "Valor observable: el usuario nunca ve una imagen rota — siempre se muestra imagen válida, iniciales o ícono genérico —, garantizando identidad visual consistente en perfiles, comentarios y encabezados".
