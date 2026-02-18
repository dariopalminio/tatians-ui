# Feature Specification: Extensión Sidebar - Modo Flotante Hover

**Feature Branch**: `feat/008-sidebar-hybrid-mode`  
**Created**: 2026-02-16  
**Status**: completed  
**Extends**: [007-layout-system](../007-layout-system/spec.md) - Sidebar component  
**Input**: User description: "Agregar modo flotante con hover al Sidebar existente - Inspirado en Notion.so, permite que el sidebar aparezca temporalmente al pasar el mouse sobre el área de colapso, sin desplazar el contenido"

## Context and Dependencies

**⚠️ IMPORTANTE**: Esta especificación EXTIENDE la implementación existente del Sidebar en el spec [007-layout-system](../007-layout-system/spec.md).

### Funcionalidad ya implementada en 007-layout-system:
- ✅ Sidebar colapsable (240px ↔ 64px) con animaciones suaves
- ✅ Botón de toggle/colapso con API controlada (collapsed/onCollapse)
- ✅ Contexto compartido (useLayoutContext) para coordinar con otros componentes
- ✅ Comportamiento responsive móvil (drawer con backdrop en < 768px)
- ✅ Tooltips en estado colapsado
- ✅ Integración con sistema de tokens CSS (--ui-sidebar-*)

### Funcionalidad NUEVA a implementar en este spec:
- 🆕 **Modo flotante hover**: Al pasar el mouse sobre el sidebar colapsado, se expande temporalmente flotando sobre el contenido sin desplazarlo
- 🆕 **Detección inteligente**: Solo en desktop (≥ 1024px), sin afectar el comportamiento táctil
- 🆕 **Delays configurables**: Control fino de tiempos de apertura y cierre del flotante

## Clarifications

### Session 2026-02-16

- Q: ¿Qué tratamiento visual debe aplicarse al sidebar flotante para indicar su estado elevado sobre el contenido? → A: Sombra prominente usando el token --ui-shadow-lg para reforzar la jerarquía visual y seguir patrones estándar de overlays flotantes

- Q: ¿Qué área exacta debe activar el modo flotante al pasar el mouse sobre el sidebar colapsado (64px)? → A: Todo el ancho visible del sidebar colapsado (64px completos) más un margen adicional de 8px hacia el contenido para mejorar la usabilidad

- Q: ¿Qué valor de z-index debe usar el sidebar flotante en relación con otros componentes del layout? → A: z-index: 50 mediante el token CSS --ui-sidebar-floating-z (valor intermedio, debajo de modales/overlays verdaderos pero sobre contenido normal)

- Q: ¿Qué técnica de posicionamiento CSS debe usar el sidebar flotante para superponerse al contenido? → A: position: fixed (relativo al viewport, independiente del scroll del contenido) por ser la opción más robusta para overlays

- Q: ¿Qué duración debe tener la animación de expansión/colapso del modo flotante? → A: 200ms para ofrecer el mejor balance entre fluidez perceptible y rapidez de respuesta

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Modo flotante con hover (Priority: P1)

**Como** usuario de escritorio que navega frecuentemente pero ya usa el sidebar colapsado (64px),
**quiero** que el sidebar se expanda temporalmente a su ancho completo al pasar el mouse sobre él,
**para** acceder rápidamente a la navegación completa sin tener que hacer clic para expandirlo permanentemente.

**Why this priority**: Esta es la funcionalidad NUEVA y única de este spec. El modo flotante diferencia al sidebar de la implementación básica del 007, proporcionando acceso rápido a navegación sin comprometer el espacio de contenido. Es la razón de existir de este feature.

**Independent Test**: Con el sidebar en estado colapsado (64px), pasar el mouse sobre el área del sidebar y mantener el cursor ahí. El sidebar debe expandirse flotando sobre el contenido (sin desplazar nada) mostrando las etiquetas completas. Al mover el mouse fuera, debe colapsar nuevamente tras un breve retraso.

