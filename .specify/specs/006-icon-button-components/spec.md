# Feature Specification: Componentes de Botones con Iconos

**Feature Branch**: `feat/006-icon-button-components`  
**Created**: 2026-02-14  
**Status**: completed  
**Input**: User description: "ButtonGroup: Como desarrollador, quiero agrupar varios botones icono para crear barras de herramientas compactas. Button solo icono básico: Como desarrollador, quiero crear un botón reutilizable que contenga solo un icono. MenuBarIcon: Como desarrollador, quiero tener un componente de icono típico de menú de barra superior reutilizables."

## Context and Purpose
This specification defines a fundamental `Input` component for the UI library. The goal is to standardize data entry throughout the application, ensuring visual consistency, native accessibility, and ease of use for developers. This component acts as an abstraction over the native HTML `<input>` element, enriching it with styling capabilities, validation, and icons, without sacrificing native semantics.

## Clarifications

### Session 2026-02-14

- Q: ¿Cómo debe comportarse ButtonGroup cuando está vacío (sin children)? → A: Retornar `null` cuando no hay children (no renderizar nada en el DOM)
- Q: Cuando ButtonGroup contiene botones con tamaños diferentes, ¿cómo deben alinearse? → A: Alinearse verticalmente al centro, mantener tamaños individuales de cada botón
- Q: MenuBarIcon necesita soportar diferentes tamaños. ¿Cuál es la mejor manera de permitir override del tamaño por defecto? → A: Ambos: prop `size` para casos comunes + `className` para flexibilidad total
- Q: Cuando un Button con `isIconOnly={true}` tiene children vacío (sin icono), debe mostrarse un placeholder o advertencia. ¿Cuál implementar? → A: Ambos: console.warning + placeholder visual mínimo (mantener 44x44px WCAG)
- Q: Cuando ButtonGroup tiene `isDisabled={true}`, ¿cómo se propaga el estado disabled a los botones hijos? → A: ButtonGroup inyecta automáticamente `isDisabled={true}` en cada child Button usando React.cloneElement

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Botón Solo Icono (Priority: P1)

**Como** desarrollador, 
**quiero** crear botones compactos que solo muestren un icono sin texto, 
**para** acciones rápidas en barras de herramientas, filas de tablas y otros espacios reducidos donde el texto consumiría demasiado espacio.

**Why this priority**: Esta es la capacidad fundamental requerida. Sin botones de solo icono, no se pueden crear interfaces compactas efectivas. Esta funcionalidad sirve como base para el ButtonGroup (P2).

**Independent Test**: Se puede probar completamente creando un botón con la prop `isIconOnly={true}`, pasando un icono como children, y verificando que el botón renderiza solo el icono, mantiene su área de clic accesible, y responde a interacciones (hover, focus, click).

**Acceptance Scenarios**:

1. **Given** un componente Button con prop `isIconOnly={true}` y un icono como children, **When** se renderiza el botón, **Then** solo se muestra el icono (sin texto visible)
2. **Given** un botón con `isIconOnly={true}`, **When** el usuario hace hover sobre el botón, **Then** se muestran los estilos de hover apropiados
3. **Given** un botón con `isIconOnly={true}`, **When** el usuario hace click, **Then** se ejecuta el handler onClick normalmente
4. **Given** un botón con `isIconOnly={true}`, **When** el usuario navega con teclado (Tab), **Then** el botón recibe focus y muestra indicador visual de focus
5. **Given** un botón con `isIconOnly={true}` y prop `isDisabled={true}`, **When** se renderiza, **Then** el botón muestra estado deshabilitado y no responde a interacciones

---

### User Story 2 - Agrupar Botones (ButtonGroup) (Priority: P2)

**Como** desarrollador, 
**quiero** un componente contenedor que agrupe múltiples botones de icono en una sola unidad visual cohesiva, 
**para** crear barras de herramientas organizadas y compactas con alineación consistente.

**Why this priority**: Una vez que existen botones de solo icono (P1), la siguiente necesidad crítica es poder agruparlos efectivamente. ButtonGroup proporciona la estructura y estilos necesarios para crear interfaces de toolbar profesionales.

**Independent Test**: Se puede probar completamente envolviendo múltiples botones icon-only dentro de un componente ButtonGroup y verificando que: los botones se alinean correctamente sin espacios extra, mantienen estilos visuales consistentes, y respetan la prop `isDisabled` del grupo.

**Acceptance Scenarios**:

1. **Given** un ButtonGroup conteniendo 3 botones icon-only, **When** se renderiza el grupo, **Then** los botones se alinean horizontalmente sin espacios entre ellos
2. **Given** un ButtonGroup, **When** contiene botones con diferentes estados (normal, hover, pressed), **Then** cada botón mantiene su comportamiento individual dentro del grupo
3. **Given** un ButtonGroup con prop `isDisabled={true}`, **When** se renderiza, **Then** todos los botones dentro del grupo están deshabilitados
4. **Given** un ButtonGroup con prop `isDisabled={true}`, **When** se intenta hacer click en cualquier botón del grupo, **Then** ningún botón responde a la interacción
5. **Given** un ButtonGroup, **When** contiene botones con diferentes variantes/estilos, **Then** se mantiene la cohesión visual del grupo

