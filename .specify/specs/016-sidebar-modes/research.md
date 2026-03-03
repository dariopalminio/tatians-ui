# Research: Modos de Sidebar en Layout

**Feature**: 016-sidebar-modes  
**Date**: 2026-03-02  
**Phase**: 0 (Outline & Research)

## Overview

Esta investigación resuelve las decisiones técnicas necesarias para implementar 4 modos de sidebar (`persistent`, `floating`, `mini`, `none`) en el sistema de Layout, reemplazando el modelo actual basado en `sidebarFloatingPinned`.

## Research Questions & Findings

### Q1: ¿Cómo implementar modo `mini` con expansión hover/tap?

**Decision**: Usar `:hover` CSS + `@media (pointer: coarse)` para detectar touch, combinado con estado React para control de foco.

**Rationale**:
- **Referencia - Gmail**: Sidebar compacto (solo íconos) que se expande al hover, duración ~200ms, cubic-bezier easing.
- **Referencia - VS Code**: Activity Bar (íconos laterales) + hover para mostrar labels, sin animación de ancho (overlay panel).
- **Referencia - Slack**: Sidebar colapsado muestra íconos, hover expande con transición suave (~150ms).

**Implementation Approach**:
```css
.ui-sidebar--mini {
  width: var(--ui-sidebar-mini-width, 64px); /* íconos */
  transition: width 200ms cubic-bezier(0.4, 0, 0.2, 1);
}

.ui-sidebar--mini:hover,
.ui-sidebar--mini:focus-within {
  width: var(--ui-sidebar-expanded-width, 280px);
}

/* Touch devices: require explicit tap to expand (via state class) */
@media (pointer: coarse) {
  .ui-sidebar--mini:hover {
    width: var(--ui-sidebar-mini-width, 64px); /* disable hover */
  }
  
  .ui-sidebar--mini.is-expanded {
    width: var(--ui-sidebar-expanded-width, 280px);
  }
}
```

**Accessibility**: `:focus-within` expande el sidebar cuando se navega con teclado (Tab), cumpliendo WCAG 2.1 (2.1.1 Keyboard).

**Alternatives Considered**:
- Click-only expansion: rechazado porque penaliza UX en desktop (requiere 2 acciones).
- Pure CSS hover sin fallback touch: rechazado porque no funciona en móviles.

---

### Q2: ¿Cómo implementar transformación responsive automática?

**Decision**: Media query `@media (max-width: 767px)` que fuerza clases flotantes (`ui-sidebar--floating`) en modos `persistent` y `mini`.

**Rationale**:
- **Material Design guideline**: Sidebars persistentes se convierten en "navigation drawer" (overlay) en mobile (<600dp).
- **Bootstrap 5 pattern**: Offcanvas component (overlay) es el estándar mobile para naveg lateral.
- **Tailwind UI patterns**: Sidebars con `translate-x` + overlay backdrop en `<768px`.

**Implementation Approach**:
```css
/* Desktop: persistent empuja contenido */
.ui-sidebar--persistent {
  position: static;
}

.ui-layout__content {
  margin-left: var(--ui-sidebar-width);
}

/* Mobile: persistent → floating */
@media (max-width: 767px) {
  .ui-sidebar--persistent,
  .ui-sidebar--mini {
    position: fixed;
    z-index: var(--ui-z-sidebar, 40);
    transform: translateX(-100%);
  }
  
  .ui-sidebar--persistent.is-open,
  .ui-sidebar--mini.is-open {
    transform: translateX(0);
  }
  
  .ui-layout__content {
    margin-left: 0; /* contenido ocupa ancho completo */
  }
}
```

**Touch Interaction**: En mobile, incluir overlay backdrop (`<div class="ui-sidebar-backdrop">`) que cierra el sidebar al tap.

**Alternatives Considered**:
- Prop `responsiveMode` que el usuario controle: rechazado porque viola el principio de "configuración mínima".
- Mantener persistent en mobile: rechazado porque sacrifica demasiado espacio de contenido.

---

### Q3: ¿Cómo manejar accesibilidad (Escape key, focus trap)?

**Decision**: Usar `focus-trap-react` para modo `floating` + listener de Escape key en `useEffect`.

**Rationale**:
- **focus-trap-react** es la excepción permitida en Zero External Dependencies policy (constitution, sección XI).
- **WCAG 2.1.2**: Al abrir un sidebar flotante, el foco debe moverse al sidebar.
- **WCAG 2.4.3**: Escape debe cerrar modales/overlays.

