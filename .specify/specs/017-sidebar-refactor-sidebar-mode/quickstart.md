# Quickstart - 017 Sidebar Mode Naming Refactor

## Goal

Aplicar el cambio breaking de `sidebarMode` (`persistent|floating|mini|none` → `push|overlay|icon|none`) de forma consistente en librería, demo, storybook, tests y documentación editable.

## Prerequisites

- Rama activa: `feat/017-sidebar-refactor_sidebar_mode`
- Dependencias instaladas: `pnpm install`

## Implementation Steps

1. Actualizar contrato tipado en `packages/ui/src/layout/AppLayout/types.ts`.
2. Ajustar `AppLayout` para normalizar valores inválidos con fallback a `none`.
3. Actualizar consumidores internos (`Sidebar`, `Topbar`, context/hooks asociados).
4. Actualizar stories y tests de layout en `packages/ui/src/layout/**`.
5. Propagar cambio a `apps/demo/src/**` y `apps/storybook/**` (fuentes editables).
6. Actualizar documentación editable del proyecto donde se mencionen modos legacy.

## Validation Commands

```bash
# Tipado/build
pnpm build

# Unit tests monorepo
pnpm test

# Lint
pnpm lint

# Opcional: e2e demo
cd apps/demo && pnpm test:e2e
```

## Residual Check (legacy literals)

Ejecutar búsqueda sobre fuentes editables para asegurar eliminación de residuales:

- Patrón: `persistent|floating|mini`
- Incluir: `packages/ui/src/**`, `apps/demo/src/**`, `apps/storybook/**`, docs editables
- Excluir: `**/dist/**`, `**/storybook-static/**`, `**/playwright-report/**`, `**/test-results/**`

## Definition of Done

- El contrato público solo expone `push|overlay|icon|none`.
- No hay referencias legacy en fuentes oficiales editables.
- Tests/build/lint relevantes pasan.
- Demo y storybook reflejan nomenclatura nueva.

## Execution Status

- ✅ Refactor aplicado en `packages/ui/src/layout/**` (tipos, lógica, estilos, stories, tests).
- ✅ Refactor aplicado en `apps/demo/src/**` (selector/modos/copy).
- ✅ Contrato y modelo (`contracts/openapi.yaml`, `data-model.md`) alineados a `push|overlay|icon|none`.
- ✅ Suite dirigida de layout ejecutada: `Topbar`, `AppLayout`, `Sidebar` (todas pasan).
