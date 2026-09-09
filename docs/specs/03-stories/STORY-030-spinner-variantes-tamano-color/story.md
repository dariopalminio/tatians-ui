---
alwaysApply: false
type: story
id: STORY-030
slug: STORY-030-spinner-variantes-tamano-color
title: "Spinner — variantes de tamaño y color"
status: READY-FOR-IMPLEMENT
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-10
updated: 2026-06-10
related: []
---
**FINVEST Score:** F✓ I✓ N✓ V✓ E✓ S✓ T✓
**FINVEST Decisión:** APROBADA
---

# 📖 Historia: Spinner — variantes de tamaño y color

**Como** desarrollador que integra `@tatians-react-ui-lib/ui` en su aplicación React  
**Quiero** un componente `<Spinner>` con variantes de tamaño (`sm`, `md`, `lg`) y color (`default`, `primary`, `secondary`, `warning`, `danger`, `success`)  
**Para** indicar estados de carga de forma visualmente consistente y accesible sin implementar animaciones desde cero

## ✅ Criterios de aceptación

### Escenario principal – Renderizado con props por defecto

```gherkin
Dado que importo Spinner desde "@tatians-react-ui-lib/ui"
Cuando renderizo <Spinner /> sin ninguna prop
Entonces el componente muestra una animación de giro continuo
  Y aplica el tamaño mediano por defecto (clase "ui-spinner--md")
  Y hereda el color del contexto CSS por defecto (color="current")
  Y tiene el atributo role="status" para lectores de pantalla
  Y tiene un aria-label con valor "Cargando" por defecto
```

### Escenario alternativo / error – Prop className adicional

```gherkin
Dado que renderizo <Spinner className="custom-loader" />
Cuando el componente se monta en el DOM
Entonces el elemento raíz tiene la clase "ui-spinner"
  Y también tiene la clase "custom-loader"
  Pero los estilos internos del spinner no se ven alterados
```

### Escenario con datos – Variantes de tamaño y color

```gherkin
Escenario: Spinner con tamaño "<size>" aplica la clase CSS correcta
  Dado que renderizo <Spinner size="<size>" />
  Cuando el componente se monta en el DOM
  Entonces el elemento raíz tiene la clase "ui-spinner--<size>"
Ejemplos:
  | size |
  | sm   |
  | md   |
  | lg   |
```

```gherkin
Escenario: Spinner con color "<color>" aplica la clase CSS correcta
  Dado que renderizo <Spinner color="<color>" />
  Cuando el componente se monta en el DOM
  Entonces el elemento raíz tiene la clase "ui-spinner--<color>"
Ejemplos:
  | color     |
  | default   |
  | primary   |
  | secondary |
  | warning   |
  | danger    |
  | success   |
```
### Requerimiento: componente en la demo

DEBE incluir un ejemplo en la aplicación demo.

### Requerimiento: componente en Storybook

DEBE incluir un ejemplo en Storybook.

## ⚙️ Criterios no funcionales

* Accesibilidad: `role="status"` obligatorio en el elemento raíz; `aria-label` con valor por defecto "Cargando"; compatible con lectores de pantalla (WCAG 2.1 AA)
* Performance: animación implementada con CSS puro (`@keyframes`) — sin dependencias JavaScript de runtime
* Compatibilidad: la prop `className` permite al consumidor extender estilos sin romper la encapsulación del componente (compatible con Tailwind CSS u otras utilidades)
* Tipado: los valores inválidos para `size` y `color` deben producir error de compilación TypeScript en modo strict

## 📎 Notas / contexto adicional

- La librería usa CSS plano + CSS Variables con tokens semánticos `--ui-*`; el consumidor puede añadir Tailwind u otras clases mediante la prop `className`
- El valor de `color="current"` hereda el color del elemento padre mediante `currentColor` de CSS
- El componente no acepta `children` — es un indicador visual puro
- La clase BEM raíz es `ui-spinner`; los modificadores siguen el patrón `ui-spinner--{variant}`
- Nota de corrección: el input de referencia incluye "secundary" (typo); el valor correcto de la prop es `"secondary"`
