# Especificación de Feature: Sistema de Layout (LayoutSystem)

**Feature Branch**: `feat/007-layout-system`  
**Creado**: 15 de febrero de 2026  
**Estado**: Completed  
**Input**: "Spec: Sistema de Layout (LayoutSystem) - Componentes de layout predefinidos (AppLayout, Sidebar, Topbar, Content, Footer) para estructurar rápidamente interfaces de aplicación"

## Context and Purpose
Esta especificación define la implementación de un sistema de Layout con componentes de layout predefinidos (AppLayout, Sidebar, Topbar, Content, Footer) que le permitan a los desarrolladores estructurar rápidamente la interfaz de aplicaciones siguiendo un patrón común, para que se puedan centrar en la lógica de negocio sin tener que crear la estructura desde cero cada vez.

## Escenarios de Usuario y Pruebas *(obligatorio)*

### Historia de Usuario 1 - Estructura Básica de Layout (Prioridad: P1)

**Como** desarrollador que construye una aplicación web, 
**quiero** un componente `AppLayout` que sirva como contenedor raíz y un componente `Content` para el área de contenido principal, 
**para** poder establecer rápidamente la estructura base de mi aplicación sin escribir CSS personalizado.

**Por qué esta prioridad**: Es el núcleo mínimo viable. Sin estos dos componentes, no hay estructura de layout. Representan la funcionalidad más básica que debe existir para que el sistema sea útil.

**Prueba Independiente**: Se puede probar completamente renderizando `<AppLayout><Content>Hola Mundo</Content></AppLayout>` y verificando que el contenido se muestra correctamente con el espaciado y estilos apropiados. Entrega valor inmediato: una estructura de layout funcional.

**Escenarios de Aceptación**:

1. **Dado** que soy un desarrollador implementando una nueva aplicación, **Cuando** importo `AppLayout` y `Content` y los uso en mi aplicación, **Entonces** obtengo un contenedor que ocupa todo el viewport con el área de contenido correctamente espaciada.

2. **Dado** que tengo un `AppLayout` con múltiples hijos, **Cuando** los componentes se renderizan, **Entonces** se apilan verticalmente (dirección `column`) por defecto manteniendo el orden de renderizado.

3. **Dado** que añado contenido dentro de `<Content>`, **Cuando** el contenido excede la altura del viewport, **Entonces** el área de contenido se desplaza (scroll) verticalmente mientras el layout permanece estable.

4. **Dado** que aplico la prop `padding` en `Content`, **Cuando** el componente se renderiza, **Entonces** el contenido interior tiene el espaciado especificado en todos los lados.

---

### Historia de Usuario 2 - Sistema de Temas y Tokens CSS (Prioridad: P1)

**Como** desarrollador/diseñador, 
**quiero** que todos los componentes de layout utilicen tokens CSS variables (`--ui-*`) para dimensiones, colores y espaciados, 
**para** integrarme perfectamente con el sistema de theming existente de la librería y soportar modo claro/oscuro sin código adicional.

**Por qué esta prioridad**: Es crítico para la consistencia del sistema de diseño. Sin tokens CSS, el sistema de layout sería aislado e inconsistente con el resto de la librería UI. La integración con theming existente es un requisito no negociable del proyecto.

**Prueba Independiente**: Se puede verificar inspeccionando los estilos computados de los componentes y confirmando que usan variables CSS `--ui-*` en lugar de valores hardcodeados. El cambio de tema (claro/oscuro) debe actualizar automáticamente los colores del layout.

**Escenarios de Aceptación**:

1. **Dado** que el proyecto usa el `ThemeProvider` existente, **Cuando** renderizzo componentes de layout, **Entonces** los colores de fondo, bordes y sombras responden automáticamente al tema activo usando variables `--ui-bg-*`, `--ui-border-*`, `--ui-shadow-*`.

2. **Dado** que cambio el tema de claro a oscuro usando `ThemeToggle`, **Cuando** observo los componentes de layout, **Entonces** sus colores se actualizan instantáneamente sin parpadeos ni recargas.

