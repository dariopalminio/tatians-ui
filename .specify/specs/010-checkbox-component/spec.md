# Feature Specification: Componente Checkbox Reutilizable

**title**: Reusable Checkbox Component  
**Feature Branch**: `feat/010-checkbox-component`  
**Created**: 2026-02-18  
**Version**: 1.0.0  
**Status**: implemented  
**Input**: User description: "Crear un componente Checkbox reutilizable para la librería, el componente de cajas de verificación, que permiten a los usuarios seleccionar varios elementos de una lista de elementos individuales o marcar un elemento individual como seleccionado. Debe permitir propiedades: isDisabled, size, color, radius y lineThrough. Además es un componente controlado con las propiedades isSelected y onValueChange."

---

## Contexto y Propósito

Esta especificación define un componente `Checkbox` reutilizable para la librería UI. El objetivo es proporcionar una caja de verificación estándar que permita a los usuarios seleccionar o deseleccionar opciones individuales, o marcar múltiples elementos de una lista. El componente debe ser visualmente personalizable (tamaño, color, radio de borde, efecto line-through), accesible según WCAG 2.1 AA, y seguir el patrón de componente controlado de React, otorgando control total al consumidor sobre el estado de selección.

El Checkbox es un componente fundamental en formularios y listas de opciones. Se inspira en la API de componentes como HeroUI Checkbox, manteniendo la filosofía de la librería: zero-runtime styling, CSS variables, zero external dependencies y TypeScript estricto.

---

## Clarifications

### Session 2026-02-18
- Q: ¿Cuáles deben ser las dimensiones de la caja del checkbox por tamaño? → A: sm=16px, md=20px, lg=24px (balanceado, sigue 4-point grid)
- Q: ¿Cómo debe verse el checkbox en estado no seleccionado respecto al color? → A: Solo borde (sin relleno) en unchecked, relleno con color semántico en checked
- Q: ¿Cuál debe ser el patrón de data-testid por defecto para el Checkbox? → A: "ui-checkbox" (con prefijo de librería, consistente con clases BEM)
- Q: ¿Qué tipo de checkmark debe mostrarse cuando el checkbox está seleccionado? → A: Checkmark clásico (✓) dibujado con CSS (border trick o clip-path)
- Q: ¿El borde del checkbox unchecked debe adaptarse automáticamente al dark mode? → A: Usa tokens semánticos de borde (--ui-border-*), dark mode resuelto automáticamente

---

## 2. Escenarios de Usuario y Testing *(obligatorio)*

### Historia de Usuario 1 — Selección básica de opciones (Prioridad: P1)

Como usuario final, quiero marcar o desmarcar una casilla de verificación para indicar mi selección, de modo que pueda comunicar mis preferencias o elecciones al sistema.

**Por qué esta prioridad**: Es la funcionalidad nuclear del componente. Sin esto, el Checkbox no tiene razón de existir. Es el MVP mínimo.

**Test independiente**: Se puede probar renderizando un Checkbox controlado, haciendo clic en él y verificando que el callback `onValueChange` se invoque con el nuevo valor booleano.

**Escenarios de aceptación**:

1. **Dado** un Checkbox renderizado sin seleccionar (`isSelected=false`), **Cuando** el usuario hace clic sobre él, **Entonces** se invoca `onValueChange(true)` y el indicador visual cambia a seleccionado.
2. **Dado** un Checkbox seleccionado (`isSelected=true`), **Cuando** el usuario hace clic sobre él, **Entonces** se invoca `onValueChange(false)` y el indicador visual cambia a no seleccionado.
3. **Dado** un Checkbox con un label de texto (children), **Cuando** el usuario hace clic sobre el texto del label, **Entonces** el Checkbox también cambia de estado (el label es clickable).

---

### Historia de Usuario 2 — Estado deshabilitado (Prioridad: P1)

Como desarrollador, quiero poder deshabilitar el Checkbox para que el usuario no pueda interactuar con él en ciertos contextos (ej. permisos insuficientes, flujo incompleto).

**Por qué esta prioridad**: El estado deshabilitado es esencial para el control de formularios y flujos de negocio. Es uso crítico en producción.

**Test independiente**: Se puede probar renderizando un Checkbox con `isDisabled=true`, haciendo clic y verificando que `onValueChange` NO se invoque.

**Escenarios de aceptación**:

1. **Dado** un Checkbox con `isDisabled=true` y no seleccionado, **Cuando** el usuario hace clic, **Entonces** el estado no cambia y `onValueChange` no se invoca.
2. **Dado** un Checkbox con `isDisabled=true` y seleccionado previamente (`isSelected=true`), **Cuando** el usuario hace clic, **Entonces** el estado permanece seleccionado y `onValueChange` no se invoca.
3. **Dado** un Checkbox deshabilitado, **Cuando** se renderiza, **Entonces** tiene apariencia visual reducida (opacidad menor) y el cursor muestra `not-allowed`.
4. **Dado** un Checkbox deshabilitado, **Cuando** el usuario navega con Tab, **Entonces** el Checkbox no recibe foco.

