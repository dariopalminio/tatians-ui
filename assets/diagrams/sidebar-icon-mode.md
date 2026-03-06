# Sidebar Icon Mode

## Descripción

El layout está compuesto por:

* Topbar (sin botones [☰]/[X] en modo icon)
* Sidebar (modo icon) con control interno [☰]/[X]
* Content
* Footer

## Comportamiento de expansión y contracción

En modo icon ahora el sidebar se comporta así:

* En desktop, el sidebar siempre queda visible como rail compacto (no desaparece del todo).
* El botón ☰ de abrir ya no aparece en el topbar cuando el modo efectivo es icon; el trigger vive dentro del propio sidebar.
* En estado compacto se ve el botón ☰ interno (sidebar-icon-open-btn).
* Al pasar el mouse o hacer focus, el rail se expande en su propio flujo (push), empujando el contenido en vez de superponerse como overlay.
* En estado compacto, el texto del menú se oculta; en hover/focus/expandido persistente vuelve a mostrarse.
* Mientras está solo “expandido temporalmente” (hover/focus), no se muestra la X.
* La X (sidebar-close-btn) aparece cuando lo dejas fijado/abierto (pinned expanded), y al cerrarlo vuelve al estado compacto con ☰.
* En breakpoints pequeños (tablet/mobile), el modo solicitado icon se remapea a overlay por diseño responsive.
* En mobile, el control de apertura vive en topbar (`sidebar-mobile-toggle`) porque el modo efectivo es overlay.

## Comportamiento general

* El sidebar tiene dos estados: Compacto (solo íconos) y Expandido (full width) con texto e íconos.
* Breakpoint:
  - Desktop (>=1024px): icon
  - Tablet (768-1023px): overlay, en tablet automáticamente se convierte en overlay para mejor UX táctil
  - Mobile (<768px): overlay
* Hover expand (evitar flickering):
  - Delay apertura por defecto: 150ms (configurable)
  - Delay cierre por defecto: 300ms (configurable)
  - Colapso automático al salir del sidebar
* Tooltips en modo icon: cuando el sidebar está compacto, los ítems muestran tooltip (por `title`) para compensar la ausencia de texto visible.
  - [📊]  → Tooltip: "Dashboard"
  - [👤]  → Tooltip: "Users"
  - [⚙]  → Tooltip: "Settings"
  - En estado expandido el texto ya es visible.
* Estado activo del menú: El ítem del menú correspondiente a la ruta actual debe reflejar un estado activo (e.g., color destacado, fondo diferente).
  - barra fina lateral izquierda
* Estados de interacción:
  - Estado Hover: comportamiento background leve
  - Estado Active: color primario
  - Estado Focus: outline accesible
  - Estado Disabled: opacidad
* Animaciones
  - Expand/collapse duration: ~220ms (por defecto)
  - Easing: cubic-bezier(0.4, 0, 0.2, 1)
* Anchos del sidebar: respetar el ancho definido en el diseño para los diferentes modo (todos los modos tienen el mismo ancho).
* Estado expandido temporal en flujo: cuando el sidebar compacto se expande por hover/focus sí empuja el layout.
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
|    | Topbar                                      |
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