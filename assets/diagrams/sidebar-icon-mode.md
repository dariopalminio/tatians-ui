# Sidebar Icon Mode

## Descripción

El layout está compuesto por:

* Topbar (con botón de menú [≡])
* Content
* Footer
* Sidebar (modo icon) con botón de cierre [X]

## Comportamiento

* El sidebar tiene dos estados: Compacto (solo íconos) y Expandido (full width)
* El sidebar en estado compacto muestra solo los íconos de los menús
* El sidebar en estado compacto muestra botón [≡]
* Clic en ☰ Expande sidebar permanente
* Hover en zona sidebar Expande sidebar temporalmente
* El sidebar en estado expandido muestra el contenido completo de los menús
* Botón ✕ en sidebar Vuelve a compacto	
* Clic fuera N/A
* Escape N/A
* Breakpoint:
  - Desktop (>1024px): icon
  - Tablet (768-1024px): overlay, en tablet Automáticamente se convierte en overlay para mejor UX táctil
  - Mobile (<768px): overlay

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