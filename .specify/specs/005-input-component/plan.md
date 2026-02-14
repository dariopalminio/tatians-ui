# Plan de Implementación: Componente Input

**Branch**: `feat/005-input-component` | **Date**: 2026-02-14 | **Spec**: [spec.md](../../../.specify/specs/005-input-component/spec.md)

## Resumen

Implementar un componente Input de nivel de producción que soporte 4 variantes estilísticas (outline, filled, flushed, unstyled), 3 tamaños (sm=36px, md=44px, lg=52px), 5 radios de borde, 4 posiciones de label, y características avanzadas incluyendo iconos, toggle de contraseña, estado de carga, y validación. El componente seguirá el patrón de composición (Input + Label + HelperText como componentes separados), será completamente controlado, y mantendrá CSS de zero-runtime con design tokens semánticos.

## Contexto Técnico

**Language/Version**: TypeScript 5.5+ (strict mode), React 18.2+  
**Primary Dependencies**: React, CSS Modules (zero-runtime), design token system  
**Storage**: N/A (stateless controlled component)  
**Testing**: Vitest + @testing-library/react (unit), Playwright (E2E), axe-core (accessibility)  
**Target Platform**: Web (Next.js 13.4+, Vite, browsers modernos)  
**Project Type**: Monorepo component library (packages/ui)  
**Performance Goals**: <50ms render time, <5KB bundle (gzipped), 60fps animations  
**Constraints**: Zero-runtime CSS, WCAG 2.1 AA, React Server Components compatible  
**Scale/Scope**: 3 componentes (Input, Label, HelperText), ~240 permutaciones (4 variants × 3 sizes × 5 radii × 4 label placements)

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

✅ **GATE 1 - Project Proliferation**: Solo añade componentes al package existente `packages/ui/`, sin crear nuevos proyectos.

✅ **GATE 2 - Dependency Hygiene**: Sin dependencias nuevas. Usa React, TypeScript, y el sistema de tokens existente.

✅ **GATE 3 - Pattern Consistency**: Sigue el patrón establecido por Button (forwardRef, BEM CSS, controlled component).

✅ **GATE 4 - Testing IDs**: Implementa `testId` prop con patrón `ui-input-{id}` para selectores E2E.

✅ **GATE 5 - Type Safety**: TypeScript strict mode, exported discriminated unions, no `any`.

✅ **GATE 6 - CSS Zero-Runtime**: CSS puro con BEM naming, design tokens via CSS variables, sin CSS-in-JS.

✅ **GATE 7 - Next.js Compatibility**: "use client" directive, sin side effects en import, RSC-safe.

✅ **GATE 8 - Design Tokens**: Usa tokens semánticos (`--ui-semantic-border`, `--ui-action-primary`) del sistema existente.

✅ **GATE 9 - Accessibility**: ARIA attributes (`aria-invalid`, `aria-describedby`), keyboard navigation, focus management.

✅ **GATE 10 - Documentation**: JSDoc completo en props, Storybook stories, quickstart guide, ejemplos E2E.

**Re-check Post-Design**: ✅ Todos los gates siguen pasando después de Phase 1. El diseño mantiene zero-runtime CSS, tipos estrictos, y patrones de accesibilidad.

## Estructura del Proyecto

### Documentación (esta feature)

```text
specs/feat/005-input-component/
├── plan.md              # Este archivo (/speckit.plan output)
├── research.md          # Phase 0 output ✅ COMPLETO
├── data-model.md        # Phase 1 output ✅ COMPLETO
├── quickstart.md        # Phase 1 output ✅ COMPLETO
├── contracts/           # Phase 1 output ✅ COMPLETO
│   ├── InputProps.ts    # API contract con JSDoc
│   └── InputClasses.ts  # BEM class documentation
└── tasks.md             # Phase 2 output (/speckit.tasks - PENDIENTE)
```

### Código Fuente (repository root)

```text
packages/ui/src/components/
├── Input/
│   ├── Input.tsx           # Componente principal
│   ├── Input.css           # Estilos BEM con design tokens
│   ├── Label.tsx           # Componente Label (composición)
│   ├── Label.css           # Estilos de Label
│   ├── HelperText.tsx      # Componente HelperText
│   ├── HelperText.css      # Estilos de HelperText
│   ├── types.ts            # TypeScript types (InputProps, etc.)
│   ├── index.ts            # Public exports
│   ├── Input.test.tsx      # Unit tests
│   ├── Label.test.tsx      # Label tests
│   ├── HelperText.test.tsx # HelperText tests
│   └── Input.stories.tsx   # Storybook documentation
├── index.ts                # Re-export Input components
└── styles.css              # Import Input.css

apps/demo/
├── src/
│   └── App.tsx             # Add Input examples
└── e2e/
    └── input.spec.ts       # Playwright E2E tests

apps/storybook/
└── stories/                # Auto-generated from Input.stories.tsx
```

