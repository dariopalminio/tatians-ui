# Feature Specification: Alert Component

**Feature Branch**: `feat/014-alert-component`
**Created**: February 19, 2026
**Status**: implemented

## Contexto y Propósito
El objetivo es crear un componente `Alert` que son las notificaciones temporales que brindan información concisa sobre una acción o evento. La forma de uso es:
```tsx
import {Alert} from '@tatians-react-ui-lib/ui'; ... [ver descripción completa en prompt]
```

## Notas de Claridad
- `customStyles` permite pasar clases CSS personalizadas a cualquiera de los slots: base, title, description, mainWrapper, closeButton, iconWrapper, alertIcon. El objeto debe mapear slot → nombre de clase.
- El icono mostrado en la alerta depende de la variante de color y utiliza el set de iconos de la librería. Si no se encuentra un icono específico para la variante, se usará un icono genérico de información.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Mostrar alerta temporal (Priority: P1)

Un usuario recibe una notificación concisa sobre una acción o evento, visible en pantalla por tiempo limitado o hasta que la cierre manualmente.

**Why this priority**: Es el caso principal de uso, permite informar al usuario de manera clara y rápida sobre eventos relevantes.

**Independent Test**: Puede ser probado mostrando una alerta y verificando que se visualiza correctamente, puede ser cerrada manualmente y desaparece del DOM.

**Acceptance Scenarios**:

1. **Given** el usuario está en la aplicación, **When** ocurre un evento relevante, **Then** aparece una alerta con título y descripción.
2. **Given** la alerta está visible, **When** el usuario pulsa la cruz de cierre, **Then** la alerta desaparece del DOM.

---

### User Story 2 - Variantes de color y significado (Priority: P2)

El usuario puede ver alertas en diferentes colores según el significado (default, primary, secondary, success, warning, danger).

**Why this priority**: Los colores transmiten el tipo de información y ayudan a la comprensión rápida.

**Independent Test**: Puede ser probado mostrando alertas de cada color y verificando visualmente y por data attributes que el color corresponde al significado.

**Acceptance Scenarios**:

1. **Given** el usuario está en la aplicación, **When** se muestra una alerta de color "success", **Then** la alerta tiene el color y el icono correspondiente.
2. **Given** el usuario está en la aplicación, **When** se muestra una alerta de color "danger", **Then** la alerta tiene el color y el icono correspondiente.

---

### User Story 3 - Variantes visuales (Priority: P3)

El usuario puede ver alertas con diferentes variantes visuales: solid, bordered, flat, faded.

**Why this priority**: Permite adaptar la presentación visual según contexto y preferencia.

**Independent Test**: Puede ser probado mostrando alertas de cada variante y verificando visualmente y por data attributes que la variante corresponde.

**Acceptance Scenarios**:

1. **Given** el usuario está en la aplicación, **When** se muestra una alerta con variante "bordered", **Then** la alerta tiene borde visible.
2. **Given** el usuario está en la aplicación, **When** se muestra una alerta con variante "faded", **Then** la alerta tiene fondo atenuado.

---

### User Story 4 - Control de visibilidad y cierre (Priority: P4)

El usuario puede controlar la visibilidad de la alerta mediante propiedades isVisible y onVisibleChange, y cerrar la alerta manualmente.

**Why this priority**: Permite al usuario gestionar la presencia de la alerta según necesidad.

**Independent Test**: Puede ser probado mostrando una alerta, cambiando isVisible y verificando que la alerta aparece/desaparece, y que onVisibleChange se dispara correctamente.

**Acceptance Scenarios**:

1. **Given** la alerta está visible, **When** isVisible cambia a false, **Then** la alerta desaparece.
2. **Given** la alerta está visible, **When** el usuario pulsa la cruz de cierre, **Then** onVisibleChange se dispara y la alerta desaparece.

---

### User Story 5 - Personalización y slots (Priority: P5)

El usuario puede personalizar la alerta mediante clases CSS personalizadas y slots para title, description, mainWrapper, closeButton, iconWrapper, alertIcon.

**Why this priority**: Permite adaptar la alerta a diferentes contextos y necesidades de diseño.