---

### Historia de Usuario 3 — Personalización de tamaño (Prioridad: P2)

Como desarrollador, quiero controlar el tamaño del Checkbox para adaptarlo a diferentes densidades de información y contextos visuales.

**Por qué esta prioridad**: La personalización visual es importante para la adopción de la librería, pero no bloquea la funcionalidad core.

**Test independiente**: Se puede probar renderizando Checkboxes con cada valor de `size` (sm, md, lg) y verificando que las clases CSS correspondientes se aplican.

**Escenarios de aceptación**:

1. **Dado** un Checkbox con `size="sm"`, **Cuando** se renderiza, **Entonces** la caja de verificación mide 16×16px y el texto del label usa tamaño de fuente proporcional.
2. **Dado** un Checkbox con `size="md"`, **Cuando** se renderiza, **Entonces** la caja de verificación mide 20×20px y el texto del label usa tamaño de fuente proporcional (tamaño por defecto).
3. **Dado** un Checkbox con `size="lg"`, **Cuando** se renderiza, **Entonces** la caja de verificación mide 24×24px y el texto del label usa tamaño de fuente proporcional.

---

### Historia de Usuario 4 — Personalización de color (Prioridad: P2)

Como desarrollador, quiero asignar diferentes colores al Checkbox para representar diferentes significados semánticos (éxito, advertencia, peligro, etc.).

**Por qué esta prioridad**: Los colores semánticos son parte fundamental del Design System pero no bloquean la funcionalidad.

**Test independiente**: Se puede probar renderizando un Checkbox con cada valor de `color` y verificando que las clases CSS correspondientes se aplican al estar seleccionado.

**Escenarios de aceptación**:

1. **Dado** un Checkbox seleccionado con `color="default"`, **Cuando** se renderiza, **Entonces** la caja muestra el color por defecto del design system.
2. **Dado** un Checkbox seleccionado con `color="primary"`, **Cuando** se renderiza, **Entonces** la caja muestra el color primario del design system.
3. **Dado** un Checkbox seleccionado con `color="secondary"`, **Cuando** se renderiza, **Entonces** la caja muestra el color secundario.
4. **Dado** un Checkbox seleccionado con `color="success"`, **Cuando** se renderiza, **Entonces** la caja muestra el color de éxito.
5. **Dado** un Checkbox seleccionado con `color="warning"`, **Cuando** se renderiza, **Entonces** la caja muestra el color de advertencia.
6. **Dado** un Checkbox seleccionado con `color="danger"`, **Cuando** se renderiza, **Entonces** la caja muestra el color de peligro.

---

### Historia de Usuario 5 — Personalización de radio de borde (Prioridad: P3)

Como desarrollador, quiero controlar el radio de borde del Checkbox para que se integre visualmente con el diseño de la aplicación.

**Por qué esta prioridad**: Es personalización visual avanzada, útil pero no crítica.

**Test independiente**: Se puede probar renderizando un Checkbox con cada valor de `radius` y verificando que las clases CSS correspondientes se aplican.

**Escenarios de aceptación**:

1. **Dado** un Checkbox con `radius="full"`, **Cuando** se renderiza, **Entonces** la caja tiene bordes completamente redondeados (circular).
2. **Dado** un Checkbox con `radius="lg"`, **Cuando** se renderiza, **Entonces** la caja tiene bordes con radio grande.
3. **Dado** un Checkbox con `radius="md"`, **Cuando** se renderiza, **Entonces** la caja tiene bordes con radio mediano.
4. **Dado** un Checkbox con `radius="sm"`, **Cuando** se renderiza, **Entonces** la caja tiene bordes con radio pequeño.
5. **Dado** un Checkbox con `radius="none"`, **Cuando** se renderiza, **Entonces** la caja tiene bordes rectos (sin radio).

---

### Historia de Usuario 6 — Efecto line-through en el label (Prioridad: P3)

Como usuario, quiero que cuando un Checkbox esté seleccionado y tenga la propiedad `lineThrough`, el texto del label muestre un efecto de tachado, para indicar visualmente que el elemento está completado (ej. lista de tareas).

**Por qué esta prioridad**: Es una mejora visual opcional, útil para casos específicos como listas de tareas.

**Test independiente**: Se puede probar renderizando un Checkbox con `lineThrough` seleccionado y verificando que el texto del label tiene `text-decoration: line-through`.

**Escenarios de aceptación**:

