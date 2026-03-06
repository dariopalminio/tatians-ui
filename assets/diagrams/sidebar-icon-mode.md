# Sidebar Icon Mode

## Descripción

El layout está compuesto por:

* Topbar (con botón de menú [≡])
* Content
* Footer
* Sidebar (modo icon) con botón de cierre [X]

## Comportamiento de expansión y contracción

En modo icon ahora el sidebar se comporta así:

* En desktop, el sidebar siempre queda visible como rail compacto (no desaparece del todo).
* El botón ☰ de abrir ya no aparece en el topbar cuando el modo efectivo es icon; el trigger vive dentro del propio sidebar.
* En estado compacto se ve el botón ☰ interno (sidebar-icon-open-btn).
* Al pasar el mouse o hacer focus, el rail se expande en su propio flujo (push), empujando el contenido en vez de superponerse como overlay.
* Mientras está solo “expandido temporalmente” (hover/focus), no se muestra la X.
* La X (sidebar-close-btn) aparece cuando lo dejas fijado/abierto (pinned expanded), y al cerrarlo vuelve al estado compacto con ☰.
* En breakpoints pequeños (tablet/mobile), el modo solicitado icon se remapea a overlay por diseño responsive.

## Comportamiento general

* El sidebar tiene dos estados: Compacto (solo íconos) y Expandido (full width) con texto e íconos.
* Breakpoint:
  - Desktop (>1024px): icon
  - Tablet (768-1024px): overlay, en tablet Automáticamente se convierte en overlay para mejor UX táctil
  - Mobile (<768px): overlay
* Hover expand (evitar flickering):
  - Delay apertura: 150–250ms
  - Delay cierre: 300–400ms
  - Colapso automático al salir del sidebar
* Tooltips en modo icon: Cuando el sidebar está compacto, los ítems deben mostrar tooltip. En un sidebar con modo colapsado (icon-only) los tooltips reemplazan el texto visible.
  - [📊]  → Tooltip: "Dashboard"
  - [👤]  → Tooltip: "Users"
  - [⚙]  → Tooltip: "Settings"
  - En estado Expandido el tooltip no es necesario.
* Estado activo del menú: El ítem del menú correspondiente a la ruta actual debe reflejar un estado activo (e.g., color destacado, fondo diferente).
  - barra fina lateral izquierda
* Estados de interacción:
  - Estado Hover: comportamiento background leve
  - Estado Active: color primario
  - Estado Focus: outline accesible
  - Estado Disabled: opacidad
* Animaciones
  - Expand/collapse duration: 200–250ms
  - Easing: ease-in-out
* Anchos del sidebar: respetar el ancho definido en el diseño para los diferentes modo (todos los modos tienen el mismo ancho).
* Estado "Floating expand": Cuando el sidebar compacto se expande por hover pero no empuja el layout.
+----+
|📊  |
|👤  |
|⚙  |
+----+
   ↓ hover
+----------------+
|📊 Dashboard    |
|👤 Users        |
|⚙ Settings     |
+----------------+


## Diagrama ASCII

Estado: Compacto
```
+----+---------------------------------------------+
|[≡] | Topbar                                      |
|----+---------------------------------------------+
|[ ] | Content                                     |
|[ ] |                                              |
|[ ] |   +---------+   +---------+   +---------+   |
|[ ] |   |    1    |   |    2    |   |    3    |   |
|    |   +---------+   +---------+   +---------+   |
|    |                                              |
+----+---------------------------------------------+
|    | Footer                                      |
+----+---------------------------------------------+
```

Estado: Expandido
```
+---------------+----------------------------------+
| [X]           | Topbar                           |
|               +----------------------------------+
| [ ] Menu 01   | Content                          |
| [ ] Menu 02   |                                  |
| [ ] Menu 03   |   +---------+   +---------+      |
| [ ] Menu 04   |   |    1    |   |    2    |      |
|               |   +---------+   +---------+      |
| [ ] Menu n    |                                  |
|               |   +---------+                    |
|               |   |    3    |                    |
|               |   +---------+                    |
+---------------+----------------------------------+
|               | Footer                           |
+---------------+----------------------------------+
```