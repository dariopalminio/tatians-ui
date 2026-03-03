# Quickstart — Feature 018 (Plan Validation)

## 1) Prerrequisitos
- Estar en branch `feat/018-refactor-layout-sidebar`
- Dependencias instaladas: `pnpm install`

## 2) Ejecutar validación base
- Unit tests de layout en library:
  - `cd packages/ui && pnpm vitest run src/layout/AppLayout/AppLayout.test.tsx`
  - `cd packages/ui && pnpm vitest run src/layout/Sidebar/Sidebar.test.tsx`
- Build del paquete UI:
  - `cd packages/ui && pnpm build`

## 3) Validar demo app
- Ejecutar demo:
  - `pnpm dev`
- Verificar manualmente en `LayoutPage`:
  - Modo `none`: sin sidebar y contenido full-width.
  - Modo `push`: abrir/cerrar con botón y reflow estable.
  - Modo `overlay`: cierre por `Escape` y click fuera.
  - Modo `icon`: expansión temporal y retorno a compacto.
- Confirmar que `dropdown` no aparece en alcance de 018.

## 4) Validar criterios de aceptación clave
- Fallback de modo inválido a `none` + diagnóstico observable.
- Regla de ráfagas: última acción válida gana.
- Cierre contextual solo en modos contextuales.
- Compatibilidad documentada para cualquier breaking change.

## 5) Evidencia mínima para cerrar fase de implementación
- Tests de `packages/ui` en verde para layout/sidebar.
- Demo funcional en los 4 modos del alcance.
- Nota de migración actualizada cuando aplique breaking change.

## 6) Migración (breaking-aware)
- `dropdown` no forma parte de este feature: si se usaba experimentalmente, migrar temporalmente a `overlay` o `none`.
- Para instrumentación de diagnósticos, usar `diagnosticSink` en `AppLayout` cuando se requiera observabilidad personalizada.
- Validar integraciones consumidoras tras el refactor con:
  - `sidebarMode` en conjunto soportado (`none`, `push`, `overlay`, `icon`)
  - test IDs contractuales (`testId`) sin cambios de selector.
