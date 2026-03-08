# Feature Specification: Mejoras UX Críticas del Sidebar Modo Overlay

**Feature Branch**: `feat/019-sidebar-overlay-ux`  
**Created**: 2026-03-04  
**Status**: Completed  
**Input**: User description: "Mejoras UX críticas del modo overlay del sidebar: deshabilitar hover para apertura en overlay (solo en icon mode), sincronizar visibilidad de controles ☰/✕ con estado visual real, cierre contextual consistente para Escape y click fuera en cualquier estado visible, y backdrop solo para apertura explícita"


## Historia de Usuario

**Como** usuario de la aplicación,
**quiero** que el sidebar en modo overlay tenga un comportamiento consistente y predecible,
**para** evitar aperturas accidentales, comprender claramente el estado del menú y poder cerrarlo de forma intuitiva.

## User Scenarios & Testing *(mandatory)*

### Escenario 1: Apertura por clic y comportamiento de overlay

```gherkin
@sidebar @overlay-mode @critical @interaction
Feature: Sidebar Overlay Mode - Apertura por clic
  Como usuario de una aplicación con sidebar en modo overlay
  Quiero que el sidebar se abra como una capa flotante sobre el contenido
  Para acceder a la navegación sin perder el contexto de la página

  Background:
    Given el layout está configurado con sidebarMode = "overlay"
    And el sidebar está en estado "cerrado"
    And el contenido principal ocupa el 100% del ancho disponible

  Scenario: Apertura por clic en botón ☰
    Given el botón ☰ está visible en la topbar
    When el usuario hace clic en el botón ☰
    Then el sidebar DEBE abrirse como una capa flotante
    And el sidebar DEBE superponerse al contenido principal
    And el contenido principal NO DEBE desplazarse ni reajustarse
    And DEBE aparecer un overlay semitransparente (fondo oscuro) cubriendo el contenido
    And el overlay DEBE tener opacidad suficiente para diferenciar la capa flotante (ej: 0.5)
    And el botón ☰ DEBE desaparecer de la topbar
    And el botón ✕ DEBE aparecer en la esquina superior izquierda del sidebar
    And el sidebar DEBE tener una sombra que lo diferencie del overlay
```

**Why this priority**: P0 - Afecta directamente la experiencia de apertura del sidebar. Un comportamiento inconsistente entre apertura explícita y temporal confunde a los usuarios.

**Independent Test**: Puede validarse configurando el layout en `overlay`, verificando que el botón ☰ es el único mecanismo de apertura explícita, y que todos los elementos visuales (backdrop, botones, sombras) se comportan según la especificación.

**Acceptance Scenarios**:

1. **Given** el sidebar está cerrado en modo overlay, **When** el usuario hace clic en ☰, **Then** el sidebar abre como capa flotante con backdrop semitransparente visible.
2. **Given** el sidebar está abierto por clic, **When** se observan los controles, **Then** el botón ☰ NO es visible y el botón ✕ SÍ es visible.
3. **Given** el sidebar overlay está abierto, **When** se mide el ancho del contenido principal, **Then** el contenido mantiene su ancho original (no reajustado).

---

### Escenario 2: Cierre por diferentes mecanismos

```gherkin
@sidebar @overlay-mode @critical @interaction
Scenario: Cierre del overlay por múltiples mecanismos
  Given el sidebar está abierto en modo overlay
  And el overlay semitransparente está visible

  Scenario Outline: Cierre por diferentes acciones
    When el usuario <accion>
    Then el sidebar DEBE cerrarse completamente
    And el overlay DEBE desaparecer
    And el contenido principal DEBE quedar completamente visible
    And el botón ☰ DEBE reaparecer en la topbar
    And el botón ✕ DEBE desaparecer del sidebar
    And no DEBEN quedar elementos residuales en el DOM

    Examples:
      | accion                                      |
      | hace clic en el botón ✕ dentro del sidebar  |
      | hace clic en el overlay (fondo oscuro)      |
      | presiona la tecla Escape                    |

  Scenario: Cierre por navegación
    Given el sidebar está abierto
    When el usuario navega a otra página/ruta
    Then el sidebar DEBE cerrarse automáticamente
    And la nueva página DEBE cargar con el sidebar cerrado
```

**Why this priority**: P0 - Los mecanismos de cierre son críticos para accesibilidad (Escape) y usabilidad (click fuera). Comportamiento inconsistente frustra al usuario.

