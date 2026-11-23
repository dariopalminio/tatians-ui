---
alwaysApply: false
type: story
id: STORY-026
slug: STORY-026-switch-componente-basico
title: "Implementar componente Switch básico (MVP)"
status: COMPLETED
substatus: DONE
parent: EPIC-002-fundation
created: 2026-06-03
updated: 2026-06-03
related: [
  - EPIC-002-fundation
  - STORY-027-switch-tamanios-label-icono-controlado-design
  - STORY-028-switch-controlado-descripcion-design
  - STORY-029-switch-icono-thumb-orientacion-design
]
---
**FINVEST Score:** 4.05 / 5.0
**FINVEST Decisión:** APROBADA
---
[[EPIC-002-fundation]]
[[STORY-027-switch-tamanios-label-icono-controlado-design]]
[[STORY-028-switch-controlado-descripcion-design]]
[[STORY-029-switch-icono-thumb-orientacion-design]]

# 📖 Historia: Implementar componente Switch básico (MVP)

**Como** desarrollador frontend que integra componentes de tatians-ui en una aplicación React
**Quiero** un componente Switch accesible que alterne visualmente entre on y off, con etiqueta, estado inicial configurable y modo deshabilitado
**Para** implementar controles de preferencia de usuario sin tener que construir componentes de toggle desde cero

## ✅ Criterios de aceptación

### Escenario principal – Alternancia on/off al hacer clic
```gherkin
Dado que renderizo un Switch con defaultSelected=false
Cuando el usuario hace clic sobre el componente Switch
Entonces el thumb se desplaza visualmente de izquierda (off) a derecha (on)
  Y el atributo aria-checked cambia a "true"
```

### Escenario alternativo – Alternancia con teclado (Space)
```gherkin
Dado que el componente Switch tiene el foco del teclado
Cuando el usuario presiona la tecla Space
Entonces el switch alterna su estado (de off a on, o de on a off)
  Y el atributo aria-checked refleja el nuevo estado
```

### Escenario alternativo / error – Switch deshabilitado no responde
```gherkin
Dado que renderizo un Switch con isDisabled=true
Cuando el usuario hace clic o presiona Space sobre el componente
Entonces el estado del switch no cambia
  Y el componente muestra estilos de atenuación visual
  Pero no se emite ningún evento de cambio
```

### Escenario principal – Estado inicial activado y etiqueta asociada
```gherkin
Dado que renderizo un Switch con defaultSelected=true y una etiqueta "Enable notifications"
Cuando el componente se monta en el DOM
Entonces el thumb se muestra en posición on (derecha)
  Y el atributo aria-checked es "true"
  Y la etiqueta "Enable notifications" es visible a la derecha del control
  Y la etiqueta está asociada al control mediante <label> o aria-labelledby
```

### Requerimiento: componente en la demo
- Los componentes tienen su demostración en `apps/demo` (ComponentNameDemo.tsx + ComponentNamePage.tsx + Route en App.tsx + entrada en SidebarDemo.tsx)

### Requerimiento: componente en Storybook
- Storybook stories para componentes nuevos o modificados (ComponentName.stories.tsx) y se visualizan correctamente en `apps/storybook`

## ⚙️ Criterios no funcionales

* Accesibilidad: el componente cumple WCAG 2.1 AA — rol switch, tabindex="0", navegación por teclado, aria-checked, y etiqueta asociada obligatoria
* UX: un único tamaño consistente (medium); la transición del thumb es perceptible pero no excede prefers-reduced-motion
* API: el componente acepta composición mediante subcomponentes Switch.Control, Switch.Thumb y Switch.Content, y expone la prop testId con valor por defecto "ui-switch"

## 📎 Notas / contexto adicional

El Switch es un componente controlado por el consumidor. La prop `defaultSelected` define el estado inicial (uncontrolled); queda fuera de scope de esta historia el modo completamente controlado con `isSelected` + `onChange`.

Ejemplo de uso esperado:
```tsx
import { Label, Switch } from '@tatians-react-ui-lib/ui';

export function Basic() {
  return (
    <Switch>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.Content>
        <Label className="text-sm">Enable notifications</Label>
      </Switch.Content>
    </Switch>
  );
}
```

El modo completamente controlado (`isSelected` + `onChange`) queda fuera del scope de esta historia.