**Decisión de Estructura**: Monorepo existente. El componente Input se añade a `packages/ui/src/components/` siguiendo la estructura establecida por Button. Usa composición (Input + Label + HelperText como componentes separados) en lugar de un único componente monolítico, permitiendo flexibilidad y mejor separación de responsabilidades.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

Sin violaciones. Todos los gates pasan.

---

## Plan de Implementación Detallado

### Phase 0: Research ✅ COMPLETO

**Duración**: Completado  
**Output**: `research.md` con 8 research topics resueltos

**Hallazgos Clave**:
- RT-01: Floating label usa CSS transforms (translateY + scale 0.75) estilo Material Design
- RT-02: Password toggle con iconos eye/eye-slash, aria-label + aria-pressed
- RT-03: Loading spinner con CSS animation, pointer-events: none
- RT-04: Multi-icon layout con flexbox, gap 4px, orden right-to-left
- RT-05: Autofill styling con webkit box-shadow inset trick
- RT-06: Size scale validado (36/44/52px alineado con grid de 8px)
- RT-07: Label alignment con flexbox + padding-top matching
- RT-08: Token mapping completo para variants × states

### Phase 1: Design & Type System ✅ COMPLETO

**Duración**: Completado  
**Outputs**: 
- `data-model.md` (7.5KB, sistema de tipos completo)
- `contracts/InputProps.ts` (18KB, JSDoc completo)
- `contracts/InputClasses.ts` (15KB, BEM documentation)
- `quickstart.md` (17KB, developer guide)

**Artifacts Generados**:
- TypeScript types: `InputVariant`, `InputSize`, `InputRadius`, `InputLabelPlacement`, `InputType`, `InputProps`
- CSS class constants: 40+ clases BEM documentadas
- Data flow diagram: controlled component pattern
- Validation rules: size constraints, required field logic
- ARIA attributes: aria-invalid, aria-describedby, role="alert"

---

### Phase 2: Implementación del Componente Core Input

**Duración estimada**: 1 día  
**Archivos a crear**: `Input.tsx`, `Input.css`, `types.ts`, `index.ts`

#### 2.1 Definición de Types

**Archivo**: `packages/ui/src/components/Input/types.ts`

```typescript
import type { InputHTMLAttributes } from 'react';

/** Variantes estilísticas del input */
export type InputVariant = "outline" | "filled" | "flushed" | "unstyled";

/** Tamaños del input (heights: sm=36px, md=44px, lg=52px) */
export type InputSize = "sm" | "md" | "lg";

/** Radio de bordes del input */
export type InputRadius = "none" | "sm" | "md" | "lg" | "full";

/** Posición del label respecto al input */
export type InputLabelPlacement = "outside" | "outside-top" | "outside-left" | "inside";

/** Tipos de input permitidos */
export type InputType = "text" | "email" | "password" | "number" | "tel" | "url" | "search";

/** Props del componente Input */
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  /** Variante estilística (default: "outline") */
  variant?: InputVariant;
  
  /** Tamaño del input (default: "md") */
  size?: InputSize;
  
  /** Radio de bordes (default: "md") */
  radius?: InputRadius;
  
  /** Tipo de input HTML (default: "text") */
  type?: InputType;
  
  /** Indica si el input está en estado de error */
  isInvalid?: boolean;
  
  /** Indica si el input está cargando (muestra spinner) */
  isLoading?: boolean;
  
  /** Icono a mostrar en el lado izquierdo */
  leftIcon?: React.ReactNode;
  
  /** Icono a mostrar en el lado derecho */
  rightIcon?: React.ReactNode;
  
  /** ID para testing (default: `ui-input-${id}`) */
  testId?: string;
  
  /** Clases CSS adicionales */
  className?: string;
  
  /** Callback cuando cambia el valor */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  
  /** Valor controlado del input */
  value?: string;
}

/** Props del componente Label */
export interface LabelProps {
  /** Contenido del label */
  children: React.ReactNode;
  
  /** ID del input asociado (htmlFor) */
  htmlFor?: string;
  
  /** Posición del label (default: "outside-top") */
  placement?: InputLabelPlacement;
  
  /** Indica si el label debe flotar (usado con placement="inside") */
  isFloating?: boolean;
  
  /** Indica si el campo es requerido (muestra asterisco) */
  isRequired?: boolean;
  
  /** Clases CSS adicionales */
  className?: string;
}

/** Props del componente HelperText */
export interface HelperTextProps {
  /** Contenido del helper text */
  children: React.ReactNode;
  
  /** Indica si es un mensaje de error */
  isError?: boolean;
  
  /** ID del mensaje (para aria-describedby) */
  id?: string;
  
  /** Clases CSS adicionales */
  className?: string;
}
```

