# Research: Divider Component

## Decision: Elemento base configurable (as="hr" | "div" | "span")
- Permite máxima flexibilidad y compatibilidad con distintos contextos semánticos.
- Rationale: <hr> es semánticamente correcto para divisores visuales, pero <div> o <span> pueden ser necesarios en layouts complejos.
- Alternativas: Solo <hr> (más simple, menos flexible), solo <div> (menos semántico).

## Decision: Accesibilidad con role="separator" y aria-orientation
- Garantiza cumplimiento WCAG 2.1 AA y compatibilidad con lectores de pantalla.
- Rationale: role="separator" es el estándar para divisores visuales; aria-orientation mejora la semántica.
- Alternativas: Sin atributos ARIA (no accesible), solo role (menos robusto).

## Decision: data-orientation y CSS tokens
- Facilita estilos condicionales y testeo automatizado.
- Rationale: data-orientation permite seleccionar estilos y testear orientación fácilmente.
- Alternativas: Solo clases (menos explícito), sin atributo (menos testable).

## Decision: Zero External Dependencies (ZED)
- Mantiene el bundle mínimo y control total del código.
- Rationale: No se requiere ninguna dependencia externa para la lógica del Divider.
- Alternativas: Usar librerías utilitarias (innecesario para este caso).

## Decision: BEM y CSS tokens
- Garantiza consistencia visual y personalización.
- Rationale: BEM facilita la extensión de estilos; tokens CSS permiten theming y consistencia.
- Alternativas: CSS-in-JS (prohibido), clases genéricas (menos robusto).