1. **Dado** un Checkbox con `lineThrough` y `isSelected=true`, **Cuando** se renderiza, **Entonces** el texto del label muestra efecto de tachado (`line-through`).
2. **Dado** un Checkbox con `lineThrough` y `isSelected=false`, **Cuando** se renderiza, **Entonces** el texto del label NO muestra efecto de tachado.

---

### Historia de Usuario 7 — Accesibilidad completa (Prioridad: P1)

Como usuario que navega con teclado o lector de pantalla, quiero que el Checkbox sea completamente accesible para poder interactuar con él sin depender exclusivamente de la visión.

**Por qué esta prioridad**: La accesibilidad es requisito obligatorio según la constitución del proyecto (WCAG 2.1 AA).

**Test independiente**: Se puede probar navegando con Tab hasta el Checkbox y presionando Space para cambiar el estado, verificando que los atributos ARIA son correctos.

**Escenarios de aceptación**:

1. **Dado** un Checkbox habilitado, **Cuando** el usuario navega con Tab, **Entonces** el Checkbox recibe foco y muestra indicador visual de foco.
2. **Dado** un Checkbox con foco, **Cuando** el usuario presiona Space, **Entonces** el estado cambia (equivalente a un clic).
3. **Dado** un Checkbox seleccionado, **Cuando** un lector de pantalla lo anuncia, **Entonces** indica "checked" y lee el texto del label.
4. **Dado** un Checkbox no seleccionado, **Cuando** un lector de pantalla lo anuncia, **Entonces** indica "not checked" y lee el texto del label.
5. **Dado** un Checkbox deshabilitado, **Cuando** un lector de pantalla lo anuncia, **Entonces** indica "disabled".
6. **Dado** un Checkbox, **Cuando** se renderiza, **Entonces** usa la semántica nativa de `<input type="checkbox">` con `role="checkbox"` implícito.

---

### Casos Borde

- **Sin children**: El Checkbox se renderiza solo como la caja de verificación sin label de texto. Debe seguir siendo accesible — el consumidor provee un nombre accesible mediante la prop `ariaLabel` (que se mapea a `aria-label` en el `<input>` nativo).
- **Children complejos**: El Checkbox acepta como children cualquier contenido React válido (texto, elementos, componentes).
- **Cambio rápido de estado**: Si el usuario hace clic rápidamente múltiples veces, cada clic debe generar una invocación de `onValueChange` con el valor correcto.
- **Re-render con mismo valor**: Si el consumidor pasa el mismo `isSelected` tras un `onValueChange`, el componente debe reflejar ese valor sin efectos secundarios.
- **Combinación de props**: `isDisabled` tiene prioridad sobre cualquier interacción. Combinar `lineThrough` con `isDisabled` y `isSelected=true` debe mostrar el checkbox seleccionado, tachado y con apariencia deshabilitada.

---

## 3. Requisitos *(obligatorio)*

### Requisitos Funcionales

- **FR-001**: El componente DEBE renderizar una caja de verificación visual con un indicador de check (checkmark/ícono) cuando está seleccionado.
- **FR-002**: El componente DEBE implementar el patrón de componente controlado con las props `isSelected` (boolean) y `onValueChange` (callback que recibe el nuevo valor boolean).
- **FR-003**: El componente DEBE aceptar la prop `isDisabled` (boolean) que previene toda interacción del usuario y aplica estilos visuales de estado deshabilitado.
- **FR-004**: El componente DEBE aceptar la prop `size` con valores `"sm"` (16×16px), `"md"` (20×20px), `"lg"` (24×24px) que controlan las dimensiones de la caja del checkbox y el tamaño de fuente del label proporcionalmente. El valor por defecto es `"md"`. Sigue la 4-point grid del design system.
- **FR-005**: El componente DEBE aceptar la prop `color` con valores `"default"`, `"primary"`, `"secondary"`, `"success"`, `"warning"`, `"danger"` que controlan el color de fondo del checkbox cuando está seleccionado. En estado no seleccionado, el checkbox muestra solo borde (sin relleno de fondo). Al seleccionarse, se rellena con el color semántico correspondiente y muestra el checkmark en color de contraste. El valor por defecto es `"primary"`.
- **FR-006**: El componente DEBE aceptar la prop `radius` con valores `"full"`, `"lg"`, `"md"`, `"sm"`, `"none"` que controlan el radio de borde de la caja de verificación. El valor por defecto es `"md"`.
- **FR-007**: El componente DEBE aceptar la prop `lineThrough` (boolean) que cuando está activa y el checkbox está seleccionado, aplica un efecto de tachado (`text-decoration: line-through`) al texto del label.
- **FR-008**: El componente DEBE aceptar `children` como contenido del label asociado al checkbox.
- **FR-009**: El componente DEBE generar un `data-testid="ui-checkbox"` por defecto, y permitir que el consumidor lo sobrescriba mediante la prop `testId`.
- **FR-010**: El componente DEBE usar la semántica nativa de `<input type="checkbox">` internamente para garantizar accesibilidad nativa.
- **FR-011**: El componente DEBE ser navegable por teclado (Tab para foco, Space para cambiar estado).
- **FR-012**: El componente DEBE soportar el atributo `aria-disabled` derivado de la prop `isDisabled`. El estado checked/unchecked se comunica de forma nativa mediante el atributo `checked` del `<input type="checkbox">`, por lo que `aria-checked` no es necesario. Además, DEBE aceptar la prop `ariaLabel` para proveer un nombre accesible cuando no se proporcionan `children`.
- **FR-013**: El componente DEBE mostrar un indicador visual de foco claro cuando recibe foco por teclado.
- **FR-014**: El componente DEBE seguir la convención de clases CSS BEM: `ui-checkbox`, `ui-checkbox--checked`, `ui-checkbox--disabled`, `ui-checkbox--sm`, `ui-checkbox--lg`, etc.
- **FR-015**: El componente DEBE usar exclusivamente tokens semánticos CSS (`--ui-*`) para todos sus estilos visuales, incluyendo tokens de borde (`--ui-border-*`) para el estado unchecked, garantizando compatibilidad automática con dark mode sin CSS adicional. No se permite hardcodear colores, spacing ni radius.
- **FR-016**: El componente DEBE soportar la prop `className` para permitir extensión de estilos por el consumidor sin perder la apariencia base.
- **FR-017**: El componente DEBE incluir la directiva `"use client"` en su archivo index.ts para compatibilidad con Next.js App Router.
- **FR-018**: El componente DEBE respetar `prefers-reduced-motion` para las animaciones de transición del checkmark.

