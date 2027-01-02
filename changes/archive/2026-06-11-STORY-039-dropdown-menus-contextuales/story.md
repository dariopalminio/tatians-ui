---
alwaysApply: false
type: story
id: STORY-039
slug: STORY-039-dropdown-menus-contextuales
title: "Implementar componente Dropdown (menú contextual de acciones)"
status: CANCELED
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-11
updated: 2026-06-11
related:
  - EPIC-002-fundation
---
**FINVEST Score:** 4.25 / 5.0
**FINVEST Decisión:** APROBADA
---
[[EPIC-002-fundation]]

# 📖 Historia: Implementar componente Dropdown (menú contextual de acciones)

**Como** desarrollador frontend que integra componentes de tatians-ui en una aplicación React
**Quiero** un componente Dropdown con un trigger que abre y cierra un menú contextual de acciones, donde cada ítem tiene una etiqueta, un ícono opcional y puede marcarse como deshabilitado o destructivo
**Para** ofrecer acciones de overflow (en navbars, tablas y listados) sin construir desde cero el panel flotante, la gestión de foco ni la navegación por teclado

## ✅ Criterios de aceptación

### Escenario principal – Abrir el menú y seleccionar una acción
```gherkin
Dado que renderizo un Dropdown con un trigger "Acciones" y los ítems "Editar", "Duplicar" y "Eliminar"
Cuando el usuario hace clic en el trigger
Entonces el menú se despliega con role="menu" y el trigger expone aria-expanded="true"
  Y el foco pasa al primer ítem accionable del menú
Cuando el usuario hace clic en el ítem "Editar"
Entonces se invoca la acción asociada a ese ítem
  Y el menú se cierra y el foco regresa al trigger
```

### Escenario alternativo – Cerrar con Escape y ítem deshabilitado no accionable
```gherkin
Dado que el menú del Dropdown está abierto y el ítem "Duplicar" tiene isDisabled=true
Cuando el usuario intenta activar el ítem "Duplicar" con clic o Enter
Entonces no se invoca ninguna acción y el ítem se muestra atenuado con aria-disabled="true"
Cuando el usuario presiona la tecla Escape
Entonces el menú se cierra sin invocar ninguna acción
  Y el foco regresa al trigger con aria-expanded="false"
```

### Escenario alternativo – Navegación por teclado entre ítems
```gherkin
Dado que el menú del Dropdown está abierto con el foco en el primer ítem
Cuando el usuario presiona la flecha Abajo y luego Enter sobre un ítem destructivo (color="danger")
Entonces el foco recorre los ítems accionables omitiendo los deshabilitados
  Y al presionar Enter se invoca la acción del ítem enfocado y el menú se cierra
```

### Requerimiento: anatomía y variantes de ítems
- El Dropdown se compone de un `trigger` (típicamente un Button) y un `menu` con ítems de acción.
- Cada ítem acepta una `label`, un ícono opcional (`startIcon`), estado `isDisabled` y variante destructiva `color="danger"`.
- El panel soporta `placement` configurable (por ejemplo bottom-start, bottom-end) respecto al trigger.

### Requerimiento: componente en la demo
- Los componentes tienen su demostración en `apps/react-demo` (DropdownDemo.tsx + DropdownPage.tsx + Route en App.tsx + entrada en SidebarDemo.tsx)

### Requerimiento: componente en Storybook
- Storybook stories para el componente nuevo (Dropdown.stories.tsx) y se visualizan correctamente en `apps/storybook`

## ⚙️ Criterios no funcionales

* Accesibilidad: cumple WCAG 2.1 AA — trigger con `aria-haspopup="menu"` y `aria-expanded`, panel con `role="menu"`, ítems con `role="menuitem"`, gestión de foco al abrir/cerrar y soporte de `prefers-reduced-motion`.
* Interacción por teclado: flechas Arriba/Abajo para moverse entre ítems, Enter/Space para activar, Escape para cerrar, y typeahead para saltar a un ítem por su texto inicial.
* Cierre: el menú se cierra al seleccionar un ítem accionable, al presionar Escape y al hacer clic fuera del panel.
* Estilos: usa exclusivamente tokens semánticos `--ui-*`; sin valores visuales hardcodeados ni CSS-in-JS.
* API: expone la prop `testId` con valor por defecto `ui-dropdown` y renderiza `data-testid` por defecto.
* Valor observable: concentra las acciones de overflow accesibles en un solo punto (navbars, filas de tablas, listados), evitando saturar la interfaz con botones y habilitando navegación completa por teclado.

## 📎 Notas / contexto adicional

El Dropdown es un componente controlado por composición (trigger + menú de ítems). El consumidor provee las etiquetas y los handlers de cada acción como props. La anatomía de composición (`Dropdown.Trigger`/`Menu`/`Item`) y el inventario de props son **intención de producto**; su contrato definitivo se cierra en `design.md`, no en los criterios de aceptación.

Fuera de scope de esta historia (candidatos a historias derivadas):
- Modos de selección con estado persistente (`selectionMode` none/single/multiple con marcas de selección).
- Secciones agrupadas (`DropdownSection`) y separadores entre grupos.
- Descripciones secundarias por ítem y atajos de teclado mostrados en el ítem.
- Posicionamiento avanzado con colisión/flip automático del panel.

Ejemplo de uso esperado:
```tsx
import { Dropdown, Button } from '@tatians-react-ui-lib/ui';

export function Basic() {
  return (
    <Dropdown placement="bottom-start">
      <Dropdown.Trigger>
        <Button>Acciones</Button>
      </Dropdown.Trigger>
      <Dropdown.Menu>
        <Dropdown.Item onAction={onEdit}>Editar</Dropdown.Item>
        <Dropdown.Item isDisabled>Duplicar</Dropdown.Item>
        <Dropdown.Item color="danger" onAction={onDelete}>Eliminar</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
```
- Cancelada porque ya fue implementada en otro workitems.
