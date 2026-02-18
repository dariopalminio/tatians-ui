# Feature Specification: Configuración de Tipo de Apertura del Sidebar

**Feature Branch**: `feat/009-sidebar-type-config`  
**Created**: 2026-02-17  
**Status**: completed  
**Extends**: [007-layout-system](../007-layout-system/spec.md) - Sidebar component, [008-sidebar-hybrid-mode](../008-sidebar-hybrid-mode/spec.md) - Floating hover mode  

## 1. Contexto y Propósito

El propósito de esta especificación es definir la implementación de una nueva funcionalidad en el componente Sidebar que permita configurar el tipo de apertura al hacer clic en el botón "Open sidebar" del Topbar. Actualmente, el comportamiento por defecto es que al hacer clic en "Open sidebar" el sidebar se expande desplazando el contenido a la derecha (modo push). La nueva funcionalidad permitirá configurar un nuevo tipo de apertura ("float") que hará que el sidebar se abra flotando sobre el contenido sin desplazar nada. Esta configuración se realizará a través de un nuevo parámetro que se agregará al componente Sidebar. El objetivo es ofrecer a los usuarios de la librería una mayor flexibilidad para adaptar el comportamiento del sidebar a sus necesidades específicas, sin afectar el comportamiento actual ni la experiencia de usuario existente.

Se aplican estándares de componentes de panel avanzado, estos modos representan:
* **Floating**: Modo flotante, el sidebar se superpone al contenido sin desplazarlo. Aparece temporalmente (por ejemplo, al hacer hover) .
* **Pinned**: Modo fijo/persistente, el sidebar está anclado y desplaza el contenido permanentemente. Se mantiene abierto hasta que el usuario lo cierra explícitamente .
* **Pinned Float**: Combinación, un estado híbrido donde el sidebar está anclado pero se comporta como flotante en ciertas condiciones (generalmente en responsive)

Este spec se enfoca exclusivamente en la configuración del tipo de apertura al hacer clic, sin modificar el comportamiento de hover ni el comportamiento móvil (drawer). El nuevo parámetro permitirá a los usuarios elegir entre el modo "push" (desplazando contenido) y el modo "float" (flotante) para la acción de clic, mientras que el hover seguirá funcionando como un modo flotante temporal (Floating) independientemente del tipo configurado.

## Contexto y Dependencias

**⚠️ IMPORTANTE**: Esta especificación EXTIENDE la implementación existente del Sidebar de los specs [007-layout-system](../007-layout-system/spec.md) y [008-sidebar-hybrid-mode](../008-sidebar-hybrid-mode/spec.md).

### Funcionalidad ya implementada:

**Del spec 007-layout-system:**
- ✅ Sidebar colapsable con animaciones suaves
- ✅ Botón "Open sidebar" en el Topbar que al hacer clic expande el sidebar desplazando el contenido (modo push)
- ✅ API controlada (collapsed/onCollapse) para manejo de estado
- ✅ Contexto compartido (useLayoutContext) para coordinar Sidebar ↔ Topbar
- ✅ Comportamiento responsive móvil (drawer con backdrop y focus trap)

**Del spec 008-sidebar-hybrid-mode:**
- ✅ Modo flotante por hover: al pasar el mouse sobre el sidebar colapsado, se expande temporalmente flotando sobre el contenido
- ✅ Detección inteligente: solo en desktop (≥ 1024px)
- ✅ Delays configurables: `hoverOpenDelay` (150ms) y `hoverCloseDelay` (300ms)
- ✅ Transición guard de 300ms para evitar conflictos de animación

### Funcionalidad NUEVA a implementar en este spec:
- 🆕 **Parámetro tipo de apertura**: Nuevo parámetro que define cómo se abre el sidebar al hacer clic en el botón "Open sidebar" del Topbar
- 🆕 **Tipo "push" (actual)**: Al hacer clic, el sidebar se expande desplazando el contenido a la derecha (comportamiento existente, valor por defecto)
- 🆕 **Tipo "float"**: Al hacer clic, el sidebar se abre en modo flotante superponiéndose al contenido sin desplazar nada

