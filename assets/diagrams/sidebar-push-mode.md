# Sidebar Push Mode

## Descripción

El layout está compuesto por:

* Topbar (con botón de menú [≡])
* Content
* Footer
* Sidebar (modo push) con botón de cierre [X]

## Comportamiento

* El sidebar al abrirse empuja el contenido hacia la derecha.
* No se superpone; modifica el layout estructural.
* Al hacer clic en ☰, sidebar se abre y contenido se desplaza
* Al hacer clic en ✕, sidebar se cierra y contenido recupera espacio
* El estado abierto/cerrado se puede controlar externamente
* sidebarWidth es respetado
* Transiciones suaves (CSS)
* Botón ☰ visible solo cuando sidebar está cerrado
* Botón ✕ visible solo cuando sidebar está abierto
* Comportamiento Responsive push:
  - Sidebar se muestra como panel lateral izquierdo
  - Contenido se ajusta al espacio restante
* Breakpoint:
  - Desktop (>1024px): push
  - Tablet (768-1024px): push, en tablet: Opcional, depende del contenido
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

Estado: Abierto
```
+---------------+----------------------------------+
| [X] Topbar                                       |
+---------------+----------------------------------+
| Sidebar       | Content                          |
| [ ] Menu 01   |                                  |
| [ ] Menu 02   |   +---------+   +---------+      |
| [ ] Menu 03   |   |    1    |   |    2    |      |
| [ ] Menu 04   |   +---------+   +---------+      |
| [ ] Menu n    |                                  |
|               |   +---------+                    |
|               |   |    3    |                    |
|               |   +---------+                    |
+               |----------------------------------+
|               | Footer                           |
+---------------+----------------------------------+
```
