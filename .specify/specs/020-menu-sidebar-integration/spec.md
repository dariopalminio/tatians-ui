# Feature Specification: Menu Sidebar Integration

**Feature Branch**: `feat/020-menu-sidebar-integration`  
**Created**: 2026-03-04  
**Status**: Completed  
**Input**: User description: "Analiza los archivos assets/diagrams/menu-draft.md y doc/architecture/menu-system.md y crea un spec para implementar el componente Menu, y poder luego ser mostrado y usado en el Sidebar actual de la demo app"

## Clarifications

### Session 2026-03-04

- Q: Para `collapsed = true`, como debe abrirse el submenu contextual de un item raiz? → A: Click/Enter abre-cierra; hover solo resalta (sin abrir).
- Q: Si el consumidor pasa a la vez `selectedKeys` y `defaultSelectedKeys` (o `openKeys` y `defaultOpenKeys`), que regla debe aplicar el componente? → A: Priorizar props controladas (`selectedKeys`/`openKeys`) e ignorar `default*`.
- Q: Respecto a `mode`, que alcance debe quedar en esta feature `020`? → A: Implementar solo `inline` en `020`, y dejar `vertical/horizontal` como futuras features.
- Q: Para la semantica accesible del Sidebar Menu en esta feature, que enfoque cerramos? → A: Usar semantica de navegacion (`nav`, `ul`, `li`, `a/button`) con `aria-expanded`, `aria-current`, `aria-controls`.
- Q: Si el arbol de `items` trae claves duplicadas, que comportamiento cerramos para esta feature? → A: Ignorar items duplicados posteriores y emitir warning de desarrollo.
- Q: Que capacidades de navegacion deben ser obligatorias en esta feature? → A: Debe soportar navegacion programatica y `href`.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Navegacion jerarquica en sidebar (Priority: P1)

**Como** usuario de la demo, 
**quiero** navegar por opciones de primer nivel y submenus desde el sidebar,
**para** llegar rapidamente a la seccion deseada sin perder contexto visual de donde estoy.

**Why this priority**: Es la capacidad principal del componente Menu y entrega valor inmediato para uso real dentro del sidebar.

**Independent Test**: Puede probarse cargando la demo con un arbol de menu de multiples niveles, navegando entre elementos y verificando seleccion, expansion y estados visuales sin depender de otras mejoras.

**Acceptance Scenarios**:

1. **Given** un menu en modo inline con elementos y submenus, **When** el usuario hace click en una opcion navegable, **Then** la opcion queda marcada como activa y se dispara el evento de seleccion con la clave correspondiente.
2. **Given** un submenu cerrado en modo inline, **When** el usuario activa su etiqueta, **Then** el submenu se expande mostrando sus hijos con transicion visual y estado abierto identificable.
3. **Given** un submenu abierto en modo inline, **When** el usuario activa otro submenu del mismo nivel, **Then** el primero se cierra y solo queda uno abierto en ese nivel.

---

### User Story 2 - Accesibilidad y teclado (Priority: P2)

**Como** usuario que navega con teclado o tecnologias de asistencia, 
**quiero** operar todo el menu sin mouse,
**para** comprender estructura, estado y elemento actual de forma clara.

**Why this priority**: Garantiza uso inclusivo y cumplimiento de expectativas de accesibilidad para componentes base del design system.

**Independent Test**: Puede probarse con teclado y lector de pantalla sobre una demo con menu completo, verificando foco, lectura de estados y activacion de acciones.

**Acceptance Scenarios**:

1. **Given** el foco en un elemento de menu, **When** el usuario usa flechas direccionales, Enter y Escape segun corresponda, **Then** el foco y la expansion cambian de forma predecible sin bloquear la navegacion.
2. **Given** elementos con estado abierto, activo, grupo y separador, **When** se inspecciona su semantica accesible, **Then** exponen roles y atributos de estado coherentes con su funcion.
3. **Given** un elemento deshabilitado, **When** el usuario intenta activarlo con teclado o click, **Then** no se ejecuta accion ni cambia el estado seleccionado.

---

### User Story 3 - Integracion controlada con routing (Priority: P3)

**Como** consumidor del componente en la demo, 
**quiero** controlar seleccion/apertura por props y reaccionar a eventos,
**para** integrarlo con mi logica de navegacion declarativa o programatica.

