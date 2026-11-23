---
alwaysApply: false
type: story
id: STORY-032
slug: STORY-032-label-estados-required-disabled-invalid
title: "Label — estados required, disabled e invalid"
status: COMPLETED
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-10
updated: 2026-11-22
related: []
---
**FINVEST Score:** F✓ I✓ N✓ V✓ E✓ S✓ T✓
**FINVEST Decisión:** APROBADA
---

# 📖 Historia: Label — estados required, disabled e invalid

**Como** desarrollador que construye formularios con `@tatians-react-ui-lib/ui`  
**Quiero** que el componente `<Label>` comunique visualmente los estados `isRequired`, `isDisabled` e `isInvalid` de su control asociado  
**Para** que los usuarios del formulario comprendan el estado de cada campo sin depender únicamente del control, mejorando la accesibilidad y la coherencia semántica del formulario

## ✅ Criterios de aceptación

### Escenario principal – Label con indicador de campo obligatorio

```gherkin
Dado que renderizo <Label htmlFor="email" isRequired>Email Address</Label>
Cuando el componente se monta
Entonces el elemento <label> tiene el atributo for="email"
  Y muestra un asterisco indicador de campo obligatorio junto al texto "Email Address"
  Y tiene la clase "ui-label--required"
  Y el asterisco comunica el estado requerido a lectores de pantalla
```

### Escenario alternativo / error – Label en estado invalid

```gherkin
Dado que renderizo <Label htmlFor="password" isInvalid>Password</Label>
Cuando el componente se monta
Entonces el label tiene la clase "ui-label--invalid"
  Y el texto se muestra en color danger (token semántico --ui-color-danger)
  Pero el texto del label sigue siendo legible y visible
```

### Escenario con datos – Clases CSS por estado

```gherkin
Escenario: Label con prop "<prop>" aplica la clase CSS de estado correcta
  Dado que renderizo <Label htmlFor="field" <prop>>Field</Label>
  Cuando el componente se monta
  Entonces el label tiene la clase "ui-label--<estado>"
Ejemplos:
  | prop        | estado   |
  | isRequired  | required |
  | isDisabled  | disabled |
  | isInvalid   | invalid  |
```

### Requerimiento: exclusión explícita del asterisco

El `Label` DEBE ofrecer una prop `hideRequiredIndicator` que suprima el indicador de asterisco aunque `isRequired` sea `true`, manteniendo la clase `ui-label--required` en el elemento raíz. Los componentes de grupo (`CheckboxGroup`, `RadioGroup`) que ya muestran el indicador a nivel de contenedor la usan para evitar la duplicación.

**Alcance:** la supresión es explícita — la decide el consumidor pasando la prop, no el componente. La **detección automática** del contexto (asterisco oculto al detectar un ancestro con `role="group"`, `role="radiogroup"` o `role="checkboxgroup"`, o un control con `data-slot="radio"` / `data-slot="checkbox"`) queda **fuera de alcance de esta historia** y se traslada a una historia sucesora. La razón está documentada en `design.md` → Decisions: la detección requiere inspección del DOM con `closest()` y estado post-montaje, lo que rompería el carácter stateless del componente, mientras que la prop resuelve el mismo caso de uso sin esa complejidad.

> Consecuencia conocida: un consumidor que no pase `hideRequiredIndicator` dentro de un grupo verá el asterisco duplicado. Documentado en el JSDoc de la prop.

### Requerimiento: componente en la demo

DEBE incluir ejemplos en la aplicación demo con los tres estados (required, disabled, invalid) junto a controles Input asociados.

### Requerimiento: componente en Storybook

DEBE incluir un ejemplo en Storybook con los tres estados.

## ⚙️ Criterios no funcionales

* Accesibilidad: el asterisco de required se comunica a lectores de pantalla sin depender únicamente del color; los estados disabled e invalid se comunican mediante atributos ARIA cuando corresponda (WCAG 2.1 AA)
* Compatibilidad: los cambios son backward-compatible — un `<Label>` sin props de estado mantiene su comportamiento actual sin modificaciones en los consumidores existentes (Input, Checkbox, RadioGroup, Switch)
* Tipado: las props `isRequired`, `isDisabled`, `isInvalid` son `boolean` con valor por defecto `false`

## 📎 Notas / contexto adicional

- `Label` ya existe en la librería exportado desde `components/Input`; esta historia lo extiende con props de estado explícitas, no lo reemplaza
- La prop `htmlFor` ya existe en el `<label>` HTML nativo y se pasa directamente — no es nueva
- El color de estado invalid usa el token semántico `--ui-color-danger`, nunca un valor hardcodeado
- La lógica de exclusión del asterisco detecta el contexto del DOM (role y data-slot del contenedor) para evitar que `<CheckboxGroup>` o `<RadioGroup>` muestren doble indicador cuando el grupo ya tiene `isRequired`
