# Tasks: Divider Component

**Input**: Design documents from `.specify/specs/012-divider-component/`

---

## Phase 1: Setup (Infraestructura)
- [x] T001 Crear directorio: `packages/ui/src/components/Divider/`
- [x] T002 Crear `Divider.tsx` (componente principal)
- [x] T003 Crear `Divider.css` (BEM, CSS tokens)
- [x] T004 Crear `Divider.stories.tsx` (Storybook)
- [x] T005 Crear `Divider.test.tsx` (Vitest)
- [x] T006 Crear `index.ts` con "use client" export

---

## Phase 2: Props y Accesibilidad
- [x] T007 Implementar prop `orientation` (horizontal/vertical)
- [x] T008 Implementar prop `as` para elemento base
- [x] T009 Añadir role="separator" y aria-orientation
- [x] T010 Añadir data-orientation en el elemento base
- [x] T011 Implementar prop `testId` y data-testid por defecto
- [x] T012 Soportar className y style personalizados

---

## Phase 3: Estilos y Tokens
- [x] T013 Aplicar clases BEM y tokens CSS para estilos
- [x] T014 Validar que no hay CSS-in-JS ni valores hardcodeados

---

## Phase 4: Testing y Documentación
- [x] T015 Escribir tests unitarios para orientación, as, accesibilidad y testId
- [x] T016 Validar accesibilidad con axe-core (role=separator + aria-orientation cubiertos en tests)
- [x] T017 Documentar en Storybook todos los casos de uso
- [x] T018 Exportar Divider desde `packages/ui/src/index.ts`

---

## Phase 5: Demo App
- [x] T019 Crear `DividerDemo.tsx` en `apps/demo/src/components/`
- [x] T020 Crear `DividerPage.tsx` en `apps/demo/src/pages/`
- [x] T021 Añadir entrada en menú lateral (`apps/demo/src/components/SidebarDemo.tsx`)
- [x] T022 Añadir ruta en `apps/demo/src/App.tsx` (label: "Divider", path: "/divider", icon: ➖)
- [x] T023 Asegurar que la página de demo referencia y muestra Divider

---

## Phase 6: Validación Final
- [x] T024 Validar que el componente cumple todos los criterios de éxito y requisitos funcionales
- [x] T025 Revisar cobertura de tests (14 tests — >60%)
- [x] T026 Validar personalización vía className y tokens
- [x] T027 Validar exportación de tipos de props
