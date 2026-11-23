# Tasks: Botón AI-friendly

**Input**: Design documents from `/specs/015-ai-friendly-button/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

---

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 [P] Crear estructura de carpetas para componente copiable en `./components/ui/button/`
- [ ] T002 [P] Configurar CLI para comando `npx tatians-ui add button` en `packages/cli/`
- [ ] T003 [P] Configurar linting y formateo en `packages/ui/` y `./components/ui/button/`

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T004 Crear contrato de props en `.specify/specs/015-ai-friendly-button/contracts/ButtonProps.ts`
- [ ] T005 Crear contrato de clases CSS en `.specify/specs/015-ai-friendly-button/contracts/ButtonClasses.ts`
- [ ] T006 Crear modelo de datos en `.specify/specs/015-ai-friendly-button/data-model.md`
- [ ] T007 Crear quickstart en `.specify/specs/015-ai-friendly-button/quickstart.md`

---

## Phase 3: User Story 1 - Copiar botón vía CLI (Priority: P1) 🎯 MVP

**Goal**: Permitir copiar el botón vía CLI y obtener un boilerplate editable.
**Independent Test**: Ejecutar el comando CLI y verificar que los archivos del botón se generan correctamente en la ruta esperada.

- [ ] T008 [P] [US1] Implementar generación de archivos Button en `./components/ui/button/` desde CLI
- [ ] T009 [P] [US1] Generar archivos base: `Button.tsx`, `Button.css`, `Button.stories.tsx`, `Button.test.tsx`, `index.ts` en `./components/ui/button/`
- [ ] T010 [US1] Validar que el CLI fusiona archivos si el destino existe (no sobrescribe personalizados)
- [ ] T011 [US1] Validar que el componente generado es funcional y reconocible por la librería

---

## Phase 4: User Story 2 - Componente entendible y editable por IA (Priority: P2)

**Goal**: Estructura y código del botón fácilmente analizables y modificables por IA.
**Independent Test**: Analizar el código generado y verificar que sigue patrones claros, documentación y convenciones para IA.

- [ ] T012 [P] [US2] Añadir comentarios estratégicos para IA en `./components/ui/button/Button.tsx`
- [ ] T013 [P] [US2] Documentar puntos de extensión y personalización en todos los archivos del botón
- [ ] T014 [US2] Validar que la estructura y nombres siguen la constitución AI-friendly

---

## Phase 5: User Story 3 - Experiencia de desarrollo fluida (Priority: P3)

**Goal**: Proceso de copia y personalización rápido y sin fricciones.
**Independent Test**: Medir el tiempo y pasos necesarios para tener un botón personalizado funcional partiendo del CLI.

- [ ] T015 [P] [US3] Documentar flujo de personalización en quickstart.md y README
- [ ] T016 [US3] Validar integración rápida del botón personalizado en una app demo (`apps/demo/src/components/ButtonDemo.tsx`)

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T017 [P] Actualizar documentación en Storybook (`apps/storybook/`)
- [ ] T018 [P] Añadir tests de accesibilidad con axe-core en `Button.test.tsx`
- [ ] T019 [P] Validar exportación en `packages/ui/src/index.ts`
- [ ] T020 Refactor y limpieza de código en `./components/ui/button/`
- [ ] T021 Validar cumplimiento de la constitución y checklist de requisitos

---

## Dependencies & Execution Order

- **Setup (Phase 1)**: No dependencies - puede iniciar inmediatamente
- **Foundational (Phase 2)**: Depende de Setup - BLOQUEA todas las user stories
- **User Stories (Phase 3+)**: Todas dependen de Foundational
  - US1, US2, US3 pueden ejecutarse en paralelo tras Phase 2
- **Polish (Final Phase)**: Depende de todas las user stories

## Parallel Execution Examples

- T001, T002, T003 pueden ejecutarse en paralelo
- T004, T005, T006, T007 pueden ejecutarse en paralelo tras Setup
- T008, T009, T012, T015 pueden ejecutarse en paralelo tras Foundational

## MVP Scope

- Completar Phase 1, Phase 2 y Phase 3 (User Story 1)

## Format Validation

- Todos los tasks siguen el formato checklist estricto: `- [ ] TXXX [P] [USX] Descripción con file path`
- Cada user story tiene tasks independientes y criterios de testeo
- Paths exactos y dependencias claras
