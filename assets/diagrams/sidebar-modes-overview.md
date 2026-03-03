# Sidebar Modes - Comparativa Visual

# Modos de Sidebar Soportados

Según el tipo de aplicación, contexto de uso y necesidades de navegación, se pueden implementar diferentes modos de sidebar. Cada modo tiene sus propias ventajas y casos de uso ideales:

1. **None ('none')**:  Sin sidebar para Landing pages, sitios públicos
2. **Push ('push')**:  Sidebar desplaza el contenido	para Dashboards, apps de productividad (Jira, Asana)
3. **Overlay ('overlay')**: Sidebar flotante sobre contenido para Mobile, paneles contextuales (ChatGPT, Notion móvil)
4. **Icon ('icon')**: Sidebar colapsado a íconos con expansión hover	para Editores (VS Code, Figma)
5. **Dropdown ('dropdown')**: Menú desplegable desde topbar para Navegación simple, sitios con poco espacio o porque se necesita aprovechar el espacio del contenido al máximo (GitHub, Twitter)


## Comportamiento por Modo

Método	push	overlay	icon	dropdown	none
open/close	✅	✅	✅	✅	N/A
expandTemporarily	❌	❌	✅	❌	N/A
Escape	❌	✅	❌	✅	N/A
Clic fuera	❌	✅	❌	✅	N/A


## None Mode
```
┌─────────────────────────────────┐
│  Topbar                         │
├─────────────────────────────────┤
│                                 │
│            CONTENT              │
│                                 │
├─────────────────────────────────┤
│  Footer                         │
└─────────────────────────────────┘
```

## Push Mode (Abierto)
```
┌──────────────┬──────────────────┐
│              │ Topbar           │
│              │──────────────────┤
│   SIDEBAR    │                  │
│   PUSH       │     CONTENT      │
│   (280px)    │                  │
│              │──────────────────┤
│              │    Footer        │
└─────────────────────────────────┘
```

## Overlay Mode (Abierto)
```
┌─────────────────────────────────┐
│  Topbar                         │
├─────────────────────────────────┤
│  ┌──────────────┐               │
│  │   SIDEBAR    │    CONTENT    │
│  │   OVERLAY    │               │
│  │   flotante   │               │
│  └──────────────┘               │
├─────────────────────────────────┤
│  Footer                         │
└─────────────────────────────────┘
```

## Icon Mode (Compacto)
```
┌─────────────────────────────────┐
│  ☰ Topbar                      │
├─────────┬───────────────────────┤
│   ICON  │                       │
│   (72px)│       CONTENT         │
│         │                       │
├─────────┴───────────────────────┤
│  Footer                         │
└─────────────────────────────────┘
```
## Icon Mode (Expandido por hover)
```
┌─────────────────────────────────┐
│ ☰ Topbar                       │
├──────────────┬──────────────────┤
│   SIDEBAR    │                  │
│   EXPANDIDO  │     CONTENT      │
│   temporal   │                  │
├──────────────┴──────────────────┤
│  Footer                         │
└─────────────────────────────────┘
```

## Dropdown Mode (Abierto)
```
┌─────────────────────────────────┐
│  Topbar  Menu ▼            ☰    │
│  ┌─────────────────────────┐    │
│  │ Menu 01                 │    │
│  │ Menu 02                 │    │
│  │ Menu 03                 │    │
│  │ Menu 04                 │    │
│  └─────────────────────────┘    │
├─────────────────────────────────┤
│                                 │
│            CONTENT              │
│                                 │
├─────────────────────────────────┤
│  Footer                         │
└─────────────────────────────────┘
```

