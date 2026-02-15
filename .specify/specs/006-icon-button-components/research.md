# Research: Componentes de Botones con Iconos

**Feature**: feat/006-icon-button-components  
**Date**: 2026-02-14  
**Purpose**: Resolver decisiones técnicas para extender Button y crear ButtonGroup/MenuBarIcon

## Research Questions

### Q1: ¿Cómo extender Button con isIconOnly sin romper API existente?

**Decision**: Agregar prop opcional `isIconOnly?: boolean` a `ButtonProps` interface.

**Rationale**:
- Backward compatible: prop opcional no afecta uso actual del Button
- Clear intent: nombre descriptivo `isIconOnly` (vs alternativas como `iconButton`, `compact`)
- Composable: permite combinación con otras props (variant, size, isDisabled)

**Implementation pattern**:
```typescript
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  // ... existing props
  isIconOnly?: boolean;
  // ... rest
}

export function Button({ isIconOnly = false, children, className, ...props }: ButtonProps) {
  const classes = cn(
    'ui-button',
    variant && `ui-button--${variant}`,
    isIconOnly && 'ui-button--icon-only',
    className
  );
  return <button className={classes} {...props}>{children}</button>;
}
```

**Alternatives considered**:
- Crear componente separado `IconButton`: Rechazado porque duplica lógica y aumenta API surface
- Usar tamaño como discriminante (`size="icon"`): Rechazado porque confunde sizing con content type

---

### Q2: ¿Cómo usar React.cloneElement para propagar isDisabled en ButtonGroup?

**Decision**: Usar `React.Children.map` + `React.cloneElement` para inyectar `isDisabled` solo en children de tipo Button.

**Rationale**:
- Type-safe: verificar `child.type === Button` antes de clonar evita errores
- Respeta individual state: `isDisabled={child.props.isDisabled || groupDisabled}` (OR logic)
- No requiere Context: más simple que Context API para caso de un solo nivel de nesting

**Implementation pattern**:
```typescript
export function ButtonGroup({ isDisabled = false, children }: ButtonGroupProps) {
  if (!children) return null; // Edge case: empty group
  
  const enhancedChildren = React.Children.map(children, (child) => {
    if (!React.isValidElement(child)) return child;
    
    // Inject isDisabled into Button children
    if (child.type === Button) {
      return React.cloneElement(child, {
        isDisabled: child.props.isDisabled || isDisabled,
      });
    }
    return child;
  });
  
  return <div className="ui-button-group">{enhancedChildren}</div>;
}
```

**Alternatives considered**:
- Context API: Rechazado porque over-engineering para un solo prop en un nivel
- Manual props: Rechazado porque pobre DX (desarrollador debe repetir prop en cada botón)

**References**:
- React docs: https://react.dev/reference/react/cloneElement
- Pattern usado por: Material UI ButtonGroup, Chakra UI ButtonGroup

---

### Q3: ¿Qué convención BEM usar para las clases CSS?

**Decision**: BEM simplificado con prefijo `ui-`: `.ui-{component}--{modifier}`.

**Rationale**:
- Ya establecido en constitution: "convención de clases tipo BEM simplificado"
- Clear namespacing: prefijo `ui-` evita conflictos con CSS del consumidor
- Scalable: modifiers con `--` (double hyphen) son fáciles de detectar

**Naming patterns**:
```css
/* Button base + modifiers */
.ui-button { }
.ui-button--primary { }
.ui-button--icon-only { }
.ui-button--disabled { }

/* ButtonGroup */
.ui-button-group { }
.ui-button-group--disabled { }  /* Si se necesita estilo visual al grupo mismo */

/* MenuBarIcon */
.ui-menu-bar-icon { }
.ui-menu-bar-icon--filled { }
.ui-menu-bar-icon--outline { }
```

**No states as classes**: Estados como `:hover`, `:focus`, `:active`, `:disabled` se manejan con pseudo-classes CSS, NO con clases JavaScript (`.ui-button--hovered` ❌).

**Alternatives considered**:
- SMACSS: Rechazado porque menos adoption en ecosystem React
- Atomic CSS (Tailwind-like): Prohibido por constitution (se usa CSS con clases semánticas)

---

### Q4: ¿Cómo implementar SVG paths para MenuBarIcon (filled vs outline)?

**Decision**: Dos SVG `<path>` elements alternados por `{filled}` prop. Paths basados en estándar Material Design Icons.

**Rationale**:
- Simple conditional: `{filled ? <path d="..."/> : <path d="..."/>}`
- Standards-based: Material Design Icons son referencia de industria
- Scalable: viewBox="0 0 24 24" permite scaling uniforme

**SVG Implementation**:
```typescript
export function MenuBarIcon({ filled = false, size = 24, className, ...props }: MenuBarIconProps) {
  return (
    <svg
      className={cn('ui-menu-bar-icon', filled && 'ui-menu-bar-icon--filled', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      {...props}
    >
      {filled ? (
        // Filled variant: thicker strokes (stroke-width: 2)
        <>
          <path d="M3 6h18" strokeWidth="2" strokeLinecap="round" />
          <path d="M3 12h18" strokeWidth="2" strokeLinecap="round" />
          <path d="M3 18h18" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        // Outline variant: thinner strokes (stroke-width: 1.5)
        <>
          <path d="M3 6h18" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 12h18" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3 18h18" strokeWidth="1.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
```

**Color inheritance**: `stroke="currentColor"` hace que el icono herede color del contexto (via CSS `color` property), compatible con theming.

