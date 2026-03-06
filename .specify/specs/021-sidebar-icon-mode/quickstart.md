# Quickstart - Feature 021 (Sidebar Icon Mode)

## 1) Prerrequisitos
- Estar en branch `feat/021-sidebar-icon-mode`
- Dependencias instaladas: `pnpm install`

## 2) Validacion tecnica minima
- Build monorepo:
  - `pnpm build`
- Tests unitarios de layout/sidebar/topbar:
  - `cd packages/ui && pnpm test`
- Ejecutar subset recomendado (cuando se necesite feedback rapido):
  - `cd packages/ui && pnpm vitest run src/layout/Sidebar/Sidebar.test.tsx src/layout/Topbar/Topbar.test.tsx`

## 3) Ejecutar demo para validacion manual
- Levantar entorno:
  - `pnpm dev`
- Abrir Layout demo (`/layout`) y seleccionar `Sidebar Mode: icon`.

## 4) Escenarios criticos a validar (manual)
- Compacto util:
  - Sidebar muestra solo iconos en desktop.
  - Hover en item muestra tooltip legible.
  - Item activo mantiene indicador lateral y estilo activo.
  - Item disabled no navega.
- Expansion estable:
  - Hover en rail abre temporalmente dentro del rango de delay.
  - Salir del area colapsa sin flicker.
  - Click en boton menu fija expansion persistente.
  - Click en boton cierre vuelve a compacto.
- Responsivo:
  - En tablet/mobile, `icon` se resuelve como `overlay`.
  - No se activa expansion temporal por hover en modo efectivo overlay.
- Integracion visual:
  - Expansion temporal no empuja contenido principal.
  - Transiciones conservan duracion/easing esperados.

## 5) Validacion E2E
- Ejecutar suite E2E de demo:
  - `cd apps/demo && pnpm test:e2e`
- Ejecutar spec puntual de layout:
  - `cd apps/demo && npx playwright test e2e/specs/layout/layout-modes.spec.ts`
  - `cd apps/demo && npx playwright test e2e/specs/layout/sidebar-interactions.spec.ts`

## 6) Criterios de salida
- Vitest en verde para layout/sidebar/topbar.
- E2E de layout en verde en Chromium como baseline.
- Modo `icon` cumple FR-001 a FR-013 de `spec.md` sin regresiones visibles en push/overlay.
- Contrato de `data-testid` y foco accesible se mantiene estable.
