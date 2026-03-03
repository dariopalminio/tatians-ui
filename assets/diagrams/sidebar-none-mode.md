# Sidebar None Mode

## Descripción
No existe sidebar visible ni interactiva.

El layout está compuesto únicamente por:

* Topbar
* Content
* Footer

## Comportamiento

* Sidebar no se renderiza (inspeccionar DOM)
* Botón ☰ no está presente en topbar
* Contenido principal ocupa 100% ancho

## Diagrama ASCII

```
+--------------------------------------------------+
| Topbar                                           |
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
