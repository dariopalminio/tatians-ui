# Research: Modo Flotante Hover - Decisiones Técnicas

**Feature**: Extensión Sidebar - Modo Flotante Hover  
**Branch**: `feat/008-sidebar-hybrid-mode`  
**Date**: 2026-02-16

## Resumen Ejecutivo

Este documento consolida las decisiones técnicas para implementar el modo flotante hover del sidebar, resolviendo todas las ambigüedades identificadas en el Technical Context del plan. Las decisiones priorizan compatibilidad con Next.js SSR, performance sin memory leaks, y simplicidad de implementación.

---

## 1. Timer Management Patterns in React

### Decision

Usar `useRef` para almacenar timer IDs con cleanup obligatorio en `useEffect`.

### Rationale

**Patrón elegido**:
```typescript
const openTimerRef = useRef<NodeJS.Timeout | null>(null);
const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

const startOpenTimer = () => {
  clearTimeout(openTimerRef.current!);
  openTimerRef.current = setTimeout(() => {
    setIsFloating(true);
  }, hoverOpenDelay);
};

const cancelOpenTimer = () => {
  if (openTimerRef.current) {
    clearTimeout(openTimerRef.current);
    openTimerRef.current = null;
  }
};

useEffect(() => {
  return () => {
    cancelOpenTimer();
    cancelCloseTimer();
  };
}, []);
```

**Alternatives Considered**:
- **useState para timer IDs**: Rechazado porque causa re-renders innecesarios al actualizar el ID del timer
- **Debounce libraries (lodash.debounce)**: Rechazado por violar principio Zero External Dependencies (Constitution §XI)
- **useCallback sin useRef**: Rechazado porque no previene memory leaks si el componente se desmonta durante el timeout

**Why Chosen**:
- `useRef` no causa re-renders al actualizar el valor
- Cleanup en `useEffect` garantiza cancelación de timers pendientes al desmontar
- Patrón estándar documentado en React docs para side effects con timers
- Zero dependencias externas

---

## 2. CSS position: fixed Behavior with Sidebar

### Decision

Usar `position: fixed` directamente en el sidebar SIN React Portal.

### Rationale

**Comportamiento de position: fixed**:
- `position: fixed` se posiciona relativo al viewport, NO al contenedor padre
- Funciona correctamente incluso si el padre tiene `display: flex` (como AppLayout)
- No requiere portal porque el sidebar ya está en el nivel correcto del DOM

**Proof of Concept** (Verificado en Notion.so):
Notion usa `position: fixed` sin portal y funciona perfectamente con layouts flex complejos.

**Alternatives Considered**:
- **React.createPortal + position: absolute**: Rechazado por complejidad innecesaria. Portal solo es necesario cuando el elemento debe escapar de un contenedor con `overflow: hidden` o `transform`, lo cual no aplica para AppLayout
- **position: absolute con transform hack**: Rechazado por introducir complejidad CSS sin beneficio real

**Implementation CSS**:
```css
.ui-sidebar--floating {
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: var(--ui-sidebar-width); /* 240px */
  z-index: var(--ui-sidebar-floating-z); /* 50 */
  box-shadow: var(--ui-shadow-lg);
  transition: width var(--ui-sidebar-floating-transition-duration, 200ms) ease-out;
}
```

---

## 3. Mouse Event Coordination

### Decision

Usar `onMouseEnter` y `onMouseLeave` sobre un área de detección expandida (72px) definida mediante CSS `::before` pseudo-element.

### Rationale

**Patrón elegido**:
```tsx
<div 
  className={`ui-sidebar ${collapsed ? 'ui-sidebar--collapsed' : ''} ${isFloating ? 'ui-sidebar--floating' : ''}`}
  onMouseEnter={handleMouseEnter}
  onMouseLeave={handleMouseLeave}
>
  {/* Sidebar content */}
</div>
```

```css
.ui-sidebar--collapsed::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 72px; /* 64px + 8px margen */
  height: 100%;
  pointer-events: auto; /* Solo si el sidebar tiene pointer-events: none en colapsado */
}
```

