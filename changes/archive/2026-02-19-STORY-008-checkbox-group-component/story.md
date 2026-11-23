---
alwaysApply: false
type: story
id: STORY-008
slug: STORY-008-checkbox-group-component
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-02-19
---

---
alwaysApply: false
type: story
id: STORY-008
slug: STORY-008-checkbox-group-component
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
---
# Feature Specification: Componente CheckboxGroup

**title**: Checkbox Group Component  
**Feature Branch**: `feat/011-checkbox-group-component`  
**Created**: 2026-02-19  
**Version**: 1.0.0  
**Status**: Completed  

## Contexto y Propósito
El objetivo es crear un componente `CheckboxGroup` que permita agrupar varios `Checkbox` (especificado en .specify/specs/010-checkbox-component/spec.md) permitiendo al usuario seleccionar una o más elementos de cajas de verificación de una lista de múltiples opciones (múltiples `Checkbox`). Permite pasarle como hijos a los componentes `Checkbox` y recibe los parámetros: `defaultValue` y `label`. Permite deshabilitar el grupo: `isDisabled`. Definir la orientación con la propiedad: `orientation` ('horizontal'). Es un componente controlado con las propiedades `value` y `onValueChange`. Permite el atributo `isRequired` y `onValueChange`.

## Clarifications
### Session 2026-02-19
- Q: Should CheckboxGroup allow passing non-Checkbox children (e.g., custom elements) and how should it handle them? → A: Non-Checkbox children are rendered but ignored in selection logic.

## 1. Contexto y Propósito

Esta especificación define un componente `CheckboxGroup` para la librería UI. El objetivo es proporcionar un contenedor que agrupe múltiples componentes `Checkbox` (definido en la spec 010-checkbox-component) bajo una API unificada, permitiendo al usuario seleccionar una o más opciones de una lista.

El `CheckboxGroup` gestiona el estado de selección colectivo del grupo, proporcionando al consumidor un array de valores seleccionados. Actúa como **wrapper** que acepta componentes `Checkbox` como hijos (`children`) y coordina sus estados de forma centralizada.

Se inspira en la API de componentes similares en librerías como HeroUI CheckboxGroup, manteniendo la filosofía de la librería: zero-runtime styling, CSS variables, zero external dependencies y TypeScript estricto.

### Relación con el componente Checkbox (spec 010)

El `CheckboxGroup` depende del componente `Checkbox` existente. Cada `Checkbox` hijo provee su propio `value` (string) y el grupo controla cuáles están seleccionados mediante un array de strings. El `CheckboxGroup` no reemplaza la funcionalidad individual del `Checkbox`, sino que la orquesta.

---

## 2. Escenarios de Usuario y Testing *(obligatorio)*

### Historia de Usuario 1 — Selección múltiple básica con valores por defecto (Prioridad: P1)

Como usuario final, quiero poder seleccionar una o más opciones de un grupo de casillas de verificación para comunicar mis preferencias al sistema, con algunas opciones ya preseleccionadas al cargar.

**Por qué esta prioridad**: Es la funcionalidad nuclear del componente. Sin la capacidad de agrupar checkboxes y gestionar selecciones múltiples, el componente no tiene razón de existir. Es el MVP mínimo.

**Test independiente**: Se puede probar renderizando un `CheckboxGroup` con `defaultValue={["buenos-aires", "london"]}` y varios `Checkbox` hijos, verificando que los checkboxes con esos valores están preseleccionados y que al hacer clic en otros se actualizan correctamente.

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup con `defaultValue={["buenos-aires", "london"]}` y 5 Checkbox hijos, **Cuando** se renderiza, **Entonces** los Checkbox con `value="buenos-aires"` y `value="london"` aparecen seleccionados y los demás no seleccionados.
2. **Dado** un CheckboxGroup renderizado con valores por defecto, **Cuando** el usuario hace clic en un Checkbox no seleccionado (ej. `value="sydney"`), **Entonces** ese Checkbox se selecciona y se agrega al array de valores seleccionados.
3. **Dado** un CheckboxGroup con "buenos-aires" y "london" seleccionados, **Cuando** el usuario hace clic en el Checkbox "london" (ya seleccionado), **Entonces** se deselecciona y se elimina del array de valores seleccionados.

---

### Historia de Usuario 2 — Componente controlado con value y onValueChange (Prioridad: P1)

