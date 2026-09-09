---
alwaysApply: false
type: story
id: STORY-031
slug: STORY-031-progress-bar-anatomia-tamanos-colores
title: "ProgressBar — anatomía compuesta, tamaños y colores"
status: READY-FOR-IMPLEMENT
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-10
updated: 2026-06-10
related:
  - STORY-032-progress-bar-indeterminado-escala-valor
---
**FINVEST Score:** F✓ I✓ N✓ V✓ E✓ S✓ T✓
**FINVEST Decisión:** APROBADA
---

# 📖 Historia: ProgressBar — anatomía compuesta, tamaños y colores

**Como** desarrollador que integra `@tatians-react-ui-lib/ui` en su aplicación React  
**Quiero** un componente `<ProgressBar>` con anatomía compuesta (`Track`, `Fill`, `Output`), variantes de tamaño y color, y visualización del valor porcentual  
**Para** comunicar el avance de operaciones determinadas de forma accesible y visualmente coherente con el sistema de diseño sin implementar la barra desde cero

## ✅ Criterios de aceptación

### Escenario principal – ProgressBar con valor y anatomía completa

```gherkin
Dado que importo ProgressBar y Label desde "@tatians-react-ui-lib/ui"
Cuando renderizo un ProgressBar con value={60} incluyendo Label, Output, Track y Fill
Entonces la barra de relleno (Fill) ocupa el 60% del ancho del Track
  Y el Output muestra el texto "60%"
  Y el elemento raíz tiene role="progressbar"
  Y tiene aria-valuenow="60", aria-valuemin="0" y aria-valuemax="100"
  Y aplica el tamaño "md" y color "primary" por defecto
```

### Escenario alternativo / error – Sin label visible, con aria-label

```gherkin
Dado que renderizo <ProgressBar value={40} aria-label="Descarga en progreso" /> sin elemento Label visible
Cuando el componente se monta en el DOM
Entonces el elemento tiene role="progressbar" con aria-label="Descarga en progreso"
  Y la barra de relleno ocupa el 40% del track
  Pero no hay texto de etiqueta visible en el DOM
```

### Escenario con datos – Variantes de tamaño

```gherkin
Escenario: ProgressBar con size="<size>" aplica la clase CSS correcta
  Dado que renderizo <ProgressBar value={50} size="<size>" />
  Cuando el componente se monta en el DOM
  Entonces el contenedor tiene la clase "ui-progress-bar--<size>"
Ejemplos:
  | size |
  | sm   |
  | md   |
  | lg   |
```

### Requerimiento: componente en la demo

DEBE incluir un ejemplo en la aplicación demo.

### Requerimiento: componente en Storybook

DEBE incluir un ejemplo en Storybook.

## ⚙️ Criterios no funcionales

* Accesibilidad: `role="progressbar"` obligatorio; atributos `aria-valuenow`, `aria-valuemin`, `aria-valuemax` requeridos; `aria-label` o `aria-labelledby` cuando no hay `Label` visible (WCAG 2.1 AA)
* Performance: animación de relleno implementada con transición CSS — sin JavaScript de runtime
* Tipado: los valores inválidos para `size` y `color` deben producir error de compilación TypeScript en modo strict
* BEM: clases `ui-progress-bar`, `ui-progress-bar__track`, `ui-progress-bar__fill`, `ui-progress-bar__output` con modificadores `ui-progress-bar--{size}` y `ui-progress-bar--{color}`

## 📎 Notas / contexto adicional

- Anatomía compuesta (patrón usado en Switch, Select, etc.): `<ProgressBar>` + `<ProgressBar.Track>` + `<ProgressBar.Fill>` + `<ProgressBar.Output>`; el componente `Label` es el mismo existente en la librería
- El Output calcula el porcentaje como `Math.round((value - minValue) / (maxValue - minValue) * 100)` y lo formatea con `Intl.NumberFormat`; por defecto muestra "60%" para value=60
- Variantes de color: `default`, `primary`, `secondary`, `warning`, `danger`, `success` (nota: el input de referencia incluye "secundary" como typo — el valor correcto es `"secondary"`)
- **Fuera de scope de esta historia:** modo indeterminado (`isIndeterminate`), escala de valor personalizada (`minValue`, `maxValue`, `formatOptions`), y el patrón de render prop (`children` como función) — candidatos a STORY-032