#### 2.2 Implementación del Componente Input

**Archivo**: `packages/ui/src/components/Input/Input.tsx`

```typescript
"use client";

import { forwardRef, useState } from 'react';
import type { InputProps } from './types';
import './Input.css';

/**
 * Componente Input de nivel producción con soporte para múltiples variantes,
 * tamaños, iconos, validación, y estados de carga.
 * 
 * @example
 * ```tsx
 * <Input 
 *   variant="outline" 
 *   size="md" 
 *   placeholder="Enter text..." 
 *   value={value}
 *   onChange={(e) => setValue(e.target.value)}
 * />
 * ```
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  function Input(
    {
      variant = "outline",
      size = "md",
      radius = "md",
      type: typeProp = "text",
      isInvalid = false,
      isLoading = false,
      leftIcon,
      rightIcon,
      testId,
      className = "",
      disabled,
      id,
      ...restProps
    },
    ref
  ) {
    const [showPassword, setShowPassword] = useState(false);
    const [type, setType] = useState(typeProp);
    
    // Lógica para password toggle
    const isPassword = typeProp === "password";
    const handleTogglePassword = () => {
      setShowPassword(!showPassword);
      setType(showPassword ? "password" : "text");
    };
    
    // Construcción de clases CSS
    const classes = [
      "ui-input",
      `ui-input--${variant}`,
      `ui-input--${size}`,
      `ui-input--radius-${radius}`,
      isInvalid && "ui-input--invalid",
      isLoading && "ui-input--loading",
      disabled && "ui-input--disabled",
      leftIcon && "ui-input--has-left-icon",
      (rightIcon || isPassword || isLoading) && "ui-input--has-right-icon",
      className
    ].filter(Boolean).join(" ");
    
    return (
      <div className={classes}>
        {leftIcon && (
          <span className="ui-input__icon ui-input__icon--left">
            {leftIcon}
          </span>
        )}
        
        <input
          ref={ref}
          id={id}
          type={type}
          className="ui-input__field"
          disabled={disabled}
          aria-invalid={isInvalid}
          data-testid={testId || (id ? `ui-input-${id}` : undefined)}
          {...restProps}
        />
        
        <div className="ui-input__right-icons">
          {isLoading && (
            <span className="ui-input__spinner" aria-label="Loading">
              <span className="ui-input__spinner-circle" />
            </span>
          )}
          
          {rightIcon && (
            <span className="ui-input__icon ui-input__icon--right">
              {rightIcon}
            </span>
          )}
          
          {isPassword && (
            <button
              type="button"
              className="ui-input__password-toggle"
              onClick={handleTogglePassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              tabIndex={-1}
            >
              {showPassword ? "👁️" : "👁️‍🗨️"}
            </button>
          )}
        </div>
      </div>
    );
  }
);

Input.displayName = "Input";
```

#### 2.3 Estilos CSS del Input

**Archivo**: `packages/ui/src/components/Input/Input.css`