### Comportamiento que NO debe cambiar:
- ❌ **Hover**: El comportamiento de hover del spec 008 NO se modifica. El hover sigue funcionando igual independientemente del tipo configurado
- ❌ **Mobile**: El comportamiento del drawer móvil NO se modifica
- ❌ **Animaciones**: Las transiciones existentes NO cambian
- ❌ **Close button**: El botón de cerrar dentro del sidebar sigue funcionando igual

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Apertura tipo "push" (comportamiento actual por defecto) (Priority: P1)

**Como** usuario de la librería que ya utiliza el Sidebar,
**quiero** que el comportamiento actual de clic en "Open sidebar" se mantenga cuando el tipo es "push",
**para** asegurar retrocompatibilidad total sin afectar implementaciones existentes.

**Why this priority**: La retrocompatibilidad es la prioridad más alta. Ninguna implementación existente debe romperse al agregar esta nueva funcionalidad. El tipo "push" debe ser el valor por defecto.

**Independent Test**: Sin especificar ningún parámetro nuevo, el sidebar debe comportarse exactamente igual que antes: al hacer clic en "Open sidebar" se expande desplazando el contenido.

**Acceptance Scenarios**:

1. **Given** el sidebar está colapsado y NO se ha especificado ningún tipo de apertura, **When** el usuario hace clic en el botón "Open sidebar" del Topbar, **Then** el sidebar se expande a su ancho completo desplazando el contenido a la derecha (comportamiento idéntico al actual)
2. **Given** el sidebar está colapsado y el tipo de apertura está configurado explícitamente como "push", **When** el usuario hace clic en el botón "Open sidebar", **Then** el sidebar se expande desplazando el contenido, exactamente igual que si no se hubiera especificado ningún tipo
3. **Given** el sidebar está expandido en modo "push", **When** el usuario hace clic en el botón de cerrar del sidebar, **Then** el sidebar se colapsa normalmente
4. **Given** el sidebar está configurado como tipo "push", **When** el usuario pasa el mouse sobre el sidebar colapsado (con floating mode habilitado), **Then** el hover funciona exactamente igual que antes (modo flotante temporal sin desplazar contenido)

---

### User Story 2 - Apertura tipo "float" (nueva funcionalidad) (Priority: P1)

**Como** usuario de la librería que quiere que al hacer clic en "Open sidebar" este se abra sin desplazar el contenido,
**quiero** poder configurar el tipo de apertura como "float",
**para** que el sidebar se abra en modo flotante (superpuesto al contenido) al hacer clic, manteniendo el contenido en su posición original.

**Why this priority**: Esta es la funcionalidad central y nueva de este spec. El tipo "float" permite abrir el sidebar por clic sin desplazar el contenido, ofreciendo una experiencia visual diferente al "push". La implementación del tipo "float" es el objetivo principal de esta especificación y es la misma que ya existe para el comportamiento del hover sobre el botón de apertura. La diferencia radica en que en tipo "float" fijo al salir el mouse del sidebar este no se cierra, se mantiene abierto hasta hacer clic en el cierre.

**Independent Test**: Configurar el sidebar con tipo "float", verificar que al hacer clic en "Open sidebar" el sidebar se abre flotando sobre el contenido sin mover nada.

**Acceptance Scenarios**:

1. **Given** el sidebar está colapsado y el tipo de apertura está configurado como "float", 
**When** el usuario hace clic en el botón "Open sidebar" del Topbar, 
**Then** el sidebar se expande a su ancho completo superponiéndose al contenido (sin desplazar nada), visualmente idéntico al modo flotante por hover (con sombra, z-index elevado)

2. **Given** el sidebar está abierto en modo "float" (por clic), 
**When** el usuario hace clic en el botón de cerrar dentro del sidebar, 
**Then** el sidebar se cierra (colapsa) y el contenido continúa sin haberse desplazado

3. **Given** el sidebar está abierto en modo "float" (por clic), 
**When** el usuario hace clic fuera del sidebar (en el backdrop o en el contenido), 
**Then** el sidebar se cierra inmediatamente

4. **Given** el sidebar está abierto en modo "float" (por clic), 
**When** el usuario hace clic en un elemento de navegación dentro del sidebar, 
**Then** se ejecuta la navegación y el sidebar se cierra automáticamente

5. **Given** el sidebar está abierto en modo "float" (por clic), 
**When** el usuario presiona la tecla Escape, 
**Then** el sidebar se cierra