**Acceptance Scenarios**:

1. **Given** el sidebar está colapsado (64px) y el usuario está en pantalla de escritorio (≥ 1024px), **When** el usuario pasa el mouse sobre el área de detección del sidebar (64px + 8px de margen = 72px total) y lo mantiene por 150ms, **Then** el sidebar se expande a su ancho completo (240px) en modo flotante con transición de 200ms usando position: fixed, z-index: 50, y sombra prominente (--ui-shadow-lg), superponiéndose al contenido sin desplazarlo
2. **Given** el sidebar flotante está expandido, **When** el usuario mueve el mouse dentro del área del sidebar expandido, **Then** el sidebar permanece expandido mientras el cursor esté dentro
3. **Given** el sidebar flotante está expandido y el usuario movió el cursor fuera del área del sidebar, **When** han pasado 300ms sin que el cursor vuelva, **Then** el sidebar vuelve a su estado colapsado (64px) con animación suave
4. **Given** el sidebar flotante está expandido, **When** el usuario hace clic en un elemento de navegación dentro del sidebar, **Then** se ejecuta la acción de navegación y el sidebar permanece en su estado base (colapsado, sin cambios en localStorage)
5. **Given** el sidebar flotante está expandido, **When** el usuario hace clic en cualquier área fuera del sidebar, **Then** el sidebar vuelve inmediatamente a su estado colapsado sin delay
6. **Given** el sidebar está COMPLETAMENTE EXPANDIDO (no colapsado, 240px persistente), **When** el usuario pasa el mouse sobre él, **Then** NO se activa el modo flotante (solo funciona desde estado colapsado)

---

### User Story 2 - Integración con comportamiento de colapso existente (Priority: P1)

**Como** usuario que alterna entre sidebar expandido y colapsado,
**quiero** que el modo flotante se integre perfectamente con el comportamiento de colapso existente del 007,
**para** tener una experiencia coherente sin comportamientos conflictivos o inesperados.

**Why this priority**: Crítico para mantener la coherencia del sistema. El modo flotante debe ser una mejora, no una complicación. Debe coexistir armónicamente con la funcionalidad existente del sidebar.

**Independent Test**: Realizar transiciones entre todos los estados: expandido → colapsado → flotante → colapsado → expandido, y verificar que cada transición es suave y predecible sin bugs visuales.

**Acceptance Scenarios**:

1. **Given** el sidebar está en modo flotante (hover activo), **When** el usuario hace clic en el botón de toggle/colapso, **Then** el sidebar se transforma de flotante a expandido persistente (240px), guardando el estado en localStorage
2. **Given** el sidebar está expandido persistentemente (240px), **When** el usuario hace clic en collapse, **Then** el sidebar se colapsa a 64px y el modo flotante queda disponible para el próximo hover
3. **Given** el sidebar está en modo flotante, **When** el usuario lo pone en hover Y hace clic en un ítem de navegación, **Then** el clic en navegación tiene prioridad: se ejecuta la acción y el sidebar vuelve a colapsado (NO se convierte en expandido persistente)
4. **Given** el sidebar está colapsado y el usuario inicia un hover, **When** durante el delay de apertura (150ms) el usuario hace clic en el toggle, **Then** el delay se cancela y el sidebar se expande directamente a modo persistente
5. **Given** hay una transición de colapso/expansión en progreso, **When** el usuario intenta activar el modo flotante con hover, **Then** el hover se ignora hasta que la transición actual complete, evitando conflictos de animación

---

### User Story 3 - Accesibilidad del modo flotante (Priority: P2)

**Como** usuario que navega con teclado o usa tecnología asistiva,
**quiero** que el modo flotante no interfiera con mi flujo de navegación por teclado,
**para** mantener una experiencia predecible y accesible sin comportamientos sorpresivos.

**Why this priority**: Mantiene el compromiso de la librería con WCAG 2.1 AA. El modo flotante es una mejora visual/mouse pero no debe degradar la experiencia de usuarios de teclado. Es P2 porque el comportamiento correcto es "no hacer nada" (más simple que implementar soporte de teclado).