3. **Dado** que inspecciono los estilos CSS de los componentes, **Cuando** reviso valores de dimensiones (anchos, altos, espaciados), **Entonces** todos usan tokens como `var(--ui-sidebar-width)`, `var(--ui-topbar-height)`, `var(--ui-spacing-*)` en lugar de píxeles hardcodeados.

4. **Dado** que necesito personalizar las dimensiones del layout, **Cuando** sobrescribo los tokens CSS en mi aplicación (`:root { --ui-sidebar-width: 250px; }`), **Entonces** el layout se adapta automáticamente sin necesidad de modificar props o código JavaScript.

---

### Historia de Usuario 3 - Sidebar Colapsable con Contexto (Prioridad: P2)

**Como** usuario de aplicación, 
**quiero** un sidebar lateral que pueda colapsar para ganar espacio en pantalla, con animaciones suaves y un botón de toggle intuitivo, 
**para** tener control sobre mi espacio de trabajo y enfocarme en el contenido cuando lo necesite.

**Por qué esta prioridad**: Añade funcionalidad de navegación esencial. Sin sidebar, las aplicaciones complejas carecen de estructura de navegación. Es P2 porque requiere el AppLayout base (P1) para funcionar, pero es el siguiente componente más importante para aplicaciones reales.

**Prueba Independiente**: Se puede probar renderizando `<AppLayout hasSider><Sidebar collapsible /></AppLayout>` y verificando que: (1) el sidebar se muestra con ancho completo por defecto, (2) hacer clic en el botón de colapso reduce el ancho, (3) el contexto compartido permite que otros componentes reaccionen al cambio.

**Escenarios de Aceptación**:

1. **Dado** que tengo un `Sidebar` con prop `collapsible={true}`, **Cuando** hago clic en el botón de colapso, **Entonces** el sidebar se anima suavemente desde su ancho completo (240px) al ancho colapsado (64px) en 300ms.

2. **Dado** que el sidebar está colapsado, **Cuando** hago clic nuevamente en el botón de toggle, **Entonces** se expande suavemente a su ancho completo mostrando las etiquetas de navegación completas.

3. **Dado** que uso la API controlada con props `collapsed` y `onCollapse`, **Cuando** manejo el estado externamente, **Entonces** el sidebar responde a cambios de estado programáticos y llama al callback `onCollapse` cuando el usuario interactúa con el toggle.

4. **Dado** que el sidebar colapsa o expande, **Cuando** otros componentes consumen el `useLayoutContext`, **Entonces** reciben el estado actualizado `siderCollapsed` y pueden ajustar sus estilos (ej. el `Topbar` puede ajustar su `marginLeft`).

5. **Dado** que el sidebar está colapsado, **Cuando** paso el cursor sobre los ítems de navegación, **Entonces** se muestra un tooltip con el texto completo del ítem para mantener la accesibilidad.

---

### Historia de Usuario 4 - Topbar Sticky (Prioridad: P2)

**Como** usuario navegando contenido largo, 
**quiero** una barra superior (topbar) que permanezca visible al hacer scroll, conteniendo el logo, navegación principal y acciones de usuario, 
**para** tener acceso constante a la navegación y controles importantes sin tener que desplazarse hacia arriba.

**Por qué esta prioridad**: Componente esencial para la experiencia de usuario en aplicaciones modernas. Mejora significativamente la navegabilidad. Es P2 porque complementa el layout base pero no es estrictamente necesario para un MVP funcional.

**Prueba Independiente**: Renderizar `<AppLayout><Topbar sticky><Logo /><Actions /></Topbar><Content>...</Content></AppLayout>` y verificar que: (1) el topbar tiene altura fija, (2) con `sticky={true}` permanece visible al hacer scroll, (3) acepta children para logo, navegación y acciones.

**Escenarios de Aceptación**:

1. **Dado** que tengo un `Topbar` sin la prop `sticky`, **Cuando** hago scroll hacia abajo en el contenido, **Entonces** el topbar se desplaza fuera de la vista normalmente.

2. **Dado** que configuro `<Topbar sticky={true}>`, **Cuando** hago scroll hacia abajo, **Entonces** el topbar permanece fijo en la parte superior del viewport con `position: sticky` y `z-index: 100` para quedar sobre el contenido.