**Implementation Approach**:
```tsx
import FocusTrap from 'focus-trap-react';

function Sidebar({ mode, isOpen, onClose }) {
  useEffect(() => {
    if (mode === 'floating' && isOpen) {
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [mode, isOpen, onClose]);

  if (mode === 'floating' && isOpen) {
    return (
      <FocusTrap>
        <aside className="ui-sidebar ui-sidebar--floating">
          {children}
        </aside>
      </FocusTrap>
    );
  }
  
  return <aside className="ui-sidebar">{children}</aside>;
}
```

**Accessibility Coverage**:
- ✅ Escape key (WCAG 2.1.2): listener de keydown
- ✅ Focus management (WCAG 2.4.3): focus-trap-react
- ✅ Keyboard navigation (WCAG 2.1.1): `:focus-within` para modo mini

**Alternatives Considered**:
- Implementar focus trap manual: rechazado porque focus-trap-react maneja edge cases (múltiples tabbable elements, Shadow DOM).

---

### Q4: ¿Cuál es la estrategia de migración desde `sidebarFloatingPinned`?

**Decision**: Breaking change con guía de migración que mapea comportamientos anteriores → modos nuevos.

**Mapping Table** (para documentar en migration guide):

| Configuración anterior | Equivalente en `sidebarMode` | Notas |
|------------------------|------------------------------|-------|
| `sidebarFloating={false}` + cerrado | `sidebarMode="persistent"` | Sidebar no superpone contenido |
| `sidebarFloating={true}` | `sidebarMode="floating"` | Sidebar overlay con backdrop |
| `sidebarFloatingPinned={true}` | `sidebarMode="persistent"` (abierto por defecto) | Similar a "pinned" pero sin concepto de "pin" |
| Sin sidebar | `sidebarMode="none"` | Nuevo valor, antes no soportado |
| N/A | `sidebarMode="mini"` | Nuevo valor, antes no existía |

**Migration Steps** (para `quickstart.md`):
1. Reemplazar `sidebarFloating` + `sidebarFloatingPinned` por `sidebarMode="persistent"` (caso más común).
2. Si usabas `sidebarFloating={true}`, cambiar a `sidebarMode="floating"`.
3. Actualizar testIds en E2E tests (si dependían de clases CSS del modelo anterior).
4. Eliminar imports/props obsoletos (TypeScript mostrará errores si quedaron).

**Rationale**:
- Breaking change justificado: simplifica API (1 prop vs 2), elimina ambigüedad.
- Guía clara reduce fricción de upgrade.

**Alternatives Considered**:
- Deprecación temporal: rechazado porque añade deuda técnica (mantener 2 modelos en paralelo).

---

## Technology Choices

### CSS Architecture
- **Approach**: BEM classes + CSS Variables (semantic tokens)
- **Classes**: `ui-sidebar--persistent`, `ui-sidebar--floating`, `ui-sidebar--mini`, `ui-sidebar--none`
- **Tokens**: `--ui-sidebar-width`, `--ui-sidebar-mini-width`, `--ui-z-sidebar`, `--ui-transition-duration`
- **Why**: Zero runtime styling, cumple constitution (sección VII)

### State Management
- **Approach**: Context API existente (`useLayoutContext`)
- **Changes**: Exponer `sidebarMode` en lugar de `sidebarFloating` + `sidebarFloatingPinned`
- **Why**: No añade dependencias, mantiene API familiar

### Testing Strategy
- **Unit**: Vitest para renderizado condicional de modos (packages/ui)
- **E2E**: Playwright para interacciones de usuario (apps/demo) - FUERA DE ALCANCE crear nueva suite, solo eliminar obsoletos
- **Coverage**: 60% mínimo (constitution, sección V)

---

## Dependencies Analysis

### New Dependencies
**None** - Zero External Dependencies maintained.

### Existing Dependencies Leveraged
- **focus-trap-react**: Ya presente (excepción permitida), usado para modo `floating`.
- **React 18.2+**: Peer dependency, no cambia.

### Removed Dependencies
**None** - No se elimina código de dependencias, solo props internas.

---

## Open Questions (to resolve in Phase 1)

1. **Viewport threshold exact value**: ¿768px o 640px para transformación responsive? → A especificar en `data-model.md` como constante configurable vía CSS Variable.
2. **Ancho por defecto sidebar mini**: ¿64px o 72px? → Verificar en implementación actual y mantener consistencia.
3. **Duración transición**: ¿150ms, 200ms o 250ms? → Usar `--ui-transition-duration` (token semántico existente).

---

## Next Steps (Phase 1)

1. Generate `data-model.md` con entidades: LayoutConfig, SidebarState
2. Generate `contracts/layout-api.ts` con type definitions
3. Generate `quickstart.md` con guía de migración
4. Update agent context (copilot/cursor)
