# Sidebar Overlay Mode

## Descripción

El layout está compuesto por:

* Topbar (con botón de menú [≡])
* Content
* Footer
* Sidebar (modo overlay) con botón de cierre [X]

## Comportamiento

* El sidebar al abrirse se superpone encima del contenido.
* El layout base no se modifica estructuralmente.
* Botón ☰ visible solo cuando sidebar está cerrado
* Botón ✕ visible solo cuando sidebar está abierto
* Clic en ☰ Abre overlay
* Hover en ☰ no hace nada (no se expande)
* Hover en zona sidebar Abre overlay temporalmente
* Clic fuera de sidebar o tecla Escape Cierra overlay
* Transiciones suaves (CSS)
* Botón ✕ en sidebar cierra overlay
* Breakpoint:
  - Desktop (>1024px): overlay
  - Tablet (768-1024px): overlay
  - Mobile (<768px): overlay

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
+---------------+----------------------------------+
| [X] Sidebar   | Topbar                           |
|               +----------------------------------+
| [ ] Menu 01   | t                         |
| [ ] Menu 02   |                                  |
| [ ] Menu 03   |   +---------+   +---------+      |
| [ ] Menu 04   |   |    2    |   |    3    |      |
|               |   +---------+   +---------+      |
| [ ] Menu n    |                                  |
|               |                                  |
+---------------+                                  |
+--------------------------------------------------+
| Footer                                           |
+--------------------------------------------------+
```