---

### User Story 3 - Componente de Icono MenuBar (Priority: P3)

**Como** desarrollador, 
**quiero** un componente de icono estandarizado con API consistente que renderice el icono típico de menú hamburguesa (tres líneas horizontales), **para** usarlo fácilmente en navegación móvil, headers responsivos y menús colapsables.

**Why this priority**: Aunque útil, este componente es una implementación específica que puede construirse después de tener la infraestructura base de botones (P1-P2). Proporciona un icono común de manera conveniente pero no bloquea la funcionalidad core.

**Independent Test**: Se puede probar completamente renderizando el componente MenuBarIcon de forma standalone, verificando que renderiza un SVG con dimensiones correctas, acepta props para cambiar color y estilo (filled/outline), y puede integrarse dentro de un Button icon-only.

**Acceptance Scenarios**:

1. **Given** un componente MenuBarIcon renderizado, **When** no se pasan props, **Then** renderiza un SVG con dimensiones estándar (24x24px por convención de mercado)
2. **Given** un MenuBarIcon con prop `filled={true}`, **When** se renderiza, **Then** muestra la variante rellena del icono (líneas gruesas/sólidas)
3. **Given** un MenuBarIcon con prop `filled={false}`, **When** se renderiza, **Then** muestra la variante de contorno del icono (líneas más delgadas)
4. **Given** un MenuBarIcon con prop de color customizado, **When** se renderiza, **Then** el icono aplica el color especificado (hereda currentColor o acepta prop explícita)
5. **Given** un MenuBarIcon dentro de un Button icon-only, **When** se renderiza el conjunto, **Then** el icono se dimensiona y alinea correctamente dentro del botón
6. **Given** un MenuBarIcon dentro de un Button con tema dark, **When** se renderiza, **Then** el color del icono se adapta automáticamente al contraste del tema

---

### User Story 4 - Componentes de Icono Core (Priority: P3)

**Como** desarrollador, 
**quiero** un conjunto de componentes de icono estandarizado con API consistente que renderice iconos típicos de Add, Edit, Trash, Close (AddIcon, EditIcon, TrashIcon, CloseIcon), 
**para** usarlo fácilmente en navegación móvil, headers responsivos y menús colapsables.

Criterios de Aceptación:
* Deben cumplir los mismos requisitos y características que el componente icono llamado MenuBarIcon.
* AddIcon es el típico signo más para adicionar.
* EditIcon es el típico lápiz de edición.
* TrashIcon es el típico bote de basura.  
* CloseIcon es el típico icono de cierre (X).

---

### Edge Cases

- **¿Qué sucede cuando un ButtonGroup está vacío (sin children)?** → El componente debe retornar `null` (no renderizar nada en el DOM).
- **¿Qué sucede cuando se pasa texto como children a un Button con `isIconOnly={true}`?** → El texto debe ser ocultado visualmente pero puede mantenerse accesible para screen readers como aria-label alternativo.
- **¿Cómo maneja ButtonGroup botones con tamaños diferentes?** → Los botones se alinean verticalmente al centro (vertical-align: center) y mantienen sus tamaños individuales.
- **¿Qué sucede con el focus del teclado en un ButtonGroup deshabilitado?** → Los botones deshabilitados no deben recibir focus al navegar con Tab.
- **¿MenuBarIcon necesita soportar diferentes tamaños (sm, md, lg)?** → Sí. Acepta prop `size` para valores comunes (número en px o string) y también `className` para customización avanzada.
- **¿Cómo se comporta un Button icon-only sin icono (children vacío)?** → **Comportamiento**: Lanza `console.warning` en desarrollo y renderiza placeholder visual: un círculo semi-transparente usando `--ui-fg-disabled` al 50% de opacidad, 24x24px centrado, con `aria-hidden="true"` para mantener 44x44px mínimo (cumplimiento WCAG).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El componente Button DEBE aceptar una prop `isIconOnly` de tipo boolean
- **FR-002**: Cuando `isIconOnly={true}`, el Button DEBE ocultar cualquier texto y renderizar solo los children (icono)
- **FR-003**: El Button con `isIconOnly` DEBE mantener un área de clic accesible mínima de 44x44px según WCAG (tamaño total incluyendo padding, usando `box-sizing: border-box`)
- **FR-004**: El Button con `isIconOnly` DEBE soportar todas las props existentes del Button (onClick, isDisabled, variant, etc.)
- **FR-005**: El componente ButtonGroup DEBE aceptar múltiples componentes Button como children
- **FR-006**: ButtonGroup DEBE alinear sus children horizontalmente usando `display: flex; flex-direction: row; gap: 0` (sin espacio entre botones); cuando contienen tamaños diferentes, usa `align-items: center` para alinearlos verticalmente al centro
- **FR-007**: ButtonGroup DEBE aceptar una prop `isDisabled` que deshabilite todos los botones dentro del grupo; la propagación se realiza inyectando automáticamente `isDisabled={true}` en cada child usando React.cloneElement
- **FR-007a**: ButtonGroup con children vacío (null, undefined, o React.Children.count === 0) DEBE retornar `null` (no renderizar nada en el DOM). Empty strings o numéricos 0 se tratan como children válidos
- **FR-008**: El componente MenuBarIcon DEBE ser un componente React independiente que renderice un elemento `<svg>`
- **FR-009**: MenuBarIcon DEBE tener dimensiones default de 24x24px (estándar de mercado)
- **FR-010**: MenuBarIcon DEBE aceptar una prop `filled` (boolean) para alternar entre variante rellena y contorno
- **FR-011**: MenuBarIcon DEBE permitir customización mediante: (a) color heredando `currentColor` del contexto CSS para theming automático, (b) tamaño via prop `size` (number|string) para override de dimensiones, (c) estilos via prop `className` para customización avanzada
- **FR-012**: Todos los componentes DEBEN soportar accesibilidad keyboard (Tab, Enter, Space) según corresponda
- **FR-013**: Button con `isIconOnly` DEBE permitir aria-label para descripción accesible del icono
- **FR-014**: Button con `isIconOnly={true}` y children vacío DEBE lanzar `console.warning` en desarrollo y renderizar placeholder visual: círculo semi-transparente (`--ui-fg-disabled` al 50% opacidad, 24x24px centrado, `aria-hidden="true"`) manteniendo 44x44px mínimo para evitar colapso

