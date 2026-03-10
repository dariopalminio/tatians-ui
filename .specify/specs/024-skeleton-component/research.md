# Research: Skeleton Component Library Migration

## Decision: Migrar Skeleton de demo a `packages/ui` manteniendo API simple (`isLoaded`, `children`, `className`, `testId`)
- Rationale: El componente local actual en demo ya cubre la base funcional de carga/revelado. Reusar el comportamiento minimiza riesgo de regresion en UX.
- Alternatives considered: Rediseño completo del componente con nuevas variantes (fuera de alcance del spec).

## Decision: Modelar slots base/content como comportamiento de render, no subcomponentes separados
- Rationale: El spec exige slots base/content, pero el caso de uso se satisface con un wrapper que renderiza placeholder (base) y contenido oculto/revelado (content) dentro del mismo componente.
- Alternatives considered: Crear `SkeletonBase` y `SkeletonContent` como subcomponentes publicos (mas complejidad sin requerimiento explicito).

## Decision: `data-loaded` reflejara el estado en cada render con valores string (`"true"`/`"false"`)
- Rationale: El atributo debe ser observable y determinista para testing (SC-002). Serializar explicitamente evita ambiguedad en aserciones.
- Alternatives considered: Omitir atributo cuando `false` o usar boolean attributes (menos claro para contrato de pruebas).

## Decision: Mantener comportamiento estable sin `children`
- Rationale: Edge case requerido por FR-008; Skeleton debe mantener placeholder valido sin errores y sin romper layout.
- Alternatives considered: Requerir `children` obligatorios (rompe casos legitimos de placeholder puro).

## Decision: Exportacion publica y migracion demo en `Hero.tsx`
- Rationale: Hoy `Hero.tsx` consume `./Skeleton`; mover a `@tatians-react-ui-lib/ui` cumple FR-007 y elimina duplicacion local.
- Alternatives considered: Mantener wrapper local en demo (rompe objetivo de fuente unica).

## Decision: Validar accesibilidad y movimiento reducido
- Rationale: Constitucion exige WCAG 2.1 AA y pruebas de accesibilidad por feature nuevo; Skeleton animado debe respetar `prefers-reduced-motion`.
- Alternatives considered: Animacion fija sin soporte reduced motion (incumple constitucion).
