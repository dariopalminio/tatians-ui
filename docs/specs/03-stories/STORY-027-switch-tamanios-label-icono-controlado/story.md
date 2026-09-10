---
alwaysApply: false
type: story
id: STORY-027
slug: STORY-027-switch-tamanios-posicion-etiqueta
title: "Switch con variantes de tamaño y posición de etiqueta"
status: IMPLEMENT
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-07
updated: 2026-06-07
related:
  - EPIC-002-fundation
  - STORY-026-switch-componente-basico
  - STORY-028-switch-controlado-descripcion-design
  - STORY-029-switch-icono-thumb-orientacion-design
---
**FINVEST Score:** [pendiente — ejecutar /story-evaluation]
**FINVEST Decisión:** [pendiente]
---
[[EPIC-002-fundation]]
[[STORY-026-switch-componente-basico]]
[[STORY-028-switch-controlado-descripcion-design]]
[[STORY-029-switch-icono-thumb-orientacion-design]]

# 📖 Historia: Switch con variantes de tamaño y posición de etiqueta

**Como** desarrollador de aplicaciones React que integra tatians-ui  
**Quiero** configurar el tamaño del Switch (small, medium, large) y la posición de su etiqueta (right, left, top, bottom)  
**Para** adaptar el control a formularios compactos, layouts con restricciones espaciales o diseños de tarjeta sin construir estilos adicionales

## ✅ Criterios de aceptación

### Escenario con datos – Variantes de tamaño (Scenario Outline)

```gherkin
Escenario: Switch con variante de tamaño <size>
  Dado que el desarrollador configura el Switch con size="<size>"
  Cuando el componente se renderiza
  Entonces el control (thumb y track) tiene las dimensiones correspondientes a "<size>"
    Y la etiqueta (si existe) muestra el tamaño de fuente proporcional a "<size>"

Ejemplos:
  | size   |
  | small  |
  | medium |
  | large  |
```

### Escenario principal – Etiqueta posicionada a la izquierda del control

```gherkin
Dado que el desarrollador configura la prop labelPlacement="left"
Cuando el componente se renderiza
Entonces la etiqueta aparece a la izquierda del control
  Y el espaciado entre etiqueta y control usa tokens CSS del tipo --ui-spacing-*
```

### Escenario alternativo – Switch sin etiqueta requiere aria-label

```gherkin
Dado que el desarrollador usa el Switch sin texto de etiqueta
  Y no provee la prop aria-label
Cuando el componente se renderiza
Entonces el control expone un atributo "aria-label" descriptivo provisto por el consumidor
  Y no existe ningún elemento de etiqueta visible en el DOM
```

### Requerimiento: componente en la demo

La demo en `apps/react-demo` (SwitchDemo.tsx + SwitchPage.tsx) DEBE incluir controles visuales para `size` (small/medium/large) y `labelPlacement` (right/left/top/bottom) con ejemplos de cada combinación.

### Requerimiento: componente en Storybook

Switch.stories.tsx con controles interactivos para `size` y `labelPlacement`.

## ⚙️ Criterios no funcionales

* Tokens: todas las dimensiones del control (ancho, alto, radio, thumb) y el spacing de etiqueta usan tokens semánticos `--ui-*`; no se hardcodean valores en px
* Accesibilidad: `aria-label` es obligatorio cuando no hay etiqueta visible; el tamaño no afecta el área de clic mínima (44×44 px WCAG 2.1 AA); `labelPlacement` no altera el orden de lectura en lectores de pantalla
* Compatibilidad: los modificadores BEM (`ui-switch--small`, `ui-switch--large`, `ui-switch--label-left`, `ui-switch--label-top`, `ui-switch--label-bottom`) son aditivos y no rompen el contrato visual de STORY-021

## 📎 Notas / contexto adicional

Split de STORY-022 aplicando el **Patrón 4 (Complejidad de criterios de aceptación)**. Historias hermanas: STORY-023 (modo controlado + descripción) y STORY-024 (icono en thumb + orientación de grupo).

`labelPlacement="right"` es el valor por defecto; no requiere clase modificadora. Los valores `"top"` y `"bottom"` requieren `flex-direction: column` en el contenedor. La prop `size` acepta `'small' | 'medium' | 'large'`; `'medium'` es el valor por defecto y coincide con el tamaño actual del Switch de STORY-021.