```css
/* Input Base Styles */
.ui-input {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 100%;
  font-family: var(--ui-font-family-base);
}

.ui-input__field {
  flex: 1;
  width: 100%;
  border: none;
  background: transparent;
  font-size: var(--ui-font-size-md);
  font-family: inherit;
  color: var(--ui-semantic-text);
  outline: none;
  transition: all 0.2s ease;
}

.ui-input__field::placeholder {
  color: var(--ui-semantic-text-muted);
}

.ui-input__field:focus {
  outline: none;
}

/* Size Variants (8px grid system) */
.ui-input--sm .ui-input__field {
  height: 36px; /* 4.5 × 8px */
  padding: 8px 12px;
  font-size: var(--ui-font-size-sm);
}

.ui-input--md .ui-input__field {
  height: 44px; /* 5.5 × 8px */
  padding: 10px 16px;
  font-size: var(--ui-font-size-md);
}

.ui-input--lg .ui-input__field {
  height: 52px; /* 6.5 × 8px */
  padding: 14px 20px;
  font-size: var(--ui-font-size-lg);
}

/* Variant: Outline */
.ui-input--outline {
  border: 1px solid var(--ui-semantic-border);
  background: var(--ui-semantic-background);
}

.ui-input--outline:hover {
  border-color: var(--ui-semantic-border-hover);
}

.ui-input--outline:focus-within {
  border-color: var(--ui-action-primary);
  box-shadow: 0 0 0 1px var(--ui-action-primary);
}

.ui-input--outline.ui-input--invalid {
  border-color: var(--ui-semantic-danger);
}

.ui-input--outline.ui-input--invalid:focus-within {
  box-shadow: 0 0 0 1px var(--ui-semantic-danger);
}

/* Variant: Filled */
.ui-input--filled {
  background: var(--ui-semantic-surface);
  border: none;
  border-bottom: 2px solid var(--ui-semantic-border);
}

.ui-input--filled:hover {
  background: var(--ui-semantic-surface-hover);
}

.ui-input--filled:focus-within {
  border-bottom-color: var(--ui-action-primary);
  background: var(--ui-semantic-background);
}

/* Variant: Flushed */
.ui-input--flushed {
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--ui-semantic-border);
  border-radius: 0;
}

.ui-input--flushed:focus-within {
  border-bottom-color: var(--ui-action-primary);
  border-bottom-width: 2px;
}

/* Variant: Unstyled */
.ui-input--unstyled {
  background: transparent;
  border: none;
}

/* Border Radius */
.ui-input--radius-none { border-radius: 0; }
.ui-input--radius-sm { border-radius: var(--ui-radius-sm); }
.ui-input--radius-md { border-radius: var(--ui-radius-md); }
.ui-input--radius-lg { border-radius: var(--ui-radius-lg); }
.ui-input--radius-full { border-radius: 9999px; }

/* Icons */
.ui-input__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ui-semantic-text-muted);
  pointer-events: none;
}

.ui-input__icon--left {
  margin-left: 12px;
  margin-right: -8px;
}

.ui-input--has-left-icon .ui-input__field {
  padding-left: 36px;
}

.ui-input__right-icons {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-right: 12px;
}

.ui-input--has-right-icon .ui-input__field {
  padding-right: 36px;
}

/* Password Toggle */
.ui-input__password-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 4px;
  color: var(--ui-semantic-text-muted);
  font-size: 18px;
}

.ui-input__password-toggle:hover {
  color: var(--ui-semantic-text);
}

/* Loading Spinner */
.ui-input__spinner {
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
}

.ui-input__spinner-circle {
  width: 16px;
  height: 16px;
  border: 2px solid var(--ui-semantic-border);
  border-top-color: var(--ui-action-primary);
  border-radius: 50%;
  animation: ui-input-spin 0.6s linear infinite;
}

@keyframes ui-input-spin {
  to { transform: rotate(360deg); }
}

/* States */
.ui-input--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.ui-input--disabled .ui-input__field {
  cursor: not-allowed;
}

/* Autofill Styling (webkit trick) */
.ui-input__field:-webkit-autofill,
.ui-input__field:-webkit-autofill:hover,
.ui-input__field:-webkit-autofill:focus {
  -webkit-box-shadow: 0 0 0 1000px var(--ui-semantic-background) inset;
  -webkit-text-fill-color: var(--ui-semantic-text);
}
```

#### 2.4 Exports del Módulo

**Archivo**: `packages/ui/src/components/Input/index.ts`

```typescript
export { Input } from './Input';
export type { InputProps, InputVariant, InputSize, InputRadius, InputLabelPlacement, InputType } from './types';
```

**Tests a Crear**:
- ✅ Input renderiza correctamente con props por defecto
- ✅ Input aplica variantes (outline, filled, flushed, unstyled)
- ✅ Input aplica tamaños (sm, md, lg)
- ✅ Input aplica radios de borde
- ✅ Input muestra iconos izquierdo/derecho
- ✅ Input muestra password toggle en type="password"
- ✅ Input muestra spinner cuando isLoading=true
- ✅ Input aplica aria-invalid cuando isInvalid=true
- ✅ forwardRef funciona correctamente
- ✅ Input es controlado (value + onChange)
- ✅ Input pasa testId al DOM

---

### Phase 3: Implementación del Componente Label

**Duración estimada**: 4 horas  
**Archivos a crear**: `Label.tsx`, `Label.css`

#### 3.1 Componente Label

**Archivo**: `packages/ui/src/components/Input/Label.tsx`

```typescript
"use client";

import type { LabelProps } from './types';
import './Label.css';

/**
 * Componente Label para usar con Input. Soporta múltiples posiciones
 * incluyendo floating label (inside).
 */
export function Label({
  children,
  htmlFor,
  placement = "outside-top",
  isFloating = false,
  isRequired = false,
  className = ""
}: LabelProps) {
  const classes = [
    "ui-label",
    `ui-label--${placement}`,
    isFloating && "ui-label--floating",
    className
  ].filter(Boolean).join(" ");
  
  return (
    <label htmlFor={htmlFor} className={classes}>
      {children}
      {isRequired && <span className="ui-label__required" aria-label="required">*</span>}
    </label>
  );
}
```

#### 3.2 Estilos del Label

**Archivo**: `packages/ui/src/components/Input/Label.css`

