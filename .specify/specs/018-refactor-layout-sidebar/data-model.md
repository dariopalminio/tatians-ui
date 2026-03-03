# Phase 1 — Data Model

## Entity: LayoutConfiguration
- Fields:
  - `hasSider: boolean`
  - `requestedMode: 'none' | 'push' | 'overlay' | 'icon'`
  - `effectiveMode: 'none' | 'push' | 'overlay' | 'icon'`
  - `sidebarDefaultOpen: boolean`
  - `sidebarWidth?: string | number`
  - `sidebarMiniWidth?: string | number`
  - `breakpoint: 'mobile' | 'tablet' | 'desktop'`
- Validation Rules:
  - `requestedMode` debe pertenecer al conjunto soportado; si no, fallback a `none`.
  - `effectiveMode` se deriva de `requestedMode + breakpoint` con reglas determinísticas.
  - `sidebarMiniWidth` solo aplica al modo `icon`.
- Relationships:
  - 1:1 con `SidebarInteractionState` (configuración activa controla transición de estado).

## Entity: SidebarInteractionState
- Fields:
  - `isOpen: boolean`
  - `isExpanded: boolean` (solo `icon`)
  - `lastValidAction: 'open' | 'close' | 'toggle' | 'expandTemp' | 'collapseTemp' | 'contextClose' | null`
  - `timestamp: number`
- Validation Rules:
  - `isExpanded` solo puede ser `true` cuando `effectiveMode === 'icon'`.
  - Cuando `effectiveMode === 'none'`, `isOpen=false` e `isExpanded=false`.
  - En ráfagas, prevalece la última acción válida.
- State Transitions:
  - `open` => `isOpen=true`
  - `close` => `isOpen=false`, `isExpanded=false`
  - `toggle` => invierte `isOpen` (excepto `none`)
  - `expandTemp` => `isExpanded=true` (solo `icon`)
  - `collapseTemp` => `isExpanded=false` (solo `icon`)
  - `contextClose` => `isOpen=false` (solo modos contextuales)

## Entity: ModeBehaviorRules
- Fields:
  - `mode: 'none' | 'push' | 'overlay' | 'icon'`
  - `supportsOpenClose: boolean`
  - `supportsContextClose: boolean`
  - `supportsTemporaryExpansion: boolean`
  - `closeTriggers: ('escape' | 'outsideClick')[]`
- Validation Rules:
  - `closeTriggers` solo se define cuando `supportsContextClose=true`.
  - `supportsTemporaryExpansion=true` únicamente para `icon`.

## Entity: LayoutCompositionContract
- Fields:
  - `topbarSlot: boolean`
  - `sidebarSlot: boolean`
  - `contentSlot: boolean`
  - `footerSlot: boolean`
  - `testIds: Record<string, string>`
- Validation Rules:
  - `contentSlot` siempre requerido.
  - `sidebarSlot=false` cuando `effectiveMode==='none'`.
  - Deben mantenerse test IDs públicos compatibles o documentar breaking changes.

## Entity: DiagnosticEvent
- Fields:
  - `code: string` (ej. `UI001_INVALID_SIDEBAR_MODE`)
  - `severity: 'warning' | 'error'`
  - `component: string`
  - `message: string`
  - `receivedValue?: string`
  - `fallbackApplied?: string`
  - `environment: 'development' | 'test' | 'production'`
  - `timestamp: number`
- Validation Rules:
  - En modo inválido, debe emitirse evento con fallback a `none`.
  - Debe existir ruta observable (consola dev + logger interno/adaptador).