3. **Dado** que paso children personalizados al `Topbar`, **Cuando** se renderiza, **Entonces** acepta cualquier contenido JSX (logo, navegación, búsqueda, avatar) y los desarrolladores tienen control total sobre el layout interno usando flexbox.

4. **Dado** que el `Topbar` está dentro de un `AppLayout` con `hasSider={true}`, **Cuando** el sidebar colapsa o expande, **Entonces** el topbar se ajusta automáticamente para alinearse con el ancho disponible (usa el contexto compartido para calcular `marginLeft` si es necesario).

5. **Dado** que configuro la prop `height` en el `Topbar`, **Cuando** se renderiza, **Entonces** utiliza la altura especificada en lugar del valor por defecto de 64px.

---

### Historia de Usuario 5 - Footer (Prioridad: P3)

**Como** desarrollador, 
**quiero** un componente `Footer` para mostrar información de copyright, enlaces legales y datos de contacto al final de mi aplicación, 
**para** completar la estructura profesional de la página y cumplir con requisitos legales.

**Por qué esta prioridad**: Es complementario y decorativo. Mejora la profesionalidad pero no afecta la funcionalidad core. Puede implementarse después de los componentes principales. Es P3 porque muchas aplicaciones funcionan perfectamente sin footer visible.

**Prueba Independiente**: Renderizar `<AppLayout><Content>...</Content><Footer>© 2026 Mi Empresa</Footer></AppLayout>` y verificar que el footer se posiciona al final del layout con estilos apropiados.

**Escenarios de Aceptación**:

1. **Dado** que añado un `Footer` al final de mi `AppLayout`, **Cuando** la página se renderiza, **Entonces** el footer se posiciona al final del contenido con altura fija (ej. 48px) y el texto centrado por defecto.

2. **Dado** que paso children personalizados al `Footer`, **Cuando** se renderiza, **Entonces** acepta cualquier contenido JSX (enlaces, logos, múltiples columnas) sobrescribiendo el comportamiento por defecto.

3. **Dado** que el contenido de la página es menor que la altura del viewport, **Cuando** se renderiza el layout, **Entonces** el footer permanece en la parte inferior visible sin espacio extra.

4. **Dado** que el contenido excede la altura del viewport, **Cuando** hago scroll hasta el final, **Entonces** el footer aparece después de todo el contenido sin superponerse.

---

### Historia de Usuario 6 - Integración y Contexto Compartido (Prioridad: P2)

**Como** desarrollador, 
**quiero** un contexto React compartido (`useLayoutContext`) que exponga el estado del sidebar y configuraciones de layout, 
**para** crear componentes personalizados que reaccionen inteligentemente a cambios en la estructura del layout (ej. ajustar anchos cuando el sidebar colapsa).

**Por qué esta prioridad**: Habilita funcionalidad avanzada y personalización. Sin contexto, los componentes no podrían coordinarse. Es P2 porque mejora significativamente la DX y permite casos de uso complejos, pero no es necesario para un layout básico funcional.

**Prueba Independiente**: Implementar un componente custom que consume `useLayoutContext` dentro de un `AppLayout`, verificar que: (1) recibe `siderCollapsed`, (2) recibe `hasSider`, (3) puede ajustar sus estilos basándose en estos valores.

**Escenarios de Aceptación**:

1. **Dado** que tengo un componente hijo dentro de `AppLayout`, **Cuando** llamo a `const { siderCollapsed, hasSider } = useLayoutContext()`, **Entonces** obtengo los valores actuales del estado del layout.

2. **Dado** que el sidebar cambia de estado (colapsa/expande), **Cuando** componentes hijos consumen el contexto, **Entonces** se re-renderizan automáticamente con los valores actualizados.

3. **Dado** que uso `AppLayout` sin sidebar (`hasSider={false}`), **Cuando** consumo el contexto, **Entonces** `hasSider` es `false` y `siderCollapsed` es `null` o `undefined`.

4. **Dado** que necesito información del breakpoint actual, **Cuando** consumo el contexto, **Entonces** también obtengo una propiedad `breakpoint` (ej. `'mobile' | 'tablet' | 'desktop'`) que se actualiza en tiempo real según el tamaño de la ventana.

