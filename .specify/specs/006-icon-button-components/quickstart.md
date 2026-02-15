# Quickstart: Componentes de Botones con Iconos

**Feature**: feat/006-icon-button-components  
**Date**: 2026-02-14  
**Audience**: Desarrolladores que consumen la librería

## Installation

Esta feature está incluida en `@tatians/ui` versión 1.x.x+. No requiere instalación separada.

```bash
npm install @tatians/ui
# or
pnpm add @tatians/ui
```

## Basic Usage

### Import Components

```typescript
import { Button, ButtonGroup, MenuBarIcon } from '@tatians/ui';
import '@tatians/ui/styles.css';
```

---

### Button con isIconOnly

Crea botones compactos que solo muestran un icono sin texto.

```tsx
import { Button } from '@tatians/ui';
import { MenuBarIcon } from '@tatians/ui';

export function Toolbar() {
  return (
    <div>
      {/* Icon-only button with accessible label */}
      <Button 
        isIconOnly 
        aria-label="Open menu"
        onClick={() => console.log('Menu opened')}
      >
        <MenuBarIcon />
      </Button>
      
      {/* Regular button for comparison */}
      <Button onClick={() => console.log('Submit')}>
        Submit
      </Button>
    </div>
  );
}
```

**Key Props**:
- `isIconOnly`: Activa modo icon-only (oculta texto, solo muestra children)
- `aria-label`: **Requerido** para accesibilidad cuando no hay texto visible
- Todos los props de Button funcionan normalmente (variant, isDisabled, onClick, etc.)

---

### ButtonGroup

Agrupa múltiples botones en una unidad visual cohesiva.

```tsx
import { Button, ButtonGroup, MenuBarIcon } from '@tatians/ui';
import { SaveIcon, EditIcon, DeleteIcon } from './icons'; // Your custom icons

export function EditorToolbar() {
  return (
    <ButtonGroup>
      <Button isIconOnly aria-label="Save">
        <SaveIcon />
      </Button>
      <Button isIconOnly aria-label="Edit">
        <EditIcon />
      </Button>
      <Button isIconOnly aria-label="Delete">
        <DeleteIcon />
      </Button>
    </ButtonGroup>
  );
}
```

**Features**:
- Alineación horizontal automática sin espacios (gap: 0)
- Los botones de diferentes tamaños se alinean verticalmente al centro
- Soporta mezcla de botones icon-only y regulares

---

### ButtonGroup con Control de Estado

Deshabilita todos los botones de un grupo con una sola prop.

```tsx
import { Button, ButtonGroup } from '@tatians/ui';

export function ConditionalToolbar({ isEditing }: { isEditing: boolean }) {
  return (
    <ButtonGroup isDisabled={!isEditing}>
      <Button isIconOnly aria-label="Copy">
        <CopyIcon />
      </Button>
      <Button isIconOnly aria-label="Paste">
        <PasteIcon />
      </Button>
      <Button isIconOnly aria-label="Format">
        <FormatIcon />
      </Button>
    </ButtonGroup>
  );
}
```

**Behavior**:
- `isDisabled` se propaga automáticamente a todos los Button children
- Botones individuales con `isDisabled={true}` permanecen deshabilitados
- Usa lógica OR: `buttonDisabled = buttonProp || groupProp`

---

### MenuBarIcon Standalone

Usa el icono de menú hamburguesa con diferentes estilos.

```tsx
import { MenuBarIcon } from '@tatians/ui';

export function IconExamples() {
  return (
    <div>
      {/* Default: outline variant, 24px */}
      <MenuBarIcon />
      
      {/* Filled variant (thicker strokes) */}
      <MenuBarIcon filled />
      
      {/* Custom size */}
      <MenuBarIcon size={32} />
      <MenuBarIcon size="2rem" />
      
      {/* Custom color (overrides currentColor) */}
      <MenuBarIcon color="red" />
      <MenuBarIcon color="var(--ui-fg-primary)" />
      
      {/* With accessibility label */}
      <MenuBarIcon aria-label="Main menu" />
    </div>
  );
}
```