**Independent Test**: Navegar con Tab hasta los elementos del sidebar colapsado, presionar Enter/Espacio para activar ítems, y verificar que el modo flotante nunca se activa por navegación de teclado (solo por mouse/hover). El sidebar debe expandirse persistentemente al hacer clic en el toggle con teclado.

**Acceptance Scenarios**:

1. **Given** el usuario navega con teclado (Tab), **When** enfoca cualquier elemento del sidebar colapsado, **Then** el modo flotante NO se activa (solo se muestran tooltips como en el 007)
2. **Given** el usuario está navegando con teclado y el sidebar está colapsado, **When** presiona Enter/Espacio en el botón de toggle, **Then** el sidebar se expande persistentemente (comportamiento del 007), sin pasar por modo flotante
3. **Given** el usuario tiene un lector de pantalla activo, **When** el sidebar está en estado colapsado, **Then** el lector anuncia los tooltips de los ítems (comportamiento del 007) y no menciona el modo flotante
4. **Given** el sidebar está en modo flotante por hover de mouse, **When** el usuario presiona Tab, **Then** el foco se mueve normalmente y el sidebar puede colapsarse por timeout si se pierde el hover (el Tab no interfiere con el estado flotante)

---

### User Story 4 - Configurabilidad de delays (Priority: P3)

**Como** desarrollador que integra la librería en una aplicación,
**quiero** poder configurar los delays de apertura y cierre del modo flotante mediante props,
**para** ajustar el comportamiento a las necesidades específicas de mi aplicación y usuarios.

**Why this priority**: Mejora la experiencia de desarrollo y flexibilidad, pero no es crítico para el funcionamiento. Los valores por defecto (150ms apertura, 300ms cierre) son apropiados para la mayoría de casos. Es P3 porque puede agregarse después del comportamiento core.

**Independent Test**: Configurar `<Sidebar collapsible hoverOpenDelay={0} hoverCloseDelay={500} />` y verificar que el sidebar se expande inmediatamente al hover y espera 500ms antes de colapsar al salir.

**Acceptance Scenarios**:

1. **Given** configuro `hoverOpenDelay={0}` en el Sidebar, **When** paso el mouse sobre el sidebar colapsado, **Then** se expande instantáneamente sin esperar 150ms
2. **Given** configuro `hoverCloseDelay={500}` en el Sidebar, **When** saco el mouse del sidebar flotante, **Then** espera 500ms antes de colapsar (en lugar de los 300ms por defecto)
3. **Given** configuro `hoverOpenDelay={300}` (valor alto), **When** paso rápidamente el mouse sobre el sidebar sin detenerme, **Then** el sidebar NO se expande (previene activaciones accidentales al pasar el mouse)
4. **Given** no especifico estas props, **When** uso el sidebar, **Then** utiliza valores por defecto razonables (150ms apertura, 300ms cierre) que funcionan para la mayoría de usuarios

---

### Edge Cases

- **¿Qué sucede si el usuario redimensiona la ventana mientras el sidebar está en modo flotante?**
  - Si cambia de desktop (≥ 1024px) a tablet/móvil (< 1024px): El modo flotante se desactiva inmediatamente y el sidebar vuelve a su estado base (colapsado o expandido según lo que estuviera antes del hover)
  - Si cambia dentro del rango desktop: El modo flotante continúa funcionando normalmente

- **¿Qué sucede si el usuario tiene el sidebar flotante abierto y hace clic en el botón de toggle?**
  - El sidebar se convierte inmediatamente de flotante a expandido persistente, guardando el estado "expandido" en localStorage (comportamiento definido en US2 escenario 1)

- **¿Qué sucede si el usuario tiene prefers-reduced-motion activado?**
  - Las transiciones de expansión/colapso del modo flotante se eliminan completamente (transition: none o duration: 0ms), heredando el comportamiento del 007 que respeta prefers-reduced-motion estableciendo transiciones a 0ms para máxima accesibilidad

