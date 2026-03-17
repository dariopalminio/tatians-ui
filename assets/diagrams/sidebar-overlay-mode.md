# Sidebar Overlay Mode

## Descripción

El layout está compuesto por:

* Topbar (con botón de menú [≡])
* Content
* Footer
* Sidebar (modo overlay) con botón de cierre [X]

## Comportamiento

* El sidebar al abrirse se superpone encima del contenido con un backdrop semi-transparente
* El layout base no se modifica estructuralmente
* **Estado visual derivado**: `isVisuallyOpen = sidebarOpen || (sidebarMode === 'icon' && sidebarExpanded)`
* Botón ☰ visible solo cuando `!isVisuallyOpen` (FR-003)
* Botón ✕ visible solo cuando sidebar está abierto
* **Apertura explícita**: Clic en ☰ abre overlay y muestra backdrop (FR-001)
* **Hover deshabilitado**: Hover en ☰ o zona lateral NO abre el sidebar (FR-007)
* **Cierre múltiple**: Clic en ✕, Escape, backdrop, o navegación cierra overlay (FR-004, FR-005, FR-008, FR-009)
* **Backdrop**: Solo aparece con apertura explícita (`sidebarOpen === true`), NO con hover temporal (FR-006)
* Transiciones suaves (CSS)
* Detector de floating NO se renderiza en modo overlay (T030)
* Breakpoint:
  - Desktop (>1024px): overlay soporta context close
  - Tablet (768-1024px): overlay soporta context close
  - Mobile (<768px): push/icon se convierten a overlay con context close

## Diagrama ASCII

Estado: Cerrado
```
+--------------------------------------------------+
| [≡] Topbar                                       |
+--------------------------------------------------+
| Content                                          |
|                                                  |
|   +---------+   +---------+   +---------+       |
|   |    1    |   |    2    |   |    3    |       |
|   +---------+   +---------+   +---------+       |
|                                                  |
+--------------------------------------------------+
| Footer                                           |
+--------------------------------------------------+
```
Estado: Abierto (Overlay)

```
+---------------+==================================+
| [X] Topbar    |░░░░░ Backdrop (Dimmed)  ░░░░░░░░░|
+---------------+  ---------------------------   ░░|
| Sidebar       |░░  Content                     ░░|
| [ ] Menu 01   |░░                              ░░|
| [ ] Menu 02   |░░  +---------+   +---------+   ░░|
| [ ] Menu 03   |░░  |    2    |   |    3    |   ░░|
| [ ] Menu 04   |░░  +---------+   +---------+   ░░|
| [ ] Menu n    |░░                              ░░|
|               |░░                              ░░|
+---------------+░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░|
+=================================================+
| Footer                                           |
+--------------------------------------------------+
```

**Leyenda**:
- `[≡]`: Botón hamburger (abre overlay)
- `[X]`: Botón close (cierra overlay)
- `░░`: Backdrop semi-transparente (clickeable para cerrar)

**Roles ARIA**:
- Sidebar: `role="dialog" aria-modal="true"` (cuando overlay está abierto)
- Backdrop: `aria-hidden="true"` (decorativo)
- Close button: `aria-label="Close sidebar"`

**Estados visuales**:
- `isVisuallyOpen = false`: ☰ visible, sidebar oculto, sin backdrop
- `isVisuallyOpen = true`: ☰ oculto, sidebar visible, backdrop presente (solo si `sidebarOpen === true`)
