# Tasks: Sidebar Mode Naming Refactor

**Input**: Design documents from `.specify/specs/017-sidebar-refactor-sidebar-mode/`
**Prerequisites**: `plan.md` (required), `spec.md` (required for user stories), `research.md`, `data-model.md`, `contracts/`, `quickstart.md`

**Tests**: Se incluyen tareas de tests porque el cambio afecta comportamiento y contrato público del layout.

**Organization**: Tasks grouped by user story for independent implementation and validation.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Preparar baseline de migración y scope de edición.

- [ ] T001 Confirmar scope editable y exclusiones de artefactos generados en .specify/specs/017-sidebar-refactor-sidebar-mode/quickstart.md
- [ ] T002 [P] Registrar inventario inicial de referencias legacy (`persistent|floating|mini`) en .specify/specs/017-sidebar-refactor-sidebar-mode/research.md
- [ ] T003 [P] Verificar archivos objetivo del refactor en .specify/specs/017-sidebar-refactor-sidebar-mode/plan.md

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Establecer contrato canónico y base técnica que bloquea todas las historias.

**⚠️ CRITICAL**: No iniciar historias hasta completar esta fase.

- [ ] T004 Actualizar tipo canónico `SidebarMode` en packages/ui/src/layout/AppLayout/types.ts
- [ ] T005 [P] Actualizar exportaciones de tipos de layout en packages/ui/src/index.ts
- [ ] T006 [P] Alinear exportaciones de layout en packages/ui/src/layout/index.ts
- [ ] T007 Implementar normalización strict allowlist + fallback `none` en packages/ui/src/layout/AppLayout/AppLayout.tsx
- [ ] T008 [P] Renombrar ramas/comentarios de modos en packages/ui/src/layout/Topbar/Topbar.tsx
- [ ] T009 [P] Renombrar ramas/comportamiento de modos en packages/ui/src/layout/Sidebar/Sidebar.tsx
- [ ] T010 Alinear clases/modificadores por modo en packages/ui/src/layout/Sidebar/Sidebar.css
- [ ] T011 [P] Alinear clases/estados de layout por modo en packages/ui/src/layout/AppLayout/AppLayout.css
- [ ] T012 Actualizar valores y tipos de contexto para modos nuevos en packages/ui/src/layout/AppLayout/LayoutContext.tsx
- [ ] T013 [P] Alinear helpers/consumo de contexto en packages/ui/src/layout/AppLayout/useLayoutContext.ts

**Checkpoint**: Contrato base listo; historias pueden ejecutarse.

---

## Phase 3: User Story 1 - Consumir nombres nuevos del sidebar (Priority: P1) 🎯 MVP

**Goal**: Permitir uso funcional de `push`, `overlay`, `icon`, `none` en el AppLayout con comportamiento equivalente al anterior.

**Independent Test**: Renderizar layout con cada modo nuevo y verificar comportamiento visual esperado por modo.

### Tests for User Story 1

- [ ] T014 [P] [US1] Actualizar casos de aceptación de modos nuevos en packages/ui/src/layout/AppLayout/AppLayout.test.tsx
- [ ] T015 [P] [US1] Actualizar pruebas de comportamiento por modo en packages/ui/src/layout/Sidebar/Sidebar.test.tsx
- [ ] T016 [P] [US1] Actualizar pruebas de interacción topbar según modos nuevos en packages/ui/src/layout/Topbar/Topbar.test.tsx

### Implementation for User Story 1

- [ ] T017 [US1] Reemplazar decisiones de modo en packages/ui/src/layout/AppLayout/AppLayout.tsx para `push|overlay|icon|none`
- [ ] T018 [US1] Ajustar rendering condicional de sidebar en packages/ui/src/layout/Sidebar/Sidebar.tsx
- [ ] T019 [US1] Ajustar reglas de botones/controles según modo en packages/ui/src/layout/Topbar/Topbar.tsx
- [ ] T020 [US1] Actualizar controles/args de modos en packages/ui/src/layout/AppLayout/AppLayout.stories.tsx
- [ ] T021 [US1] Actualizar ejemplos de sistema de layout en packages/ui/src/layout/AppLayout/LayoutSystem.stories.tsx

**Checkpoint**: US1 funcional e independiente.

---

## Phase 4: User Story 2 - Evitar configuraciones obsoletas (Priority: P2)

**Goal**: Hacer inválidos los nombres legacy y aplicar fallback seguro a `none` en runtime no tipado.

**Independent Test**: Intentar valores legacy/inválidos y verificar que no son válidos en contrato y que runtime cae a `none`.

### Tests for User Story 2

- [ ] T022 [P] [US2] Agregar pruebas de fallback runtime para valores inválidos en packages/ui/src/layout/AppLayout/AppLayout.test.tsx
- [ ] T023 [P] [US2] Agregar pruebas de no-regresión para modo `none` en packages/ui/src/layout/AppLayout/AppLayout.test.tsx
- [ ] T024 [P] [US2] Validar contrato de normalización legacy→fallback en .specify/specs/017-sidebar-refactor-sidebar-mode/contracts/openapi.yaml

### Implementation for User Story 2

- [ ] T025 [US2] Eliminar referencias legacy residuales en lógica de AppLayout en packages/ui/src/layout/AppLayout/AppLayout.tsx
- [ ] T026 [US2] Eliminar referencias legacy residuales en lógica de Sidebar en packages/ui/src/layout/Sidebar/Sidebar.tsx
- [ ] T027 [US2] Eliminar referencias legacy residuales en lógica de Topbar en packages/ui/src/layout/Topbar/Topbar.tsx
- [ ] T028 [US2] Actualizar reglas de validación del modelo de dominio en .specify/specs/017-sidebar-refactor-sidebar-mode/data-model.md