**Independent Test**: Puede probarse abriendo el sidebar en modo overlay y ejecutando cada mecanismo de cierre (✕, Escape, backdrop click) de forma aislada para verificar que todos funcionan correctamente y no dejan artefactos en el DOM.

**Acceptance Scenarios**:

1. **Given** el sidebar overlay está abierto, **When** el usuario presiona Escape, **Then** el sidebar se cierra y el backdrop desaparece sin elementos residuales.
2. **Given** el sidebar overlay está abierto, **When** el usuario hace clic en el backdrop, **Then** el sidebar se cierra y se restaura el estado cerrado completo.
3. **Given** el sidebar overlay está abierto, **When** el usuario hace clic en ✕, **Then** el sidebar se cierra con transición suave y los controles se actualizan correctamente.

---

### Escenario 3: Apertura temporal por hover deshabilitada en overlay

```gherkin
@sidebar @overlay-mode @critical @interaction @hover
Scenario: Hover NO abre sidebar en modo overlay
  Given el layout está configurado con sidebarMode = "overlay"
  And el sidebar está en estado "cerrado"
  And el botón ☰ está visible en la topbar

  Scenario: Hover sobre botón ☰ NO activa apertura temporal
    When el usuario coloca el cursor sobre el botón ☰
    Then el sidebar NO DEBE abrirse temporalmente
    And el botón ☰ DEBE permanecer visible
    And NO DEBE aparecer ningún overlay ni backdrop
    And el único mecanismo de apertura DEBE ser el clic explícito

  Scenario: Hover en área lateral NO abre sidebar
    Given el sidebar está cerrado en modo overlay
    When el usuario mueve el cursor por el borde izquierdo de la pantalla
    Then el sidebar NO DEBE abrirse automáticamente
    And NO DEBE aparecer ningún detector visual de hover
    And el estado del sidebar DEBE permanecer cerrado
```

**Why this priority**: P0 - Comportamiento de hover accidental en overlay modal va contra estándares UX de la industria. Los overlays modales solo deben abrirse por acción explícita del usuario.

**Independent Test**: Puede validarse colocando el cursor sobre diferentes áreas (botón ☰, borde lateral, zona detectora) y verificando que ninguna de estas acciones abre el sidebar sin un clic explícito.

**Acceptance Scenarios**:

1. **Given** el modo overlay está activo, **When** el usuario coloca el cursor sobre el botón ☰ durante 2 segundos, **Then** el sidebar NO se abre y no hay cambios visuales.
2. **Given** el modo overlay está activo, **When** se inspecciona el DOM, **Then** NO existe el elemento `.ui-sidebar__floating-detector`.
3. **Given** el modo overlay está cerrado, **When** se ejecuta `enableActualFloating` en el código, **Then** su valor es `false`.

---

### Edge Cases

- **Transición entre modos**: Si el sidebar está abierto en modo `icon` (con hover) y el modo cambia a `overlay`, el comportamiento de hover debe desactivarse inmediatamente.
- **Estado visual durante animaciones**: Durante la transición de apertura/cierre (200-300ms), los controles ☰/✕ deben actualizarse al inicio de la animación, no al final.
- **Múltiples clics rápidos**: Si el usuario hace clic rápidamente en ☰ varias veces, solo la última acción debe determinar el estado final (no debe quedar en estado intermedio).
- **Escape durante transición**: Si el usuario presiona Escape mientras el sidebar está abriéndose, debe cerrarse inmediatamente sin esperar a que termine la animación.
- **Click en backdrop durante hover (modo icon)**: Si el usuario está en modo `icon` con hover activo y cambia a `overlay`, el backdrop no debe aparecer hasta que haya un clic explícito.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST deshabilitar completamente la apertura por hover cuando `sidebarMode === 'overlay'`, limitando este comportamiento exclusivamente al modo `icon`.
- **FR-002**: El sistema MUST calcular un estado `isVisuallyOpen` que refleje si el sidebar está visible por cualquier medio (apertura explícita `sidebarOpen` o expansión temporal `sidebarExpanded` en modo icon).
- **FR-003**: El componente `Topbar` MUST usar `isVisuallyOpen` para determinar la visibilidad del botón ☰, ocultándolo cuando el sidebar está visualmente presente.
- **FR-004**: El componente `Sidebar` MUST actualizar la lógica de `handleEscapeKey` para cerrar el sidebar cuando `isVisuallyOpen === true`, no solo cuando `isOpen === true`.
- **FR-005**: El componente `Sidebar` MUST actualizar la lógica de `handleBackdropClick` para cerrar el sidebar cuando `isVisuallyOpen === true`.
- **FR-006**: El sistema MUST mostrar el backdrop (`showFloatingBackdrop`) solo cuando `sidebarOpen === true` (apertura explícita), NO cuando el sidebar está visible por hover temporal (`isFloating === true`).
- **FR-007**: El sistema MUST garantizar que en modo overlay, el valor de `enableActualFloating` sea siempre `false`, independientemente del valor de la prop `enableFloatingMode`.
- **FR-008**: Los controles de cierre (✕, Escape, backdrop click) MUST funcionar de manera consistente en todos los estados visuales del sidebar overlay.
- **FR-009**: El sistema MUST remover completamente el elemento `.ui-sidebar__floating-detector` del DOM cuando `effectiveMode === 'overlay'`.
- **FR-010**: El cierre del sidebar por cualquier mecanismo MUST limpiar todos los estados relacionados (`sidebarOpen`, `sidebarExpanded`, `isFloating`) y remover todos los elementos visuales (backdrop, sidebar) del viewport.

