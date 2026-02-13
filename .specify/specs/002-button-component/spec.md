# Feature Specification: Button Component

**Feature Branch**: `feat/002-button-component`  
**Created**: 2026-02-10  
**Status**: Implemented 

## 1. Contexto y Propósito
El objetivo es crear un componente de interfaz fundamental (`Button`) que permita a los usuarios realizar acciones y elegir con un solo toque, y que servirá a los desarrolladores como bloque constructor para aplicaciones. Este componente debe ser puramente visual y funcionalmente determinista, actuando como un "dumb component" que delega toda la lógica al componente padre.

## 2. Historias de Usuario
*   **Como desarrollador**, quiero un componente de botón estandarizado para no tener que reescribir estilos CSS en cada vista.
*   **Como desarrollador**, quiero controlar el estado visual de deshabilitado (propiedad “isDisabled”), variantes de color (propiedad de nombre “color”) exclusivamente a través de propiedades (props) para mantener la gestión de estado predecible en el componente contenedor.
*   **Como diseñador**, quiero que todos los botones mantengan consistencia en radios de borde (propiedad “radius”) y tamaños (propiedad “size”) según el sistema de diseño.

## 3. Requisitos Funcionales (Functional Requirements)

### FR-01: API del Componente y Props
El componente debe exponer y respetar estrictamente la siguiente interfaz de propiedades (props). No debe gestionar estado interno ("Stateless").

*   **`isDisabled` (Booleano):**
    *   Si es `true`, el botón debe estar deshabilitado rechazar interacciones del usuario (no disparar eventos de click).
    *   Debe aplicar estilos visuales de apagado “disabled" o transparencia reducida.
    *   *Ejemplo de uso:* `<Button isDisabled ... />`
*   **`color` (String/Enum):**
    *   Define la variante semántica del botón.
    *   Valor requerido por defecto: `"primary"`.
    *   Debe soportar al menos: `"primary"`, `"secondary"`, `"danger"`.
*   **`size` (String/Enum):**
    *   Controla el `padding` y el tamaño de la fuente.
    *   Valores esperados: `"sm"`, `"md"`, `"lg"`.
    *   *Ejemplo de uso:* `size="md"`
*   **`radius` (String/Enum):**
    *   Controla el `border-radius`.
    *   Valores esperados: `"none"`, `"sm"`, `"md"`, `"lg"`, `"full"`.
    *   *Ejemplo de uso:* `radius="md"`

### FR-02: Patrón "Stateless Component"
*   El componente **no debe tener estado interno** (ej. no debe usar `useState` para rastrear si ha sido clickeado o si está cargando).
*   Su renderizado debe ser una función pura de las `props` recibidas. Si entran las mismas props, debe salir exactamente la misma UI.

### FR-03: Patrón "Controlled Component"
*   Es un elemento de acción que no ejecuta acciones por sí mismo, debe comportarse como un componente controlado.
*   La ejecución de la acción (`onClick`) debe ser delegada totalmente al padre.
*   El botón no debe decidir por sí mismo cuándo habilitarse o deshabilitarse; debe obedecer ciegamente a la prop `isDisabled`.

### FR-04: Testing E2E con Playwright
*   Playwright para E2E (no Cypress); es necesario migrarse a Playwright.
*   Vitest + RTL para unidades.

### FR-05: Testing IDs como API pública
*   El componente debe generar "data-testid" (para testing E2E) en el html.
*   El componente debe generar "data-testid" por defecto basado en variant.
*   El suario puede sobrescribir "data-testid" si necesita con la propiedad "testId" del componente.


## 4. Requisitos de Diseño y UX
*   **Feedback Visual:** Debe tener estados visuales claros para `:hover`, `:active` (presionado) y `:focus-visible` (para navegación por teclado).
*   **Contenido:** Debe aceptar contenido hijo arbitrario (texto, iconos o ambos) mediante la composición (ej. `children` o slots).

## 5. Casos Borde (Edge Cases)
*   **Contenido vacío:** Si se renderiza sin hijos (`<Button />`), debe mantener su altura mínima para no colapsar visualmente, o bien lanzar una advertencia en desarrollo.
*   **Props conflictivas:** Si se pasa una combinación de props no estándar (ej. un color no definido), debe hacer fallback al estilo "primary" o predeterminado de manera elegante.

## 6. Accesibilidad (a11y)
*   Debe renderizar una etiqueta HTML `<button>` semántica.
*   Si `isDisabled` es true, debe establecer el atributo HTML `disabled` y `aria-disabled="true"`.
*   Debe ser navegable vía teclado (`Tab`).
