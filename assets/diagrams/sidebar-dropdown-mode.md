# Sidebar Dropdown Mode (Idea a revisar si es factible y útil)

## Descripción

El menú no ocupa una columna fija.

## Comportamiento

* Se despliega como un panel flotante debajo del botón del topbar.
* El botón de apertura siempre está visible, y el menú se muestra/oculta al hacer clic en él.

## Diagrama ASCII

Estado: Cerrado
```
+--------------------------------------------------+
| [≡] Topbar                                       |
+--------------------------------------------------+
|                                                  |
|                    Content                       |
|                                                  |
+--------------------------------------------------+
| Footer                                           |
+--------------------------------------------------+
```

Estado: Abierto (Dropdown)

```
+--------------------------------------------------+
| [≡] Topbar                                       |
|--+---------------+-------------------------------|
|  | [ ] Menu 01   |                               |
|  | [ ] Menu 02   |     Content                   |
|  | [ ] Menu 03   |                               |
|  | [ ] Menu 04   |                               |
|  |               |                               |
|  | [ ] Menu n    |                               |
|  +---------------+                               |
+--------------------------------------------------+
| Footer                                           |
+--------------------------------------------------+
```
