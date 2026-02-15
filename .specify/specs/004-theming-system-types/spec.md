# Feature Specification: Tipos para Sistema de Theming 

**Feature Branch**: `feat/004-theming-system-types`  
**Created**: 2026-02-12  
**Status**: implemented 

## 1. Contexto
Se requiere establecer una capa de tipado estricto para el sistema de diseño. El objetivo es eliminar la ambigüedad en el uso de estilos y garantizar que cualquier desarrollador que consuma la librería tenga guías claras proporcionadas por su entorno de desarrollo.

## 2. Historia de Usuario

### Historia 1: Seguridad de Tipos
**Como** desarrollador de aplicaciones,
**Quiero** un Sistema de Tipos para Theming,
**Para** permitir una customización controlada, autocompletado en el IDE, prevención de errores en tiempo de compilación, contrato claro de personalización, facilidad de migraciones o refactorizaciones seguras y consistencia entre proyectos.

### Historia 2: Paleta Semántica Extendida
**Como** desarrollador de interfaces (UI),
**Quiero** que el sistema soporte explícitamente variantes semánticas completas (`Default`, `Primary`, `Secondary`, `Success`, `Warning`, `Danger`),
**Para** poder utilizar el componente `<Button />` y otros elementos interactivos comunicando estados del sistema de forma intuitiva, simplemente pasando una prop de color, tal como se hace en librerías modernas (ej. HeroUI).

## 3. Requerimientos Funcionales (Functional Requirements)

### FR-01: Interface ThemeColors (Actualizado)
El sistema debe definir una interfaz principal para los colores (`ThemeColors`) que imponga un contrato estricto sobre las siguientes variantes semánticas obligatorias.
*   **Tokens Obligatorios:**
    *   `default`: Color base neutro o fallback.
    *   `primary`: Color principal de la marca (ya existe actualmente).
    *   `secondary`: Color de apoyo o acento secundario (ya existe actualmente).
    *   `success`: Indicador positivo (ej. verde).
    *   `warning`: Indicador de precaución (ej. amarillo/naranja).
    *   `danger`: Indicador destructivo o de error (ej. rojo) (ya existe actualmente).
*   **Restricción:** No se permite que estos tokens sean opcionales en la definición base del tema; deben estar siempre presentes para garantizar que los componentes no se rompan.

### FR-02: Integración con Componentes (Nuevo)
El sistema de tipos debe exportar una utilidad o tipo auxiliar (ej. `ColorVariant`) que pueda ser consumido directamente por las props de los componentes.
*   **Contrato de Componentes:** Componentes como `Button` deben aceptar una propiedad `color` cuyo tipo sea exactamente la unión de las llaves definidas en FR-01.
*   **Ejemplo de Validación:** El siguiente código debe ser válido en TypeScript:
    ```tsx
    // El sistema debe permitir esta firma exacta:
    <Button color="success">Success</Button>
    <Button color="danger">Danger</Button>
    ```

### FR-03: Interface LayoutTheme
El sistema debe definir una interfaz separada para las constantes de diseño y estructura (`LayoutTheme`).
*   **Spacing Unit:** Definición de la unidad base de espaciado.
*   **Scale:** Definición de la escala de espaciado disponible.
*   **Border Radius:** Definición de tokens para los radios de borde.

### FR-04: Configuración del ThemeProvider
La interfaz de propiedades (Props) para el `ThemeProvider` debe facilitar la extensión.
*   **Inputs:** Debe aceptar propiedades para `colors` y `spacing`.
*   **Partials:** Debe aceptar objetos parciales (`partials`), permitiendo al consumidor sobrescribir solo `success` o `primary` sin tener que redefinir `danger` o `warning`.

## 4. Criterios de Aceptación
*   El IDE autocompleta los valores `"success" | "warning" | "danger"` al escribir `<Button color="..." />`.
*   Se pueden renderizar 6 botones en fila con cada uno de los colores semánticos definidos y se visualizan con estilos distintos.
*   El sistema de tipos impide pasar un color no definido (ej. `<Button color="fancy-purple" />` marca error).

