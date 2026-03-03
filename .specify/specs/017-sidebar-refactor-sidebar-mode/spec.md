# Feature Specification: Sidebar Mode Naming Refactor

**Feature Branch**: `[017-sidebar-refactor-sidebar-mode]`  
**Created**: 2026-03-02  
**Status**: implemented  
**Input**: User description: "Crea el spec 017-sidebar-refactor_sidebar_mode de refactorización de nombres de modos de sidebar... cambiar de 'persistent' | 'floating' | 'mini' | 'none' a 'push' | 'overlay' | 'icon' | 'none', con cambio en cascada en archivos relacionados."

## Clarifications

### Session 2026-03-02

- Q: ¿Debe existir compatibilidad con nombres antiguos (`persistent`, `floating`, `mini`) durante transición? → A: No; cambio estricto (breaking) con soporte exclusivo a `push`, `overlay`, `icon`, `none`.
- Q: ¿Los literales nuevos deben incluir espacios alrededor (`' push '`), o normalizarse sin espacios? → A: Normalizar sin espacios; usar exactamente `push`, `overlay`, `icon`, `none`.
- Q: ¿Cuál es el alcance del cambio en este feature? → A: Alcance completo del repositorio oficial: `packages/ui`, `apps/demo`, `apps/storybook` y pruebas/documentación relacionadas.
- Q: ¿Cómo debe comportarse el runtime ante un `sidebarMode` inválido en consumo no tipado? → A: Debe aplicar fallback seguro a `none`.
- Q: ¿Debe requerirse guía de migración obligatoria para este cambio breaking? → A: No; no es obligatoria en este feature.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Consumir nombres nuevos del sidebar (Priority: P1)

Como desarrollador que usa el layout, quiero configurar el modo de sidebar con nombres más claros (`push`, `overlay`, `icon`) para entender el comportamiento sin ambigüedad.

**Why this priority**: Es el cambio principal de contrato de uso. Si esto no funciona, el feature no entrega valor.

**Independent Test**: Puede validarse de forma independiente creando un layout con cada modo nuevo y confirmando que cada modo es aceptado y produce el comportamiento visual esperado.

**Acceptance Scenarios**:

1. **Given** que un desarrollador configura el layout en modo `push`, **When** renderiza la vista, **Then** el sidebar se comporta como el modo anteriormente conocido como `persistent`.
2. **Given** que un desarrollador configura el layout en modo `overlay`, **When** renderiza la vista, **Then** el sidebar se comporta como el modo anteriormente conocido como `floating`.
3. **Given** que un desarrollador configura el layout en modo `icon`, **When** renderiza la vista, **Then** el sidebar se comporta como el modo anteriormente conocido como `mini`.
4. **Given** que un desarrollador configura el layout en modo `none`, **When** renderiza la vista, **Then** el comportamiento se mantiene sin cambios respecto al estado actual.

---

### User Story 2 - Evitar configuraciones obsoletas (Priority: P2)

Como desarrollador, quiero que los nombres antiguos de modo de sidebar dejen de ser válidos para evitar configuraciones ambiguas o inconsistentes en código nuevo.

**Why this priority**: Reduce deuda técnica y asegura consistencia del API público.

**Independent Test**: Puede validarse intentando usar un nombre antiguo y verificando que no se considera válido en el contrato del componente.

**Acceptance Scenarios**:

1. **Given** que un desarrollador intenta usar `persistent`, `floating` o `mini`, **When** valida su integración con el contrato vigente del componente, **Then** esos valores se consideran obsoletos y no válidos para el nuevo contrato.

---

### User Story 3 - Mantener documentación y ejemplos alineados (Priority: P3)

Como desarrollador consumidor de la librería, quiero que ejemplos y documentación usen únicamente los nombres nuevos para poder copiar y aplicar configuraciones correctas sin correcciones manuales.

**Why this priority**: Previene errores de adopción y mejora experiencia de onboarding.

**Independent Test**: Puede validarse revisando material de uso y verificando que sólo aparezcan `push`, `overlay`, `icon` y `none`.

**Acceptance Scenarios**:

1. **Given** que un desarrollador consulta demos o documentación del layout, **When** busca modos de sidebar, **Then** sólo encuentra nombres del nuevo contrato.

