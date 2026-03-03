# Phase 0 — Research

## Decision 1: Migrar a composición por capas (AppLayout + useSidebar + Sidebar por modo)
- Decision: Separar explícitamente orquestación (`AppLayout`), lógica compartida (`useSidebar`) y representación específica por modo (`SidebarPush`, `SidebarOverlay`, `SidebarIcon`, `SidebarNone`).
- Rationale: El `Sidebar` monolítico actual concentra demasiadas responsabilidades, elevando riesgo de regresión cruzada y dificultando pruebas aisladas por modo.
- Alternatives considered: Mantener un `Sidebar` único con más condicionales; rechazado por complejidad incremental y bajo aislamiento.

## Decision 2: Estado único y transiciones determinísticas en hook compartido
- Decision: Centralizar estado (`isOpen`, `isExpanded`) y transiciones (`open`, `close`, `toggle`, `expandTemporarily`, `collapseTemporarily`) en una única fuente de verdad.
- Rationale: Garantiza regla determinística “última acción válida gana” y evita estados duplicados entre contexto/componentes.
- Alternatives considered: Estado local por componente de modo; rechazado por inconsistencias al cambiar modo/breakpoint.

## Decision 3: Resolver responsive con función pura de modo efectivo
- Decision: Definir una resolución explícita `requestedMode -> effectiveMode` testeable.
- Rationale: Reduce divergencias entre `Topbar`, `Sidebar` y `AppLayout` en mobile/tablet/desktop.
- Alternatives considered: Resolver responsive ad hoc en cada componente; rechazado por duplicación.

## Decision 4: Política de compatibilidad con breaking changes gobernada por SemVer
- Decision: Permitir breaking changes justificados en layout con guía de migración obligatoria, capa adaptadora temporal y validación en demo/tests.
- Rationale: Alinea con semver y reduce fricción de adopción durante el refactor arquitectónico.
- Alternatives considered: Corte big-bang sin adaptación; rechazado por alto riesgo operativo.

## Decision 5: Diagnóstico observable sin ruido en producción
- Decision: Mantener warning en desarrollo y definir interfaz interna de diagnóstico/logger inyectable para observabilidad y testabilidad.
- Rationale: Cumple requisito de diagnóstico observable, evita dependencia de `console.warn` como único canal y no añade runtime deps.
- Alternatives considered: Solo `console.warn`; rechazado por baja observabilidad en entornos no dev.

## Decision 6: `dropdown` fuera de alcance en feature 018
- Decision: Excluir `dropdown` de FR/SC de 018 y planificarlo como feature independiente.
- Rationale: El código actual no soporta `dropdown` y forzarlo en 018 rompe el foco del refactor de arquitectura base.
- Alternatives considered: Implementar `dropdown` en paralelo; rechazado por aumento de alcance y riesgo.

## Decision 7: Estrategia de pruebas por capas
- Decision: Reforzar validación con pruebas unitarias de hook, pruebas de componentes por modo, integración en `AppLayout` y E2E de flujos críticos.
- Rationale: Permite localizar fallas rápidamente y cubrir accesibilidad/interacciones contextuales.
- Alternatives considered: Solo pruebas de integración end-to-end; rechazado por baja precisión diagnóstica.