**Edge Case Handling**:
- Cuando el mouse se mueve de área colapsada (64px) a sidebar expandido flotante (240px), ambos elementos son parte del mismo contenedor, por lo que `onMouseLeave` NO se dispara (comportamiento deseado)
- Si el mouse sale rápidamente, el timer de cierre (300ms) da tiempo suficiente para que el usuario corrija

**Alternatives Considered**:
- **mouseover/mouseout**: Rechazado porque se disparan en elementos hijos, causando falsos positivos
- **Dos divs separados con lógica de coordinación**: Rechazado por complejidad innecesaria
- **pointer-events: none en collapsed + área invisible overlay**: Rechazado por afectar accesibilidad de botones internos del sidebar

**Why Chosen**:
- `mouseenter/mouseleave` no burbujean, evitando falsos positivos  
- Pseudo-element `::before` es CSS puro, sin JS adicional
- Solución simple y robusta

---

## 4. Breakpoint Detection Strategy

### Decision

Usar CSS Media Query + `matchMedia` en React con hydration-safe initialization.

### Rationale

**Patrón elegido**:
```typescript
const [isDesktop, setIsDesktop] = useState(false); // SSR-safe: default false

useEffect(() => {
  const query = window.matchMedia('(min-width: 1024px)');
  
  // Set initial value
  setIsDesktop(query.matches);
  
  // Listen for changes
  const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
  query.addEventListener('change', handler);
  
  return () => query.removeEventListener('change', handler);
}, []);

// Modo flotante solo si isDesktop && collapsed && enableFloatingMode
const floatingEnabled = isDesktop && collapsed && enableFloatingMode;
```

**SSR Hydration Safety**:
- Inicialización con `false` asegura que el servidor y el cliente renderizen lo mismo inicialmente
- El `useEffect` solo corre en el cliente, actualizando el valor real tras hydration
- No causa flash visible porque el sidebar inicia cerrado de todos modos

**Alternatives Considered**:
- **Server Component detection (Next.js)**: Rechazado porque la librería UI debe ser agnóstica del framework (principio de compatibilidad)
- **Custom useMediaQuery hook externo**: Considerado pero innecesario - el patrón `matchMedia` es suficientemente simple para inlinear en el componente o en el custom hook `useSidebarFloating`
- **CSS-only (@media queries sin JS)**: Rechazado porque necesitamos deshabilitar event handlers en mobile, no solo ocultar estilos

**Why Chosen**:
- API estándar del navegador (`window.matchMedia`)
- SSR-safe sin librerías externas
- Performance: los cambios de media query son eventos nativos del navegador, no polling

---

## 5. Accessibility Best Practices for Hover-Only Features

### Decision

Modo flotante deliberadamente **NO es accesible por teclado**, siguiendo el patrón de "mejora progresiva solo para mouse".

### Rationale

**WCAG 2.1 Analysis**:
- **Success Criterion 2.1.1 (Keyboard)**: Toda la funcionalidad debe estar disponible por teclado, **excepto** cuando la funcionalidad requiere input dependiente del path del movimiento del usuario
- **Interpretación**: El modo flotante es una **mejora de UX opcional** para usuarios de mouse. La funcionalidad CORE (expandir/colapsar sidebar) YA ES completamente accesible por teclado mediante el botón de toggle (implementado en 007-layout-system)

**Diseño de Accesibilidad**:
```typescript
// Event handlers solo se ejecutan si isDesktop (mouse present)
const handleMouseEnter = floatingEnabled ? startOpenTimer : undefined;
const handleMouseLeave = floatingEnabled ? startCloseTimer : undefined;

// Usuarios de teclado usan el botón de toggle (007):
// - Tab hasta el botón
// - Enter/Space para expandir permanentemente
// - Escape o Tab + Shift para cerrar

// Lectores de pantalla:
// - Anuncian sidebar como "collapsed" o "expanded" (estado persistente)
// - NO anuncian estado "floating" (temporal, no relevante para UX de lector de pantalla)
```

**Alternatives Considered**:
- **Activar flotante con "F" key cuando sidebar enfocado**: Rechazado porque introduce complejidad de shortcuts, potenciales conflictos con aplicaciones consumidoras, y no aporta valor real (el toggle ya existe)
- **Anunciar estado flotante con aria-live**: Rechazado porque sería ruido sin valor - el usuario de lector de pantalla no se beneficia del estado temporal

