
# Menú vertical con inline submenus

## Descripción

Debe ser:

* SSR compatible (Next.js)
* Navegable
* Accesible
* Controlado
* Basado en estructura declarativa (items JSON) y Serializable
* Fácil integración con routing
* Dark Light mode compatible

## Comportamiento

* Si está colapsado, solo el nivel raíz es visible.
* El modo inline representa un árbol vertical expandible/colapsable.
* Los submenu tienen comportamiento tipo accordion
* Elemento activo destacado visualmente (ej. fondo, barra lateral, etc.)
* Expansión
  - Modo inline:
  - Click en label expande
  - Animación vertical suave (height + opacity)
* Estados Visuales:
  - Default: texto normal
  - Hover: background leve
  - Active:	fondo + color primario
  - Focus: outline accesible
  - Disabled: opacidad reducida
  - Open: flecha rotada
* Accesibilidad:
  - aria-expanded
  - aria-current
  - aria-controls
  - Navegación con teclado (↑ ↓ → ← Enter)


## Diagrama ASCII

Menú colapsado:
```
+--------------------------------------------------+
|  [i] Option 1                                    |
|                                                  |
|  [i] Option 2                                    |
|                                                  |
|  [i] Option 3                                    |
|                                                  |
|  [i] Navigation One v                            |
|                                                  |
|  [i] Navigation Two v                            |
+--------------------------------------------------+
```

Leyenda usada:

> → elemento activo

v → menú colapsado

[ ... ] → elemento con foco visual

[i] → Icono de menú


Menú expandido:
```
+--------------------------------------------------+
|                                                  |
|  [i] Option 1                                    |
|                                                  |
|  [i] Option 2                                    |
|                                                  |
| <<[i] Option 3    >>                             |
|                                                  |
|  [i] Navigation One    ^                         |
|     - Option 5                                   |
|     - Option 6                                   |
|     - Option 7                                   |
|     - Option 8                                   |
|                                                  |
|  [i] Navigation Two    ^                         |
|     - Option 9                                   |
|     - Option 10                                  |
|                                                  |
|      Submenu           ^                         |
|     - Option 11                                  |
|     - Option 12                                  |
|                                                  |
+--------------------------------------------------+
```