- **¿Qué sucede si hay un scroll activo del contenido mientras el sidebar está flotando?**
  - El sidebar mantiene su posición fija flotante (position: fixed o absolute) sin interferir con el scroll del contenido principal

- **¿Qué sucede con el delay de cierre si el usuario mueve el mouse rápidamente dentro y fuera del sidebar?**
  - Cada vez que el mouse SALE del área del sidebar, se inicia un nuevo timer de 300ms
  - Si el mouse VUELVE antes de que expire el timer, el timer se cancela y el sidebar permanece expandido
  - Esto evita cierres prematuros durante movimientos rápidos de mouse

- **¿Qué sucede si el sidebar está en medio de una transición de colapso/expansión persistente cuando se activa un hover?**
  - El hover se ignora hasta que la transición actual termine, evitando conflictos de animación

- **¿Qué sucede en dispositivos táctiles que emulan hover (tablets híbridas)?**
  - El modo flotante se desactiva en breakpoints < 1024px independientemente de si hay capacidad hover, priorizando la simplicidad de interacción táctil

- **¿Qué sucede si el contenido del sidebar flotante es más alto que el viewport?**
  - El sidebar flotante tiene scroll interno (overflow-y: auto) heredado del comportamiento base del 007, sin afectar el scroll del contenido principal

## Requirements *(mandatory)*

### Functional Requirements

> **📌 Nota**: Los requisitos FR-001 a FR-020 (estados básicos, colapso, responsive móvil, accesibilidad base) ya están implementados en [007-layout-system](../007-layout-system/spec.md). Esta sección define ÚNICAMENTE los requisitos NUEVOS para el modo flotante hover.

#### Modo Flotante - Activación y Comportamiento

- **FR-101**: El sidebar DEBE soportar un nuevo estado "flotante" (además de expandido y colapsado ya implementados en 007) que se activa SOLO cuando el sidebar está en estado colapsado (oculto completamente) y el usuario pasa el mouse sobre el área de un botón flotante siempre visible (☰) o sobre el botón de apertura en el Topbar

- **FR-102**: El modo flotante DEBE estar disponible SOLO en viewports desktop (≥ 1024px), desactivándose automáticamente en tablets y móviles para respetar la interacción táctil

- **FR-102a**: Cuando el sidebar está colapsado, DEBE mostrarse un botón flotante siempre visible (32×32px) en la esquina superior izquierda (16px, 16px) con el ícono ☰, que sirve como punto de activación del hover

- **FR-102b**: El área de detección de hover DEBE ser de 80×80px (más amplia que el botón visible) para facilitar la activación sin necesidad de apuntar con precisión al botón pequeño

- **FR-103**: Al pasar el mouse sobre el botón flotante o el área de detección cuando el sidebar está colapsado, DEBE haber un delay configurable (por defecto 150ms) antes de expandir el sidebar en modo flotante, para prevenir activaciones accidentales al pasar el cursor rápidamente

- **FR-104**: Cuando el sidebar se expande en modo flotante, DEBE ocupar su ancho completo (240px o valor de --ui-sidebar-width) y DEBE posicionarse sobre el contenido principal usando position: fixed (relativo al viewport) sin desplazar ni el contenido ni otros componentes del layout. El sidebar colapsado también usa position: fixed para estar completamente fuera del flujo del layout, evitando el reajuste del contenido al activar/desactivar el modo flotante

- **FR-104a**: El sidebar flotante DEBE usar una sombra prominente (token --ui-shadow-lg) para indicar claramente su elevación sobre el contenido y reforzar la jerarquía visual

- **FR-104b**: El sidebar flotante DEBE usar un z-index de 50 (mediante token --ui-sidebar-floating-z) para posicionarse sobre el contenido normal pero debajo de modales y overlays verdaderos

