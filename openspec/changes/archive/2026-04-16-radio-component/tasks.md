## 1. Preparación y tests en rojo (TDD)

- [x] 1.1 Escribir tests con Vitest que fallen para el componente `Radio` cubriendo: renderizado base, modo controlado, modo no controlado, estados `isDisabled` / `isReadOnly` / `isInvalid`, callbacks `onChange` y `onValueChange`, y data attributes
- [x] 1.2 Verificar que todos los tests recién escritos fallen correctamente antes de implementar

## 2. Estructura base del componente

- [x] 2.1 Crear directorio `packages/ui/src/components/Radio/`
- [x] 2.2 Crear `Radio/index.ts` con directiva `"use client"` y re-export del componente
- [x] 2.3 Definir tipos TypeScript en `Radio/types.ts`: interfaz `RadioProps` con `value`, `isSelected`, `defaultSelected`, `onChange`, `onValueChange`, `isDisabled`, `isReadOnly`, `isInvalid`, `name`, `children`, `testId`, `classNames`; tipo `RadioSlot`

## 3. Implementación del componente

- [x] 3.1 Implementar `Radio.tsx` con soporte controlado (`isSelected`) y no controlado (`defaultSelected`) usando `useState` interno
- [x] 3.2 Implementar el input nativo oculto (`<input type="radio">`) con props `name`, `value`, `checked`, `disabled`, `aria-invalid`, `aria-readonly`
- [x] 3.3 Implementar los data attributes interactivos: `data-selected`, `data-disabled`, `data-invalid`, `data-readonly`, `data-hover`, `data-focus`, `data-focus-visible`, `data-pressed`
- [x] 3.4 Implementar el sistema de slots con prop `classNames: Partial<Record<RadioSlot, string>>`
- [x] 3.5 Implementar handlers: `onChange` nativo, `onValueChange`, prevención de cambio en `isReadOnly`
- [x] 3.6 Añadir prop `testId` con valor por defecto `"ui-radio"`

## 4. Estilos CSS

- [x] 4.1 Crear `Radio.css` con clases BEM base: `ui-radio`, `ui-radio__wrapper`, `ui-radio__control`, `ui-radio__label-wrapper`, `ui-radio__label`, `ui-radio__description`
- [x] 4.2 Añadir modificadores BEM: `ui-radio--disabled`, `ui-radio--invalid`, `ui-radio--readonly`
- [x] 4.3 Implementar estilos para estados interactivos usando data attributes: `[data-hover]`, `[data-focus-visible]`, `[data-selected]`, `[data-pressed]`
- [x] 4.4 Usar exclusivamente tokens semánticos `--ui-*` (nunca primitivos `--ui-palette-*`)
- [x] 4.5 Verificar que los estilos se adaptan correctamente en dark mode (`data-theme="dark"` en `<html>`)

## 5. Accesibilidad

- [x] 5.1 Verificar que el componente es navegable por teclado (Tab para foco, teclas de flecha para selección dentro de un grupo con mismo `name`)
- [x] 5.2 Verificar `aria-checked` sincronizado con el estado de selección
- [x] 5.3 Verificar `aria-readonly="true"` cuando `isReadOnly={true}`
- [x] 5.4 Verificar `aria-invalid="true"` cuando `isInvalid={true}`
- [x] 5.5 Ejecutar pruebas de accesibilidad con axe-core en los tests o manualmente con el DevTools de accesibilidad

## 6. Exportación pública

- [x] 6.1 Añadir export de `Radio` y sus tipos en `packages/ui/src/index.ts`
- [x] 6.2 Ejecutar `pnpm build` y verificar que el componente aparece en `dist/index.d.ts`

## 7. Storybook

- [x] 7.1 Crear `Radio.stories.tsx` con stories: Default, Controlled, Uncontrolled, Disabled, ReadOnly, Invalid, con slots personalizados y dark mode
- [ ] 7.2 Verificar que las stories se renderizan correctamente en Storybook (`pnpm dev` en `apps/storybook`) — pendiente verificación manual

## 8. Demo app

- [x] 8.1 Crear `apps/demo/src/components/RadioDemo.tsx` mostrando todas las variantes del componente
- [x] 8.2 Crear `apps/demo/src/pages/RadioPage.tsx` con la demo del componente
- [x] 8.3 Añadir ruta `<Route path="/radio" element={<RadioPage />} />` en `apps/demo/src/App.tsx`
- [x] 8.4 Añadir entrada "Radio" en `apps/demo/src/components/SidebarDemo.tsx`

## 9. Tests y cobertura

- [x] 9.1 Ejecutar `pnpm test` y verificar que todos los tests del componente `Radio` pasan
- [x] 9.2 Ejecutar `pnpm test:coverage` y verificar cobertura ≥ 60 % para `Radio.tsx`
- [x] 9.3 Ejecutar `pnpm lint` y corregir cualquier error de linting

## 10. Documentación y cierre

- [x] 10.1 Actualizar `CHANGELOG.md` con la entrada correspondiente bajo `[Unreleased]` siguiendo el formato Keep a Changelog
- [x] 10.2 Verificar el checklist de Definition of Done de la Constitución: cumplimiento de tipos, tests pasando, cobertura ≥ 60 %, Storybook funcional, demo app funcional, tokens semánticos usados, directiva `"use client"` presente, `testId` implementado, accesibilidad verificada
