---
alwaysApply: false
type: story
id: STORY-023
slug: STORY-023-tooltip
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-04-07
---

### Requirement: Compound component API
El sistema SHALL exportar `Tooltip` como un compound component con los sub-componentes `Tooltip.Content`, `Tooltip.Trigger` y `Tooltip.Arrow` accesibles desde la misma importación.

#### Scenario: Importación y composición básica
- **WHEN** el consumidor importa `{ Tooltip }` desde `@tatians-react-ui-lib/ui`
- **THEN** puede componer `<Tooltip>`, `<Tooltip.Trigger>`, `<Tooltip.Content>` y `<Tooltip.Arrow>` sin importaciones adicionales

#### Scenario: Uso sin Tooltip.Trigger explícito
- **WHEN** el consumidor coloca un elemento directamente como hijo de `<Tooltip>` sin `<Tooltip.Trigger>`
- **THEN** ese elemento actúa como trigger y recibe los event handlers necesarios

---

### Requirement: Activación por hover y focus
El sistema SHALL mostrar el `Tooltip.Content` cuando el usuario realiza hover o focus sobre el elemento trigger, según el valor de la prop `trigger`.

#### Scenario: Activación por hover (por defecto)
- **WHEN** el usuario coloca el cursor sobre el elemento trigger con `trigger="hover"` (valor por defecto)
- **THEN** el tooltip aparece tras transcurrir el tiempo definido por `delay` (por defecto 700 ms)

#### Scenario: Activación por focus
- **WHEN** el usuario navega con teclado y el elemento trigger recibe `focus` con `trigger="focus"`
- **THEN** el tooltip aparece sin delay

#### Scenario: Cierre al salir del trigger
- **WHEN** el cursor sale del trigger o el trigger pierde el focus
- **THEN** el tooltip se cierra tras transcurrir el tiempo definido por `closeDelay` (por defecto 0 ms)

#### Scenario: Cierre con tecla Escape
- **WHEN** el tooltip está abierto y el usuario presiona la tecla `Escape`
- **THEN** el tooltip se cierra inmediatamente

---

### Requirement: Delay de apertura y cierre
El sistema SHALL soportar las props `delay` y `closeDelay` (en milisegundos) para controlar el tiempo antes de mostrar y ocultar el tooltip.

#### Scenario: Apertura con delay personalizado
- **WHEN** se define `delay={300}` y el usuario hace hover sobre el trigger
- **THEN** el tooltip aparece después de 300 ms

#### Scenario: Cierre con closeDelay personalizado
- **WHEN** se define `closeDelay={200}` y el usuario saca el cursor del trigger
- **THEN** el tooltip desaparece después de 200 ms

#### Scenario: Sin delay (delay=0)
- **WHEN** se define `delay={0}`
- **THEN** el tooltip aparece inmediatamente al hacer hover

---

### Requirement: Posicionamiento en cuatro ejes
El sistema SHALL posicionar el `Tooltip.Content` según la prop `placement` con los valores `top`, `bottom`, `left` y `right`.

#### Scenario: Posicionamiento top (por defecto)
- **WHEN** se usa `<Tooltip.Content placement="top">`
- **THEN** el contenido del tooltip aparece centrado encima del trigger

#### Scenario: Posicionamiento bottom
- **WHEN** se usa `<Tooltip.Content placement="bottom">`
- **THEN** el contenido del tooltip aparece centrado debajo del trigger

#### Scenario: Posicionamiento left
- **WHEN** se usa `<Tooltip.Content placement="left">`
- **THEN** el contenido del tooltip aparece centrado a la izquierda del trigger

#### Scenario: Posicionamiento right
- **WHEN** se usa `<Tooltip.Content placement="right">`
- **THEN** el contenido del tooltip aparece centrado a la derecha del trigger

---

### Requirement: Flecha indicadora
El sistema SHALL renderizar un elemento `Tooltip.Arrow` cuando se coloca dentro de `Tooltip.Content` y este tiene la prop `showArrow`.

#### Scenario: Flecha visible con showArrow
- **WHEN** `<Tooltip.Content showArrow>` contiene `<Tooltip.Arrow />`
- **THEN** se renderiza una flecha apuntando hacia el trigger, alineada al placement