**Independent Test**: Puede ser probado pasando clases personalizadas y verificando que se aplican correctamente, y que los slots permiten modificar el contenido.

**Acceptance Scenarios**:

1. **Given** el usuario pasa una clase personalizada al slot title, **When** se muestra la alerta, **Then** el título tiene la clase aplicada.
2. **Given** el usuario pasa contenido personalizado al slot description, **When** se muestra la alerta, **Then** la descripción muestra el contenido personalizado.

---

### User Story 6 - Accesibilidad y atributos (Priority: P6)

La alerta cumple con requisitos de accesibilidad: role="alert", close button con aria-label="Close", data attributes para estado y contenido.

**Why this priority**: Garantiza que la alerta sea usable por todos los usuarios y compatible con tecnologías asistivas.

**Independent Test**: Puede ser probado verificando los atributos en el DOM y usando herramientas de accesibilidad.

**Acceptance Scenarios**:

1. **Given** la alerta está visible, **When** se inspecciona el DOM, **Then** el elemento base tiene role="alert" y los data attributes correspondientes.
2. **Given** la alerta tiene botón de cierre, **When** se inspecciona el DOM, **Then** el botón tiene aria-label="Close".

---

### Edge Cases

- Si la alerta no tiene título ni descripción, debe mostrar solo el icono y ser accesible.
- Si la alerta no es closeable, no debe mostrar la cruz de cierre ni el data-closeable. Debe existir un test E2E para este caso.
- Si la alerta está oculta, debe ser removida del DOM.
- Si el usuario pasa slots vacíos, el componente debe manejarlo sin errores. Debe existir un unit test para este caso.

---

## Functional Requirements

- El componente Alert debe soportar todos los colores de la paleta: default, primary, secondary, success, warning, danger.
- Debe soportar variantes visuales: solid, bordered, flat, faded.
- Debe soportar radius configurables.
- Debe tener visibilidad controlada por isVisible y onVisibleChange.
- Debe ser closeable mediante cruz de cierre.
- Debe soportar customStyles por slots (ver Notas de Claridad).
- Debe exponer data attributes: data-visible, data-closeable, data-has-title, data-has-description.
- Debe exponer slots: base, title, description, mainWrapper, closeButton, iconWrapper, alertIcon.
- Debe tener role="alert" y close button con aria-label="Close".
- Debe contener un icono acorde a la variante en el interior izquierdo (ver Notas de Claridad).
- Debe ser accesible y removido del DOM cuando está oculto.
- Debe disparar eventos onClose y onVisibleChange.

---

## Success Criteria

- Los usuarios pueden ver alertas de diferentes colores y variantes visuales.
- Los usuarios pueden cerrar la alerta manualmente y controlar su visibilidad.
- Los usuarios pueden personalizar la alerta mediante slots y clases CSS.
- La alerta cumple con WCAG 2.2 AA, role="alert", aria-label, y data attributes.
- El componente es testable, accesible y removido del DOM cuando está oculto.
- El icono corresponde a la variante y es visible en el interior izquierdo.
- Los eventos onClose y onVisibleChange funcionan correctamente.

---

## Assumptions

- Los colores y variantes visuales siguen la paleta y tokens del design system.
- El icono de la alerta corresponde a la variante y es provisto por la librería.
- El componente es controlado y stateless por defecto.
- Los slots permiten personalización sin romper la accesibilidad.
- El componente se usa en la demo app y tiene página dedicada, entrada en menú lateral, y ejemplo funcional.

---

## Key Entities

- Alert (componente principal)
- Slots: base, title, description, mainWrapper, closeButton, iconWrapper, alertIcon
- Props: color, variant, radius, isVisible, onVisibleChange, onClose, custom styles
- Data attributes: data-visible, data-closeable, data-has-title, data-has-description

---

## Notes

- Seguir la constitución: TypeScript strict, BEM, tokens semánticos, accesibilidad, demo app, Storybook, testId, documentación.
- Validar en la demo app: ModalDemo y ModalPage equivalentes para Alert.
- Validar icono representativo, path y label en menú lateral.
- Validar accesibilidad y funcionalidad en tests.
