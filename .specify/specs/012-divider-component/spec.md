# Feature Specification: Divider Component

**Feature Branch**: `feat/012-divider-component`  
**Created**: 2026-03-01  
**Status**: implemented  

## Contexto y Propósito
El objetivo es crear el componente Divider. El Divider es un componente que separa el contenido de una página.
El Divider es un componente de presentación que se utiliza para separar visualmente secciones de contenido en una página. Puede ser horizontal o vertical, y su función principal es mejorar la legibilidad y organización del contenido. El Divider es un componente accesible que cumple con las pautas de accesibilidad web (WCAG 2.1 AA) y utiliza atributos de datos para indicar su orientación. El Divider puede renderizarse como un elemento HTML <hr> o como un tipo de elemento personalizado, según las necesidades del desarrollador.

```tsx
import {Divider} from '@tatians-react-ui-lib/ui';
```
Atributos de datos: El divisor tiene los siguientes atributos en el elemento 'base':
- orientación de datos: La orientación del divisor. Basada en la propiedad de orientación.

Accesibilidad:
- Se añade la función de separador al divisor.
- Compatibilidad con orientación horizontal y vertical.
- Compatibilidad con el elemento HTML <hr> o un tipo de elemento personalizado.

## Escenarios de Usuario y Testing *(obligatorio)*

### Historia de Usuario 1 — Separar contenido horizontalmente (Prioridad: P1)

Como usuario, quiero que el Divider separe visualmente secciones de contenido en una página de forma horizontal, para mejorar la legibilidad y organización.

**Por qué esta prioridad**: Es el caso de uso principal y más frecuente; sin esto el componente no cumple su propósito.

**Test independiente**: Renderizar <Divider orientation="horizontal" /> entre dos bloques y verificar que se muestra una línea horizontal accesible.

**Escenarios de aceptación**:

1. **Dado** un Divider con orientación horizontal, **Cuando** se renderiza, **Entonces** se muestra una línea horizontal que separa el contenido.
2. **Dado** un Divider horizontal, **Cuando** se inspecciona el DOM, **Entonces** el elemento tiene role="separator" y aria-orientation="horizontal".

---

### Historia de Usuario 2 — Separar contenido verticalmente (Prioridad: P2)

Como usuario, quiero que el Divider pueda separar contenido de forma vertical (por ejemplo, en layouts de columnas), para soportar más casos de uso de diseño.

**Por qué esta prioridad**: Permite flexibilidad en layouts avanzados, aunque es menos común que el horizontal.

**Test independiente**: Renderizar <Divider orientation="vertical" /> entre dos columnas y verificar que se muestra una línea vertical accesible.

**Escenarios de aceptación**:

1. **Dado** un Divider con orientación vertical, **Cuando** se renderiza, **Entonces** se muestra una línea vertical que separa el contenido.
2. **Dado** un Divider vertical, **Cuando** se inspecciona el DOM, **Entonces** el elemento tiene role="separator" y aria-orientation="vertical".

---

### Historia de Usuario 3 — Personalización de elemento base (Prioridad: P3)

Como desarrollador, quiero poder renderizar el Divider usando un elemento HTML diferente a <hr> (por ejemplo, <div>), para integrarlo en contextos donde <hr> no es semánticamente adecuado.

**Por qué esta prioridad**: Permite máxima flexibilidad y compatibilidad con distintos entornos y estilos.

**Test independiente**: Renderizar <Divider as="div" /> y verificar que el elemento base es un <div> con los atributos de accesibilidad correctos.

**Escenarios de aceptación**:

1. **Dado** un Divider con as="div", **Cuando** se renderiza, **Entonces** el elemento base es un <div> con role="separator" y los atributos de orientación correctos.
2. **Dado** un Divider con as="hr", **Cuando** se renderiza, **Entonces** el elemento base es un <hr> con los atributos de accesibilidad correctos.

---

## Requisitos Funcionales

- **FR-001**: El componente DEBE renderizar un separador visual entre bloques de contenido, usando por defecto un elemento <hr>.
- **FR-002**: El componente DEBE aceptar la prop "orientation" con valores "horizontal" (por defecto) y "vertical" para definir la dirección del divisor.
- **FR-003**: El componente DEBE aplicar el atributo data-orientation con el valor de la prop orientation en el elemento base.
- **FR-004**: El componente DEBE aceptar la prop "as" para definir el tipo de elemento base (por ejemplo, "hr", "div", "span").
- **FR-005**: El componente DEBE añadir role="separator" y aria-orientation según la orientación para accesibilidad.
- **FR-006**: El componente DEBE ser compatible con personalización de clase (className) y estilos (CSS tokens, BEM).
- **FR-007**: El componente DEBE ser completamente accesible por teclado y lectores de pantalla (WCAG 2.1 AA).
- **FR-008**: El componente DEBE usar únicamente CSS plano y variables CSS para estilos visuales, sin CSS-in-JS.
- **FR-009**: El componente DEBE exportar sus tipos de props en TypeScript.
- **FR-010**: El componente DEBE incluir un data-testid="ui-divider" por defecto y permitir sobrescribirlo con la prop testId.

## Criterios de Éxito

- **SC-001**: El Divider se muestra correctamente en orientación horizontal y vertical en todos los navegadores modernos.
- **SC-002**: El Divider pasa auditoría de accesibilidad (axe-core) sin violaciones de nivel A o AA.
- **SC-003**: El atributo data-orientation refleja siempre la prop orientation.
- **SC-004**: El componente es personalizable vía className y CSS tokens.
- **SC-005**: El componente es testeable mediante data-testid y cubierto por tests unitarios (>60%).
- **SC-006**: El componente puede ser renderizado como <hr> o como un elemento personalizado, manteniendo accesibilidad.

## Suposiciones

- El sistema de design tokens y BEM ya está disponible en el proyecto.
- El componente será usado en contextos de layout y contenido.
- El consumidor es responsable de elegir el elemento base adecuado para su caso.

## Dependencias

- Design tokens CSS existentes.
- Infraestructura de build y testing ya configurada.

## Fuera de Alcance

- Soporte para orientación diagonal u otras variantes no estándar.
- Animaciones o transiciones visuales avanzadas.

## Notas de Claridad y Consistencia

- El componente Divider es void/self-closing: no debe aceptar children ni renderizar contenido interno.
- El icono de menú lateral para Divider puede ser un emoji (➖) o un icono SVG del sistema, según el estándar visual del proyecto.
- Se recomienda (opcional) validar en tests que la prop `as` solo acepte elementos HTML válidos.