**Props**:
- `filled`: `boolean` - Alterna entre filled (true) y outline (false) variants
- `size`: `number | string` - Tamaño en px (number) o con unidades (string)
- `color`: `string` - Color del icono (default: inherits from `currentColor`)
- `aria-label`: `string` - Label accesible para screen readers

---

## Common Patterns

### Pattern 1: Mobile Header with Menu Button

```tsx
import { Button, MenuBarIcon } from '@tatians/ui';

export function MobileHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  return (
    <header className="mobile-header">
      <h1>My App</h1>
      
      <Button 
        isIconOnly 
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={isMenuOpen}
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        <MenuBarIcon filled={isMenuOpen} />
      </Button>
    </header>
  );
}
```

**Accessibility notes**:
- `aria-label` describe la acción actual
- `aria-expanded` indica estado del menú
- `filled` variant proporciona affordance visual del estado activo

---

### Pattern 2: Toolbar con Actions Contextuales

```tsx
import { Button, ButtonGroup } from '@tatians/ui';

export function FileToolbar({ selectedFiles }: { selectedFiles: File[] }) {
  const hasSelection = selectedFiles.length > 0;
  
  return (
    <div className="toolbar">
      {/* Always available actions */}
      <ButtonGroup>
        <Button isIconOnly aria-label="Upload">
          <UploadIcon />
        </Button>
        <Button isIconOnly aria-label="Refresh">
          <RefreshIcon />
        </Button>
      </ButtonGroup>
      
      {/* Contextual actions (disabled when no selection) */}
      <ButtonGroup isDisabled={!hasSelection}>
        <Button isIconOnly aria-label="Download selected">
          <DownloadIcon />
        </Button>
        <Button isIconOnly aria-label="Delete selected">
          <DeleteIcon />
        </Button>
        <Button isIconOnly aria-label="Share selected">
          <ShareIcon />
        </Button>
      </ButtonGroup>
    </div>
  );
}
```

---

### Pattern 3: Responsive Button (Icon on Mobile, Text on Desktop)

```tsx
import { Button, MenuBarIcon } from '@tatians/ui';
import { useMediaQuery } from './hooks';

export function ResponsiveMenuButton() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  return (
    <Button 
      isIconOnly={isMobile}
      aria-label={isMobile ? "Menu" : undefined}
    >
      <MenuBarIcon />
      {!isMobile && " Menu"}
    </Button>
  );
}
```

**Note**: El texto "Menu" solo se renderiza en desktop; `isIconOnly` lo oculta en mobile.

---

## Theming

Los componentes respetan automáticamente el tema activo (light/dark) usando tokens CSS.

```tsx
import { ThemeProvider, Button, MenuBarIcon } from '@tatians/ui';

export function App() {
  return (
    <ThemeProvider defaultTheme="system">
      <Button isIconOnly aria-label="Menu">
        <MenuBarIcon />
      </Button>
    </ThemeProvider>
  );
}
```

**Tokens Used**:
- Button background: `--ui-action-primary`, `--ui-action-secondary`
- Button text/icon color: `--ui-fg-on-action`
- Icon color: Inherits from button via `currentColor`
- Disabled state: `--ui-action-disabled`, `--ui-fg-disabled`

Los colores se ajustan automáticamente cuando el tema cambia entre light/dark.

---

## Accessibility

Todos los componentes cumplen WCAG 2.1 AA:

### Button (isIconOnly)
- ✅ Touch target mínimo: 44x44px (enforced via CSS)
- ✅ Keyboard navigation: Tab, Enter, Space
- ✅ Focus indicator visible (via CSS `:focus-visible`)
- ⚠️ **Developer responsibility**: Proporcionar `aria-label` descriptivo

### ButtonGroup
- ✅ Botones deshabilitados no reciben focus (via `disabled` attribute)
- ✅ Orden de tabulación natural (left to right)
- ✅ Estado disabled se propaga correctamente