**Why this priority**: Asegura reutilizacion del componente en diferentes contextos y reduce acoplamiento con una libreria de routing especifica.

**Independent Test**: Puede probarse montando el menu en modo controlado, actualizando estado externo y verificando que el menu refleja cambios y emite callbacks esperados.

**Acceptance Scenarios**:

1. **Given** el menu configurado con estado controlado de seleccion y apertura, **When** el estado externo cambia, **Then** la UI refleja ese estado sin inconsistencias.
2. **Given** un item con destino navegable, **When** el usuario lo activa, **Then** el menu expone informacion suficiente para que el consumidor ejecute navegacion programatica o por enlace.
3. **Given** renderizado inicial en servidor y posterior hidratacion, **When** se carga la pagina, **Then** no aparecen diferencias visibles de estado entre servidor y cliente.

### Edge Cases

- Arbol vacio: el menu se renderiza sin errores y muestra estado vacio no interactivo.
- Claves duplicadas en items: el sistema ignora las ocurrencias posteriores de la misma clave y emite warning en entorno de desarrollo.
- `selectedKeys` o `openKeys` referencian claves inexistentes: se ignoran esas claves sin romper interaccion del resto.
- Sidebar colapsado con submenu activo: solo se muestran items raiz y el acceso a hijos se mantiene disponible mediante interaccion contextual.
- Estructuras profundas (3+ niveles): la indentacion y navegacion por teclado se mantienen consistentes por nivel.
- Item con `href` y callback de seleccion simultaneos: ambos comportamientos se respetan sin duplicar navegacion no deseada.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema MUST permitir definir el menu mediante una estructura serializable en arbol con claves unicas estables por item.
- **FR-001a**: Si existen claves duplicadas, el sistema MUST conservar la primera ocurrencia por clave e ignorar las siguientes en el mismo arbol de items.
- **FR-001b**: Ante claves duplicadas, el sistema MUST emitir un warning en entorno de desarrollo para facilitar correccion de configuracion.
- **FR-002**: El sistema MUST soportar los tipos de item: opcion navegable, submenu, grupo y separador, con comportamiento diferenciado para cada tipo.
- **FR-003**: El sistema MUST operar en modo inline como arbol vertical expandible/colapsable.
- **FR-003a**: Esta feature MUST implementar unicamente el modo `inline`.
- **FR-003b**: Los modos `vertical` y `horizontal` MUST quedar explicitamente fuera de alcance para esta feature y documentados para futuras iteraciones.
- **FR-004**: El sistema MUST aplicar regla de acordeon por nivel en modo inline, manteniendo como maximo un submenu abierto por cada nivel hermano.
- **FR-005**: El sistema MUST soportar uso no controlado y controlado para seleccion y apertura.
- **FR-005a**: Cuando coexistan props controladas y no controladas para el mismo estado, el sistema MUST priorizar props controladas (`selectedKeys` y/o `openKeys`).
- **FR-005b**: Cuando se provean props controladas para un estado, el sistema MUST ignorar las props `default*` equivalentes para ese estado.
- **FR-006**: El sistema MUST emitir eventos de interaccion para seleccion y cambios de apertura con informacion suficiente para que el consumidor ejecute navegacion.
- **FR-007**: El sistema MUST permitir items navegables mediante un campo `href` declarativo para integracion con rutas sin acoplarse a un motor de navegacion especifico.
- **FR-007a**: Cuando un item incluya `href`, el sistema MUST renderizar un elemento navegable semantico (`a`) con ese destino.
- **FR-008**: El sistema MUST permitir disparar navegacion programatica a partir de la interaccion del usuario con los items mediante eventos de salida para el consumidor.
- **FR-009**: El sistema MUST soportar estado `collapsed` donde solo se muestran items de nivel raiz y los submenus se acceden de forma contextual.
- **FR-009a**: En estado `collapsed`, el submenu contextual MUST abrir y cerrar solo mediante click o Enter sobre el item raiz enfocado/activado.
- **FR-009b**: En estado `collapsed`, el hover MUST limitarse a feedback visual y MUST NOT abrir submenus.
- **FR-010**: El sistema MUST representar estados visuales distinguibles para default, hover, active, focus, disabled y open.
- **FR-011**: El sistema MUST identificar visualmente el elemento activo para facilitar orientacion dentro del sidebar.
- **FR-012**: El sistema MUST implementar navegacion por teclado con flechas direccionales y tecla Enter, incluyendo gestion correcta de foco.
- **FR-013**: El sistema MUST exponer semantica accesible con roles y atributos de estado apropiados para menu, items, grupos, separadores y expansion.
- **FR-013a**: La semantica base MUST usar estructura de navegacion (`nav`, `ul`, `li`) con elementos interactivos `a` o `button` segun corresponda.
- **FR-013b**: El sistema MUST exponer `aria-expanded`, `aria-current` y `aria-controls` en los elementos aplicables.
- **FR-013c**: El patron ARIA estricto `role="menu"`/`menuitem` MUST quedar fuera de alcance en esta feature de navegacion de sidebar.
- **FR-014**: El sistema MUST evitar dependencias en APIs de navegador durante renderizado inicial para garantizar compatibilidad SSR e hidratacion limpia.
- **FR-015**: El sistema MUST ser compatible con temas claro y oscuro manteniendo contraste y legibilidad de estados.
 - **FR-016**: El sistema MUST poder mostrarse y utilizarse dentro del Sidebar actual de la demo app como ejemplo funcional completo.
 **FR-017**: El sistema MUST aceptar una prop opcional `testId` en `Menu` y en elementos interactivos relevantes para habilitar testing E2E estable.
 **FR-017a**: Si el consumidor no provee `testId`, el sistema MUST generar `data-testid` por defecto con patron predecible (`ui-menu`, `ui-menu-item-{key}`, `ui-menu-toggle-{key}`), evitando colisiones.
 **FR-017b**: El sistema MUST renderizar `data-testid` en el DOM de elementos interactivos (items navegables y toggles de submenu).

