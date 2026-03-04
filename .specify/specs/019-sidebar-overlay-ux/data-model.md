# Phase 1 — Data Model

## Entity: OverlayInteractionContext
- Fields:
  - mode: none | push | overlay | icon
  - effectiveMode: none | push | overlay | icon
  - breakpoint: mobile | tablet | desktop
  - supportsContextClose: boolean
  - supportsFloating: boolean
- Validation Rules:
  - effectiveMode se deriva de mode + breakpoint (función determinística).
  - supportsFloating solo puede ser true cuando effectiveMode es icon.
  - Cuando effectiveMode es overlay, supportsFloating debe ser false.
- Relationships:
  - 1:1 con SidebarVisualState para calcular respuesta de interacción.

## Entity: SidebarVisualState
- Fields:
  - sidebarOpen: boolean
  - sidebarExpanded: boolean
  - isFloating: boolean
  - isVisuallyOpen: boolean (derivado)
  - openSource: explicitClick | temporaryHover | routeSync | programmatic
- Validation Rules:
  - isVisuallyOpen = sidebarOpen OR (effectiveMode = icon AND sidebarExpanded).
  - En overlay, openSource no puede ser temporaryHover.
  - Si sidebarOpen es false y mode es overlay, backdropVisible debe ser false.
- State Transitions:
  - openExplicit: sidebarOpen=true, openSource=explicitClick
  - closeExplicit: sidebarOpen=false, sidebarExpanded=false, isFloating=false
  - expandTemporary: solo en icon, sidebarExpanded=true, openSource=temporaryHover
  - collapseTemporary: solo en icon, sidebarExpanded=false
  - contextClose: si isVisuallyOpen=true, forzar cierre completo

## Entity: SidebarBackdropState
- Fields:
  - backdropVisible: boolean
  - backdropOpacity: number
  - dismissOnBackdropClick: boolean
- Validation Rules:
  - En overlay: backdropVisible=true solo cuando sidebarOpen=true.
  - En icon con expansión temporal: backdropVisible=false.
  - backdropOpacity debe estar en rango [0,1].

## Entity: SidebarControlVisibility
- Fields:
  - showHamburgerButton: boolean
  - showCloseButton: boolean
  - controlsSource: topbar | sidebar
- Validation Rules:
  - showHamburgerButton = NOT isVisuallyOpen AND mode != none.
  - showCloseButton = isVisuallyOpen AND effectiveMode = overlay.
  - Nunca pueden estar true simultáneamente en overlay.

## Entity: OverlayDismissEvent
- Fields:
  - trigger: escape | backdropClick | closeButton | routeNavigation
  - accepted: boolean
  - previousVisualState: open | closed
  - nextVisualState: open | closed
- Validation Rules:
  - Si previousVisualState es open y trigger es válido, accepted debe ser true.
  - accepted=true implica nextVisualState=closed.
  - Eventos inválidos no deben dejar estado intermedio.