### Edge Cases

- ¿Qué ocurre si una configuración heredada conserva uno de los nombres antiguos? Debe identificarse como incompatible con el nuevo contrato.
- ¿Qué ocurre si se usa `none`? Debe conservar el comportamiento previo sin cambios funcionales.
- ¿Qué ocurre si coexisten referencias antiguas y nuevas en distintos artefactos del proyecto? Debe evitarse la coexistencia para no generar resultados inconsistentes.
- ¿Qué ocurre si en runtime llega un valor inválido de `sidebarMode` desde código no tipado? Debe resolverse con fallback seguro a `none`.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST exponer un contrato de modos de sidebar con exactamente estos valores: `push`, `overlay`, `icon`, `none`.
- **FR-002**: El sistema MUST mapear el comportamiento esperado de los nuevos modos para que `push`, `overlay` e `icon` preserven respectivamente la intención funcional de `persistent`, `floating` y `mini`.
- **FR-003**: El sistema MUST mantener `none` como modo válido sin cambios de comportamiento respecto a la versión previa.
- **FR-004**: El sistema MUST dejar de considerar válidos los nombres `persistent`, `floating` y `mini` en el contrato vigente del layout.
- **FR-005**: El sistema MUST aplicar el cambio de nomenclatura de manera consistente en todos los artefactos relacionados al App Layout (tipos, consumo, documentación, ejemplos y pruebas aplicables).
- **FR-006**: El sistema MUST asegurar que no existan referencias residuales a nombres antiguos en artefactos mantenidos oficialmente por el proyecto tras completar la refactorización.
- **FR-007**: El sistema MUST preservar la experiencia funcional del usuario final en pantalla; el cambio debe ser de nomenclatura de API, no de comportamiento visual esperado.
- **FR-008**: El sistema MUST tratar este ajuste como cambio de contrato estricto (breaking), sin ventana de compatibilidad transitoria para `persistent`, `floating` y `mini`.
- **FR-009**: El sistema MUST definir los nuevos literales sin espacios en blanco alrededor; se consideran inválidas variantes con espacios.
- **FR-010**: El sistema MUST aplicar la actualización de nomenclatura en todo el repositorio oficial en alcance de mantenimiento: `packages/ui`, `apps/demo`, `apps/storybook` y artefactos de pruebas/documentación relacionados.
- **FR-011**: El sistema MUST manejar valores inválidos de `sidebarMode` en runtime con fallback seguro a `none` para evitar comportamientos inesperados.
- **FR-012**: El sistema MUST actualizar documentación y ejemplos con la nomenclatura nueva, sin requerir una guía de migración obligatoria como criterio de aceptación del feature.

### Key Entities *(include if feature involves data)*

- **Sidebar Mode**: Conjunto de valores permitidos para definir la interacción entre sidebar y contenido principal (`push`, `overlay`, `icon`, `none`).
- **Layout Configuration**: Configuración declarativa que determina cómo se renderiza el App Layout según el modo seleccionado.
- **Consumer Reference**: Cualquier uso documentado o de ejemplo donde se declara el modo de sidebar para integrar la librería.

## Assumptions

- El alcance incluye todo el repositorio oficial de mantenimiento para este cambio: `packages/ui`, `apps/demo`, `apps/storybook` y pruebas/documentación relacionadas.
- Se confirma política de cambio estricto (breaking): no habrá compatibilidad retroactiva con nombres antiguos.
- El comportamiento visual esperado por cada modo se mantiene equivalente al comportamiento previo, excepto por el nuevo nombre.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las configuraciones de sidebar en artefactos oficiales del proyecto usan exclusivamente `push`, `overlay`, `icon` o `none`.
- **SC-002**: El 100% de los nombres antiguos (`persistent`, `floating`, `mini`) deja de aparecer en contratos vigentes y ejemplos oficiales tras la refactorización.
- **SC-003**: En validaciones funcionales del layout, los 4 modos del nuevo contrato producen resultados esperados sin regresiones visibles frente a la intención funcional anterior.
- **SC-004**: Un desarrollador nuevo puede identificar el modo correcto para cada comportamiento en menos de 1 minuto usando sólo la documentación y demos oficiales.
