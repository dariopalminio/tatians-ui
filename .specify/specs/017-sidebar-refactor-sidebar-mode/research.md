# Research - 017 Sidebar Mode Naming Refactor

## Decision 1: Rollout de rename como breaking change atómico

- **Decision**: Ejecutar migración estricta (sin aliases legacy) en una sola ventana de release para `packages/ui`, `apps/demo` y `apps/storybook`.
- **Rationale**: Evita estados parcialmente migrados y contradicciones entre contrato tipado, demos y documentación.
- **Alternatives considered**:
  - Compatibilidad temporal con nombres antiguos (rechazado por definición del feature).
  - Migración por etapas por paquete (rechazado por riesgo de inconsistencias).

## Decision 2: Canonical source of truth para modos

- **Decision**: Centralizar literales en el tipo público `SidebarMode` (`push | overlay | icon | none`) y propagar desde esa fuente.
- **Rationale**: Reduce drift semántico entre AppLayout, Sidebar, Topbar, stories, tests y demo.
- **Alternatives considered**:
  - Redefinir strings por capa (rechazado por duplicación y errores de sincronización).
  - Mantener literales legacy como alias internos (rechazado por romper la política strict-breaking).

## Decision 3: Estrategia de migración asistida por compilador + búsqueda

- **Decision**: Cambiar primero la unión literal en `types.ts` y corregir compilación fallida en cascada; complementar con búsqueda regex de literales legacy.
- **Rationale**: TypeScript detecta usos tipados, y la búsqueda cubre textos no tipados (docs/stories).
- **Alternatives considered**:
  - Reemplazo global ciego (rechazado por riesgo de renombrar términos no equivalentes).
  - Solo confiar en `grep` (rechazado por menor seguridad en contrato tipado).

## Decision 4: Manejo runtime de valores inválidos

- **Decision**: Normalizar entrada de `sidebarMode` en borde de `AppLayout` con allowlist estricta y fallback seguro a `none` para valores inválidos en consumo no tipado.
- **Rationale**: Mantiene robustez en JS no tipado sin reintroducir soporte legacy en el contrato público.
- **Alternatives considered**:
  - Error fatal en runtime (rechazado por impacto operativo en producción).
  - Aceptar variantes con espacios/mayúsculas (rechazado por ocultar errores de integración).

## Decision 5: Exclusiones explícitas para validación de residuales

- **Decision**: Verificar ausencia de `persistent|floating|mini` solo en fuentes editables y excluir artefactos generados (`dist`, `storybook-static`, reportes e2e).
- **Rationale**: Evita falsos positivos de outputs build ya versionados/generados.
- **Alternatives considered**:
  - Escanear todo el repositorio sin exclusión (rechazado por ruido alto).

## Decision 6: Contrato de integración para validación

- **Decision**: Publicar contrato OpenAPI de referencia en `contracts/openapi.yaml` para formalizar set de modos válidos, normalización y fallback.
- **Rationale**: Entrega una interfaz verificable y consistente para QA/automatización del comportamiento esperado.
- **Alternatives considered**:
  - No generar contrato (rechazado por requerimiento del flujo plan fase 1).
  - Contrato solo narrativo en markdown (rechazado por menor capacidad de validación automática).

## Initial Inventory (T002)

- Referencias legacy detectadas inicialmente en:
  - `packages/ui/src/layout/AppLayout/**` (tipos, lógica, stories, tests, estilos)
  - `packages/ui/src/layout/Sidebar/**` (lógica, estilos, tests)
  - `packages/ui/src/layout/Topbar/**` (comentarios y ramas de decisión)
  - `apps/demo/src/components/Layout.tsx`
  - `apps/demo/src/components/LayoutInfoDemo.tsx`
  - `apps/demo/src/pages/LayoutPage.tsx`

## Editable Sources Audit (T034 / T035)

- Búsqueda final sobre fuentes editables de layout/demo con patrón de literales exactos legacy (`"persistent"|"floating"|"mini"`).
- Resultado: **0 coincidencias** en `packages/ui/src/layout/**` y `apps/demo/src/**`.
- Nota: se mantienen referencias históricas en documentación de migración/changelog donde corresponden como contexto de breaking changes.