#### Scenario: Sin flecha por defecto
- **WHEN** no se usa `showArrow` ni `<Tooltip.Arrow />`
- **THEN** no se renderiza ningún elemento de flecha

---

### Requirement: Tooltip deshabilitado
El sistema SHALL respetar la prop `isDisabled` en el componente raíz `<Tooltip>`.

#### Scenario: Tooltip deshabilitado no se abre
- **WHEN** `<Tooltip isDisabled>` está en el DOM y el usuario hace hover sobre el trigger
- **THEN** el tooltip no aparece y el trigger no recibe clases ni atributos de estado activo

---

### Requirement: Animaciones de entrada y salida
El sistema SHALL aplicar los atributos `data-entering` y `data-exiting` al `Tooltip.Content` durante sus transiciones de apertura y cierre.

#### Scenario: Atributo data-entering al abrir
- **WHEN** el tooltip se va a mostrar
- **THEN** el elemento `Tooltip.Content` tiene el atributo `data-entering` durante la animación de entrada y este es eliminado al completarse

#### Scenario: Atributo data-exiting al cerrar
- **WHEN** el tooltip se va a ocultar
- **THEN** el elemento `Tooltip.Content` tiene el atributo `data-exiting` durante la animación de salida antes de desmontarse del DOM

#### Scenario: Respeto a prefers-reduced-motion
- **WHEN** el sistema operativo tiene `prefers-reduced-motion: reduce` activado
- **THEN** las transiciones CSS del tooltip se desactivan o reducen a cero

---

### Requirement: Accesibilidad ARIA
El sistema SHALL implementar el patrón ARIA de tooltip: `role="tooltip"` en el content y `aria-describedby` en el trigger apuntando al ID del content.

#### Scenario: role="tooltip" en el content
- **WHEN** el `Tooltip.Content` está montado en el DOM
- **THEN** tiene el atributo `role="tooltip"`

#### Scenario: aria-describedby en el trigger
- **WHEN** el `Tooltip.Trigger` está en el DOM
- **THEN** tiene `aria-describedby` con el ID del `Tooltip.Content` asociado

#### Scenario: IDs únicos con useId
- **WHEN** hay múltiples instancias de `Tooltip` en la misma página
- **THEN** cada par trigger/content tiene IDs únicos sin colisiones

---

### Requirement: Test IDs como API pública
El sistema SHALL aceptar la prop `testId` en `<Tooltip>` y aplicarla al elemento raíz del content con el formato `{testId}-content`. El valor por defecto SHALL ser `ui-tooltip`.

#### Scenario: testId por defecto
- **WHEN** no se pasa `testId`
- **THEN** el content renderiza `data-testid="ui-tooltip-content"`

#### Scenario: testId personalizado
- **WHEN** se pasa `testId="my-tooltip"`
- **THEN** el content renderiza `data-testid="my-tooltip-content"`

---

### Requirement: Estilos BEM con tokens semánticos
El sistema SHALL usar clases BEM (`ui-tooltip`, `ui-tooltip__trigger`, `ui-tooltip__content`, `ui-tooltip__arrow`) y únicamente tokens semánticos `--ui-*` en el CSS.

#### Scenario: Clase base en el wrapper
- **WHEN** se renderiza `<Tooltip>`
- **THEN** el wrapper tiene la clase `ui-tooltip`

#### Scenario: Clase de placement en el content
- **WHEN** `placement="left"`
- **THEN** el content tiene la clase `ui-tooltip__content--left`

#### Scenario: Sin tokens primitivos
- **WHEN** se inspecciona el archivo `Tooltip.css`
- **THEN** no contiene referencias a `--ui-palette-*`

---

### Requirement: Directiva "use client"
El sistema SHALL incluir la directiva `"use client"` en el archivo `index.ts` del componente para compatibilidad con Next.js App Router.

#### Scenario: Directiva presente en el barrel
- **WHEN** se importa `Tooltip` en un proyecto Next.js con App Router
- **THEN** no se produce el error "You're importing a component that needs useState. It only works in a Client Component"