5. **Dado** que llamo a `useLayoutContext` fuera de un `AppLayout`, **Cuando** se ejecuta, **Entonces** lanza un error descriptivo indicando que el hook debe usarse dentro de un proveedor de contexto.

---

### Historia de Usuario 7 - Anidamiento de Layouts (Prioridad: P2)

**Como** desarrollador construyendo interfaces complejas, 
**quiero** anidar múltiples componentes `AppLayout`, 
**para** crear estructuras sofisticadas donde un sidebar contiene otro layout con su propio topbar y footer (ej. un panel de administración con sub-secciones).

**Por qué esta prioridad**: Habilita arquitecturas avanzadas y reutilización de componentes. Fundamental para aplicaciones enterprise complejas. Es P2 porque es una capacidad avanzada que debe funcionar correctamente pero no bloquea el MVP.

**Prueba Independiente**: Renderizar un layout anidado como `<AppLayout hasSider><Sidebar /><AppLayout><Topbar /><Content /></AppLayout></AppLayout>` y verificar que cada nivel de anidamiento mantiene su propio contexto y estilos sin interferencias.

**Escenarios de Aceptación**:

1. **Dado** que anido un `AppLayout` dentro de otro, **Cuando** se renderiza, **Entonces** cada nivel de anidamiento mantiene su propia estructura flex (column o row) sin conflictos CSS.

2. **Dado** que el layout exterior tiene `hasSider={true}` y el interior también, **Cuando** ambos se renderizan, **Entonces** cada uno mantiene su propio contexto independiente y los sidebars se comportan correctamente en sus respectivos contenedores.

3. **Dado** que el layout exterior tiene un sidebar colapsado, **Cuando** observo el layout interior, **Entonces** NO se ve afectado por el estado del layout padre (contextos aislados).

4. **Dado** que uso el patrón común `<AppLayout hasSider><Sidebar /><AppLayout><Topbar /><Content /><Footer /></AppLayout></AppLayout>`, **Cuando** se renderiza, **Entonces** obtengo la estructura clásica de aplicación: sidebar a la izquierda, y a la derecha una columna con topbar arriba, content en medio, footer abajo.

---

### Historia de Usuario 8 - Responsive y Adaptación Móvil (Prioridad: P2)

**Como** usuario móvil, 
**quiero** que el layout se adapte automáticamente a pantallas pequeñas, donde el sidebar se convierte en un drawer deslizable controlado por un botón hamburguesa en el topbar, 
**para** tener una experiencia de navegación optimizada en mi dispositivo móvil sin perder funcionalidad.

**Por qué esta prioridad**: Esencial para aplicaciones modernas que deben funcionar en móviles. Es P2 porque el layout debe funcionar primero en desktop (P1), y luego adaptarse a móvil. El responsive es crítico pero puede implementarse de forma progresiva.

**Prueba Independiente**: Renderizar la aplicación en viewport móvil (< 768px), verificar que: (1) el sidebar se oculta por defecto, (2) aparece un botón hamburguesa en el topbar, (3) al hacer clic se muestra el sidebar como drawer con backdrop, (4) el contenido usa ancho completo.

**Escenarios de Aceptación**:

1. **Dado** que el viewport es menor a 768px (breakpoint `md`), **Cuando** la aplicación se renderiza, **Entonces** el sidebar está oculto por defecto y el contenido ocupa todo el ancho disponible.

2. **Dado** que estoy en vista móvil, **Cuando** el `Topbar` detecta `hasSider={true}` en el contexto, **Entonces** renderiza automáticamente un botón de menú hamburguesa (usando `MenuBarIcon` existente) en la esquina superior izquierda.

3. **Dado** que hago clic en el botón hamburguesa móvil, **Cuando** se activa, **Entonces** el sidebar se desliza desde la izquierda sobre el contenido (como drawer) con una animación suave (300ms) y un backdrop semitransparente detrás.

4. **Dado** que el drawer está abierto en móvil, **Cuando** hago clic en el backdrop o presiono la tecla ESC, **Entonces** el drawer se cierra con animación y el backdrop desaparece.

5. **Dado** que selecciono un ítem de navegación en el drawer móvil, **Cuando** se navega a la nueva ruta, **Entonces** el drawer se cierra automáticamente para mostrar el contenido.