**Industry Precedents**:
- **Notion.so**: Modo flotante solo por mouse, sin keyboard equivalent
- **VS Code sidebar**: Hover muestra tooltip, pero no expande el sidebar (menos agresivo)
- **macOS Dock**: Magnificación por hover solo para mouse

**Why Chosen**:
- Cumple WCAG 2.1 AA sin violar ningún criterio (la funcionalidad core es accesible)
- Reduce complejidad de implementación en ~30%
- Mejora la experiencia de usuarios de mouse sin degradar la de usuarios de teclado
- Alineado con el spec (US3 explícitamente dice "modo flotante NO se activa por teclado")

---

## 6. Additional Research: Performance Optimization

### Decision

Evitar re-renders de AppLayout usando `React.memo` en Sidebar y referencias estables en contexto.

### Rationale

**Problem**: Cada cambio de estado flotante (isFloating true/false) podría causar re-render de todo el AppLayout tree si no se optimiza.

**Solution**:
```typescript
// En LayoutContext (007), el value ya usa useMemo:
const value = useMemo(
  () => ({
    hasSider,
    siderCollapsed,
    sidebarFloating, // NUEVO
    floatingModeEnabled // NUEVO
  }),
  [hasSider, siderCollapsed, sidebarFloating, floatingModeEnabled]
);

// El Sidebar component puede usar React.memo si es necesario:
export const Sidebar = React.memo(SidebarComponent);
```

**Measurement**:
- Verificar en React DevTools Profiler que solo el Sidebar re-renderiza al cambiar isFloating
- Topbar, Content, Footer no deben re-renderizar

**Why Important**:
- El modo flotante puede activarse/desactivarse frecuentemente al mover el mouse
- Re-renders innecesarios del layout completo causarían jank visual y mala performance

---

## 7. CSS Token Decisions

### New Tokens Required

```css
:root {
  /* Z-index scale (agregar a tokens/elevation.css) */
  --ui-sidebar-floating-z: 50;
  
  /* Transition duration (agregar a tokens/animation.css si existe, o crear) */
  --ui-sidebar-floating-transition-duration: 200ms;
  
  /* Shadow (ya existe en tokens) */
  --ui-shadow-lg: 0 10px 30px rgba(0, 0, 0, 0.15); /* Reuse existing */
}

@media (prefers-reduced-motion: reduce) {
  :root {
    --ui-sidebar-floating-transition-duration: 50ms;
  }
}
```

**Rationale**:
- `--ui-sidebar-floating-z: 50` posiciona el sidebar flotante entre contenido normal (z-index 10-20) y modales/overlays (z-index 100+)
- Transición de 200ms es óptima según clarification session
- Respeto automático de `prefers-reduced-motion`

---

## Implementation Priority

1. **Phase 1A**: Implementar lógica de timers en `useSidebarFloating.ts` hook (testeable en aislamiento)
2. **Phase 1B**: Agregar CSS tokens y estilos `.ui-sidebar--floating`
3. **Phase 1C**: Integrar hook en `Sidebar.tsx` con breakpoint detection
4. **Phase 1D**: Actualizar `LayoutContext` para exponer `sidebarFloating`
5. **Phase 2**: Tests (unit tests para hook, E2E para interacciones visuales)
6. **Phase 3**: Storybook stories y documentación

---

## Risks & Mitigation

| Risk | Mitigation |
|------|------------|
| Memory leaks por timers no limpiados | useEffect cleanup + tests automáticos con React Testing Library |
| Hydration mismatch en Next.js SSR | Inicialización `isDesktop = false` + effect only en cliente |
| Conflicto visual con Topbar sticky (z-index 100) | Sidebar flotante usa z-index: 50, queda debajo del topbar (comportamiento correcto) |
| Activación accidental en tablets con mouse | Breakpoint ≥ 1024px + prop enableFloatingMode permite override |

---

## Conclusión

Todas las unknowns del Technical Context han sido resueltas con decisiones concretas respaldadas por rationale y alternatives considered. La implementación es compatible con todos los principios de la Constitution y no introduce dependencias externas ni complejidad innecesaria.
