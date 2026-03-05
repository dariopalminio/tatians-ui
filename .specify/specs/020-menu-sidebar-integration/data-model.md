# Data Model - Menu Sidebar Integration

## Entity: MenuItem
- Description: Nodo serializable del arbol de navegacion.
- Fields:
  - `key: string` (required, unique in whole tree)
  - `label: string | ReactNodeLike` (required)
  - `href?: string` (optional, route target)
  - `icon?: string | IconToken` (optional, visual cue)
  - `disabled?: boolean` (default: false)
  - `type?: 'item' | 'group' | 'divider'` (default: 'item')
  - `children?: MenuItem[]` (optional, submenu nesting)
- Validation Rules:
  - `key` MUST be stable and non-empty.
  - Duplicate `key` entries keep first occurrence; duplicates are ignored with dev warning.
  - `type='divider'` MUST NOT be selectable.
  - `type='group'` MUST NOT be clickable/selectable.
  - `children` only valid for submenu/group items.

## Entity: MenuTree
- Description: Coleccion jerarquica de `MenuItem` para renderizado.
- Fields:
  - `rootItems: MenuItem[]`
  - `depthIndex: Record<string, number>`
  - `parentIndex: Record<string, string | null>`
- Relationships:
  - One-to-many: `MenuItem` parent -> children.
- Validation Rules:
  - Tree MUST be acyclic.
  - Depth ordering MUST be deterministic by input order.

## Entity: MenuState
- Description: Estado observable del componente.
- Fields:
  - `selectedKeys: string[]`
  - `openKeys: string[]`
  - `collapsed: boolean`
  - `focusKey?: string`
- State Transitions:
  - `SELECT_ITEM(key)`: actualiza `selectedKeys` si item es seleccionable.
  - `TOGGLE_SUBMENU(key)`: abre/cierra submenu segun regla accordion por nivel.
  - `COLLAPSE(true)`: mantiene estado logico de `openKeys`, reduce vista a raiz.
  - `COLLAPSE(false)`: restaura vista expandida segun `openKeys`.
- Validation Rules:
  - Si prop controlada existe (`selectedKeys`/`openKeys`), `default*` equivalente se ignora.
  - `openKeys` MUST only contain submenu keys existentes.

## Entity: MenuInteraction
- Description: Payload de evento emitido al consumidor.
- Fields:
  - `key: string`
  - `keyPath: string[]`
  - `href?: string`
  - `eventType: 'select' | 'open-change'`
  - `selectedKeysSnapshot: string[]`
  - `openKeysSnapshot: string[]`
- Relationships:
  - Referencia 1 `MenuItem` objetivo.

## Entity: SidebarMenuBinding
- Description: Configuracion de integracion entre `Sidebar` y `Menu` en app demo.
- Fields:
  - `sidebarCollapsed: boolean`
  - `menuItemsSource: MenuItem[]`
  - `onNavigate: (interaction) => void`
- Validation Rules:
  - Debe sincronizar `collapsed` del Sidebar con `collapsed` del Menu.
  - En breakpoint mobile, navegacion debe permitir cierre contextual de sidebar post-seleccion.