Como desarrollador, quiero poder controlar completamente el estado del grupo de checkboxes desde fuera del componente, usando las props `value` y `onValueChange`, para integrar el componente en flujos de formulario complejos.

**Por qué esta prioridad**: El patrón de componente controlado es un requisito obligatorio según la constitución del proyecto y es esencial para la integración en aplicaciones reales.

**Test independiente**: Se puede probar renderizando un `CheckboxGroup` con `value={["sydney"]}` y `onValueChange`, haciendo clic en un Checkbox y verificando que `onValueChange` se invoca con el array actualizado.

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup con `value={["sydney"]}` y `onValueChange`, **Cuando** se renderiza, **Entonces** solo el Checkbox con `value="sydney"` aparece seleccionado.
2. **Dado** un CheckboxGroup controlado con `value={["sydney"]}`, **Cuando** el usuario hace clic en el Checkbox "buenos-aires", **Entonces** `onValueChange` se invoca con `["sydney", "buenos-aires"]`.
3. **Dado** un CheckboxGroup controlado con `value={["sydney", "buenos-aires"]}`, **Cuando** el usuario hace clic en el Checkbox "sydney", **Entonces** `onValueChange` se invoca con `["buenos-aires"]`.
4. **Dado** un CheckboxGroup controlado, **Cuando** el consumidor actualiza la prop `value` externamente, **Entonces** el componente refleja inmediatamente el nuevo estado sin efectos secundarios.

---

### Historia de Usuario 3 — Label del grupo (Prioridad: P1)

Como usuario final, quiero ver un título o label descriptivo sobre el grupo de checkboxes para entender qué tipo de selección se me pide.

**Por qué esta prioridad**: El label es fundamental para la usabilidad y accesibilidad. Sin un label, el grupo carece de contexto semántico.

**Test independiente**: Se puede probar renderizando un `CheckboxGroup` con `label="Select cities"` y verificando que el texto aparece visible y está asociado semánticamente al grupo (vía `role="group"` con `aria-labelledby`).

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup con `label="Select cities"`, **Cuando** se renderiza, **Entonces** el texto "Select cities" se muestra visible encima del grupo de checkboxes.
2. **Dado** un CheckboxGroup con label, **Cuando** un lector de pantalla anuncia el grupo, **Entonces** lee el label como nombre del grupo.
3. **Dado** un CheckboxGroup sin label, **Cuando** se renderiza, **Entonces** no se muestra ningún texto de encabezado, pero el grupo sigue siendo funcional.

---

### Historia de Usuario 4 — Estado deshabilitado del grupo (Prioridad: P2)

Como desarrollador, quiero poder deshabilitar todo el grupo de checkboxes de una vez para evitar que el usuario interactúe con él en ciertos contextos (ej. permisos insuficientes, carga pendiente).

**Por qué esta prioridad**: El estado deshabilitado es esencial para el control de formularios y flujos de negocio, pero no bloquea la funcionalidad core de selección.

**Test independiente**: Se puede probar renderizando un `CheckboxGroup` con `isDisabled={true}` y verificando que ningún Checkbox hijo responde a clics.

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup con `isDisabled={true}`, **Cuando** el usuario hace clic en cualquier Checkbox hijo, **Entonces** ningún estado cambia y `onValueChange` no se invoca.
2. **Dado** un CheckboxGroup deshabilitado, **Cuando** se renderiza, **Entonces** todos los Checkbox hijos muestran apariencia visual deshabilitada (opacidad reducida, cursor `not-allowed`).
3. **Dado** un CheckboxGroup deshabilitado, **Cuando** el usuario navega con Tab, **Entonces** ningún Checkbox hijo recibe foco.

---

### Historia de Usuario 5 — Orientación del grupo (Prioridad: P2)

Como desarrollador, quiero controlar la orientación visual del grupo de checkboxes (vertical u horizontal) para adaptarlo a diferentes diseños de interfaz.

**Por qué esta prioridad**: La orientación es importante para la flexibilidad del layout pero no bloquea la funcionalidad core.