6. **Given** el sidebar está configurado como tipo "float", 
**When** el usuario pasa el mouse sobre el sidebar colapsado (con floating mode habilitado), 
**Then** el hover funciona exactamente igual que antes — NO cambia por el tipo configurado

---

### User Story 3 - Coherencia visual entre modos flotantes (Priority: P2)

**Como** usuario final que interactúa con el sidebar,
**quiero** que la apariencia del sidebar flotante sea consistente sin importar si se abrió por clic (tipo "float") o por hover,
**para** tener una experiencia visual coherente y predecible.

**Why this priority**: La coherencia visual es importante para la calidad de la experiencia pero no bloquea la funcionalidad principal.

**Independent Test**: Abrir el sidebar en tipo "float" por clic y comparar visualmente con la apertura por hover — deben verse idénticos (misma posición, sombra, y overlay).

**Acceptance Scenarios**:

1. **Given** el sidebar está configurado como tipo "float", 
**When** el sidebar se abre por clic vs por hover, 
**Then** la apariencia visual del sidebar expandido es idéntica en ambos casos (misma sombra, mismo z-index, misma posición)

2. **Given** el sidebar está abierto en modo "float" por clic, 
**When** se muestra el backdrop transparente detrás, 
**Then** el backdrop es idéntico al que se muestra en el modo flotante por hover

---

### User Story 4 - Accesibilidad del tipo de apertura (Priority: P2)

**Como** usuario que navega con teclado o lector de pantalla,
**quiero** que ambos tipos de apertura sean igualmente accesibles,
**para** no tener limitaciones según el modo configurado.

**Why this priority**: La accesibilidad es esencial para cumplir con WCAG 2.1 AA pero no introduce funcionalidad nueva, solo asegura que los tipos sean equitativos.

**Independent Test**: Navegar usando solo teclado con cada tipo de apertura y verificar que la experiencia es equivalente.

**Acceptance Scenarios**:

1. **Given** el sidebar está configurado como tipo "float" y el usuario navega con teclado, 
**When** el usuario activa el botón "Open sidebar" con Enter/Space, 
**Then** el sidebar se abre en modo flotante y el foco se mueve al primer elemento interactivo del sidebar

2. **Given** el sidebar está abierto en modo "float", 
**When** el usuario presiona Escape, 
**Then** el sidebar se cierra y el foco retorna al botón "Open sidebar"
3. **Given** el sidebar está abierto en modo "float", 
**When** un lector de pantalla anuncia el sidebar, 
**Then** comunica correctamente que es una región de navegación abierta

### Edge Cases

