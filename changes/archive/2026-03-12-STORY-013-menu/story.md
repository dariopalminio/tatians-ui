---
alwaysApply: false
type: story
id: STORY-013
slug: STORY-013-menu
status: COMPLETED
substatus: DONE
parent: EPIC-001-mvp
created: 2026-03-12
---

## ADDED Requirements

### Requirement: Menu jerárquico con items anidados
`Menu` SHALL aceptar la prop `items` de tipo `MenuItem[]` donde cada item puede tener `children: MenuItem[]` para crear submenús anidados. Cada `MenuItem` requiere `key` (string) y `label` (string).

#### Scenario: Items con hijos renderizados como submenú
- **WHEN** se pasa un item con children al Menu
- **THEN** el item padre muestra un indicador de expansión y al activarlo se revelan los hijos

### Requirement: Tres modos de renderizado
`Menu` SHALL aceptar `mode`: 'inline' (default) | 'vertical' | 'horizontal'. 'inline' muestra submenús expandidos en el mismo flujo. 'vertical' puede mostrar submenús como popups. 'horizontal' dispone los items en fila.

#### Scenario: Modo inline expande items en flujo
- **WHEN** `mode="inline"` y el usuario activa un item con hijos
- **THEN** los hijos se revelan debajo del padre en el mismo panel

### Requirement: selectedKeys y onSelect
`Menu` SHALL aceptar `selectedKeys` (string[], controlado) o `defaultSelectedKeys` (no controlado). `onSelect` recibe la key del item seleccionado. Solo un item puede estar activo a la vez.

#### Scenario: Item seleccionado marcado visualmente
- **WHEN** `selectedKeys={['dashboard']}`
- **THEN** el item con key 'dashboard' tiene el estilo de seleccionado

#### Scenario: onSelect llamado al seleccionar
- **WHEN** el usuario hace clic en un item
- **THEN** `onSelect` recibe la key del item

### Requirement: Control de expansión openKeys
`Menu` SHALL aceptar `openKeys` (string[], controlado) o `defaultOpenKeys` (no controlado) para controlar qué submenús están expandidos. `onOpenChange` recibe el array actualizado de keys abiertas.

#### Scenario: Submenú abierto por openKeys
- **WHEN** `openKeys={['settings']}`
- **THEN** el submenú del item 'settings' está expandido

### Requirement: Modo collapsed
Cuando `collapsed={true}`, `Menu` SHALL colapsar el panel a una vista de iconos solamente (si los items tienen iconos), ocultando los labels de texto.

#### Scenario: Labels ocultos en modo collapsed
- **WHEN** `<Menu collapsed={true}>`
- **THEN** los textos de los labels no son visibles, solo los iconos

### Requirement: Navegación por teclado
`Menu` SHALL ser navegable con teclado: flechas para mover foco, Enter para seleccionar o expandir, Escape para contraer submenú activo.

#### Scenario: Flecha abajo mueve el foco
- **WHEN** el Menu tiene foco y el usuario presiona ArrowDown
- **THEN** el foco visual se mueve al siguiente item

### Requirement: Prop testId y aria-label
`Menu` SHALL aceptar `testId` y `aria-label`. El rol del elemento raíz SHALL ser `navigation` o `menu` según el contexto.

#### Scenario: aria-label en el menu
- **WHEN** se renderiza `<Menu aria-label="Menú principal">`
- **THEN** el elemento de navegación tiene `aria-label="Menú principal"`
