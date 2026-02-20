# Tasks: Divider Component

**Input**: Design documents from `.specify/specs/012-divider-component/`

---

## Phase 1: Setup (Infraestructura)
- [ ] T001 Crear directorio: `packages/ui/src/components/Divider/`
- [ ] T002 Crear `Divider.tsx` (componente principal)
- [ ] T003 Crear `Divider.css` (BEM, CSS tokens)
- [ ] T004 Crear `Divider.stories.tsx` (Storybook)
- [ ] T005 Crear `Divider.test.tsx` (Vitest)
- [ ] T006 Crear `index.ts` con "use client" export

---

## Phase 2: Props y Accesibilidad
- [ ] T007 Implementar prop `orientation` (horizontal/vertical)
- [ ] T008 Implementar prop `as` para elemento base
- [ ] T009 Añadir role="separator" y aria-orientation
- [ ] T010 Añadir data-orientation en el elemento base
- [ ] T011 Implementar prop `testId` y data-testid por defecto
- [ ] T012 Soportar className y style personalizados

---

## Phase 3: Estilos y Tokens
- [ ] T013 Aplicar clases BEM y tokens CSS para estilos
- [ ] T014 Validar que no hay CSS-in-JS ni valores hardcodeados

---

## Phase 4: Testing y Documentación
- [ ] T015 Escribir tests unitarios para orientación, as, accesibilidad y testId
- [ ] T016 Validar accesibilidad con axe-core
- [ ] T017 Documentar en Storybook todos los casos de uso
- [ ] T018 Exportar Divider desde `packages/ui/src/index.ts`

---

## Phase 5: Demo App
- [ ] T019 Crear `DividerDemo.tsx` en `apps/demo/src/components/`
- [ ] T020 Crear `DividerPage.tsx` en `apps/demo/src/pages/`
- [ ] T021 Añadir entrada en menú lateral (`apps/demo/src/sidebar/index.tsx`)
- [ ] T022 Añadir ruta en `apps/demo/src/App.tsx` (label: "Divider", path: "/divider", icon: ➖)
- [ ] T023 Asegurar que la página de demo referencia y muestra Divider

---

## Phase 6: Validación Final
- [ ] T024 Validar que el componente cumple todos los criterios de éxito y requisitos funcionales
- [ ] T025 Revisar cobertura de tests (>60%)
- [ ] T026 Validar personalización vía className y tokens
- [ ] T027 Validar exportación de tipos de props
