# Feature Specification: Sidebar Modo Icon

**Feature Branch**: `feat/021-sidebar-icon-mode`  
**Created**: 2026-03-05  
**Status**: Completed  
**Input**: User description: "idioma=es Analiza el archivo sidebar-icon-mode.md y crea un spec para terminar de implementar y ajustar la implementacion que ya existe del Sidebar modo icon"

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Navegacion util en modo compacto (Priority: P1)

**Como** persona usuaria en escritorio, 
**quiero** usar el sidebar en modo icono sin perder contexto,
**para** poder navegar rapidamente aun cuando el sidebar este colapsado.

**Why this priority**: Es el valor principal del modo icon: ahorrar espacio sin sacrificar navegabilidad.

**Independent Test**: Puede validarse dejando el sidebar en compacto y comprobando seleccion de item activo, tooltips, estado hover/focus y navegacion al destino.

**Acceptance Scenarios**:

1. **Given** el sidebar esta en modo icon y estado compacto en desktop, **When** la persona pasa el mouse por un item, **Then** el item muestra feedback visual de hover y tooltip legible con el nombre del destino.
2. **Given** el sidebar esta compacto y existe una ruta activa, **When** se renderiza el menu, **Then** el item correspondiente muestra estado activo perceptible (incluyendo barra lateral izquierda).
3. **Given** un item deshabilitado en modo compacto, **When** la persona intenta interactuar, **Then** el item mantiene estado disabled y no navega.

---

### User Story 2 - Expansion estable y sin parpadeo (Priority: P1)

**Como** persona usuaria en escritorio, 
**quiero** que el sidebar compacto se expanda de forma temporal al hover y permanente al click del boton de menu,
**para** evitar errores de interaccion y flickering.

**Why this priority**: La estabilidad de la expansion define la calidad percibida del modo icon y evita frustracion.

**Independent Test**: Puede validarse midiendo aperturas/cierres por hover y click, verificando que no haya parpadeos y que el colapso ocurra al salir del area.

**Acceptance Scenarios**:

1. **Given** el sidebar esta compacto en desktop, **When** la persona hace hover sobre el area del sidebar, **Then** el sidebar se expande temporalmente con un retardo de apertura dentro del rango esperado.
2. **Given** el sidebar esta expandido temporalmente por hover, **When** la persona sale del area del sidebar, **Then** colapsa automaticamente con un retardo de cierre dentro del rango esperado y sin oscilaciones visuales.
3. **Given** el sidebar esta compacto, **When** la persona pulsa el boton de menu, **Then** el sidebar se expande de forma persistente hasta que la persona pulse cerrar.
4. **Given** el sidebar esta expandido de forma persistente, **When** la persona pulsa el boton de cierre, **Then** vuelve al estado compacto.

---

### User Story 3 - Comportamiento responsivo coherente (Priority: P2)

**Como** persona usuaria en tablet y mobile, 
**quiero** que el modo icon se convierta automaticamente al modo overlay,
**para** una UX tactil adecuada.

**Why this priority**: Evita patrones de interaccion no aptos para tactil y mantiene coherencia entre breakpoints.

**Independent Test**: Puede validarse cambiando viewport a tablet y mobile y comprobando que no se apliquen interacciones de hover-expansion propias de desktop icon.

**Acceptance Scenarios**:

1. **Given** el layout esta en tablet o mobile, **When** el modo configurado es icon, **Then** el comportamiento efectivo pasa a overlay.
2. **Given** el comportamiento efectivo es overlay por breakpoint, **When** la persona interactua, **Then** no se activa expansion temporal por hover.

---

### User Story 4 - Integracion visual con topbar/content/footer (Priority: P3)

**Como** persona usuaria, 
**quiero** que la expansion del sidebar en modo icon mantenga la lectura del layout y transiciones suaves,
**para** completar la experiencia y reducir ruido visual en interacciones frecuentes.

**Why this priority**: Completa la experiencia y reduce ruido visual en interacciones frecuentes.

**Independent Test**: Puede validarse observando que en expansion de modo icon el layout se desplace de forma consistente y que las transiciones cumplan duracion/easing establecidos.

**Acceptance Scenarios**:

1. **Given** el sidebar se expande temporalmente en desktop, **When** aparece el panel expandido, **Then** se expande en flujo (push-like) y desplaza topbar/content/footer de forma consistente.
2. **Given** ocurre expansion o colapso, **When** termina la animacion, **Then** la duracion total queda dentro del rango definido y con easing consistente.

### Edge Cases