### Key Entities

- **Estado Visual del Sidebar (`isVisuallyOpen`)**: Booleano calculado que indica si el sidebar está visible en pantalla, independientemente del mecanismo que lo activó.
- **Modo Efectivo (`effectiveMode`)**: Resolución final del modo de sidebar considerando breakpoint responsivo; determina qué comportamientos están permitidos.
- **Estado de Apertura Explícita (`sidebarOpen`)**: Booleano que indica si el sidebar fue abierto por una acción explícita del usuario (clic en ☰).
- **Estado de Expansión Temporal (`sidebarExpanded`)**: Booleano que indica si el sidebar está en estado expandido temporalmente (solo relevante para modo `icon`).
- **Configuración de Floating (`enableActualFloating`)**: Booleano calculado que determina si el comportamiento de hover está activo; debe ser `false` para modo `overlay`.

---

## Assumptions

- La funcionalidad de hover en modo `icon` (compact rail que expande) se mantiene sin cambios; solo se restringe en modo `overlay`.
- El breakpoint que determina mobile/desktop no cambia; se mantiene en 1024px.
- La prop `enableFloatingMode` del componente `Sidebar` sigue siendo configurable por el consumidor, pero su efecto se limita automáticamente según el modo.
- Las transiciones CSS actuales (200-300ms) son apropiadas y no requieren ajustes.
- El orden z-index actual (topbar: 100, backdrop: 250, sidebar: 300) es correcto y no genera conflictos visuales.

---

## Out of Scope

- Refactorización de la arquitectura general del sistema de layout (se mantiene la estructura actual con `useSidebar` + componentes específicos).
- Implementación de nuevos métodos de apertura (gestos táctiles, comandos de voz, etc.).
- Cambios en el modo `push` o `icon` más allá de la separación lógica de floating.
- Mover la lógica de eventos Escape/click fuera al hook `useSidebar` (queda como mejora futura P2).
- Limpieza de logs de consola en `useSidebarFloating` (queda como mejora futura P3).
- Actualización de documentación en `sidebar-overlay-mode.md` (se actualiza en un commit separado).

---

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las interacciones de hover en modo overlay NO activan la apertura del sidebar (verificado mediante tests E2E automatizados).
- **SC-002**: El 100% de los mecanismos de cierre (✕, Escape, backdrop click) funcionan correctamente en modo overlay sin dejar elementos residuales en el DOM (verificado mediante assertions de cleanup).
- **SC-003**: La visibilidad del botón ☰ en `Topbar` es consistente con el estado visual del sidebar en el 100% de los casos probados (abierto/cerrado/expand temporal en icon mode).
- **SC-004**: El backdrop solo aparece cuando `sidebarOpen === true` (apertura explícita) y NO aparece cuando `isFloating === true` (hover temporal en icon), verificado en el 100% de los escenarios E2E.
- **SC-005**: Los tests E2E automatizados (15+ escenarios cubriendo apertura, cierre múltiple, hover deshabilitado) pasan exitosamente en los 3 navegadores (Chromium, Firefox, WebKit).