6. **Dado** que cambio el tamaño del viewport de móvil a desktop (> 768px), **Cuando** cruzo el breakpoint, **Entonces** el drawer se convierte automáticamente en sidebar fijo sin necesidad de recargar, y el botón hamburguesa desaparece del topbar.

---

### Casos Límite

- **¿Qué sucede cuando un usuario intenta usar `useLayoutContext` fuera de un `AppLayout`?**  
  → Debe lanzar un error claro y descriptivo indicando que el hook requiere estar envuelto en un `<AppLayout>`.

- **¿Cómo se comporta el sistema cuando se anidan múltiples `AppLayout` con `hasSider`?**  
  → Cada nivel debe mantener su propio contexto aislado. Los sidebars no deben interferir entre sí.

- **¿Qué pasa si el usuario proporciona un `height` inválido al `Topbar` (ej. string no numérico)?**  
  → Debe caer de vuelta al valor por defecto (64px) o validar con TypeScript para prevenir valores inválidos.

- **¿Cómo maneja el sistema transiciones de breakpoint durante resize continuo de ventana?**  
  → Debe usar `debounce` o `throttle` para evitar re-renders excesivos, actualizando el contexto solo cuando el breakpoint realmente cambia (no en cada píxel).

- **¿Qué sucede si el contenido de `Content` es extremadamente corto (menos de 100px)?**  
  → El footer debe permanecer en la parte inferior del viewport sin dejar espacio vacío (usar `min-height: 100vh` en el layout principal).

- **¿Cómo se comporta el sidebar colapsado cuando los ítems de navegación tienen iconos muy anchos?**  
  → Los iconos deben centrarse correctamente en el sidebar colapsado (64px), y si exceden el ancho, deben escalar proporcionalmente o mostrar solo la parte central.

- **¿Qué pasa con la accesibilidad del drawer móvil?**  
  → Debe implementar ARIA roles (`role="dialog"`, `aria-modal="true"`), gestionar el foco usando una librería probada como `focus-trap-react` para asegurar que el foco quede atrapado dentro del drawer mientras está abierto, y anunciar cambios de estado a lectores de pantalla.

- **¿Cómo interactúa el sistema con scroll en diferentes escenarios?**  
  → El `Content` debe ser scrollable independientemente. Si `Topbar` tiene `sticky={true}`, permanece fijo. El `Sidebar` puede tener scroll interno independiente si su contenido excede la altura del viewport.

## Requisitos *(obligatorio)*

### Requisitos Funcionales

- **FR-001**: El sistema DEBE proveer un componente `AppLayout` que actúe como contenedor raíz, aceptando children y renderizándolos con dirección flex `column` por defecto.

- **FR-002**: `AppLayout` DEBE aceptar una prop `hasSider` (boolean) que cambie su dirección flex a `row` cuando es `true`, habilitando una estructura de sidebar lateral.

- **FR-003**: El sistema DEBE proveer un componente `Content` que represente el área de contenido principal, expandiéndose automáticamente para ocupar el espacio disponible (usando `flex: 1`).