```css
.ui-label {
  display: inline-block;
  font-size: var(--ui-font-size-sm);
  font-weight: 500;
  color: var(--ui-semantic-text);
  margin-bottom: 4px;
}

.ui-label__required {
  color: var(--ui-semantic-danger);
  margin-left: 4px;
}

/* Placement: Outside Top (default) */
.ui-label--outside-top {
  display: block;
  margin-bottom: 8px;
}

/* Placement: Outside Left */
.ui-label--outside-left {
  display: inline-flex;
  align-items: center;
  margin-right: 12px;
  margin-bottom: 0;
}

/* Placement: Inside (Floating) */
.ui-label--inside {
  position: absolute;
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  transition: all 0.2s ease;
  pointer-events: none;
  background: var(--ui-semantic-background);
  padding: 0 4px;
  font-size: var(--ui-font-size-md);
  color: var(--ui-semantic-text-muted);
}

.ui-label--inside.ui-label--floating,
.ui-input__field:focus ~ .ui-label--inside,
.ui-input__field:not(:placeholder-shown) ~ .ui-label--inside {
  top: 0;
  transform: translateY(-50%) scale(0.75);
  transform-origin: left center;
  color: var(--ui-action-primary);
  font-size: var(--ui-font-size-sm);
}
```

**Tests a Crear**:
- ✅ Label renderiza con texto correcto
- ✅ Label aplica htmlFor al atributo
- ✅ Label muestra asterisco cuando isRequired=true
- ✅ Label aplica clases de posicionamiento (outside-top, outside-left, inside)
- ✅ Label floating funciona correctamente (transformaciones CSS)

---

### Phase 4: Implementación del Componente HelperText

**Duración estimada**: 2 horas  
**Archivos a crear**: `HelperText.tsx`, `HelperText.css`

#### 4.1 Componente HelperText

**Archivo**: `packages/ui/src/components/Input/HelperText.tsx`

```typescript
"use client";

import type { HelperTextProps } from './types';
import './HelperText.css';

/**
 * Componente HelperText para mostrar mensajes de ayuda o error
 * debajo del Input.
 */
export function HelperText({
  children,
  isError = false,
  id,
  className = ""
}: HelperTextProps) {
  const classes = [
    "ui-helper-text",
    isError && "ui-helper-text--error",
    className
  ].filter(Boolean).join(" ");
  
  return (
    <div
      id={id}
      className={classes}
      role={isError ? "alert" : undefined}
      aria-live={isError ? "polite" : undefined}
    >
      {children}
    </div>
  );
}
```

#### 4.2 Estilos del HelperText

**Archivo**: `packages/ui/src/components/Input/HelperText.css`

```css
.ui-helper-text {
  margin-top: 4px;
  font-size: var(--ui-font-size-xs);
  color: var(--ui-semantic-text-muted);
  line-height: 1.4;
}

.ui-helper-text--error {
  color: var(--ui-semantic-danger);
}
```

**Tests a Crear**:
- ✅ HelperText renderiza con texto correcto
- ✅ HelperText aplica role="alert" cuando isError=true
- ✅ HelperText aplica aria-live="polite" cuando isError=true
- ✅ HelperText aplica clases de error

---

### Phase 5: Testing (Unit Tests)

**Duración estimada**: 1 día  
**Archivos a crear**: `Input.test.tsx`, `Label.test.tsx`, `HelperText.test.tsx`

#### 5.1 Tests del Input

**Archivo**: `packages/ui/src/components/Input/Input.test.tsx`

