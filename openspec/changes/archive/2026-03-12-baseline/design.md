## Context

El repositorio tatians-ui contiene una librería de componentes React completamente funcional (28 features implementadas). No existía documentación en formato OpenSpec. Este diseño describe el enfoque para generar retroactivamente las especificaciones de todas las capacidades actuales a partir del código fuente como fuente de verdad.

## Goals / Non-Goals

**Goals:**
- Crear 17 archivos `openspec/specs/*/spec.md` que documenten el comportamiento actual del código.
- Establecer una línea base verificable para futuros cambios via `/opsx:propose → apply → archive`.
- Capturar contratos de API públicos, reglas de negocio y accesibilidad tal como están implementados.

**Non-Goals:**
- No modificar ningún código fuente (`packages/ui`, `apps/*`).
- No agregar cobertura de tests ni corregir defectos existentes.
- No cambiar las especificaciones SpecKit en `.specify/specs/`.

## Decisions

### D1: Ingeniería inversa desde el código, no desde los spec SpecKit
**Decisión**: Las specs OpenSpec se generan leyendo el código TypeScript/CSS directamente, usando los archivos `.specify/specs/` solo como referencia histórica.
**Razón**: Los spec SpecKit usan un formato diferente y pueden estar desactualizados respecto al código real. El código es la fuente de verdad.
**Alternativa descartada**: Traducir spec SpecKit → OpenSpec mecánicamente (introduce errores de sincronización).

### D2: Una spec por capacidad funcional, no por archivo de código
**Decisión**: Agrupar componentes relacionados (ej. Checkbox + CheckboxGroup) en una sola spec, y subcomponentes en la spec del componente padre (ej. ModalContent en `modal`).
**Razón**: Mantiene las specs cohesivas y minimiza fragmentación. El número de specs debe ser manejable (≤20).
**Alternativa descartada**: Una spec por componente React (demasiado granular, 30+ archivos).

### D3: Formato `## ADDED Requirements` para todas las specs
**Decisión**: Como no hay specs OpenSpec preexistentes, todos los requerimientos se declaran bajo `## ADDED Requirements`.
**Razón**: El sistema OpenSpec usa este header para distinguir requerimientos nuevos vs. modificaciones.

### D4: Escenarios centrados en comportamiento observable, no en implementación
**Decisión**: Los escenarios describen `WHEN <acción del usuario o sistema> THEN <resultado observable>`, sin referenciar nombres de clases CSS o detalles de implementación interna.
**Razón**: Las specs deben ser estables ante refactors internos.

## Risks / Trade-offs

- **Riesgo: Comportamiento no documentado en código** → Inspección directa de `.tsx` y `.css` para deducir comportamiento; anotar áreas ambiguas como "implementación define comportamiento exacto".
- **Riesgo: Specs incompletas** → Priorizar contratos públicos (props, ARIA, testId, eventos) sobre detalles de CSS; las specs pueden refinarse incrementalmente.
- **Trade-off: 17 specs de golpe** → El volumen es necesario para establecer la línea base; se crean todas en este cambio único en lugar de hacerlo feature-por-feature.