**Checkpoint**: US2 funcional e independiente.

---

## Phase 5: User Story 3 - Mantener documentación y ejemplos alineados (Priority: P3)

**Goal**: Alinear demos y documentación para que sólo usen nomenclatura nueva.

**Independent Test**: Revisar demos/stories/docs y confirmar que no aparecen `persistent`, `floating`, `mini` en fuentes editables.

### Implementation for User Story 3

- [ ] T029 [US3] Actualizar selector y descripciones de modos en apps/demo/src/pages/LayoutPage.tsx
- [ ] T030 [US3] Actualizar copy explicativo de modos en apps/demo/src/components/LayoutInfoDemo.tsx
- [ ] T031 [P] [US3] Alinear documentación de AppLayout stories en packages/ui/src/layout/AppLayout/AppLayout.stories.tsx
- [ ] T032 [P] [US3] Alinear documentación de sistema de layout en packages/ui/src/layout/AppLayout/LayoutSystem.stories.tsx
- [ ] T033 [US3] Actualizar notas de cambio breaking en CHANGELOG.md
- [ ] T034 [US3] Auditar y registrar estado de fuentes editables de Storybook en .specify/specs/017-sidebar-refactor-sidebar-mode/research.md

**Checkpoint**: US3 funcional e independiente.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Validaciones finales multi-historia.

- [ ] T035 [P] Ejecutar búsqueda final de literales legacy y registrar resultado en .specify/specs/017-sidebar-refactor-sidebar-mode/research.md
- [ ] T036 Ejecutar validación de build/lint/tests definidos en .specify/specs/017-sidebar-refactor-sidebar-mode/quickstart.md
- [ ] T037 [P] Verificar consistencia final entre contrato y modelo en .specify/specs/017-sidebar-refactor-sidebar-mode/contracts/openapi.yaml
- [ ] T038 Cerrar checklist de ejecución y DoD en .specify/specs/017-sidebar-refactor-sidebar-mode/quickstart.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: Sin dependencias.
- **Phase 2 (Foundational)**: Depende de Phase 1 y bloquea todas las historias.
- **Phase 3 (US1)**: Depende de Phase 2.
- **Phase 4 (US2)**: Depende de Phase 2; recomendable después de US1 por reutilización de pruebas.
- **Phase 5 (US3)**: Depende de Phase 2; puede correr en paralelo con US2 tras estabilizar nombres en US1.
- **Phase 6 (Polish)**: Depende de historias completadas.

### User Story Dependencies

- **US1 (P1)**: Sin dependencia de otras historias tras Foundational.
- **US2 (P2)**: Usa contrato de US1 para validar rechazo/fallback, pero es testeable de forma independiente.
- **US3 (P3)**: Depende de nomenclatura final definida por US1/US2; testeable de forma independiente como consistencia documental.

### Within Each User Story

- Tests primero (cuando aplique) y deben fallar antes de implementar.
- Lógica de componentes antes de stories/docs.
- Cerrar cada historia con su criterio de prueba independiente.

---

## Parallel Opportunities

- **Setup**: T002 y T003.
- **Foundational**: T005, T006, T008, T009, T011, T013.
- **US1**: T014, T015, T016 en paralelo; luego T020 y T021 en paralelo.
- **US2**: T022, T023, T024 en paralelo; luego T025, T026, T027 por archivo.
- **US3**: T031 y T032 en paralelo; T029 y T030 en paralelo.
- **Polish**: T035 y T037 en paralelo.

### Parallel Example: User Story 1

```bash
# Tests en paralelo (US1)
T014 packages/ui/src/layout/AppLayout/AppLayout.test.tsx
T015 packages/ui/src/layout/Sidebar/Sidebar.test.tsx
T016 packages/ui/src/layout/Topbar/Topbar.test.tsx

# Stories en paralelo (US1)
T020 packages/ui/src/layout/AppLayout/AppLayout.stories.tsx
T021 packages/ui/src/layout/AppLayout/LayoutSystem.stories.tsx
```

### Parallel Example: User Story 2

```bash
# Validaciones en paralelo (US2)
T022 packages/ui/src/layout/AppLayout/AppLayout.test.tsx
T023 packages/ui/src/layout/AppLayout/AppLayout.test.tsx
T024 .specify/specs/017-sidebar-refactor-sidebar-mode/contracts/openapi.yaml

# Limpieza de lógica en paralelo por componente
T025 packages/ui/src/layout/AppLayout/AppLayout.tsx
T026 packages/ui/src/layout/Sidebar/Sidebar.tsx
T027 packages/ui/src/layout/Topbar/Topbar.tsx
```

### Parallel Example: User Story 3

```bash
# Alineación de documentación en paralelo
T029 apps/demo/src/pages/LayoutPage.tsx
T030 apps/demo/src/components/LayoutInfoDemo.tsx
T031 packages/ui/src/layout/AppLayout/AppLayout.stories.tsx
T032 packages/ui/src/layout/AppLayout/LayoutSystem.stories.tsx
```

---

## Implementation Strategy

### MVP First (US1 only)

1. Completar Phase 1 y Phase 2.
2. Completar US1 (Phase 3).
3. Validar independencia de US1 con tests de layout + stories.
4. Demo interna del contrato nuevo.

### Incremental Delivery

1. Base técnica (Phase 1-2).
2. Entregar US1 (nombres nuevos funcionales).
3. Entregar US2 (rechazo legacy + fallback runtime).
4. Entregar US3 (alineación de demos/docs).
5. Cerrar con Phase 6 (validación transversal).

### Suggested MVP Scope

- **MVP recomendado**: completar hasta **Phase 3 (US1)**.
- Razón: entrega valor principal de negocio (nuevo contrato usable) y habilita feedback temprano.