### MenuBarIcon
- ✅ Color con contraste (via `currentColor` inheritance)
- ✅ Escalable sin pérdida de calidad (SVG)
- ⚠️ **Developer responsibility**: Si usa standalone, agregar `aria-label`

---

## Testing

### Unit Tests (Vitest)

```typescript
import { render, screen } from '@testing-library/react';
import { Button, ButtonGroup, MenuBarIcon } from '@tatians/ui';

test('Button isIconOnly renders only icon', () => {
  render(
    <Button isIconOnly aria-label="Test">
      <MenuBarIcon />
    </Button>
  );
  
  const button = screen.getByRole('button', { name: 'Test' });
  expect(button).toHaveClass('ui-button--icon-only');
  expect(button).toHaveAccessibleName('Test');
});

test('ButtonGroup disables all children', () => {
  render(
    <ButtonGroup isDisabled testId="group">
      <Button>Button 1</Button>
      <Button>Button 2</Button>
    </ButtonGroup>
  );
  
  const buttons = screen.getAllByRole('button');
  buttons.forEach(btn => expect(btn).toBeDisabled());
});
```

### E2E Tests (Playwright)

```typescript
import { test, expect } from '@playwright/test';

test('icon button is keyboard navigable', async ({ page }) => {
  await page.goto('/demo');
  
  // Tab to button
  await page.keyboard.press('Tab');
  const button = page.getByRole('button', { name: 'Menu' });
  await expect(button).toBeFocused();
  
  // Activate with Enter
  await page.keyboard.press('Enter');
  // Assert menu opened
});

test('ButtonGroup touch targets are accessible', async ({ page }) => {
  await page.goto('/demo');
  
  const buttons = page.locator('[data-testid="toolbar"] button');
  const count = await buttons.count();
  
  for (let i = 0; i < count; i++) {
    const box = await buttons.nth(i).boundingBox();
    expect(box?.width).toBeGreaterThanOrEqual(44);
    expect(box?.height).toBeGreaterThanOrEqual(44);
  }
});
```

---

## Troubleshooting

### Issue: Button collapses when isIconOnly + empty children

**Problem**: Olvidaste pasar un icono como children.

**Solution**: Siempre pasa un icono o elemento visual como children cuando uses `isIconOnly`.

```tsx
// ❌ Wrong: no children
<Button isIconOnly aria-label="Menu" />

// ✅ Correct: icon as children
<Button isIconOnly aria-label="Menu">
  <MenuBarIcon />
</Button>
```

En desarrollo, verás un console.warning. El botón renderizará un placeholder de 44x44px.

---

### Issue: ButtonGroup children no reciben isDisabled

**Problem**: Pasaste componentes que no son Button.

**Solution**: Solo Button components reciben `isDisabled` automatic propagation. Otros elementos se renderizan sin cambios.

```tsx
// ❌ Mixed children: only Button gets disabled
<ButtonGroup isDisabled>
  <Button>OK</Button>  {/* ✅ Gets disabled */}
  <a href="#">Link</a>  {/* ❌ Not affected */}
</ButtonGroup>

// ✅ Correct: all Button children
<ButtonGroup isDisabled>
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</ButtonGroup>
```

---

### Issue: MenuBarIcon color no cambia con tema

**Problem**: Hardcodeaste el color en lugar de usar `currentColor`.

**Solution**: Omite la prop `color` para heredar del contexto, o usa tokens CSS.

```tsx
// ❌ Wrong: hardcoded color ignora tema
<MenuBarIcon color="#000000" />

// ✅ Correct: inherits from button text color
<Button isIconOnly>
  <MenuBarIcon />  {/* Uses currentColor */}
</Button>

// ✅ Correct: uses semantic token
<MenuBarIcon color="var(--ui-fg-primary)" />
```

---

## Next Steps

- Explora todas las variantes en [Storybook](http://localhost:6006)
- Ve ejemplos completos en [Demo App](http://localhost:5173)
- Lee la [API Reference](./data-model.md) para props avanzadas
- Revisa [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) para mejores prácticas

---

**Version**: 1.0.0  
**Last Updated**: 2026-02-14