**Alternatives considered**:
- Dos componentes separados (MenuBarIconFilled, MenuBarIconOutline): Rechazado porque duplica código
- Use CSS para cambiar stroke-width: Rechazado porque menos flexible que paths separados
- Import from external library (@heroicons, lucide): Prohibido por Zero External Dependencies principle

---

### Q5: ¿Qué tokens semánticos usar para colores y spacing?

**Decision**: Usar tokens existentes del design system según categoría.

**Rationale**:
- Constitution mandates: "Solo tokens semánticos en componentes" (nunca primitivos ni hardcoded)
- Consistency: Los tokens ya definen convenciones visuales del sistema

**Token mapping**:

| Visual Property | Token(s) | Example Value |
|----------------|----------|---------------|
| Button background | `--ui-action-primary`, `--ui-action-secondary` | Depends on variant |
| Button text color | `--ui-fg-on-action` | High contrast over action colors |
| Button border | `--ui-border-action` | For outlined variants |
| Icon color | `currentColor` (inherits from button text) | Automatic theming |
| Button padding (icon-only) | `--ui-space-sm` | 8px (para mantener 44x44px con icono 24px) |
| Button min size | Custom calc: `max(44px, ...)` | WCAG requirement |
| ButtonGroup gap | `0px` | Spec requirement "sin espacios entre ellos" |
| Icon default size | `24px` (hardcoded default, overridable) | Industry standard |

**Button icon-only sizing calculation**:
```css
.ui-button--icon-only {
  min-width: 44px;  /* WCAG minimum */
  min-height: 44px;
  padding: var(--ui-space-sm); /* 8px */
  /* Icon 24px + padding 8px*2 = 40px, pero min-width 44px garantiza accesibilidad */
}
```

**Alternatives considered**:
- Hardcode valores: Prohibido por constitution
- Usar tokens primitivos (`--ui-palette-brand-500`): Prohibido por constitution (solo semánticos)

**Missing tokens to verify**:
- Verificar que existen tokens para disabled state: `--ui-action-disabled`, `--ui-fg-disabled`
- Si no existen, agregar a tokens antes de implementar componentes

---

## Technology Best Practices

### React.cloneElement Best Practices

**DO**:
- ✅ Verificar `React.isValidElement(child)` antes de clonar
- ✅ Usar type checking (`child.type === Button`) para seguridad
- ✅ Merge props con spread: `{ ...child.props, newProp }`
- ✅ Preservar `key` prop automáticamente (React.cloneElement lo hace)

**DON'T**:
- ❌ Clonar children recursivamente sin límite (riesgo de performance)
- ❌ Mutar child.props directamente
- ❌ Usar cloneElement para deep trees (preferir Context en esos casos)

### SVG Accessibility Best Practices

**DO**:
- ✅ Incluir `role="img"` si el SVG es decorativo standalone
- ✅ Usar `aria-label` o `<title>` para iconos con significado semántico
- ✅ Usar `aria-hidden="true"` si el icono está dentro de Button con aria-label
- ✅ `currentColor` para herencia de color (theming automático)

**DON'T**:
- ❌ Hardcodear colores en SVG paths
- ❌ Olvidar `viewBox` (rompe scaling)
- ❌ Usar `<img src="icon.svg">` en componentes (preferir inline SVG para control)

### TypeScript Props Best Practices

**DO**:
- ✅ Extender interfaces HTML nativas: `React.ButtonHTMLAttributes<HTMLButtonElement>`
- ✅ Exportar interfaces para consumidores: `export interface ButtonProps { }`
- ✅ Usar optional props con defaults: `isIconOnly = false`
- ✅ JSDoc para props públicas

**DON'T**:
- ❌ Re-declarar props HTML nativas (onClick, className, etc.)
- ❌ Usar `any` o `unknown` sin type guards
- ❌ Omitir tipos de retorno en componentes (debe ser inferible pero explícito en JSDoc)

---

## Integration Patterns

### Button Extension Pattern

**Pattern**: Extend existing component without breaking changes by adding optional prop + CSS modifier class.

**Steps**:
1. Add prop to interface: `isIconOnly?: boolean`
2. Add CSS class conditionally: `isIconOnly && 'ui-button--icon-only'`
3. Update tests to cover new behavior
4. Update Storybook stories to show new variant
5. Update exports (no change needed, Button already exported)

**Testing strategy**: Test matrix para isIconOnly × variant × isDisabled.

---

### Component Registration Pattern

**Pattern**: New components must be registered in three places for full integration.

**Checklist**:
1. ✅ Crear componente en `packages/ui/src/components/{Name}/`
2. ✅ Exportar en `packages/ui/src/index.ts`
3. ✅ CSS auto-imported via `@import` en `styles.css` (verificar build)
4. ✅ Crear stories en `.stories.tsx`
5. ✅ Agregar demo en `apps/demo/src/App.tsx`
6. ✅ Tests en `.test.tsx`

---

## Summary of Decisions

| Decision Area | Choice | Rationale |
|--------------|--------|-----------|
| Button API extension | Optional `isIconOnly` prop | Backward compatible, clear intent |
| ButtonGroup prop injection | React.cloneElement with type check | Simple, type-safe, one-level nesting |
| CSS naming | BEM simplificado con prefijo `ui-` | Constitution standard, clear namespacing |
| MenuBarIcon SVG | Conditional paths, currentColor | Simple, themeable, standards-based |
| Styling tokens | Semantic tokens only (`--ui-*`) | Constitution mandate, consistency |
| Accessibility | 44x44px min, keyboard nav, aria-labels | WCAG 2.1 AA compliance |

All decisions align with project constitution. No violations or tradeoffs required.
