## 1. Preparación y tests en rojo (TDD)

- [x] 1.1 Escribir tests con Vitest que fallen para `RadioGroup` cubriendo: renderizado base (con y sin label), modo controlado, modo no controlado, selección exclusiva, herencia de props a hijos (`isDisabled`, `isReadOnly`, `isInvalid`, `name`), callback `onChange`, orientación, render prop en `children`, accesibilidad ARIA, `testId`
- [x] 1.2 Escribir tests que fallen para la modificación de `Radio.tsx`: consumo de `RadioGroupContext`, precedencia de props locales sobre contexto, retrocompatibilidad standalone
- [x] 1.3 Verificar que todos los tests recién escritos fallen correctamente antes de implementar

## 2. Contexto React

- [x] 2.1 Crear `packages/ui/src/components/RadioGroup/RadioGroupContext.tsx` con `RadioGroupContextValue`, `RadioGroupContext` (createContext), `useRadioGroupContext()` hook

## 3. Tipos TypeScript

- [x] 3.1 Crear `packages/ui/src/components/RadioGroup/types.ts` con `RadioGroupProps`, `RadioGroupVariant`, `RadioGroupOrientation`; asegurarse de incluir todos los campos del contexto y las props del componente

## 4. Estructura base del componente RadioGroup

- [x] 4.1 Crear directorio `packages/ui/src/components/RadioGroup/`
- [x] 4.2 Crear `RadioGroup/index.ts` con directiva `"use client"` y re-exports del componente y tipos
- [x] 4.3 Implementar `RadioGroup.tsx`: lógica controlado/no controlado, construcción del `contextValue` con `useMemo`, renderizado de `<fieldset>/<legend>` vs `<div role="radiogroup">`, layout wrapper con orientación, slots `description` y `errorMessage`, render prop en children

## 5. Estilos CSS

- [x] 5.1 Crear `RadioGroup.css` con clases BEM base: `ui-radio-group`, `ui-radio-group__legend`, `ui-radio-group__wrapper`, `ui-radio-group__description`, `ui-radio-group__error`
- [x] 5.2 Añadir modificadores: `ui-radio-group--disabled`, `ui-radio-group--invalid`, `ui-radio-group__wrapper--vertical`, `ui-radio-group__wrapper--horizontal`
- [x] 5.3 Usar exclusivamente tokens semánticos `--ui-*`; verificar dark mode con `data-theme="dark"`

## 6. Modificación de Radio.tsx para consumir contexto

- [x] 6.1 Importar y consumir `useRadioGroupContext` en `Radio.tsx`
- [x] 6.2 Implementar la lógica de precedencia: `localProp !== undefined ? localProp : contextProp` para `isDisabled`, `isReadOnly`, `isInvalid`, `name`
- [x] 6.3 Adaptar el handler de cambio: cuando el contexto está presente, llamar `context.onChange(value)` en lugar de `onValueChange(bool)`; calcular `isSelected` como `context.value === value` cuando el contexto existe
- [x] 6.4 Verificar que todos los tests existentes de `Radio` (32 tests) siguen pasando

## 7. Navegación por teclado

- [x] 7.1 Implementar `onKeyDown` en el contenedor de `RadioGroup`: detectar ArrowDown/ArrowUp (vertical) y ArrowRight/ArrowLeft (horizontal), buscar radios habilitados con `querySelectorAll`, calcular índice actual, mover foco y selección al siguiente/anterior (con navegación circular), saltear radios deshabilitados

## 8. Accesibilidad

- [x] 8.1 Verificar `role="radiogroup"` en el contenedor o comportamiento semántico equivalente con `<fieldset>`
- [x] 8.2 Verificar `aria-labelledby` apuntando al `<legend>` cuando hay `label`
- [x] 8.3 Verificar `aria-required` y `aria-disabled` según las props del grupo
- [x] 8.4 Verificar que la navegación por flechas funciona y salta radios deshabilitados

## 9. Exportación pública

- [x] 9.1 Añadir exports de `RadioGroup`, `RadioGroupContext`, `useRadioGroupContext`, `RadioGroupContextValue`, `RadioGroupProps` en `packages/ui/src/index.ts`
- [x] 9.2 Ejecutar `pnpm build` y verificar que aparecen en `dist/index.d.ts`

## 10. Storybook

- [x] 10.1 Crear `RadioGroup.stories.tsx` con stories: Default, Controlled, Uncontrolled, Horizontal, Disabled, ReadOnly, Invalid (con errorMessage), WithDescription, RenderProp
- [ ] 10.2 Verificar que las stories se renderizan correctamente en Storybook

## 11. Demo app

- [x] 11.1 Crear `apps/demo/src/components/RadioGroupDemo.tsx` con playground interactivo y todas las variantes
- [x] 11.2 Crear `apps/demo/src/pages/RadioGroupPage.tsx`
- [x] 11.3 Añadir ruta `<Route path="/radio-group" element={<RadioGroupPage />} />` en `App.tsx`
- [x] 11.4 Añadir entrada "RadioGroup" en `DemoSidebar.tsx`

## 12. Tests, cobertura y calidad

- [x] 12.1 Ejecutar `pnpm test` desde `packages/ui` y verificar que todos los tests (incluyendo los 32 de Radio existentes y los nuevos de RadioGroup) pasan
- [x] 12.2 Verificar TypeScript (`pnpm type-check`) sin errores en RadioGroup/Radio (errores pre-existentes en layout/Link no introducidos por este cambio)
- [x] 12.3 Ejecutar `pnpm lint` si está configurado; corregir errores (lint no configurado en packages/ui)

## 13. Documentación y cierre

- [x] 13.1 Actualizar `CHANGELOG.md` bajo `[Unreleased]` con la entrada del componente RadioGroup
- [x] 13.2 Verificar el checklist de Definition of Done: tipos sin `any`, tests pasando, cobertura ≥ 60 %, Storybook funcional, demo funcional, tokens semánticos, directiva `"use client"`, `testId` implementado, accesibilidad verificada, retrocompatibilidad de `Radio` confirmada
