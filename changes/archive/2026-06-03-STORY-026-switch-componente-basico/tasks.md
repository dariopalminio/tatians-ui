---
alwaysApply: false
type: tasks
id: STORY-026
slug: STORY-026-switch-componente-basico-tasks
title: "Tasks: Implementar componente Switch básico (MVP)"
date: 2026-06-03
status: SPECIFY
substatus: IN-PROGRESS
parent: EPIC-002-fundation
story: STORY-021
design: STORY-021
related:
  - STORY-021-switch-componente-basico
---

<!-- Referencias -->
[[STORY-026-switch-componente-basico]]

## 1. Contratos TypeScript

- [x] T001 Crear `packages/ui/src/components/Switch/types.ts` con las 5 interfaces: `SwitchContextValue` (interno), `SwitchProps`, `SwitchControlProps`, `SwitchThumbProps` y `SwitchContentProps` según los contratos de `design.md`

## 2. Contexto compartido

- [x] T002 Crear `packages/ui/src/components/Switch/SwitchContext.tsx` con `SwitchContext` via `createContext` y el hook `useSwitchContext` que lanza error descriptivo si se usa fuera del provider

## 3. Subcomponentes

- [x] T003 [P] Crear `packages/ui/src/components/Switch/SwitchThumb.tsx` que renderice `<span className="ui-switch__thumb" />` leyendo contexto solo para className adicional
- [x] T004 [P] Crear `packages/ui/src/components/Switch/SwitchContent.tsx` que renderice `<span id="{switchId}-content" className="ui-switch__content">` consumiendo `switchId` del contexto via `useSwitchContext`
- [x] T005 [P] Crear `packages/ui/src/components/Switch/SwitchControl.tsx` que renderice `<button role="switch" aria-checked aria-labelledby={switchId+"-content"} aria-disabled tabIndex={isDisabled ? -1 : 0} disabled={isDisabled}>` invocando `toggleChecked` en onClick

## 4. Componente raíz

- [x] T006 Crear `packages/ui/src/components/Switch/Switch.tsx`: `useState(defaultSelected ?? false)`, `useId()`, `SwitchContext.Provider` con `{ isChecked, isDisabled, switchId, toggleChecked }`, handler `toggleChecked` con guard `isDisabled`, y asignación dot notation `Switch.Control = SwitchControl; Switch.Thumb = SwitchThumb; Switch.Content = SwitchContent`

## 5. Estilos CSS

- [x] T007 Crear `packages/ui/src/components/Switch/Switch.css` con clases BEM: `.ui-switch` (flex row), `.ui-switch--checked`, `.ui-switch--disabled` (opacity 0.5, pointer-events none), `.ui-switch__control` (CSS reset completo del button + track pill con `--ui-border-default` / `--ui-action-primary`), `.ui-switch__thumb` (transición `transform: translateX` con offsets 2px / 20px), `.ui-switch__content` (gap `--ui-space-sm`); incluir `:focus-visible` con `--ui-border-focus` y `@media (prefers-reduced-motion: reduce) { transition: none }`

## 6. Export e integración

- [x] T008 Crear `packages/ui/src/components/Switch/index.ts` con directiva `"use client"` y exports de `Switch`, `SwitchControl`, `SwitchThumb`, `SwitchContent` más todos los tipos públicos (`SwitchProps`, `SwitchControlProps`, `SwitchThumbProps`, `SwitchContentProps`)
- [x] T009 Añadir `Switch` y sus tipos al export público en `packages/ui/src/index.ts`

## 7. Tests unitarios y de componente

- [x] T010 [P] Escribir tests UT-001, UT-002, UT-003 en `Switch.test.tsx`: toggle de estado `false→true`, `true→false`, y no-op cuando `isDisabled=true`
- [x] T011 [P] Escribir tests CT-001 a CT-010 en `Switch.test.tsx`: render default/checked/disabled, role="switch", aria-checked, tabIndex, aria-disabled, dot notation, testId default y custom
- [x] T012 [P] Escribir tests de accesibilidad CT-011 a CT-013 en `Switch.test.tsx`: `expect(await axe(container)).toHaveNoViolations()` en estados off, on y disabled
- [x] T013 [P] Escribir tests IT-001 e IT-002 en `Switch.test.tsx`: propagación de cambio de estado vía contexto y verificación de que `aria-labelledby` del botón coincide con el `id` del contenido
- [x] Todos los testcase de `testcases.md` deben estar implementados con TDD y pasar exitosamente
## 8. Storybook

- [x] T014 Crear `packages/ui/src/components/Switch/Switch.stories.tsx` con 4 stories: `Default` (off), `Checked` (on), `Disabled` y `WithLabel` (usando el componente `Label` existente)

## 9. Demo app

- [x] T015 [P] Crear `apps/demo/src/components/SwitchDemo.tsx` con demostración interactiva: Switch en estado off, on y disabled con sus respectivas etiquetas
- [x] T016 [P] Crear `apps/demo/src/pages/SwitchPage.tsx` con la página completa del componente (título, descripción, SwitchDemo)
- [x] T017 Añadir `<Route path="/switch" element={<SwitchPage />} />` en `apps/demo/src/App.tsx` (requiere T016)
- [x] T018 [P] Añadir entrada de navegación "Switch" en `apps/demo/src/components/SidebarDemo.tsx`

## 10. Verificación

- [x] T019 Ejecutar `cd packages/ui && pnpm vitest run src/components/Switch/Switch.test.tsx` y verificar que todos los tests pasan (UT + CT + IT = 22 casos de testcases.md)
- [ ] T020 [P] Verificar cobertura con `cd packages/ui && pnpm test:coverage` y confirmar ≥ 60% de cobertura para el módulo Switch
- [ ] T021 [P] Verificar Storybook: iniciar `cd apps/storybook && pnpm dev` y revisar las 4 stories del Switch en `http://localhost:6006`
- [ ] T022 Ejecutar E2E E2E-001 a E2E-004 con la demo corriendo: `cd apps/demo && npx playwright test e2e/specs/components/switch.spec.ts`