### Key Entities *(include if feature involves data)*

- **Button**: Componente de botón existente que se extiende para soportar modo icon-only
  - Props existentes: onClick, isDisabled, variant, size, etc.
  - Nueva prop: isIconOnly (boolean)
  - Children: elemento de icono cuando isIconOnly=true
  - Comportamiento con children vacío: lanza `console.warning` en desarrollo y muestra placeholder visual (círculo semi-transparente `--ui-fg-disabled` 50% opacidad, 24x24px centrado, `aria-hidden="true"`), manteniendo 44x44px mínimo

- **ButtonGroup**: Contenedor para múltiples botones
  - Props: isDisabled (boolean), children (React.ReactNode)
  - Children esperados: múltiples componentes Button
  - Comportamiento: inyecta `isDisabled` en children via React.cloneElement; retorna `null` si children está vacío
  - Alineación: vertical-align center cuando botones tienen tamaños diferentes

- **MenuBarIcon**: Componente de icono SVG
  - Props: filled (boolean), size (number|string|undefined), color (string|undefined), className (string|undefined)
  - Renderiza: elemento SVG con paths definidos
  - La prop `size` permite valores numéricos (px) o strings; `className` permite estilos personalizados avanzados

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Los desarrolladores pueden crear un botón icon-only funcional usando la sintaxis `<Button isIconOnly><Icon /></Button>` sin configuración adicional requerida
- **SC-002**: ButtonGroup acepta múltiples componentes Button como children sin necesidad de elementos wrapper adicionales
- **SC-003**: Todos los botones icon-only mantienen área de clic accesible mínima de 44x44px (cumplimiento WCAG 2.1 nivel AA)
- **SC-004**: El MenuBarIcon se renderiza consistentemente en todos los navegadores modernos (Chrome, Firefox, Safari, Edge)
- **SC-005**: Los usuarios pueden navegar y activar botones icon-only usando solo teclado (Tab, Enter) sin mouse
- **SC-006**: MenuBarIcon no tiene props requeridas obligatorias (filled, size, color, className son todas opcionales)
- **SC-007**: Los botones dentro de ButtonGroup se alinean sin espacios visuales (gap de 0px o controlado explícitamente)
- **SC-008**: Cambiar la prop `filled` de MenuBarIcon alterna visualmente entre dos estilos distintos del icono

## Assumptions

- La librería ya tiene un componente Button existente que se extenderá con la funcionalidad `isIconOnly`
- Los desarrolladores proporcionarán sus propios iconos como children al usar `isIconOnly` (excepto MenuBarIcon que es un icono específico provisto)
- El sistema de theming existente proporciona mecanismos para que los iconos hereden colores del tema
- Los botones ya soportan estados de interacción (hover, focus, active, disabled) que se mantendrán en modo icon-only
- La aplicación target soporta navegadores modernos con soporte SVG completo
- No se requiere animación para la transición de MenuBarIcon (filled <-> outline) en esta fase
- Los desarrolladores son responsables de proporcionar aria-labels apropiados para accesibilidad de botones icon-only- El tamaño mínimo de 44x44px (FR-003) es el área total de clic incluyendo padding, usando el modelo `box-sizing: border-box` estándar de la librería