- ¿Qué sucede si el tipo de apertura cambia dinámicamente mientras el sidebar está abierto? El sidebar debe cerrarse primero y el nuevo tipo aplica en la próxima apertura.
- ¿Qué sucede si el usuario hace hover (abre flotante) y luego clic en el botón "Open sidebar" con tipo "push"? El sidebar pasa de flotante a expandido persistente desplazando el contenido (el clic siempre respeta el tipo configurado).
- ¿Qué sucede si el usuario hace hover (abre flotante) y luego clic en el botón "Open sidebar" con tipo "float"? El sidebar permanece abierto en modo flotante pero ahora está "fijado" por el clic — no se cierra al mover el mouse fuera. Se cierra con el botón de cerrar, backdrop, Escape o clic en navegación.
- ¿Qué sucede si se pasa un valor inválido al parámetro de tipo? El sistema debe usar el valor por defecto ("push") y mostrar una advertencia en desarrollo.
- ¿Qué sucede en mobile? El parámetro de tipo NO afecta el comportamiento móvil. En mobile siempre se abre como drawer independientemente del tipo.
- ¿Qué sucede durante una transición de animación? Si el sidebar está en transición, el clic en "Open sidebar" debe esperar a que termine la transición antes de aplicar la apertura del tipo configurado (respetar el transition guard existente).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El Sidebar DEBE aceptar un nuevo parámetro que permita configurar el tipo de apertura al hacer clic en "Open sidebar"
- **FR-002**: El parámetro DEBE soportar dos valores: uno que abre el sidebar desplazando el contenido ("push") y otro que lo abre flotando sobre el contenido ("float")
- **FR-003**: El valor por defecto del parámetro DEBE ser "push" para garantizar retrocompatibilidad total con implementaciones existentes
- **FR-004**: Cuando el tipo es "push", el comportamiento al hacer clic en "Open sidebar" DEBE ser idéntico al comportamiento actual — expandir el sidebar desplazando el contenido
- **FR-005**: Cuando el tipo es "float", al hacer clic en "Open sidebar" el sidebar DEBE abrirse en modo flotante sin desplazar el contenido, usando el mismo estilo visual que el modo flotante por hover (sombra, z-index, posicionamiento)
- **FR-006**: El comportamiento de hover (funcionalidad del spec 008) NO DEBE modificarse en absoluto. El hover funciona igual independientemente del tipo configurado
- **FR-007**: El comportamiento mobile (drawer) NO DEBE modificarse. El tipo de apertura aplica exclusivamente al modo desktop
- **FR-008**: El sidebar abierto en modo "float" por clic DEBE cerrarse al: hacer clic en el botón de cerrar, hacer clic fuera del sidebar (backdrop), presionar Escape, o hacer clic en un elemento de navegación
- **FR-009**: La apariencia visual del sidebar en modo "float" (por clic) DEBE ser idéntica a la del modo flotante por hover
- **FR-010**: Si se pasa un valor inválido al parámetro de tipo, el sistema DEBE usar "push" como fallback y mostrar una advertencia en modo desarrollo
- **FR-011**: Si el tipo cambia dinámicamente mientras el sidebar está abierto, el sidebar DEBE cerrarse primero y aplicar el nuevo tipo en la próxima apertura
- **FR-012**: El nuevo parámetro DEBE ser compatible con la navegación por teclado — activar el botón "Open sidebar" con Enter/Space DEBE respetar el tipo configurado

### Key Entities

- **Tipo de Apertura (Open Type)**: Configuración que determina cómo se abre el sidebar al hacer clic en el botón "Open sidebar". Define si el contenido se desplaza ("push") o no ("float"). Solo aplica al clic, no al hover ni al mobile.
- **Sidebar**: Componente de navegación lateral que acepta el nuevo parámetro de tipo de apertura. Coordina con el Topbar a través del contexto compartido.
- **Topbar**: Componente de cabecera que renderiza el botón "Open sidebar". Debe comunicar el tipo de apertura configurado al ejecutar la acción de clic.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un usuario puede configurar el tipo de apertura del sidebar y al hacer clic en "Open sidebar" este se abre según el tipo seleccionado en menos de 1 segundo
- **SC-002**: Las implementaciones existentes que no utilizan el nuevo parámetro funcionan idénticamente a como lo hacían antes (cero regresiones)
- **SC-003**: El comportamiento de hover funciona igual antes y después de implementar el nuevo parámetro, verificable con los tests e2e existentes de floating mode
- **SC-004**: El sidebar en modo "float" por clic se cierra correctamente con cualquiera de los 4 mecanismos de cierre (botón cerrar, backdrop, Escape, clic en navegación) en el 100% de los intentos
- **SC-005**: La experiencia es idéntica con teclado vs mouse para ambos tipos de apertura (WCAG 2.1 AA)
- **SC-006**: El comportamiento mobile no cambia al configurar cualquier tipo de apertura, verificable con tests e2e existentes

## Assumptions

- El parámetro de tipo de apertura será una prop del componente Sidebar del tipo string union ("push" | "float"), siguiendo los patrones de API existentes del componente
- El valor por defecto será "push" para garantizar retrocompatibilidad sin necesidad de cambios en implementaciones existentes
- El modo flotante por clic reutilizará los estilos CSS y la lógica visual del modo flotante por hover existente (spec 008), solo variará el mecanismo de activación (clic vs hover)
- El sidebar en modo "float" por clic NO se cerrará al mover el mouse fuera — a diferencia del hover, el clic indica intención explícita del usuario de mantener el sidebar abierto
- Los delays de hover (`hoverOpenDelay`, `hoverCloseDelay`) no aplican al modo "float" por clic, ya que el clic es una acción instantánea
- El Topbar necesitará saber el tipo de apertura configurado para ajustar el comportamiento del botón "Open sidebar" — esto se comunicará a través del contexto compartido existente (LayoutContext)
