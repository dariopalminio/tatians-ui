# Research: 009-sidebar-type-config

**Feature**: Configuración de Tipo de Apertura del Sidebar  
**Date**: 2026-02-17  
**Status**: Complete

## Investigación 1: Mecanismo actual de apertura por clic

### Decisión
El botón "Open sidebar" del Topbar llama a `setSiderCollapsed(false)` directamente a través del LayoutContext. Esto causa una expansión **persistente** (push) que desplaza el contenido.

### Hallazgos
- `Topbar.handleOpenSidebar` → `setSiderCollapsed(false)` → LayoutContext actualiza `siderCollapsed`
- `Sidebar` detecta cambio en `contextCollapsed` → `onCollapse(contextCollapsed)` → prop `collapsed` cambia a `false`
- CSS: sin clase `--collapsed` → sidebar pasa de `position:fixed; width:0; translateX(-100%)` a `position:relative; width:240px; translateX(0)` → **desplaza contenido**
- No existe ninguna distinción entre "clic push" y "clic float" — todo clic es push actualmente

### Alternativas consideradas
1. **Interceptar en Topbar**: Topbar decide si hacer `setSiderCollapsed(false)` o activar floating → ❌ viola separación de responsabilidades; Topbar no debería conocer lógica interna del Sidebar
2. **Nuevo método en LayoutContext**: Agregar `openSidebarAsFloat()` al contexto → ✅ Permite comunicación limpia sin acoplar componentes
3. **Solo via props del Sidebar**: Sidebar lee `openType` y modifica el comportamiento del botón de Topbar indirectamente → ✅ Más claro, se propaga vía LayoutContext

### Decisión final
Combinar 2 y 3: Sidebar recibe la prop `openType` y la propaga al LayoutContext. Topbar lee `openType` del contexto y decide si hacer un `setSiderCollapsed(false)` (push) o `setFloatingPinned(true)` (float).

---

## Investigación 2: Diferencia entre floating por hover y floating por clic

### Decisión
El floating por hover usa `isFloating` del hook `useSidebarFloating`. El floating por clic necesita un estado separado ("pinned floating") porque tiene comportamiento de cierre diferente.

### Hallazgos
- **Hover floating**: `isFloating` = true, se cierra automáticamente al salir el mouse (`handleMouseLeave` con `hoverCloseDelay`), se cierra con backdrop click o Escape, se cierra con nav click
- **Click floating**: Debe mantenerse abierto cuando el mouse sale, se cierra SOLO con: botón cerrar, backdrop, Escape, nav click
- Ambos comparten la misma apariencia visual: `ui-sidebar--floating` CSS class, sombra `--ui-shadow-lg`, backdrop transparente

### Alternativas consideradas
1. **Reutilizar `isFloating` directamente**: Setear `isFloating=true` desde el clic y deshabilitar `handleMouseLeave` → ❌ Mezcla responsabilidades del hook, muy frágil
2. **Nuevo estado `isFloatingPinned`**: Estado separado que indica "abierto flotante fijo por clic" → ✅ Semántica clara, separación de concerns
3. **Modificar `handleClose`**: Cambiar lógica para distinguir float-hover vs float-click → Se derivará del nuevo estado

### Decisión final
Agregar estado `isFloatingPinned` al Sidebar/LayoutContext. El CSS aplica `ui-sidebar--floating` para ambos casos (hover y pinned). La lógica de cierre distingue: si `isFloatingPinned`, ignora `handleMouseLeave`; si `isFloating` (hover), respeta el mouse leave.

---

## Investigación 3: Propagación de `openType` a través del LayoutContext

### Decisión
Propagar `openType` desde Sidebar → LayoutContext → Topbar para que el botón "Open sidebar" respete el tipo configurado.

### Hallazgos
- LayoutContext ya propaga: `siderCollapsed`, `sidebarFloating`, `floatingModeEnabled`, hover handlers
- Agregar `sidebarOpenType` al contexto es consistente con el patrón existente
- El Topbar necesita saber el tipo para decidir entre `setSiderCollapsed(false)` vs activar floating pinned

### Alternativas consideradas
1. **Prop directa en Topbar**: `<Topbar openType="float" />` → ❌ Duplica configuración, el usuario tendría que pasarlo en dos lugares
2. **Via LayoutContext**: Sidebar propaga → Topbar lee → ✅ Configuración en un solo lugar (Sidebar), consistente con el patrón
3. **Via AppLayout prop**: `<AppLayout openType="float">` → ❌ AppLayout no debería conocer detalles del Sidebar

### Decisión final
Sidebar recibe `openType` como prop, la registra en LayoutContext. Topbar lee `sidebarOpenType` del contexto.

---

## Investigación 4: Interacción entre hover floating y click floating (pinned)

### Decisión
Cuando el sidebar está en floating hover y el usuario hace clic en "Open sidebar":
- Si tipo es "push": transición de floating a expandido persistente (push)
- Si tipo es "float": transición de floating hover a floating pinned (se mantiene abierto, no se cierra con mouse leave)

### Hallazgos
- Actualmente, el clic durante floating hover hace `setSiderCollapsed(false)` → convierte a push
- Con tipo "float", el clic debe convertir `isFloating` (hover) en `isFloatingPinned` (click) sin cerrar y reabrir

### Decisión final
El `handleOpenSidebar` del Topbar, cuando `openType === 'float'`, en lugar de llamar `setSiderCollapsed(false)`, llamará a una nueva función `setSidebarFloatingPinned(true)`. Esto activa `isFloatingPinned=true` que:
- Cancela los timers de hover
- Mantiene visualmente la clase `ui-sidebar--floating`
- No responde a `handleMouseLeave`
- Se cierra con botón cerrar, backdrop click, Escape, o nav click

---

## Investigación 5: Impacto en el `handleClose` del Sidebar

### Decisión
Necesita distinguir tres estados: expanded (push), floating (hover), y floating pinned (click).

### Hallazgos
- Actual `handleClose`:
  - Si `isFloating` → `onCollapse(false)` (convierte a push persistente)
  - Si no → `onCollapse(true)` (colapsa)
- Con floating pinned, el close button debe colapsar directamente (no convertir a push)

### Decisión final
Nuevo `handleClose`:
- Si `isFloatingPinned` → `setIsFloatingPinned(false)` + `onCollapse(true)` → colapsa directamente
- Si `isFloating` (hover) → `onCollapse(false)` → convierte a push (comportamiento actual sin cambio)
- Si expandido push → `onCollapse(true)` → colapsa (sin cambio)

---

## Investigación 6: Validación del valor de `openType`

### Decisión
Validar en desarrollo, fallback silencioso a "push" en producción.

### Hallazgos
- Patrón existente: Sidebar ya valida `hoverOpenDelay` y `hoverCloseDelay` con warnings en desarrollo
- TypeScript provee validación estática via union type `'push' | 'float'`

### Decisión final
- TypeScript: `openType?: 'push' | 'float'` con default `'push'`
- Runtime (dev only): `console.warn` si valor no es 'push' ni 'float'
- Producción: fallback silencioso a 'push'