- **FR-104c**: La transición de expansión/colapso del sidebar flotante DEBE tener una duración de 200ms (configurable mediante token --ui-sidebar-floating-transition-duration) para balance óptimo entre fluidez y rapidez

- **FR-105**: El sidebar flotante DEBE permanecer expandido mientras el cursor del mouse esté dentro del área del sidebar O sobre el botón flotante/área de detección (80×80px). El botón flotante se oculta automáticamente cuando el sidebar está en modo flotante para evitar superposición visual

- **FR-105a**: El botón de apertura del sidebar en el Topbar (visible cuando collapsed=true en desktop) DEBE también activar el modo flotante al hacer hover, usando los mismos handlers que el botón flotante, proporcionando dos puntos de activación para mejor UX

- **FR-106**: Cuando el cursor sale del área del sidebar flotante, DEBE haber un delay configurable (por defecto 300ms) antes de colapsar el sidebar, permitiendo que el usuario mueva el mouse sin cerrar prematuramente

- **FR-107**: Si durante el delay de cierre (300ms) el cursor vuelve al área del sidebar, el delay DEBE cancelarse y el sidebar DEBE permanecer expandido sin volver a colapsar

- **FR-108**: Al hacer clic en un elemento de navegación dentro del sidebar flotante, el sistema DEBE ejecutar la acción correspondiente y DEBE colapsar el sidebar inmediatamente (sin delay) sin modificar el estado persistente (no guardar en localStorage)

- **FR-109**: Al hacer clic fuera del área del sidebar flotante (en el contenido principal), el sidebar DEBE colapsar inmediatamente (sin delay de 300ms) para responder rápidamente a la intención del usuario

#### Integración con Estados Existentes

- **FR-110**: Si el sidebar está en modo flotante (expandido temporalmente) y el usuario hace clic en el botón de toggle/colapso, el sidebar DEBE transformarse de flotante a expandido persistente, guardando el estado "expandido" en localStorage

- **FR-111**: El modo flotante DEBE estar disponible SOLO cuando el sidebar está en estado colapsado persistente (64px); si el sidebar está expandido persistentemente (240px), el hover NO DEBE activar ningún comportamiento flotante

- **FR-112**: Si hay una transición de colapso/expansión persistente en progreso, el sistema DEBE ignorar eventos de hover hasta que la transición actual complete, evitando conflictos de animación

- **FR-113**: Durante el delay de apertura del modo flotante (150ms), si el usuario hace clic en el botón de toggle, el delay DEBE cancelarse y el sidebar DEBE expandirse directamente a modo persistente (con guardado en localStorage)

#### Accesibilidad y Teclado

- **FR-114**: El modo flotante NO DEBE ser activable mediante navegación de teclado (Tab, flechas, etc.); los usuarios de teclado DEBEN usar exclusivamente el botón de toggle para expandir/colapsar persistentemente

- **FR-115**: Cuando el usuario navega con teclado (Tab) hacia elementos del sidebar colapsado, el modo flotante NO DEBE activarse; en su lugar, DEBEN mostrarse tooltips según el comportamiento del 007

- **FR-116**: Los lectores de pantalla NO DEBEN anunciar el estado flotante; el sidebar DEBE reportarse como "colapsado" o "expandido" según su estado persistente, ignorando el estado flotante temporal

- **FR-117**: Si el sidebar está en modo flotante por hover de mouse y el usuario presiona Tab para navegar con teclado, el foco DEBE moverse normalmente y el sidebar PUEDE colapsarse por timeout si se pierde el hover (la navegación por teclado no debe interferir con el estado flotante)

#### Configuración y Personalización

- **FR-118**: El componente Sidebar DEBE aceptar una prop opcional `hoverOpenDelay` (tipo: number, en milisegundos, por defecto: 150) para controlar el tiempo de espera antes de expandir en modo flotante

- **FR-119**: El componente Sidebar DEBE aceptar una prop opcional `hoverCloseDelay` (tipo: number, en milisegundos, por defecto: 300) para controlar el tiempo de espera antes de colapsar al salir del hover