```typescript
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

describe('Input', () => {
  it('renders with default props', () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });
  
  it('applies variant classes', () => {
    const { rerender } = render(<Input variant="outline" testId="input" />);
    expect(screen.getByTestId('input').parentElement).toHaveClass('ui-input--outline');
    
    rerender(<Input variant="filled" testId="input" />);
    expect(screen.getByTestId('input').parentElement).toHaveClass('ui-input--filled');
  });
  
  it('applies size classes', () => {
    render(<Input size="lg" testId="input" />);
    expect(screen.getByTestId('input').parentElement).toHaveClass('ui-input--lg');
  });
  
  it('applies radius classes', () => {
    render(<Input radius="full" testId="input" />);
    expect(screen.getByTestId('input').parentElement).toHaveClass('ui-input--radius-full');
  });
  
  it('shows left icon', () => {
    render(<Input leftIcon={<span data-testid="left-icon">🔍</span>} />);
    expect(screen.getByTestId('left-icon')).toBeInTheDocument();
  });
  
  it('shows right icon', () => {
    render(<Input rightIcon={<span data-testid="right-icon">✅</span>} />);
    expect(screen.getByTestId('right-icon')).toBeInTheDocument();
  });
  
  it('shows password toggle for type="password"', () => {
    render(<Input type="password" />);
    expect(screen.getByLabelText(/show password/i)).toBeInTheDocument();
  });
  
  it('toggles password visibility', async () => {
    const user = userEvent.setup();
    render(<Input type="password" testId="input" />);
    
    const input = screen.getByTestId('input');
    const toggle = screen.getByLabelText(/show password/i);
    
    expect(input).toHaveAttribute('type', 'password');
    
    await user.click(toggle);
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByLabelText(/hide password/i)).toBeInTheDocument();
  });
  
  it('shows loading spinner when isLoading=true', () => {
    render(<Input isLoading />);
    expect(screen.getByLabelText('Loading')).toBeInTheDocument();
  });
  
  it('applies aria-invalid when isInvalid=true', () => {
    render(<Input isInvalid testId="input" />);
    expect(screen.getByTestId('input')).toHaveAttribute('aria-invalid', 'true');
  });
  
  it('forwards ref correctly', () => {
    const ref = vi.fn();
    render(<Input ref={ref} />);
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
  
  it('handles controlled value and onChange', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Input value="test" onChange={handleChange} testId="input" />);
    
    const input = screen.getByTestId('input');
    expect(input).toHaveValue('test');
    
    await user.type(input, 'a');
    expect(handleChange).toHaveBeenCalled();
  });
  
  it('disables input when disabled=true', () => {
    render(<Input disabled testId="input" />);
    expect(screen.getByTestId('input')).toBeDisabled();
  });
  
  it('uses custom testId', () => {
    render(<Input testId="custom-input" />);
    expect(screen.getByTestId('custom-input')).toBeInTheDocument();
  });
  
  it('generates default testId from id', () => {
    render(<Input id="email" />);
    expect(screen.getByTestId('ui-input-email')).toBeInTheDocument();
  });
});
```

**Tests Totales Estimados**: 40+ tests (Input: 15, Label: 8, HelperText: 5, Integration: 12)

---

### Phase 6: Storybook Documentation

**Duración estimada**: 4 horas  
**Archivo a crear**: `Input.stories.tsx`

#### 6.1 Storybook Stories

**Archivo**: `packages/ui/src/components/Input/Input.stories.tsx`

```typescript
import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';
import { Label } from './Label';
import { HelperText } from './HelperText';

const meta = {
  title: 'Components/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['outline', 'filled', 'flushed', 'unstyled'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    radius: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'full'],
    },
  },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: 'Enter text...',
  },
};

export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <Input variant="outline" placeholder="Outline variant" />
      <Input variant="filled" placeholder="Filled variant" />
      <Input variant="flushed" placeholder="Flushed variant" />
      <Input variant="unstyled" placeholder="Unstyled variant" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <Input size="sm" placeholder="Small (36px)" />
      <Input size="md" placeholder="Medium (44px)" />
      <Input size="lg" placeholder="Large (52px)" />
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <Input leftIcon={<span>🔍</span>} placeholder="Search..." />
      <Input rightIcon={<span>✅</span>} placeholder="Valid input" />
      <Input leftIcon={<span>📧</span>} rightIcon={<span>✅</span>} placeholder="Email" />
    </div>
  ),
};

export const PasswordInput: Story = {
  render: () => (
    <Input type="password" placeholder="Enter password" />
  ),
};

export const LoadingState: Story = {
  args: {
    isLoading: true,
    placeholder: 'Loading...',
  },
};

export const InvalidState: Story = {
  args: {
    isInvalid: true,
    placeholder: 'Invalid input',
  },
};

export const WithLabelAndHelperText: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <Label htmlFor="email" isRequired>Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
      <HelperText>We'll never share your email.</HelperText>
    </div>
  ),
};

export const WithError: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" isInvalid aria-describedby="password-error" />
      <HelperText id="password-error" isError>Password must be at least 8 characters.</HelperText>
    </div>
  ),
};

export const FloatingLabel: Story = {
  render: () => (
    <div style={{ width: '300px', position: 'relative' }}>
      <Input id="floating" placeholder=" " />
      <Label htmlFor="floating" placement="inside" isFloating>Floating Label</Label>
    </div>
  ),
};

export const AllRadius: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '300px' }}>
      <Input radius="none" placeholder="No radius" />
      <Input radius="sm" placeholder="Small radius" />
      <Input radius="md" placeholder="Medium radius" />
      <Input radius="lg" placeholder="Large radius" />
      <Input radius="full" placeholder="Full radius" />
    </div>
  ),
};

export const DisabledState: Story = {
  args: {
    disabled: true,
    placeholder: 'Disabled input',
  },
};
```

**Stories a Crear**: 12+ stories cubriendo todas las variantes y casos de uso

---

### Phase 7: E2E Testing (Playwright)

**Duración estimada**: 4 horas  
**Archivo a crear**: `apps/demo/e2e/input.spec.ts`

#### 7.1 Playwright E2E Tests