**Test independiente**: Se puede probar renderizando un `CheckboxGroup` con `orientation="horizontal"` y verificando que los checkboxes se distribuyen en fila, y con orientación vertical (por defecto) se distribuyen en columna.

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup sin prop `orientation`, **Cuando** se renderiza, **Entonces** los Checkbox hijos se muestran apilados verticalmente (columna). La orientación por defecto es `"vertical"`.
2. **Dado** un CheckboxGroup con `orientation="horizontal"`, **Cuando** se renderiza, **Entonces** los Checkbox hijos se muestran en una fila horizontal.
3. **Dado** un CheckboxGroup con `orientation="vertical"`, **Cuando** se renderiza, **Entonces** los Checkbox hijos se muestran apilados verticalmente.

---

### Historia de Usuario 6 — Validación requerida (isRequired) (Prioridad: P2)

Como desarrollador, quiero marcar el grupo de checkboxes como requerido para indicar al usuario que debe seleccionar al menos una opción antes de enviar el formulario.

**Por qué esta prioridad**: La validación es parte esencial de formularios pero no bloquea la funcionalidad core de selección.

**Test independiente**: Se puede probar renderizando un `CheckboxGroup` con `isRequired={true}` y verificando que se muestra un indicador visual de campo requerido y que el atributo `aria-required` está presente.

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup con `isRequired={true}`, **Cuando** se renderiza, **Entonces** se muestra un indicador visual de requerido (asterisco) junto al label.
2. **Dado** un CheckboxGroup requerido, **Cuando** un lector de pantalla lo anuncia, **Entonces** indica que el campo es obligatorio (vía `aria-required="true"`).
3. **Dado** un CheckboxGroup requerido sin label, **Cuando** se renderiza, **Entonces** el indicador de requerido no se muestra visualmente pero `aria-required` sigue presente en el grupo.

---

### Historia de Usuario 7 — Estado inválido y descripción (Prioridad: P2)

Como desarrollador, quiero poder mostrar el grupo en estado inválido con un mensaje descriptivo para dar retroalimentación al usuario cuando la selección no cumple las reglas de validación.

**Por qué esta prioridad**: La retroalimentación de validación mejora la experiencia de usuario en formularios, pero no bloquea la funcionalidad core.

**Test independiente**: Se puede probar renderizando un `CheckboxGroup` con `isInvalid={true}` y `description="Select the cities you want to visit"` y verificando que el texto de descripción se muestra y que se aplican estilos de error.

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup con `description="Select the cities you want to visit"`, **Cuando** se renderiza, **Entonces** el texto de descripción se muestra debajo del grupo.
2. **Dado** un CheckboxGroup con `isInvalid={true}`, **Cuando** se renderiza, **Entonces** el grupo muestra estilos visuales de error (color del token de danger).
3. **Dado** un CheckboxGroup con `isInvalid={true}` y `description`, **Cuando** un lector de pantalla anuncia el grupo, **Entonces** el mensaje de descripción se lee como parte de la descripción accesible (vía `aria-describedby`).
4. **Dado** un CheckboxGroup con `isInvalid` controlado dinámicamente (ej. `value.length < 1`), **Cuando** el usuario selecciona al menos una opción, **Entonces** el estado inválido se puede actualizar reactivamente por el consumidor vía props.

---

### Historia de Usuario 8 — Color semántico del grupo (Prioridad: P3)

Como desarrollador, quiero aplicar un color semántico al grupo completo de checkboxes para representar significado visual (ej. warning, success) sin configurar cada checkbox individualmente.

**Por qué esta prioridad**: Es personalización visual avanzada que no bloquea funcionalidad core.

**Test independiente**: Se puede probar renderizando un `CheckboxGroup` con `color="warning"` y verificando que todos los Checkbox hijos reflejan el color de advertencia.

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup con `color="warning"`, **Cuando** se renderiza y los Checkbox hijos están seleccionados, **Entonces** todos los checkboxes muestran el color de advertencia del design system.
2. **Dado** un CheckboxGroup con `color="success"`, **Cuando** se renderiza, **Entonces** los Checkbox seleccionados muestran el color de éxito.
3. **Dado** un CheckboxGroup sin prop `color`, **Cuando** se renderiza, **Entonces** los Checkbox hijos usan su color por defecto (`"primary"`).

---

### Historia de Usuario 9 — Accesibilidad completa del grupo (Prioridad: P1)

Como usuario que navega con teclado o lector de pantalla, quiero que el grupo de checkboxes sea completamente accesible para poder interactuar con él sin depender exclusivamente de la visión.

**Por qué esta prioridad**: La accesibilidad es requisito obligatorio según la constitución del proyecto (WCAG 2.1 AA).