- **FR-120**: El componente Sidebar DEBE aceptar una prop opcional `enableFloatingMode` (tipo: boolean, por defecto: true) para permitir deshabilitar completamente el modo flotante si el desarrollador prefiere solo el comportamiento básico de toggle

- **FR-121**: Las transiciones del modo flotante (expansión/colapso) DEBEN respetar la preferencia `prefers-reduced-motion` del usuario, eliminando completamente las animaciones (transition: none o duration: 0ms) cuando esté activa, heredando el comportamiento del 007 que respeta esta preferencia mediante @media (prefers-reduced-motion: reduce)

#### Responsive y Breakpoints

- **FR-122**: En viewports < 1024px (tablets y móviles), el modo flotante DEBE estar completamente deshabilitado independientemente del valor de la prop `enableFloatingMode`

- **FR-123**: Si el viewport cambia de ≥ 1024px a < 1024px mientras el sidebar está en modo flotante, el sidebar DEBE colapsar inmediatamente y el modo flotante DEBE desactivarse

- **FR-124**: Si el viewport cambia de < 1024px a ≥ 1024px, el modo flotante DEBE activarse automáticamente (si enableFloatingMode=true) permitiendo que el sidebar responda a hover

#### Rendimiento y Edge Cases

- **FR-125**: Si el contenido del sidebar flotante es más alto que el viewport, el sidebar DEBE tener scroll interno (overflow-y: auto) heredado del comportamiento del 007, sin afectar el scroll del contenido principal

- **FR-126**: Durante el modo flotante, el scroll del contenido principal DEBE funcionar normalmente sin ser bloqueado por el sidebar flotante superpuesto

- **FR-127**: Los timers de delay (apertura y cierre) DEBEN limpiarse apropiadamente cuando el componente se desmonte o cuando el viewport cambie de tamaño, evitando memory leaks o comportamientos inesperados

- **FR-128**: Si múltiples eventos de hover ocurren rápidamente (usuario mueve mouse dentro/fuera repetidamente), el sistema DEBE manejar correctamente la cancelación y reinicio de timers sin causar parpadeos o estados inconsistentes

### Key Entities

> **📌 Nota**: Las entidades Sidebar, SidebarTrigger, SidebarClose, SidebarOverlay, y AppLayout ya están definidas e implementadas en [007-layout-system](../007-layout-system/spec.md). Esta sección define solo EXTENSIONES a entidades existentes.

- **Sidebar (extensión)**: Se agregan nuevas propiedades y estados:
  - **Estado flotante**: Nuevo estado temporal que indica que el sidebar está expandido por hover (no persistente)
  - **Botón flotante**: Botón siempre visible (32×32px en posición fija 16px, 16px) cuando collapsed=true, con ícono ☰
  - **Área de detección**: 80×80px centradaaround el botón flotante para facilitar activación
  - **Default collapsed**: El sidebar inicia colapsado por defecto (collapsed=true) para activar inmediatamente la experiencia del modo flotante
  - **hoverOpenDelay**: Prop configurable para controlar delay de apertura flotante (ms, por defecto 150)
  - **hoverCloseDelay**: Prop configurable para controlar delay de cierre flotante (ms, por defecto 300)  
  - **enableFloatingMode**: Prop boolean para habilitar/deshabilitar el modo flotante (por defecto true)
  - **Timers internos**: Manejo de timers para delays de apertura y cierre del modo flotante
  - **Estilos flotantes**: position: fixed, z-index: 50 (--ui-sidebar-floating-z), sombra --ui-shadow-lg, transición 200ms (--ui-sidebar-floating-transition-duration)
  - **Collapsed state**: Usa position: fixed con translateX(-100%) para estar completamente fuera del flujo del layout, evitando content shift