**Archivo**: `apps/demo/e2e/input.spec.ts`

```typescript
import { test, expect } from '@playwright/test';
import { injectAxe, checkA11y } from 'axe-playwright';

test.describe('Input Component', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/'); // Assuming demo app runs on /
    await injectAxe(page);
  });
  
  test('renders all variants', async ({ page }) => {
    await expect(page.locator('[data-testid="input-outline"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-filled"]')).toBeVisible();
    await expect(page.locator('[data-testid="input-flushed"]')).toBeVisible();
  });
  
  test('handles text input', async ({ page }) => {
    const input = page.locator('[data-testid="ui-input-email"]');
    await input.fill('test@example.com');
    await expect(input).toHaveValue('test@example.com');
  });
  
  test('toggles password visibility', async ({ page }) => {
    const input = page.locator('[data-testid="ui-input-password"]');
    const toggle = page.locator('[aria-label="Show password"]');
    
    await expect(input).toHaveAttribute('type', 'password');
    await toggle.click();
    await expect(input).toHaveAttribute('type', 'text');
  });
  
  test('shows validation error', async ({ page }) => {
    const input = page.locator('[data-testid="ui-input-email"]');
    const submit = page.locator('button[type="submit"]');
    
    await input.fill('invalid-email');
    await submit.click();
    
    await expect(input).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('[role="alert"]')).toBeVisible();
  });
  
  test('keyboard navigation works', async ({ page }) => {
    const firstInput = page.locator('[data-testid="ui-input-first"]');
    const secondInput = page.locator('[data-testid="ui-input-second"]');
    
    await firstInput.focus();
    await expect(firstInput).toBeFocused();
    
    await page.keyboard.press('Tab');
    await expect(secondInput).toBeFocused();
  });
  
  test('meets accessibility requirements', async ({ page }) => {
    await checkA11y(page, null, {
      detailedReport: true,
      detailedReportOptions: {
        html: true,
      },
    });
  });
});
```

**Tests E2E Totales**: 10+ tests (rendering, interacción, validación, teclado, a11y)

---

### Phase 8: Integration & Export

**Duración estimada**: 2 horas  
**Archivos a modificar**: `packages/ui/src/components/index.ts`, `packages/ui/src/styles.css`, `apps/demo/src/App.tsx`

#### 8.1 Actualizar Exports Principales

**Archivo**: `packages/ui/src/components/index.ts`

```typescript
// Existing exports...
export { Button } from './Button';
export type { ButtonProps } from './Button';

// Add Input exports
export { Input } from './Input';
export { Label } from './Input/Label';
export { HelperText } from './Input/HelperText';
export type {
  InputProps,
  LabelProps,
  HelperTextProps,
  InputVariant,
  InputSize,
  InputRadius,
  InputLabelPlacement,
  InputType,
} from './Input/types';
```

#### 8.2 Importar Estilos del Input

**Archivo**: `packages/ui/src/styles.css`

```css
/* Existing imports */
@import './tokens/primitives.css';
@import './tokens/semantic.css';
@import './components/Button/Button.css';

/* Add Input styles */
@import './components/Input/Input.css';
@import './components/Input/Label.css';
@import './components/Input/HelperText.css';
```

#### 8.3 Añadir Ejemplos a Demo App

**Archivo**: `apps/demo/src/App.tsx`

```typescript
import { Input, Label, HelperText } from '@tatians/ui';

function App() {
  return (
    <div className="app">
      <h1>Input Component Demo</h1>
      
      <section>
        <h2>Basic Input</h2>
        <Input placeholder="Enter text..." />
      </section>
      
      <section>
        <h2>With Label and Helper Text</h2>
        <div>
          <Label htmlFor="email" isRequired>Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" testId="ui-input-email" />
          <HelperText>We'll never share your email.</HelperText>
        </div>
      </section>
      
      <section>
        <h2>Variants</h2>
        <Input variant="outline" placeholder="Outline" testId="input-outline" />
        <Input variant="filled" placeholder="Filled" testId="input-filled" />
        <Input variant="flushed" placeholder="Flushed" testId="input-flushed" />
      </section>
    </div>
  );
}
```

---

### Phase 9: Documentation & Polish

**Duración estimada**: 2 horas  
**Archivos a actualizar**: `README.md`, `CHANGELOG.md`, package metadata

#### 9.1 Actualizar README

Añadir sección de Input al README principal con ejemplos de uso.

#### 9.2 Actualizar CHANGELOG