**Test independiente**: Se puede probar navegando con Tab por los Checkbox del grupo, verificando que el grupo tiene `role="group"` con `aria-labelledby` correcto, y que cada Checkbox individual mantiene su accesibilidad.

**Escenarios de aceptación**:

1. **Dado** un CheckboxGroup con label, **Cuando** se renderiza, **Entonces** el contenedor del grupo tiene `role="group"` y `aria-labelledby` apuntando al elemento del label.
2. **Dado** un CheckboxGroup con múltiples Checkbox, **Cuando** el usuario navega con Tab, **Entonces** puede moverse entre los Checkbox individuales del grupo.
3. **Dado** un CheckboxGroup deshabilitado, **Cuando** un lector de pantalla anuncia el grupo, **Entonces** indica que el grupo está deshabilitado.
4. **Dado** un CheckboxGroup con `isRequired`, **Cuando** un lector de pantalla lo anuncia, **Entonces** indica que el campo es obligatorio.
5. **Dado** un CheckboxGroup con `description`, **Cuando** un lector de pantalla anuncia el grupo, **Entonces** lee la descripción (vía `aria-describedby`).

---

### Casos Borde

- **Sin Checkbox hijos**: El CheckboxGroup se renderiza con solo el label (si se provee) y sin opciones visibles. No debe producir errores.
- **Un solo Checkbox hijo**: El grupo funciona normalmente con un único hijo, aunque semánticamente es inusual.
- **Valores duplicados en hijos**: Si dos Checkbox tienen el mismo `value`, el comportamiento es indefinido. Se recomienda valores únicos (responsabilidad del consumidor).
- **defaultValue con valores inexistentes**: Si `defaultValue` contiene un valor que no coincide con ningún `value` de los hijos, se ignora ese valor sin error.
- **value vacío**: `value={[]}` es válido y significa ningún Checkbox seleccionado.
- **Cambio rápido de estado**: Si el usuario hace clic rápidamente en varios Checkbox, cada clic debe generar una invocación de `onValueChange` con el array actualizado correctamente.
- **Re-render con mismo value**: Si el consumidor pasa el mismo `value` tras un `onValueChange`, el componente debe reflejar ese valor sin efectos secundarios.
- **isDisabled con value/onValueChange**: El grupo deshabilitado no invoca `onValueChange` pero mantiene visible la selección actual reflejada por `value`.
- **Hijos que no son Checkbox**: El componente debe manejar graciosamente hijos que no sean componentes `Checkbox` (los renderiza pero los ignora en la lógica de selección; no produce errores ni los incluye en el array de valores seleccionados).
- **Combinación controlado/no controlado**: Si se provee tanto `defaultValue` como `value`, el modo controlado (`value`) tiene prioridad.

---

## 3. Requisitos *(obligatorio)*

### Requisitos Funcionales

