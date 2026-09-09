---
alwaysApply: false
type: story
id: STORY-029
slug: STORY-029-switch-icono-thumb-orientacion
title: "Switch con icono en thumb y orientación de grupo"
status: COMPLETED
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-07
updated: 2026-06-10
related:
  - STORY-026-switch-componente-basico
  - STORY-027-switch-tamanios-posicion-etiqueta
  - STORY-028-switch-controlado-descripcion
---
**FINVEST Score:** [pendiente — ejecutar /story-evaluation]
**FINVEST Decisión:** [pendiente]
---
[[STORY-026-switch-componente-basico]]
[[STORY-027-switch-tamanios-posicion-etiqueta]]
[[STORY-028-switch-controlado-descripcion]]

# 📖 Historia: Switch con icono en thumb y orientación de grupo

**Como** desarrollador de aplicaciones React que integra tatians-ui  
**Quiero** agregar un icono personalizable dentro del thumb del Switch y organizar grupos de switches en orientación horizontal o vertical  
**Para** enriquecer visualmente controles de preferencia (ej. sol/luna para tema, wifi, notificaciones) y estructurar ajustes de configuración en layouts coherentes sin markup adicional

## ✅ Criterios de aceptación

### Escenario principal – Switch con icono en el thumb

```gherkin
Dado que el desarrollador configura la prop thumbIcon con un elemento icono válido
Cuando el componente se renderiza
Entonces el icono aparece visible dentro del thumb del switch
  Y el icono tiene aria-hidden="true" para no ser anunciado por lectores de pantalla
```

### Escenario principal – Grupo de switches con orientación horizontal

```gherkin
Dado que el desarrollador usa un contenedor de grupo con orientation="horizontal"
  Y el grupo contiene dos o más componentes Switch
Cuando el grupo se renderiza
Entonces los switches se disponen en fila (eje horizontal)
  Y el espaciado entre switches usa tokens CSS del tipo --ui-spacing-*
```

### Escenario alternativo – Grupo de switches con orientación vertical (por defecto)

```gherkin
Dado que el desarrollador usa un contenedor de grupo sin especificar la prop orientation
Cuando el grupo se renderiza
Entonces los switches se disponen en columna (eje vertical, valor por defecto)
  Y cada switch ocupa el ancho completo disponible del contenedor
```

### Requerimiento: componente en la demo

SwitchDemo.tsx DEBE incluir un ejemplo de Switch con thumbIcon (ej. icono de sol y luna según estado), y un ejemplo de grupo con orientación horizontal y vertical.

### Requerimiento: componente en Storybook

Switch.stories.tsx con control interactivo para `thumbIcon` (slot de React node) y una story de grupo con control `orientation`.

## ⚙️ Criterios no funcionales

* Accesibilidad: el icono en el thumb DEBE tener siempre `aria-hidden="true"`; si el icono tiene significado semántico (ej. indica el estado), la etiqueta o `aria-label` del switch DEBE comunicar ese significado
* Tokens: el espaciado del grupo usa tokens `--ui-spacing-*`; no se hardcodean márgenes o gaps en px
* API: `thumbIcon` acepta cualquier nodo React válido; la prop es opcional y no afecta el comportamiento cuando está ausente
* Retrocompatibilidad: la orientación del grupo no afecta al Switch individual; un Switch sin grupo conserva su comportamiento de STORY-021

## 📎 Notas / contexto adicional

Split de STORY-022 aplicando el **Patrón 4 (Complejidad de criterios de aceptación)**. Historias hermanas: STORY-022 (tamaños + posición de etiqueta) y STORY-023 (modo controlado + descripción).

El contenedor de grupo (`SwitchGroup` o similar) puede implementarse como un componente nuevo o como un wrapper con contexto. La prop `orientation` es análoga a la de `RadioGroup` mencionada en la historia original. El `thumbIcon` no cambia el comportamiento del toggle; es puramente decorativo salvo que el consumidor le asigne semántica mediante la etiqueta del switch.

Orden de implementación sugerido entre las tres historias: STORY-022 → STORY-023 → STORY-024 (cada una es independiente pero este orden facilita las pruebas visuales en la demo).
