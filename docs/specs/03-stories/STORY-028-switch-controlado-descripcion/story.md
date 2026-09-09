---
alwaysApply: false
type: story
id: STORY-028
slug: STORY-028-switch-controlado-descripcion
title: "Switch en modo controlado con descripción accesible"
status: COMPLETED
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-07
updated: 2026-06-07
related:
  - EPIC-002-fundation
  - STORY-026-switch-componente-basico
  - STORY-027-switch-tamanios-posicion-etiqueta
  - STORY-028-switch-controlado-descripcion
  - STORY-029-switch-icono-thumb-orientacion
---
**FINVEST Score:** [pendiente — ejecutar /story-evaluation]
**FINVEST Decisión:** [pendiente]
---
[[EPIC-002-fundation]]
[[STORY-026-switch-componente-basico]]
[[STORY-027-switch-tamanios-posicion-etiqueta]]
[[STORY-028-switch-controlado-descripcion]]
[[STORY-029-switch-icono-thumb-orientacion]]

# 📖 Historia: Switch en modo controlado con descripción accesible

**Como** desarrollador de aplicaciones React que integra tatians-ui  
**Quiero** controlar el estado del Switch externamente con las props isSelected y onChange, y añadir un texto de descripción vinculado accesiblemente  
**Para** integrar el switch en formularios con estado gestionado por el padre y proveer contexto adicional al usuario sin añadir markup personalizado

## ✅ Criterios de aceptación

### Escenario principal – Modo controlado: isSelected + onChange

```gherkin
Dado que el desarrollador provee las props isSelected=false y una función onChange al Switch
Cuando el usuario hace clic o presiona Space sobre el control
Entonces se invoca la función onChange con el valor booleano true
  Y el estado visual del Switch refleja únicamente el valor de la prop isSelected (no estado interno)
```

### Escenario alternativo – Modo no controlado con defaultSelected

```gherkin
Dado que el desarrollador usa el Switch con la prop defaultSelected=true
  Y no provee la prop isSelected
Cuando el componente se monta en el DOM
Entonces el Switch gestiona su propio estado interno inicializado en true
  Y los clics posteriores alternan el estado sin intervención del componente padre
```

### Escenario principal – Switch con descripción accesible

```gherkin
Dado que el desarrollador provee una descripción mediante la prop "description"
Cuando el componente se renderiza
Entonces el texto de descripción es visible bajo o junto al control y la etiqueta
  Y el control tiene el atributo aria-describedby apuntando al elemento de descripción
```

### Requerimiento: componente en la demo

SwitchDemo.tsx DEBE incluir un ejemplo de switch controlado que muestre el valor actual en un texto externo, y un ejemplo con descripción visible.

### Requerimiento: componente en Storybook

Switch.stories.tsx con control interactivo para `isSelected` (boolean) y `description` (string).

## ⚙️ Criterios no funcionales

* API: cuando `isSelected` está presente, `defaultSelected` se ignora; el consumidor es responsable de actualizar `isSelected` en el handler `onChange`
* Accesibilidad: el elemento de descripción tiene un `id` único; el control usa `aria-describedby` apuntando a ese `id`; la descripción no reemplaza a la etiqueta principal
* Retrocompatibilidad: la prop `defaultSelected` conserva su contrato de STORY-021; agregar `isSelected` no rompe el modo no controlado existente

## 📎 Notas / contexto adicional

Split de STORY-022 aplicando el **Patrón 4 (Complejidad de criterios de aceptación)**. Historias hermanas: STORY-022 (tamaños + posición de etiqueta) y STORY-024 (icono en thumb + orientación de grupo).

La diferencia entre modo controlado y no controlado sigue el patrón estándar de React: `isSelected` convierte el componente en controlled (el padre gobierna el estado); `defaultSelected` define solo el valor inicial en uncontrolled (el componente gestiona su propio estado). Ambos modos deben coexistir sin romper el componente básico de STORY-021.

La descripción (`description`) es texto secundario — no reemplaza la etiqueta principal ni el `aria-label`. Se vincula al control con `aria-describedby` para que los lectores de pantalla la anuncien después de la etiqueta.
