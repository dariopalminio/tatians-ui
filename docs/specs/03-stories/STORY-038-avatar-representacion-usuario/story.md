---
alwaysApply: false
type: story
id: STORY-038
slug: STORY-038-avatar-representacion-usuario
title: "Avatar — representación visual del usuario con fallback"
status: READY-FOR-IMPLEMENT
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-11
updated: 2026-06-11
related:
  - EPIC-002-fundation
---
**FINVEST Score:** 4.50 / 5.0
**FINVEST Decisión:** APROBADA
---
[[EPIC-002-fundation]]

# 📖 Historia: Avatar — representación visual del usuario con fallback

**Como** desarrollador que integra `@tatians-react-ui-lib/ui` en su aplicación React  
**Quiero** un componente `<Avatar>` que muestre la imagen del usuario (`src` + `alt`) y, cuando la imagen no exista o falle al cargar, recurra automáticamente a un fallback (iniciales del nombre o ícono genérico), con tamaños (`sm`, `md`, `lg`) y forma (`circle`, `square`)  
**Para** representar usuarios de forma consistente y accesible en perfiles, comentarios y encabezados sin construir la lógica de fallback desde cero

## ✅ Criterios de aceptación

### Escenario principal – Muestra la imagen del usuario

```gherkin
Dado que importo Avatar desde "@tatians-react-ui-lib/ui"
Cuando renderizo <Avatar src="https://cdn/u/ana.jpg" alt="Ana Pérez" />
Entonces el componente muestra la imagen indicada en "src"
  Y la imagen tiene un texto alternativo accesible igual a "Ana Pérez"
  Y aplica el tamaño mediano y la forma circular por defecto
```

### Escenario alternativo / error – Fallback a iniciales cuando la imagen falla

```gherkin
Dado que renderizo <Avatar src="https://cdn/roto.jpg" name="Ana Pérez" />
Cuando la imagen falla al cargar (evento onError)
Entonces el componente deja de mostrar la imagen rota
  Y muestra las iniciales "AP" derivadas del valor de "name"
  Pero si no se proporciona "name" muestra un ícono de usuario genérico
```

### Escenario con datos – El avatar aplica el tamaño y la forma indicados

```gherkin
Escenario: Avatar aplica el tamaño "<size>" y la forma "<shape>" indicados
  Dado que renderizo <Avatar name="Ana Pérez" size="<size>" shape="<shape>" />
  Cuando el componente se monta en el DOM
  Entonces el avatar se muestra con el tamaño "<size>" y la forma "<shape>"
Ejemplos:
  | size | shape  |
  | sm   | circle |
  | md   | square |
  | lg   | circle |
```

### Requerimiento: componente en la demo

DEBE incluir un ejemplo en la aplicación demo.

### Requerimiento: componente en Storybook

DEBE incluir un ejemplo en Storybook.

## ⚙️ Criterios no funcionales

* Accesibilidad: cuando se renderiza una imagen DEBE tener `alt` (nombre accesible del usuario); cuando se muestra el fallback de iniciales o ícono, el componente DEBE exponer un nombre accesible equivalente (p. ej. `aria-label`) para lectores de pantalla (WCAG 2.1 AA)
* Performance: estilos en CSS puro con tokens semánticos `--ui-*`; el fallback se gestiona vía el evento `onError` de la imagen sin dependencias JavaScript de runtime
* UX: el fallback evita mostrar el ícono de imagen rota del navegador; las iniciales se derivan del valor de `name` (primera letra del nombre y del apellido, en mayúsculas)
* Tipado: los valores inválidos para `size` y `shape` deben producir error de compilación TypeScript en modo strict
* Valor observable: el usuario nunca ve una imagen rota — siempre se muestra imagen válida, iniciales o ícono genérico —, garantizando identidad visual consistente en perfiles, comentarios y encabezados

## 📎 Notas / contexto adicional

- El inventario cerrado de props y la nomenclatura de clases CSS (BEM) son **intención de producto**; su contrato definitivo se especifica en `design.md`, no en los criterios de aceptación.
- Prioridad del contenido renderizado: imagen válida (`src`) → iniciales (`name`) → ícono de usuario genérico (sin `src` ni `name`).
- El componente debe renderizar `data-testid` por defecto y aceptar la prop `testId` (Testing IDs como API pública).
- **Fuera de scope (futuras historias):** `AvatarGroup` con apilado de avatares y contador `+N` (prop `max`); estado `disabled`; variantes de color/borde semántico (`bordered`, `color`). Esta historia se acota a imagen + fallback + tamaño + forma + accesibilidad para cumplir INVEST "Small".