- **LayoutContext (extensión)**: Se agregan nuevos valores al contexto compartido:
  - **sidebarFloating**: Boolean que indica si el sidebar está actualmente en modo flotante (útil para que otros componentes reaccionen si es necesario)
  - **floatingModeEnabled**: Boolean que indica si el modo flotante está habilitado según viewport y configuración
  - **handleSidebarMouseEnter**: Handler expuesto para que otros componentes (como Topbar) puedan activar el floating mode
  - **handleSidebarMouseLeave**: Handler expuesto para que otros componentes puedan cancelar el floating mode
  - **setSidebarHoverHandlers**: Setter para que Sidebar registre sus handlers en el contexto (llamado internamente)

## Success Criteria *(mandatory)*

> **📌 Nota**: Los criterios de éxito SC-001 a SC-010 (funcionalidad básica del sidebar, colapso, responsive, accesibilidad base) ya están definidos e implementados en [007-layout-system](../007-layout-system/spec.md). Esta sección define ÚNICAMENTE criterios de éxito para el modo flotante hover.

### Measurable Outcomes

- **SC-101**: El modo flotante se activa correctamente en el 100% de los casos cuando el usuario mantiene el cursor sobre el sidebar colapsado por más de 150ms en viewports ≥ 1024px

- **SC-102**: El sidebar flotante se expande a su ancho completo (240px) en menos de 300ms desde que se cumple el delay de apertura (150ms), con una duración de transición de 200ms, proporcionando una experiencia fluida sin saltos visuales y con sombra prominente (--ui-shadow-lg) claramente visible

- **SC-103**: El sidebar flotante permanece expandido el 100% del tiempo que el cursor esté dentro del área del sidebar o sobre el área original colapsada (64px), sin colapsos prematuros

- **SC-104**: Cuando el cursor sale del sidebar flotante, este se colapsa exactamente después del delay configurado (300ms por defecto) con una precisión de ±50ms

- **SC-105**: Si el cursor vuelve al sidebar durante el delay de cierre (300ms), el timer se cancela correctamente en el 100% de los casos y el sidebar permanece expandido sin re-expandirse innecesariamente

- **SC-106**: Al hacer clic en un elemento de navegación dentro del sidebar flotante, la acción se ejecuta correctamente y el sidebar colapsa inmediatamente (< 50ms) sin delay en el 100% de los casos

- **SC-107**: El modo flotante NO se activa mediante navegación por teclado en el 100% de los casos, manteniendo la experiencia de teclado enfocada en el toggle persistente del 007

- **SC-108**: En viewports < 1024px, el modo flotante está completamente deshabilitado y los eventos de hover no causan ningún comportamiento flotante en el 100% de los casos

- **SC-109**: La transición entre modo flotante y modo expandido persistente (al hacer clic en toggle durante hover) ocurre suavemente sin parpadeos o glitches visuales en al menos el 95% de las pruebas

- **SC-110**: El estado persistente del sidebar (localStorage) NO se modifica por activaciones/desactivaciones del modo flotante, manteniéndose consistente con el comportamiento del 007 en el 100% de los casos

- **SC-111**: Los delays de apertura y cierre son configurables mediante props (`hoverOpenDelay`, `hoverCloseDelay`) y funcionan correctamente con valores de 0ms a 2000ms

- **SC-112**: El modo flotante puede deshabilitarse completamente mediante la prop `enableFloatingMode={false}`, revirtiendo al comportamiento exclusivo de toggle del 007

- **SC-113**: Durante eventos de hover rápidos y repetitivos (mouse dentro/fuera 5+ veces en 2 segundos), el sistema maneja correctamente los timers sin causar memory leaks o estados inconsistentes

- **SC-114**: El tiempo de desarrollo para integrar el modo flotante en un sidebar existente del 007 no supera los 30 minutos (cambiar prop collapsible a collapsible + floating props)

- **SC-115**: Los desarrolladores reportan una tasa de satisfacción mayor al 85% con el comportamiento del modo flotante (encuestas post-implementación evaluando intuitividad y utilidad)
