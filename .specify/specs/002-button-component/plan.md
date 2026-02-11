# Technical Implementation Plan: Button Component
Aquí es donde se especifica la tecnología y lineamientos tecnológicos.

## Stack Tecnológico y Dependencias
*   **Framework:** React 18+ (Functional Components).
*   **Lenguaje:** TypeScript 5+ (Strict Mode).
*   **Estilos:** CSS plano + variables + convención de clases.
*   **Utilidades:** `clsx` o `classnames` (para la gestión condicional de clases).
*   **Testing:** Jest / Vitest + React Testing Library.

### Arquitectura de Archivos
El componente residirá en su propio directorio para asegurar encapsulamiento:
```
src/components/Button/
├── Button.tsx       # Lógica y renderizado
├── Button.css # Estilos
├── Button.types.ts   # Definiciones de TypeScript
├── Button.stories.tsx # Historias de Storybook
├── Button.test.tsx    # Tests unitarios
└── index.ts              # Exportación
```

### Características de compatibilidad:
- Todos los componentes incluyen directiva `"use client"`
- Exportación ESM/CJS dual para máxima compatibilidad
- CSS Modules nativamente soportados por Next.js
- Tipos TypeScript completos
- React 18.2.0+ como peer dependency

###  Uso en aplicacione:
```tsx
// app/page.tsx (Server Component - sin problemas)
import { Button } from '@tatians-react-ui-lib/ui';

export default function Home() {
  return (
    <div>
      <Button isDisabled color="primary" size="md" radius="md">
    </div>
  );
}
```

## Diseño de la API (TypeScript Interface)
Para cumplir con el **FR-01** (Stateless & Controlled), la interfaz de propiedades debe extender los atributos nativos de HTML pero restringir el control.

```typescript
import { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Contenido del botón.
   */
  children: ReactNode;
  
  /**
   * Si es true, bloquea la interacción y aplica estilos visuales de apagado.
   * Mapea internamente al atributo `disabled` de HTML.
   */
  isDisabled?: boolean;
  
  /**
   * Variante de color semántico.
   * @default 'primary'
   */
  color?: ButtonVariant;
  
  /**
   * Controla el tamaño (padding y fuente).
   * @default 'md'
   */
  size?: ButtonSize;
  
  /**
   * Controla el redondeo de los bordes.
   * @default 'md'
   */
  radius?: ButtonRadius;
}
```

## Detalles de Implementación

### Componente `Button.tsx`
*   **Uso de `forwardRef`:** El componente debe envolverse en `React.forwardRef` para permitir que los componentes padres accedan al nodo DOM si es necesario (esencial para accesibilidad y manejo de foco).
*   **Manejo de `isDisabled`:**
    *   La prop `isDisabled` debe pasarse al atributo nativo `disabled`.
    *   También debe asignar `aria-disabled="true"`.
    *   Se debe prevenir la propagación de eventos `onClick` si `isDisabled` es true (aunque el atributo `disabled` nativo suele manejar esto, es una buena defensa en profundidad).
*   **Composición de Clases:**
    *   Se generará una clase base `.button`.
    *   Las variantes se añadirán dinámicamente: `.button--primary`, `.button--size-md`, etc.

### Estrategia de Estilos (Look & Feel)
Los estilos deben definir tokens para cada variante:
*   **Estados:** Definir explícitamente `:hover`, `:active` y `:focus-visible` (ring de accesibilidad).
*   **Disabled:** Opacidad reducida (ej. 0.5) y `cursor: not-allowed`.

## Estrategia de Pruebas
De acuerdo con la estrategia definida, se deben crear las pruebas unitarias.

1.  **Test de Renderizado:** Verificar que renderiza `children` correctamente.
2.  **Test de Props:**
    *   Verificar que `color="danger"` aplica la clase CSS correcta (ej. `bg-red-500` o `.btn--danger`).
    *   Verificar que `radius="full"` aplica el `border-radius` correcto.
3.  **Test de Interacción:**
    *   Simular click (`userEvent.click`) y verificar que se llama al `onClick`.
4.  **Test de `isDisabled`:**
    *   Renderizar con `isDisabled={true}`.
    *   Verificar que el atributo `disabled` está presente en el DOM.
    *   Simular click y asegurar que el `onClick` **NO** se ejecuta.

## Validación con la Constitución
*   **Stateless:** No se utilizará `useState` ni `useReducer` dentro del componente.
*   **Type Safety:** No se permite el uso de `any`. Todas las props están tipadas estrictamente.
*   **Accesibilidad:** Cumple con WCAG al usar etiqueta semántica `<button>` y manejar estados de foco.
