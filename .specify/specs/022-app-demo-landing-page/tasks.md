# Tasks: App Demo Landing Page Refactor

**Input**: Design documents from `.specify/specs/022-app-demo-landing-page/`
**Prerequisites**: `plan.md` (required), `spec.md` (required), `research.md`, `data-model.md`, `contracts/landing-navigation.openapi.yaml`, `quickstart.md`

**Tests**: Se incluyen tareas de prueba porque el feature exige verificacion explicita de navegacion y cumplimiento WCAG 2.2 AA.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Alinear base de refactor con la estructura real del feature y restricciones globales.

- [ ] T001 Normalizar referencias del feature en `.specify/specs/022-app-demo-landing-page/tasks.md` y eliminar ruta legacy `022-app_demo_landing_page`
- [ ] T002 Unificar composicion de landing en `apps/demo/src/pages/HomePage.tsx` y eliminar orquestacion duplicada en `apps/demo/src/components/MainLandingPage.tsx`
- [ ] T003 [P] Crear/ajustar configuracion de datos de landing en `apps/demo/src/constants.ts` para copy en ingles y orden de secciones
- [ ] T004 [P] Definir helper de navegacion de CTAs segun contrato en `apps/demo/src/components/ctaNavigation.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Reglas transversales que bloquean todas las historias.

**CRITICAL**: Ninguna historia empieza antes de completar esta fase.

- [ ] T005 Auditar y eliminar uso de librerias UI externas en landing para cumplir FR-013 en `apps/demo/src/components/*.tsx`
- [ ] T006 Consolidar uso de iconos Tatians y fallback SVG local en `apps/demo/src/icons.tsx` para cumplir FR-014
- [ ] T007 [P] Verificar que componentes nuevos/ajustados de landing se alojen en `apps/demo/src/components` (FR-009)
- [ ] T008 [P] Normalizar clases/tokens y limpiar estilos no usados en `apps/demo/src/main.css` para cumplir FR-015
- [ ] T009 Implementar base de accesibilidad global (focus-visible y landmarks de layout) en `apps/demo/src/main.css` y `apps/demo/src/components/Layout.tsx`

**Checkpoint**: Fundacion lista, historias de usuario pueden ejecutarse en paralelo.

---

## Phase 3: User Story 1 - Hero de Propuesta de Valor (Priority: P1) 🎯 MVP

**Goal**: Mostrar propuesta de valor inmediata con Hero impactante y CTAs internos.

**Independent Test**: En `/home`, existe un `h1`, subtitulo en ingles, elemento visual de marca y botones `Get Started`/`View Components` navegando a destinos internos.

### Tests for User Story 1

- [ ] T010 [P] [US1] Crear E2E de Hero y navegacion CTA interna en `apps/demo/e2e/specs/components/home-hero.spec.ts`
- [ ] T011 [P] [US1] Crear prueba de accesibilidad del Hero (landmark + foco) en `apps/demo/e2e/specs/components/home-hero-a11y.spec.ts`

### Implementation for User Story 1

- [ ] T012 [US1] Refactorizar `apps/demo/src/components/Hero.tsx` para cumplir FR-001 y copy en ingles (FR-017)
- [ ] T013 [US1] Cablear destinos internos de `Get Started` y `View Components` con `apps/demo/src/components/ctaNavigation.ts`
- [ ] T014 [US1] Integrar Hero en `apps/demo/src/pages/HomePage.tsx` como unica fuente de composicion

**Checkpoint**: US1 funcional y verificable de forma independiente.

---

## Phase 4: User Story 2 - Showcase de Componentes (Priority: P1)

**Goal**: Exhibir categorias Buttons/Cards/Feedback y variantes requeridas.

**Independent Test**: La seccion `Crafted Components` renderiza Buttons (Primary, Secondary, Success, Ghost), Card completa y Feedback con estados.

### Tests for User Story 2

- [ ] T015 [P] [US2] Crear E2E de contenido de Showcase en `apps/demo/e2e/specs/components/home-showcase.spec.ts`

### Implementation for User Story 2

- [ ] T016 [US2] Refactorizar `apps/demo/src/components/ComponentShowcase.tsx` para cumplir FR-002 y FR-017
- [ ] T017 [P] [US2] Ajustar estilos responsivos del Showcase en `apps/demo/src/main.css` (FR-011)

**Checkpoint**: US2 funcional y verificable de forma independiente.

---

## Phase 5: User Story 3 - Seccion IA Mock (Priority: P1)

**Goal**: Mostrar capacidades IA de manera visual sin ejecucion real.

**Independent Test**: Seccion `IA-Powered Generation` visible con prompt/preview mock y sin llamadas API.

### Tests for User Story 3

- [ ] T018 [P] [US3] Crear E2E de seccion IA mock-only en `apps/demo/e2e/specs/components/home-ai.spec.ts`

### Implementation for User Story 3

- [ ] T019 [US3] Refactorizar `apps/demo/src/components/AISection.tsx` para cumplir FR-003 (mock/estatico)
- [ ] T020 [US3] Eliminar cualquier logica de generacion dinamica/remota en `apps/demo/src/components/AISection.tsx`

**Checkpoint**: US3 funcional y verificable de forma independiente.

---

## Phase 6: User Story 4 - Features y Principles (Priority: P2)

**Goal**: Comunicar beneficios tecnicos y filosofia de diseno.

**Independent Test**: Secciones Features y Principles visibles con beneficios requeridos (`Type Safety`, `Performance`, `Customization`) y copy en ingles.

### Tests for User Story 4

- [ ] T021 [P] [US4] Crear E2E de Features/Principles en `apps/demo/e2e/specs/components/home-features-principles.spec.ts`

### Implementation for User Story 4

- [ ] T022 [P] [US4] Refactorizar `apps/demo/src/components/FeatureSection.tsx` para cumplir FR-004 y FR-017
- [ ] T023 [P] [US4] Refactorizar `apps/demo/src/components/PrinciplesSection.tsx` para cumplir FR-004 y FR-017
- [ ] T024 [US4] Alinear contenido en `apps/demo/src/constants.ts` con modelo `FeatureItem`/`PrincipleItem`

**Checkpoint**: US4 funcional y verificable de forma independiente.

---

## Phase 7: User Story 5 - CTA Final de Conversion (Priority: P2)

**Goal**: Proveer cierre de conversion con acciones internas y documentacion externa.

**Independent Test**: En CTA final, `Get Started Now` navega internamente y `Read Documentation` abre enlace externo.

### Tests for User Story 5

- [ ] T025 [P] [US5] Crear E2E de contrato de navegacion CTA en `apps/demo/e2e/specs/components/home-cta-routing.spec.ts`

### Implementation for User Story 5

- [ ] T026 [US5] Refactorizar `apps/demo/src/components/CTASection.tsx` para cumplir FR-005 y FR-017
- [ ] T027 [US5] Enlazar CTA externo de documentacion segun `contracts/landing-navigation.openapi.yaml`

**Checkpoint**: US5 funcional y verificable de forma independiente.

---

## Phase 8: User Story 6 - Footer Informativo (Priority: P3)

**Goal**: Entregar footer con marca, columnas de enlaces y redes sociales.

**Independent Test**: Footer muestra logo/descripcion, columnas `Product`, `Community`, `Legal`, iconos sociales y copyright.

### Tests for User Story 6

- [ ] T028 [P] [US6] Crear E2E de estructura de footer en `apps/demo/e2e/specs/components/home-footer.spec.ts`

### Implementation for User Story 6

- [ ] T029 [US6] Refactorizar `apps/demo/src/components/FooterContent.tsx` para cumplir FR-006 y FR-017
- [ ] T030 [P] [US6] Actualizar configuracion de enlaces de footer en `apps/demo/src/constants.ts`

**Checkpoint**: US6 funcional y verificable de forma independiente.

---

## Phase 9: Polish & Cross-Cutting Concerns

**Purpose**: Cerrar requisitos transversales y calidad final.

- [ ] T031 [P] Implementar auditoria global de copy en ingles en `apps/demo/src/pages/HomePage.tsx` y `apps/demo/src/components/*.tsx` (FR-017)
- [ ] T032 Implementar soporte de tema claro/oscuro en todas las secciones en `apps/demo/src/components/*.tsx` (FR-012)
- [ ] T033 Implementar verificacion responsive final en `apps/demo/src/main.css` y componentes de landing (FR-011)
- [ ] T034 Implementar cumplimiento WCAG 2.2 AA (contraste, teclado, foco, jerarquia semantica) en `apps/demo/src/components/*.tsx` y `apps/demo/src/main.css` (FR-016)
- [ ] T035 Implementar branding de topbar (logo + nombre en color primario) en `apps/demo/src/components/Layout.tsx` para cumplir FR-010
- [ ] T036 [P] Ejecutar validacion de build en `apps/demo/package.json` (`cd apps/demo && pnpm build`)
- [ ] T037 [P] Ejecutar validacion E2E en `apps/demo/package.json` (`cd apps/demo && pnpm test:e2e`)
- [ ] T038 Ejecutar validacion de quickstart y actualizar trazabilidad FR-001..FR-017 en `d:\code\tatians-ui\.specify\specs\022-app-demo-landing-page\quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1 (Setup)**: inicia inmediatamente.
- **Phase 2 (Foundational)**: depende de Phase 1 y bloquea todas las historias.
- **Phases 3-8 (User Stories)**: dependen de Phase 2; se pueden ejecutar en paralelo por capacidad de equipo.
- **Phase 9 (Polish)**: depende de completar historias objetivo.

### User Story Dependencies

- **US1 (P1)**: sin dependencia en otras historias una vez terminada fundacion.
- **US2 (P1)**: independiente de US1 despues de fundacion.
- **US3 (P1)**: independiente de US1/US2 despues de fundacion.
- **US4 (P2)**: independiente de US1-US3 despues de fundacion.
- **US5 (P2)**: puede integrarse con utilitario CTA definido en fase fundacional.
- **US6 (P3)**: independiente de las demas historias despues de fundacion.

### Within Each User Story

- Escribir pruebas de historia primero.
- Refactor de implementacion despues.
- Validar criterios independientes antes de pasar de historia.

### Parallel Opportunities

- T003 y T004 en paralelo durante Setup.
- T007, T008 y T009 en paralelo durante Foundational.
- Dentro de historias: tareas marcadas `[P]` se ejecutan en paralelo por archivos distintos.

---

## Parallel Example: User Story 1

```bash
# Ejecutar pruebas de US1 en paralelo
Task: T010 [US1] apps/demo/e2e/specs/components/home-hero.spec.ts
Task: T011 [US1] apps/demo/e2e/specs/components/home-hero-a11y.spec.ts

# Luego implementar en paralelo donde aplique
Task: T012 [US1] apps/demo/src/components/Hero.tsx
Task: T013 [US1] apps/demo/src/components/ctaNavigation.ts
```

---

## Implementation Strategy

### MVP First (US1 + US2 + US3)

1. Completar Phase 1 y Phase 2.
2. Completar US1, US2 y US3 (prioridad P1).
3. Validar build + E2E de historias P1.
4. Entregar MVP de landing funcional.

### Incremental Delivery

1. Agregar US4 (features/principles).
2. Agregar US5 (CTA final con contrato de navegacion).
3. Agregar US6 (footer informativo).
4. Cerrar con Phase 9 (accesibilidad, tema, responsive, calidad final).

### Parallel Team Strategy

1. Equipo A: US1 + US5 (navegacion CTA).
2. Equipo B: US2 + US4 (contenido seccional).
3. Equipo C: US3 + US6 + a11y transversal.