- **FR-004**: `Content` DEBE aceptar una prop opcional `padding` que aplique espaciado interno usando tokens semánticos del design system. Valores permitidos: string (nombre de token: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl') o número (0-5, donde 0='none', 1='xs', 2='sm', 3='md', 4='lg', 5='xl'), que mapean a `--ui-space-*` tokens.

- **FR-005**: El sistema DEBE proveer un componente `Sidebar` que renderice una barra lateral con ancho por defecto de 240px (expandido) y 64px (colapsado), configurable mediante tokens CSS `--ui-sidebar-width` y `--ui-sidebar-width-collapsed`.

- **FR-006**: `Sidebar` DEBE aceptar props `collapsible` (boolean), `collapsed` (boolean), y `onCollapse` (función callback) para control de estado colapsado controlado o no controlado. Si `collapsed` se proporciona sin `onCollapse`, DEBE emitir advertencia en consola (desarrollo).

- **FR-007**: Cuando `Sidebar` tiene `collapsible={true}`, DEBE renderizar un botón de toggle que permita colapsar/expandir el sidebar con animación suave (duración: 300ms, easing: cubic-bezier(0.4, 0, 0.2, 1)).

- **FR-008**: El sistema DEBE proveer un componente `Topbar` que renderice una barra superior con altura fija por defecto de 64px (configurable via prop `height`).

- **FR-009**: `Topbar` DEBE aceptar una prop `sticky` (boolean) que, cuando es `true`, aplique `position: sticky` con `z-index: 100` para que permanezca visible al hacer scroll sobre el contenido.

- **FR-010**: El sistema DEBE proveer un componente `Footer` que renderice un pie de página con altura fija (por defecto 48px).

- **FR-011**: `AppLayout` DEBE proveer un contexto React accesible via hook `useLayoutContext` que exponga: `siderCollapsed` (boolean), `hasSider` (boolean), y `breakpoint` (string: 'mobile' | 'tablet' | 'desktop', donde mobile < 768px, tablet: 768-1024px, desktop ≥ 1024px).

- **FR-012**: Todos los componentes de layout DEBEN utilizar variables CSS con prefijo `--ui-*` para: dimensiones (`--ui-sidebar-width`, `--ui-topbar-height`), colores (`--ui-bg-sidebar`, `--ui-border-sidebar`), y sombras (`--ui-shadow-*`).

- **FR-013**: El sistema DEBE integrarse con el `ThemeProvider` existente, actualizando automáticamente colores cuando el tema cambia entre claro y oscuro.

- **FR-014**: En breakpoint móvil (< 768px), el `Sidebar` DEBE comportarse como un mobile drawer que se desliza desde el borde izquierdo (transform: translateX(-100%) → translateX(0)) superponiéndose al contenido con backdrop semitransparente.

- **FR-015**: Cuando está en modo mobile drawer, el `Topbar` DEBE renderizar automáticamente un botón hamburguesa usando el componente `MenuBarIcon` existente de la librería.

- **FR-016**: El mobile drawer DEBE cerrarse cuando: (a) usuario hace clic en el backdrop, (b) presiona tecla ESC, o (c) selecciona un ítem de navegación.

- **FR-017**: El sistema DEBE soportar anidamiento de múltiples `AppLayout`, donde cada instancia mantiene su propio contexto aislado sin interferencias.

- **FR-018**: Cuando el sidebar colapsa o expande, el contexto DEBE actualizarse sincronicamente para que componentes consumidores puedan reaccionar (ej. ajustar márgenes del `Topbar`).

- **FR-019**: (POSTPONED to v1.1 - requires 008-tooltip-component) El sidebar colapsado DEBERÍA mostrar tooltips al pasar el cursor sobre ítems de navegación para mantener accesibilidad de las etiquetas de texto completas. En v1.0, los ítems colapsados mostrarán solo iconos con aria-label apropiados.

- **FR-020**: Todos los componentes DEBEN ser completamente accesibles (WCAG 2.1 AA), incluyendo: navegación por teclado, roles ARIA apropiados, gestión de foco usando librerías probadas (ej. focus-trap-react para el mobile drawer), y anuncios de cambios de estado para lectores de pantalla.

- **FR-021**: El sistema DEBE aplicar valores de z-index consistentes para evitar conflictos de apilamiento: `Topbar`: 100, `Sidebar`: 90, `Drawer` (mobile): 200, `Backdrop` (mobile drawer): 150, configurable mediante tokens CSS `--ui-z-index-*`.


### Entidades Clave

- **AppLayout**: Contenedor raíz del sistema de layout. Atributos: `hasSider` (boolean), `children` (ReactNode). Provee contexto a descendientes.

- **Sidebar**: Barra lateral de navegación. Atributos: `collapsible` (boolean), `collapsed` (boolean), `onCollapse` (callback), `width` (responsive según estado), `children` (ítems de navegación).

- **Topbar**: Barra superior fija. Atributos: `sticky` (boolean), `height` (número/string), `children` (logo, navegación, acciones).

- **Content**: Área de contenido principal. Atributos: `padding` (número/string), `children` (contenido dinámico de página).

- **Footer**: Pie de página. Atributos: `height` (número/string), `children` (contenido de footer).

- **LayoutContext**: Contexto React compartido. Valores: `siderCollapsed` (boolean | null), `hasSider` (boolean), `breakpoint` ('mobile' | 'tablet' | 'desktop'), `setSiderCollapsed` (función setter).

## Criterios de Éxito *(obligatorio)*

### Resultados Medibles

- **SC-001**: Los desarrolladores pueden crear una estructura de aplicación completa (sidebar + topbar + content + footer) en menos de 5 minutos usando los componentes del sistema.

- **SC-002**: El sistema de layout soporta aplicaciones con más de 50 ítems de navegación en el sidebar sin degradación de rendimiento (< 100ms para colapsar/expandir).

- **SC-003**: El cambio de tema (claro a oscuro) se refleja en todos los componentes de layout en menos de 200ms sin parpadeos visuales.

- **SC-004**: El layout se adapta automáticamente entre breakpoints móvil ↔ desktop en menos de 300ms con animaciones suaves (60 FPS).

- **SC-005**: 100% de los componentes de layout pasan las auditorías de accesibilidad WCAG 2.1 AA (navegación por teclado, contraste de colores, roles ARIA).

- **SC-006**: El drawer móvil se abre y cierra con animación fluida (60 FPS) incluso en dispositivos de gama baja (probado en dispositivos con CPU < 1GHz).

- **SC-007**: Los desarrolladores pueden personalizar todas las dimensiones del layout (anchos, altos, espaciados) sobrescribiendo tokens CSS sin necesidad de modificar componentes.

- **SC-008**: El sistema soporta anidamiento de al menos 3 niveles de `AppLayout` sin conflictos de contexto ni problemas de rendering.

- **SC-009**: 90% de los desarrolladores que usan el sistema completan la tarea "crear un layout de aplicación con sidebar colapsable" en su primer intento sin consultar documentación adicional (API intuitiva).

- **SC-010**: El bundle size de todos los componentes de layout juntos no excede 8KB (gzipped), manteniendo el compromiso de la librería con rendimiento y bundles pequeños.

---

## Supuestos

- El proyecto ya tiene implementado un sistema de theming con `ThemeProvider` y `ThemeToggle` que gestiona variables CSS `--ui-*`.

- Existe un componente `MenuBarIcon` (hamburgesa) reutilizable en la librería para el botón de drawer móvil.

- Los desarrolladores objetivos están familiarizados con patrones de componentes de layout estilo Ant Design o Material UI.

- Las aplicaciones objetivo usan React 18+ con soporte para hooks y context API.

- El sistema de build (tsup + Vite) ya está configurado para manejar CSS Modules y exportaciones correctamente.

- La demo app (`apps/demo`) será reestructurada para usar los nuevos componentes de layout, mostrando el contenido actual dentro de `<Content>`.

- Storybook está configurado para documentar componentes con múltiples stories mostrando variantes y casos de uso.

- Los tests unitarios se escriben con Vitest + React Testing Library, y los tests E2E con Playwright.

- El proyecto sigue TypeScript strict mode sin excepciones (no se usa `any`).

- La cobertura de tests mínima aceptable es 80% para aprobar el Definition of Done.

- Los componentes de layout confían en el mecanismo de escape de JSX incorporado de React para la seguridad del contenido; no se requiere sanitización adicional de `children`.

---

## Clarifications

### Session 2026-02-15

- Q: Security & Content Injection - Do layout components need additional sanitization/escaping for children content beyond React's built-in JSX escaping? → A: React's built-in JSX escaping is sufficient; no additional sanitization needed
- Q: Responsive Breakpoint Values - What are the exact pixel values for mobile, tablet, and desktop breakpoints? → A: Mobile: <768px, Tablet: 768-1024px, Desktop: ≥1024px
- Q: Sidebar Width Dimensions - What are the default widths for expanded and collapsed sidebar states? → A: Expanded: 240px, Collapsed: 64px
- Q: Focus Trap Implementation - How should focus trapping be implemented for the mobile drawer? → A: Use existing library (focus-trap-react or similar) for battle-tested accessibility
- Q: Z-Index Layering Strategy - What are the z-index values for layout components to prevent stacking conflicts? → A: Topbar: 100, Sidebar: 90, Drawer: 200, Backdrop: 150
