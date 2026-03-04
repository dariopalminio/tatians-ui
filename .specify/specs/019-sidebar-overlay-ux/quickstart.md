# Quickstart — Feature 019 (Sidebar Overlay UX)

## 1) Prerrequisitos
- Estar en branch `feat/019-sidebar-overlay-ux`
- Dependencias instaladas: pnpm install

## 2) Validación técnica mínima
- Build monorepo:
  - pnpm build
- Tests unitarios de layout/sidebar (si aplica en cambios):
  - cd packages/ui && pnpm test

## 3) Ejecutar demo para validación manual
- Iniciar entorno:
  - pnpm dev
- Abrir página de layout en demo y configurar modo overlay.

## 4) Escenarios críticos a validar (P0)
- Apertura por clic:
  - Con sidebar cerrado, clic en ☰ abre overlay flotante.
  - Se muestra backdrop semitransparente.
  - Topbar oculta ☰ y Sidebar muestra ✕.
  - El content no se desplaza.
- Cierre múltiple:
  - Cierre por ✕, Escape y clic en backdrop.
  - Tras cierre, desaparece backdrop y reaparece ☰.
  - No quedan residuos visuales/DOM del overlay.
- Hover deshabilitado:
  - Hover sobre ☰ no abre overlay.
  - Hover en borde lateral no abre overlay.
  - El detector de floating no aparece en overlay.

## 5) Validación E2E
- Ejecutar E2E en demo:
  - cd apps/demo && pnpm test:e2e
- Ejecutar spec puntual (cuando exista):
  - cd apps/demo && npx playwright test e2e/specs/layout/sidebar-overlay-mode.spec.ts

## 6) Criterios de salida
- Escenarios P0 en verde en Chromium, Firefox y WebKit.
- Consistencia de controles ☰/✕ con estado visual real.
- Backdrop solo para apertura explícita.
- Cierre contextual uniforme (Escape, click fuera, botón ✕).