### Entidades Clave

- **Checkbox**: Componente principal. Representa una caja de verificación con label opcional. Sus atributos principales son: `isSelected`, `isDisabled`, `size`, `color`, `radius`, `lineThrough`, `onValueChange`, `children`, `className`, `testId`.

---

## 4. Criterios de Éxito *(obligatorio)*

### Resultados Medibles

- **SC-001**: Los usuarios pueden cambiar el estado del checkbox (marcar/desmarcar) en menos de 1 interacción (un solo clic o pulsación de Space).
- **SC-002**: El componente es completamente operable con teclado: navegable con Tab y activable con Space.
- **SC-003**: Un lector de pantalla anuncia correctamente el estado (checked/unchecked), el label y el estado disabled del checkbox.
- **SC-004**: Las 6 variantes de color se aplican correctamente y son visualmente distinguibles entre sí.
- **SC-005**: Las 3 variantes de tamaño producen dimensiones distintas y proporcionales manteniendo la legibilidad del label.
- **SC-006**: Las 5 variantes de radio de borde se aplican correctamente y son visualmente distinguibles.
- **SC-007**: El efecto line-through se muestra solo cuando el checkbox está seleccionado y la prop `lineThrough` está activa.
- **SC-008**: El componente produce una salida DOM estable cuando se re-renderiza con las mismas props (verificado mediante test unitario que confirma que el resultado del render es idéntico entre dos renders consecutivos con props iguales).
- **SC-009**: El componente pasa la auditoría de accesibilidad axe-core sin violaciones de nivel A o AA.
- **SC-010**: Los tests unitarios alcanzan un mínimo de 60% de cobertura de código.

---

## 5. Suposiciones

- El consumidor gestionará el estado del checkbox externamente (componente controlado). No se proveerá estado interno (`defaultSelected`/uncontrolled) en esta primera versión.
- Los textos del label son responsabilidad del consumidor (sin i18n en la librería).
- El icono del checkmark será un checkmark clásico (✓) dibujado con CSS puro (técnica de border trick o clip-path), sin dependencia de librerías de iconos externas ni SVG inline, acorde al principio ZED.
- Las animaciones de transición del checkmark serán sutiles (opacity/transform) y respetarán `prefers-reduced-motion`.
- El sistema de design tokens existente ya provee los tokens de color, spacing y radius necesarios para las variantes del checkbox.

---

## 6. Dependencias

- Tokens semánticos CSS existentes en `packages/ui/src/tokens/`.
- Infraestructura de build (tsup) y testing (Vitest, Playwright) ya configurada en el monorepo.
- No requiere dependencias externas nuevas (principio ZED).

---

## 7. Fuera de Alcance

- Estado indeterminado (indeterminate checkbox) — se evaluará en una especificación futura.
- Checkbox Group (agrupar múltiples checkboxes con API unificada) — se evaluará en una especificación futura.
- Modo no controlado (defaultSelected) — el componente será exclusivamente controlado en esta versión.
- Integración con formularios (`<form>`) o librerías de formularios (react-hook-form, formik).
- Animaciones complejas más allá de transiciones CSS básicas.
