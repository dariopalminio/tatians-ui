## 1. Estructura y tipos

- [ ] 1.1 Crear el directorio `packages/ui/src/components/Tooltip/` con los archivos vacíos: `Tooltip.tsx`, `Tooltip.css`, `Tooltip.test.tsx`, `Tooltip.stories.tsx`, `index.ts`
- [ ] 1.2 Definir los tipos TypeScript del componente en `Tooltip.tsx`: `TooltipProps`, `TooltipContentProps`, `TooltipTriggerProps`, `TooltipArrowProps`, `TooltipPlacement`, `TooltipTriggerType`
- [ ] 1.3 Crear el contexto interno `TooltipContext` con `useId`, estado de visibilidad, placement y testId

## 2. Tests (Red)

- [ ] 2.1 Escribir tests unitarios fallidos (Vitest) en `Tooltip.test.tsx` cubriendo: render básico, activación por hover, activación por focus, cierre con Escape, `isDisabled`, `delay`, `placement`, `showArrow`, atributos ARIA (`role`, `aria-describedby`), `testId` por defecto y personalizado

## 3. Implementación del componente

- [ ] 3.1 Implementar el sub-componente `Tooltip.Trigger`: aplica event handlers de hover/focus al primer hijo, añade `aria-describedby`
- [ ] 3.2 Implementar el sub-componente `Tooltip.Content`: posicionamiento absoluto, `role="tooltip"`, `data-placement`, `data-entering`/`data-exiting`, montaje/desmontaje controlado por estado
- [ ] 3.3 Implementar el sub-componente `Tooltip.Arrow`: elemento `<span>` con clase BEM `ui-tooltip__arrow`
- [ ] 3.4 Implementar el componente raíz `Tooltip`: gestión de estado (`isOpen`), lógica de delay con `setTimeout`/`clearTimeout`, listener de `Escape`, propagación de `isDisabled`
- [ ] 3.5 Exportar `Tooltip` con sub-componentes desde `Tooltip.tsx` usando asignación de propiedades (`Tooltip.Content = ...`)

## 4. Estilos CSS

- [ ] 4.1 Crear `Tooltip.css` con las clases BEM base: `ui-tooltip`, `ui-tooltip__trigger`, `ui-tooltip__content`, `ui-tooltip__arrow`
- [ ] 4.2 Añadir modificadores de placement: `ui-tooltip__content--top`, `--bottom`, `--left`, `--right` con valores de `transform` y `top`/`left`/`right`/`bottom` usando `--ui-*` tokens
- [ ] 4.3 Implementar animaciones de entrada (`data-entering`) y salida (`data-exiting`) con `opacity` y `translate`
- [ ] 4.4 Añadir regla `@media (prefers-reduced-motion: reduce)` que elimine las transiciones
- [ ] 4.5 Estilizar `ui-tooltip__arrow` con `clip-path` o `border` para formar el triángulo según el placement

## 5. Barrel export

- [ ] 5.1 Crear `index.ts` con la directiva `"use client"` y el re-export de `Tooltip`
- [ ] 5.2 Añadir `export { Tooltip } from './components/Tooltip'` al barrel principal `packages/ui/src/index.ts`
- [ ] 5.3 Añadir el import de `Tooltip.css` al entry point `packages/ui/src/styles.css`

## 6. Tests (Green & Refactor)

- [ ] 6.1 Verificar que todos los tests unitarios de `Tooltip.test.tsx` pasan (`pnpm vitest run src/components/Tooltip/Tooltip.test.tsx`)
- [ ] 6.2 Alcanzar mínimo 60% de cobertura en el componente
- [ ] 6.3 Ejecutar pruebas de accesibilidad con `axe-core` (integrado en los tests de Vitest) sobre el componente renderizado

## 7. Demo app

- [ ] 7.1 Crear `apps/demo/src/components/TooltipDemo.tsx` con ejemplos de: placement (top/bottom/left/right), trigger (hover/focus), delay personalizado, con/sin flecha y trigger personalizado (Avatar, Chip)
- [ ] 7.2 Crear `apps/demo/src/pages/TooltipPage.tsx` que integre `TooltipDemo`
- [ ] 7.3 Añadir la ruta `<Route path="/tooltip" element={<TooltipPage />} />` en `apps/demo/src/App.tsx`
- [ ] 7.4 Añadir la entrada `Tooltip` en `apps/demo/src/components/SidebarDemo.tsx`

## 8. Storybook

- [ ] 8.1 Crear `Tooltip.stories.tsx` con las stories: `Default`, `Placements`, `WithArrow`, `FocusTrigger`, `Disabled`, `CustomDelay`, `CustomTrigger`
- [ ] 8.2 Documentar las props en las stories usando `argTypes` de Storybook

## 9. E2E

- [ ] 9.1 Crear `apps/demo/e2e/specs/components/tooltip.spec.ts` con escenarios: muestra tooltip al hover, muestra tooltip al focus, cierra con Escape, no muestra si `isDisabled`, verifica placement top/bottom/left/right, verifica `data-testid`

## 10. Documentación y cierre

- [ ] 10.1 Actualizar `CHANGELOG.md` añadiendo entrada bajo `[Unreleased]` con `### Added` para el componente Tooltip
- [ ] 10.2 Verificar el Definition of Done: TypeScript sin errores (`pnpm build`), tests unitarios al verde, cobertura ≥ 60%, accesibilidad validada, demo funcional, Storybook renderizando, exportación correcta en el barrel, estilos usando únicamente tokens semánticos