- **FR-001**: El componente DEBE actuar como contenedor (wrapper) que acepta componentes `Checkbox` como `children` y coordina sus estados de selección. Los hijos que no sean Checkbox se renderizan pero se ignoran en la lógica de selección.
- **FR-002**: El componente DEBE soportar el modo no controlado mediante la prop `defaultValue` (array de strings) que define los valores inicialmente seleccionados. En este modo, el componente gestiona el estado internamente.
- **FR-003**: El componente DEBE implementar el patrón de componente controlado con las props `value` (array de strings) y `onValueChange` (callback que recibe el nuevo array de strings con los valores seleccionados). Cuando `value` está presente, tiene prioridad sobre `defaultValue`.
- **FR-004**: El componente DEBE aceptar la prop `label` (string) que se renderiza como título visible del grupo y se asocia semánticamente mediante `aria-labelledby`.
- **FR-005**: El componente DEBE aceptar la prop `isDisabled` (boolean) que deshabilita todos los Checkbox hijos del grupo, previniendo toda interacción y aplicando estilos visuales de estado deshabilitado a cada uno.
- **FR-006**: El componente DEBE aceptar la prop `orientation` con valores `"vertical"` (por defecto) y `"horizontal"` que controla la disposición visual de los Checkbox hijos (columna o fila respectivamente).
- **FR-007**: El componente DEBE aceptar la prop `isRequired` (boolean) que indica que al menos una selección es obligatoria. Cuando está activa, muestra un indicador visual (asterisco) junto al label y agrega `aria-required="true"` al grupo. El indicador visual debe ser visible y el atributo ARIA debe ser verificable por tests automatizados.
- **FR-008**: El componente DEBE aceptar la prop `isInvalid` (boolean) que aplica estilos visuales de error al grupo (usando tokens de color danger del design system). El estado visual debe ser medible por tests (color, clase BEM) y el estado ARIA debe ser verificable.
- **FR-009**: El componente DEBE aceptar la prop `description` (string) que se renderiza como texto auxiliar debajo del grupo y se asocia accesiblemente mediante `aria-describedby`. El texto debe ser visible y el atributo ARIA debe ser verificable por tests.
- **FR-010**: El componente DEBE aceptar la prop `color` con valores `"default"`, `"primary"`, `"secondary"`, `"success"`, `"warning"`, `"danger"`. El color se propaga a todos los Checkbox hijos del grupo, estableciendo el color semántico de forma unificada. El valor por defecto es `"primary"`. Los Checkbox hijos heredan el color del grupo a menos que el Checkbox individual defina su propio color explícitamente. El color debe ser medible por tests (clase BEM, token CSS) y verificable visualmente.
- **FR-011**: El componente DEBE usar la semántica de agrupación nativa, renderizando un contenedor con `role="group"` y `aria-labelledby` vinculado al label.
- **FR-012**: El componente DEBE ser navegable por teclado: el usuario puede usar Tab para moverse entre los Checkbox individuales del grupo.
- **FR-013**: El componente DEBE generar un `data-testid="ui-checkbox-group"` por defecto, y permitir que el consumidor lo sobrescriba mediante la prop `testId`. El testId debe ser verificable por tests automatizados.
- **FR-014**: El componente DEBE seguir la convención de clases CSS BEM: `ui-checkbox-group`, `ui-checkbox-group__label`, `ui-checkbox-group__wrapper`, `ui-checkbox-group__description`, `ui-checkbox-group--horizontal`, `ui-checkbox-group--disabled`, `ui-checkbox-group--invalid`, etc.
- **FR-015**: El componente DEBE usar exclusivamente tokens semánticos CSS (`--ui-*`) para todos sus estilos visuales. No se permite hardcodear colores, spacing ni radius. El uso de tokens debe ser verificable por inspección de CSS y tests.
- **FR-016**: El componente DEBE soportar la prop `className` para permitir extensión de estilos por el consumidor sin perder la apariencia base.
- **FR-017**: El componente DEBE incluir la directiva `"use client"` en su archivo index.ts para compatibilidad con Next.js App Router. La presencia de la directiva debe ser verificable por tests.
- **FR-018**: El componente DEBE respetar `prefers-reduced-motion` para cualquier transición visual. El soporte debe ser verificable por tests y por inspección de CSS.
- **FR-019**: El componente DEBE propagar el estado `isDisabled` del grupo a cada Checkbox hijo, de modo que un Checkbox dentro de un grupo deshabilitado se comporte como si su propia prop `isDisabled` fuera `true`.
- **FR-020**: El componente DEBE coordinar la prop `color` del grupo con los Checkbox hijos, de modo que los hijos heredan el color del grupo a menos que el Checkbox individual defina su propio color explícitamente.

### Entidades Clave

- **CheckboxGroup**: Componente contenedor principal. Agrupa múltiples componentes `Checkbox` y coordina su estado de selección. Sus atributos principales son: `defaultValue`, `value`, `onValueChange`, `label`, `isDisabled`, `orientation`, `isRequired`, `isInvalid`, `description`, `color`, `children`, `className`, `testId`.
- **Checkbox** (existente, spec 010): Componente hijo individual. Provee un `value` string que identifica la opción dentro del grupo. La interacción entre CheckboxGroup y Checkbox se coordina mediante React Context.

---

## 4. Criterios de Éxito *(obligatorio)*

### Resultados Medibles