- Cambio rapido de hover dentro/fuera del sidebar en desktop: el estado final debe ser estable (sin loops de abrir/cerrar).
- Cambio de ruta mientras el sidebar esta temporalmente expandido: la seleccion activa debe actualizarse correctamente al nuevo destino.
- Cambio de breakpoint durante expansion temporal: el sidebar debe resolverse al modo efectivo del nuevo breakpoint sin estado intermedio inconsistente.
- Item con label largo en modo compacto: el tooltip debe seguir siendo legible y no truncar informacion critica.
- Combinacion de item activo + hover + focus: la jerarquia visual debe mantenerse clara y accesible.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST soportar dos estados visuales del sidebar en desktop cuando se usa modo icon: compacto (solo iconos) y expandido (icono + etiqueta).
- **FR-002**: El sistema MUST permitir expansion persistente desde estado compacto mediante accion explicita en el boton de menu y colapso persistente mediante boton de cierre.
- **FR-003**: El sistema MUST permitir expansion temporal por hover sobre el area del sidebar en desktop, con colapso automatico al salir del area.
- **FR-004**: El sistema MUST aplicar protecciones anti-flicker en expansion temporal con retardo configurable; los valores por defecto son apertura 150 ms y cierre 300 ms.
- **FR-005**: El sistema MUST mostrar tooltips en modo compacto para items sin texto visible.
- **FR-006**: El sistema MUST reflejar el estado activo de navegacion segun ruta actual, incluyendo indicador lateral destacado y estilo activo del item.
- **FR-007**: El sistema MUST aplicar estados visuales distinguibles para hover, active, focus y disabled en items de menu del sidebar.
- **FR-008**: El sistema MUST usar animaciones de expansion/colapso con duracion entre 200-250 ms y easing consistente.
- **FR-009**: El sistema MUST mantener anchos de sidebar coherentes con el sistema de diseno en estado compacto y expandido.
- **FR-010**: El sistema MUST expandirse en flujo en modo icon desktop (push-like), desplazando contenido y topbar de forma coherente.
- **FR-014**: El sistema MUST ocultar el boton de apertura de sidebar en Topbar cuando el modo efectivo sea `icon` en desktop.
- **FR-015**: El sistema MUST mostrar el boton `sidebar-icon-open-btn` dentro del Sidebar cuando este compacto y reemplazarlo por `sidebar-close-btn` cuando este expandido persistente.
- **FR-016**: El sistema MUST ocultar etiquetas del menu en estado compacto de icon y mostrarlas en estados expandidos (hover, focus o pinned).
- **FR-011**: El sistema MUST resolver modo efectivo por breakpoint de forma que icon se comporte como overlay en tablet y mobile.
- **FR-012**: El sistema MUST garantizar que en modo efectivo overlay no se active expansion temporal por hover.
- **FR-013**: El sistema MUST preservar accesibilidad de foco con outline visible en navegacion por teclado en ambos estados (compacto y expandido).

### Key Entities *(include if feature involves data)*

- **Sidebar Visual State**: Estado de presentacion del sidebar; atributos clave: `compacto`, `expandido temporal`, `expandido persistente`, `modo efectivo por breakpoint`.
- **Navigation Item State**: Estado de cada item de menu; atributos clave: `normal`, `hover`, `focus`, `active`, `disabled`, `tooltip visible/no visible`.
- **Interaction Timing Window**: Parametros de temporizacion de la UX; atributos clave: `delay apertura`, `delay cierre`, `duracion transicion`.

## Assumptions

- El comportamiento objetivo se aplica a instancias de layout que ya usan `Sidebar` y `Topbar` del sistema actual.
- Los labels de menu existen en la configuracion de navegacion y pueden reutilizarse como contenido de tooltip en modo compacto.
- El estado de ruta activa ya esta disponible desde el enrutador de la aplicacion consumidora.
- El alcance de esta especificacion se limita al modo icon y su degradacion a overlay por breakpoint, no redefine otros modos de sidebar.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: En pruebas de usuario sobre desktop, al menos 95% de interacciones de hover en modo icon se completan sin flicker perceptible.
- **SC-002**: El sidebar colapsa o expande con la duracion de transicion configurada (default 220 ms) en al menos 95% de transiciones medidas.
- **SC-003**: En validaciones funcionales de navegacion, 100% de las rutas del menu muestran estado activo correcto en compacto y expandido.
- **SC-004**: En pruebas de breakpoint (desktop/tablet/mobile), 100% de los casos de modo icon se resuelven al comportamiento esperado por dispositivo.
- **SC-005**: En pruebas de accesibilidad por teclado, 100% de items enfocables del sidebar muestran foco visible y accion consistente con su estado.