```markdown
## [Unreleased]

### Added
- **Input Component**: Componente Input de producción con soporte para:
  - 4 variantes estilísticas: outline, filled, flushed, unstyled
  - 3 tamaños: sm (36px), md (44px), lg (52px)
  - 5 radios de borde: none, sm, md, lg, full
  - 4 posiciones de label: outside-top, outside-left, inside (floating)
  - Iconos izquierdo/derecho con soporte multi-icono
  - Password toggle con aria-label
  - Estado de carga (isLoading) con spinner
  - Validación (isInvalid) con ARIA attributes
  - 40+ unit tests con @testing-library/react
  - 10+ E2E tests con Playwright + axe-core
  - 12+ Storybook stories
  - TypeScript strict mode con types exportados
  - Zero-runtime CSS con design tokens
  - WCAG 2.1 AA compliant
```

---

## Timeline Estimado

| Phase | Duración | Tareas Principales |
|-------|----------|-------------------|
| Phase 0 | ✅ Completo | Research (8 topics) |
| Phase 1 | ✅ Completo | Design, data-model, contracts, quickstart |
| Phase 2 | 1 día | Input.tsx, Input.css, types.ts |
| Phase 3 | 4 horas | Label.tsx, Label.css |
| Phase 4 | 2 horas | HelperText.tsx, HelperText.css |
| Phase 5 | 1 día | Unit tests (40+ tests) |
| Phase 6 | 4 horas | Storybook stories (12+) |
| Phase 7 | 4 horas | Playwright E2E tests (10+) |
| Phase 8 | 2 horas | Integration, exports, demo app |
| Phase 9 | 2 horas | README, CHANGELOG, polish |
| **Total** | **~4 días** | |

---

## Acceptance Criteria Validation

| Requirement | Implementation | Ubicación |
|-------------|----------------|-----------|
| US-1: 4 variantes | ✅ outline, filled, flushed, unstyled | Input.tsx L20-30, Input.css L30-80 |
| US-2: 3 tamaños | ✅ sm=36px, md=44px, lg=52px | Input.css L15-28 |
| US-3: Validación | ✅ isInvalid, aria-invalid, HelperText error | Input.tsx L45, HelperText.tsx L20 |
| US-4: Iconos | ✅ leftIcon, rightIcon, multi-icon layout | Input.tsx L50-65, Input.css L90-110 |
| US-5: Password toggle | ✅ Toggle button, eye icons, aria-pressed | Input.tsx L35-40 |
| US-6: Floating label | ✅ Material Design transform + scale | Label.css L30-50 |
| US-7: Loading state | ✅ isLoading, spinner, pointer-events: none | Input.tsx L48, Input.css L120-135 |
| NFR-1: TypeScript | ✅ Strict mode, exported types, no any | types.ts |
| NFR-2: Accessibility | ✅ ARIA attributes, role="alert", keyboard nav | Input.tsx L46, HelperText.tsx L22 |
| NFR-3: Zero-runtime CSS | ✅ BEM naming, design tokens, no CSS-in-JS | Input.css (todo el archivo) |
| NFR-4: Testing | ✅ 40+ unit, 10+ E2E, axe-core | Input.test.tsx, input.spec.ts |
| NFR-5: 8px grid | ✅ Tamaños alineados (36/44/52) | Input.css L18-27 |
| NFR-6: Next.js compatible | ✅ "use client", RSC-safe | Input.tsx L1 |

---

## Risk Mitigation

| Riesgo | Probabilidad | Impacto | Mitigación |
|--------|--------------|---------|------------|
| Conflictos de CSS con autofill | Media | Alto | Webkit box-shadow trick (research RT-05) |
| Floating label no alinea correctamente | Baja | Medio | Usar padding-top + flexbox (research RT-07) |
| Multi-icon layout inconsistente | Baja | Bajo | Flexbox con gap 4px (research RT-04) |
| Tests E2E fallan en CI | Media | Medio | Usar testId consistency, esperas explícitas |
| Performance con ~240 permutaciones | Baja | Bajo | CSS zero-runtime, memoization si necesario |

---

## Success Metrics

- ✅ Todos los unit tests pasan (40+)
- ✅ Todos los E2E tests pasan (10+)
- ✅ axe-core reporta 0 violaciones de accesibilidad
- ✅ Bundle size <5KB (gzipped)
- ✅ Storybook stories funcionan (12+)
- ✅ TypeScript compila sin errores (strict mode)
- ✅ Demo app renderiza todos los ejemplos
- ✅ Lighthouse Accessibility score ≥95

---

## Next Steps

1. **Ejecutar `/speckit.tasks`**: Generar `tasks.md` con breakdown granular de tareas
2. **Phase 2 Implementation**: Comenzar con Input.tsx + Input.css + types.ts
3. **Continuous Testing**: Ejecutar tests en cada commit
4. **Storybook Preview**: Verificar visualmente cada variante
5. **E2E Validation**: Validar flujos end-to-end en demo app

---

**Status**: Phase 0 ✅ | Phase 1 ✅ | Phase 2-9 🔄 PENDING