- **SC-001**: Los usuarios pueden seleccionar y deseleccionar múltiples opciones del grupo en menos de 1 interacción por opción (un clic o pulsación de Space por cada checkbox).
- **SC-002**: Los valores por defecto (`defaultValue`) se reflejan correctamente al cargar el componente, sin necesidad de interacción del usuario.
- **SC-003**: El componente es completamente operable con teclado: los checkboxes del grupo son navegables con Tab y activables con Space.
- **SC-004**: Un lector de pantalla anuncia correctamente el nombre del grupo (label), su estado (required, disabled), la descripción y el estado individual de cada checkbox.
- **SC-005**: Las 2 orientaciones (vertical, horizontal) se aplican correctamente y los checkboxes se distribuyen según la orientación seleccionada.
- **SC-006**: Al deshabilitar el grupo, el 100% de los Checkbox hijos quedan inoperables visualmente y funcionalmente.
- **SC-007**: El callback `onValueChange` se invoca con el array correcto de valores seleccionados en cada interacción, sin valores duplicados ni faltantes.
- **SC-008**: El componente pasa la auditoría de accesibilidad axe-core sin violaciones de nivel A o AA.
- **SC-009**: Los tests unitarios alcanzan un mínimo de 60% de cobertura de código.
- **SC-010**: El indicador de campo requerido (asterisco) se muestra solo cuando `isRequired` está activo y hay un label visible.

---

## 5. Suposiciones

- El componente `Checkbox` (spec 010) ya está implementado y disponible para su uso como hijo del `CheckboxGroup`.
- La comunicación entre `CheckboxGroup` y sus hijos `Checkbox` se realizará mediante React Context, permitiendo que el grupo transmita estado y callbacks a los checkboxes hijos sin prop drilling.
- Los valores (`value`) de cada `Checkbox` hijo son strings únicos dentro del grupo. La unicidad es responsabilidad del consumidor.
- Los textos (label, description) son responsabilidad del consumidor (sin i18n en la librería).
- El sistema de design tokens existente ya provee los tokens de color, spacing y tipografía necesarios.
- El modo no controlado (`defaultValue` sin `value`) gestiona el estado internamente. Una vez que se provee `value`, el componente opera en modo controlado.
- El `CheckboxGroup` no implementa validación de formulario nativa (no interactúa con `<form>` ni con `setCustomValidity`). La validación es responsabilidad del consumidor usando las props `isInvalid` y `onValueChange`.

---

## 6. Dependencias

- Componente `Checkbox` (spec 010-checkbox-component) implementado y funcional.
- Tokens semánticos CSS existentes en `packages/ui/src/tokens/`.
- Infraestructura de build (tsup) y testing (Vitest, Playwright) ya configurada en el monorepo.
- No requiere dependencias externas nuevas (principio ZED).

---

## 7. Fuera de Alcance

- Estado indeterminado (indeterminate) a nivel de grupo — se evaluará en una especificación futura.
- Validación de formulario nativa (integración con `<form>`, `setCustomValidity`, libraries de formularios como react-hook-form o formik).
- Límite máximo de selecciones (máximo de opciones seleccionables) — se evaluará en una futura iteración si hay demanda.
- Personalización de tamaño (`size`) a nivel de grupo — los Checkbox hijos gestionan su propio tamaño individualmente.
- Personalización de radio de borde (`radius`) a nivel de grupo — los Checkbox hijos gestionan su propio radius individualmente.
- Animaciones complejas más allá de transiciones CSS básicas.
- Sub-agrupaciones (CheckboxGroup anidados).

### Edge Case Improvements & Terminology

- Añadir advertencia explícita: Si dos Checkbox hijos tienen el mismo value, el comportamiento es indefinido y se recomienda valores únicos. El consumidor debe validar unicidad.
- Añadir test para hijos no-Checkbox: El CheckboxGroup debe renderizar hijos no-Checkbox pero ignorarlos en la lógica de selección. Añadir tarea para testear este caso.
- Completar Complexity Tracking en plan.md: No hay desviaciones, sección puede marcarse como "Sin violaciones; estructura estándar aplicada".
- Estandarizar términos: Usar "CheckboxGroup" (sin espacio), "orientation" y "color" en todos los artefactos.

### Requisito de demostración en demo app

Todo componente nuevo debe tener:
- Un componente de demostración funcional y accesible en apps/demo/src/components/CheckboxGroupDemo.tsx
- Una página dedicada en apps/demo/src/pages/CheckboxGroupPage.tsx
- Una entrada única en el menú lateral (apps/demo/src/sidebar/index.tsx) y en apps/demo/src/App.tsx
  - Label: "CheckboxGroup"
  - Path: /checkboxgroup
  - Icono representativo (ej. 🟦)
- La página debe mostrar y referenciar el componente CheckboxGroup
