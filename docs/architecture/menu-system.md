
# Menu System (Feature 020)

## Scope

`Menu` es un componente de navegacion jerarquica para sidebar con alcance actual a `mode="inline"`.

- Compatible con React y Next.js App Router.
- SSR-safe (sin dependencias de `window` en render inicial).
- API controlada/no-controlada para `selectedKeys` y `openKeys`.
- Soporte de `href` y navegacion programatica via `onSelect`.
- Semantica de navegacion con `nav/ul/li/a|button`.

## Data Model

El componente recibe un arbol declarativo serializable:

```ts
interface MenuItem {
  key: string;
  label: string;
  href?: string;
  icon?: string;
  disabled?: boolean;
  type?: "item" | "group" | "divider";
  children?: MenuItem[];
}
```

Normalizacion aplicada:

- `type` por defecto: `item`.
- Claves duplicadas: estrategia `keep-first`.
- En desarrollo se emite `console.warn` para diagnostico.

## Behavioral Rules

- Solo `inline` esta soportado en esta feature.
- Accordion por nivel: al abrir un submenu, se cierra otro submenu abierto en la misma profundidad.
- En `collapsed=true` solo se renderiza el nivel raiz; no se abre submenu por hover.
- Submenu se abre/cierra por click, `Enter` y `Space`.
- `ArrowRight` abre submenu cerrado; `ArrowLeft` y `Escape` cierran submenu abierto.
- `ArrowUp/ArrowDown/Home/End` mueven foco entre elementos interactivos.
- `divider` no es seleccionable, `group` no es interactivo.

## Accessibility

- Contenedor: `<nav aria-label="...">`.
- Estructura: listas semanticas (`ul/li`) con controles nativos (`a` o `button`).
- Atributos dinamicos:
  - `aria-expanded` en toggles de submenu.
  - `aria-controls` enlazando toggle y lista hija.
  - `aria-current="page"` para item seleccionado.
  - `aria-disabled`/`disabled` para items deshabilitados.

No se implementa patron ARIA `role="menu"` intencionalmente para preservar semantica de navegacion de sitio.

## Public API

```ts
interface MenuProps {
  items: MenuItem[];
  mode?: "inline";
  selectedKeys?: string[];
  defaultSelectedKeys?: string[];
  openKeys?: string[];
  defaultOpenKeys?: string[];
  onSelect?: (info: MenuInfo) => void;
  onOpenChange?: (openKeys: string[]) => void;
  collapsed?: boolean;
  className?: string;
  testId?: string;
  "aria-label"?: string;
}
```

```ts
interface MenuInfo {
  key: string;
  keyPath: string[];
  href?: string;
  source: "mouse" | "keyboard" | "programmatic";
  selectedKeysSnapshot: string[];
  openKeysSnapshot: string[];
}
```

Regla de precedencia:

- Si se proveen props controladas (`selectedKeys`, `openKeys`), tienen prioridad sobre `default*`.

## TestId Contract

- Root: `data-testid="ui-menu"` (override con `testId`).
- Items: `data-testid="ui-menu-item-{key}"`.
- Toggles: `data-testid="ui-menu-toggle-{key}"`.

## Integration Pattern (Demo)

`SidebarDemo` usa `Menu` como fuente de verdad de navegacion:

- `selectedKeys` derivados de `location.pathname`.
- `onSelect` ejecuta navegacion programatica con `navigate(info.href)`.
- En mobile se cierra sidebar despues de seleccionar item.

## Styling System

- CSS plano en `Menu.css` con convencion BEM (`ui-menu__*`).
- Tokens semanticos `--ui-*` para color, borde, foco y espaciado.
- Soporte de `prefers-reduced-motion` para transiciones.


