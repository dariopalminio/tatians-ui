# Research: Code Component Library Migration

## Decision: Migrar `Code` desde demo a `packages/ui` con API enfocada en inline code
- Rationale: El objetivo principal es lectura en linea y consistencia visual (FR-001, FR-002, FR-003). Un componente simple con `children` y `radius` cubre alcance sin introducir complejidad de bloques de código avanzados.
- Alternatives considered: Mantener implementación local en demo (duplica mantenimiento); convertirlo en bloque tipo editor (fuera de alcance funcional).

## Decision: `radius` como prop semántica controlada por tokens del sistema
- Rationale: FR-004 y FR-005 requieren personalización + fallback consistente; usar variantes de radio mapeadas a tokens (`--ui-radius-*`) mantiene alineación con design system.
- Alternatives considered: `radius` libre como valor CSS arbitrario (menos consistente); no exponer `radius` (incumple FR-004).

## Decision: Render semántico inline con elemento base `code`
- Rationale: FR-003 y US1 priorizan lectura en texto corrido. Usar `<code>` conserva semántica web y compatibilidad con accesibilidad.
- Alternatives considered: usar `div`/`span` sin semántica de código (pierde significado semántico).

## Decision: Manejar contenido vacío y caracteres especiales sin transformación
- Rationale: Edge cases exigen estabilidad con contenido vacío y símbolos literales. El componente no debe parsear ni escapar adicionalmente más allá del comportamiento estándar de React.
- Alternatives considered: sanitización o parsing custom (innecesario para inline code simple).

## Decision: Publicación en demo con ruta dedicada y entrada en menú
- Rationale: FR-007 y FR-008 requieren descubrimiento en demo en menos de 2 clics (SC-004). Se implementará página `CodePage` + componente `CodeDemo` + entrada en `SidebarDemo` + ruta en `App.tsx`.
- Alternatives considered: reutilizar Home sin ruta dedicada (no cumple FR-008).

## Decision: Incluir `testId`/`data-testid` y pruebas de accesibilidad
- Rationale: Constitución exige contracto de test IDs y validación de accesibilidad en cada feature nueva.
- Alternatives considered: testear solo por texto visible (frágil ante cambios de copy).