### Key Entities *(include if feature involves data)*

- **MenuItem**: Nodo del arbol de navegacion con clave, etiqueta, estado (habilitado/deshabilitado), tipo de item y metadatos de destino navegable incluyendo `href` opcional.
- **MenuTree**: Estructura jerarquica de `MenuItem` que define relaciones padre-hijo y orden visual del menu.
- **MenuState**: Estado observable del menu (seleccion actual, submenus abiertos, colapsado expandido, foco actual).
- **MenuInteraction**: Evento de usuario emitido por el menu con datos de clave objetivo, ruta jerarquica y accion ejecutada.
- **SidebarMenuBinding**: Configuracion de integracion entre el menu y el sidebar de la demo para sincronizar visualizacion, seleccion y colapso.

## Assumptions

- La primera entrega implementa exclusivamente el modo inline para cubrir el uso en sidebar; otros modos quedan fuera de este alcance.
- El sidebar de la demo ya provee espacio para renderizar el menu y solo requiere conectar configuracion y estados.
- Los consumidores proporcionaran claves unicas y estables en los items.
- La navegacion real (cambio de vista) sera responsabilidad del consumidor a traves de callbacks o destinos declarativos.
- El criterio de accesibilidad se valida sobre interacciones de teclado y semantica expuesta en el DOM renderizado.

## Dependencies

- Definicion y disponibilidad de una estructura de items representativa para la demo del sidebar.
- Disponibilidad de rutas o destinos navegables en la demo para validar seleccion y activacion.
- Tokens visuales existentes del sistema para estados de foco, activo, hover, disabled y modos claro/oscuro.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100% de las rutas de navegacion definidas en el sidebar demo puede alcanzarse usando solo interaccion con el Menu.
- **SC-002**: Al menos el 95% de intentos de usuarios de prueba completa una navegacion a un item anidado (2+ niveles) en menos de 10 segundos.
- **SC-003**: El 100% de escenarios de teclado definidos para flechas y Enter se ejecuta sin bloqueo ni perdida de foco.
- **SC-004**: El 100% de items activos, abiertos y deshabilitados presenta estados visuales distinguibles en tema claro y oscuro.
- **SC-005**: Durante pruebas de renderizado en servidor e hidratacion, no se observan discrepancias funcionales en seleccion/apertura respecto al estado inicial esperado.
