---
alwaysApply: false
type: story
id: STORY-035
slug: STORY-035-number-input-entrada-numerica
title: "Number Input: entrada numérica validada con stepper para cantidades de producto"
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
<!-- Referencias: colocar referencias solo si existe release relacionado -->
[[EPIC-002-fundation]]

# 📖 Historia: Number Input: entrada numérica validada con stepper para cantidades de producto

**Como** comprador que ajusta la cantidad de un producto en el carrito de compras  
**Quiero** un campo de entrada numérica con botones de incremento/decremento y validación de límites  
**Para** seleccionar de forma rápida y sin errores una cantidad válida dentro del stock disponible

## ✅ Criterios de aceptación

### Escenario principal – Incrementar y decrementar la cantidad con el stepper
```gherkin
Dado un Number Input con value=1, min=1, max=10 y step=1
Cuando el comprador pulsa el botón "+" (incrementar) dos veces
Entonces el valor mostrado es 3 y se emite onChange con 3
  Y al pulsar el botón "-" (decrementar) una vez el valor es 2
```

### Escenario alternativo / error – Respetar límites min/max e invalidar valor fuera de rango
```gherkin
Dado un Number Input con value=10, min=1, max=10 y step=1
Cuando el comprador pulsa "+" o teclea 15 y desenfoca el campo
Entonces el valor se ajusta (clamp) a 10 y el botón "+" queda deshabilitado
  Pero si el campo está en estado invalid muestra el errorMessage "Cantidad máxima: 10"
```

### Requerimiento: Comportamiento, accesibilidad y API del componente
- **Stepper**: botones "+"/"-" que aplican `step` (por defecto 1); teclas Flecha Arriba/Abajo y rueda del mouse (con foco) aplican `step`; PageUp/PageDown aplican un paso mayor cuando se configure.
- **Límites**: `min` y `max` con *clamp* del valor; los botones del stepper se deshabilitan al alcanzar el límite correspondiente.
- **Formato**: soporta decimales vía `formatOptions` (p. ej. `minimumFractionDigits`/`maximumFractionDigits`); entrada no numérica se rechaza o se descarta al desenfocar.
- **Controlado / no controlado**: acepta `value` + `onChange` (controlado) y `defaultValue` (no controlado).
- **Etiquetado**: props `label`, `description` y `errorMessage`; estados `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired`.
- **Variantes**: prop `size` (sm/md/lg) y `variant` según el sistema de la librería; opción `hideStepper` para ocultar los botones.
- **Accesibilidad (WCAG 2.1 AA)**: el input expone `role="spinbutton"` con `aria-valuemin`, `aria-valuemax` y `aria-valuenow`; `aria-invalid` y `aria-describedby` enlazan description/errorMessage; navegable por teclado y compatible con lectores de pantalla.
- **Testing IDs**: renderiza `data-testid` por defecto (`ui-number-input-{variant}`) y acepta la prop `testId`.

## ⚙️ Criterios no funcionales

* UX/Accesibilidad: navegación completa por teclado (Flechas, Tab), `role="spinbutton"` con `aria-valuemin/max/now`, soporte de lectores de pantalla y `prefers-reduced-motion`; auditoría axe-core sin violaciones.
* Rendimiento: el incremento/decremento y el reflejo del valor son inmediatos (<100 ms percibido), sin re-renders innecesarios.

## 📎 Notas / contexto adicional
- El inventario de props y el detalle de implementación (`formatOptions`, PageUp/PageDown, rueda del mouse) son **intención de producto**; su contrato definitivo se cierra en `design.md`, no en los criterios de aceptación.

Fuera de scope de esta historia (posibles historias hermanas o futuras):
- Formateo de moneda/porcentaje avanzado e internacionalización de separadores (`Intl.NumberFormat` extendido).
- *Long-press* para auto-incremento continuo al mantener pulsado el stepper.
- Integración con validación de formularios externa y mensajes de error asíncronos (p. ej. stock en tiempo real).
- Pasos grandes con PageUp/PageDown configurables y `step` decimal complejo.

Inspiración: HeroUI Number Input (basado en el patrón NumberField de React Aria) — stepper +/-, `step`, `min`/`max` con clamp, `formatOptions`, estados y `aria-*` de spinbutton.
