## Context

La librería ya cuenta con `CheckboxGroup` como patrón de referencia para agrupar inputs de selección mediante React Context. El componente `Radio` fue implementado recientemente como componente standalone sin coordinación de grupo. `RadioGroup` completa el patrón y debe seguir la misma arquitectura que `CheckboxGroup`, con diferencias clave: un radio group gestiona selección **exclusiva** (un único valor string en lugar de un array) y requiere **navegación por flechas** (ARIA pattern para radiogroups) que Checkbox no necesita.

El componente se implementa en `packages/ui/src/components/RadioGroup/` y requiere una modificación retrocompatible en `packages/ui/src/components/Radio/Radio.tsx` para consumir el nuevo contexto.

## Goals / Non-Goals

**Goals:**
- Componente `RadioGroup` que coordina múltiples `Radio` vía React Context.
- Estado controlado (`value`) y no controlado (`defaultValue`).
- Herencia de props a hijos: `isDisabled`, `isReadOnly`, `isInvalid`, `isRequired`, `name`, `orientation`, `variant`.
- Props locales de cada `Radio` tienen precedencia sobre las del contexto.
- Accesibilidad WCAG 2.1 AA: `role="radiogroup"`, `aria-labelledby`, `<fieldset>`/`<legend>` semántico, navegación por flechas (↑/↓ y ←/→).
- Soporte de render prop en `children` para personalización avanzada.
- Slot `errorMessage` visible cuando `isInvalid=true`.
- Integración con React Hook Form / Formik vía `onChange(value: string)`.
- Storybook stories, Vitest unit tests (≥ 60 % cobertura), demo app.

**Non-Goals:**
- Soporte para hijos que no sean `Radio` (fuera de alcance).
- Prop `render` para reemplazar el elemento DOM raíz (complejidad no justificada ahora, puede agregarse en iteración futura).
- Multi-select dentro de un RadioGroup (eso es CheckboxGroup).
- Animaciones de transición entre selecciones.

## Decisions

### D1: React Context para coordinar hijos Radio

**Decisión**: Crear `RadioGroupContext` con `createContext<RadioGroupContextValue | null>(null)` y un hook `useRadioGroupContext()`. El componente `Radio` consume el contexto cuando está disponible.

**Alternativa considerada**: Clonar hijos con `React.cloneElement` para inyectar props. Se descarta: frágil con componentes wrapeados, rompe con render props y componentes memoizados.

**Racional**: Es el mismo patrón que `CheckboxGroup`/`CheckboxGroupContext`. Mínima superficie de API y máxima compatibilidad con patrones de composición de React.

---

### D2: Precedencia de props locales sobre contexto

**Decisión**: En `Radio.tsx`, al consumir el contexto, aplicar la lógica `localProp !== undefined ? localProp : contextProp` para cada prop heredable. Ejemplo: si el grupo tiene `isDisabled=true` pero el Radio individual tiene `isDisabled={false}`, el radio permanece habilitado.

**Alternativa considerada**: Que el contexto siempre domine. Se descarta: impide casos de uso válidos (un radio específico siempre disponible aunque el grupo esté deshabilitado).

**Racional**: Patrón estándar en HeroUI y Radix. Las props locales son más específicas que las del grupo.

---

### D3: fieldset + legend para semántica de grupo

**Decisión**: El contenedor raíz de `RadioGroup` es un `<fieldset>` con un `<legend>` para la prop `label`. Si no hay `label`, se usa `<div role="radiogroup" aria-label={...}>`.

**Alternativa considerada**: Siempre usar `<div role="radiogroup">`. Se descarta porque `<fieldset>/<legend>` es semánticamente más correcto para grupos de inputs en formularios HTML y tiene mejor soporte en lectores de pantalla.

**Racional**: Recomendación explícita de WCAG 2.1 para grupos de radio buttons. Fallback a `div` cuando no hay label para evitar `<fieldset>` sin `<legend>` (antipatrón de accesibilidad).

---

### D4: Navegación por flechas via onKeyDown en el contenedor

**Decisión**: El `RadioGroup` escucha `onKeyDown` en el elemento raíz. Al presionar ↑/↓ (vertical) o ←/→ (horizontal), busca los radios habilitados con `querySelectorAll('[role="radio"]:not([disabled])')`, calcula el índice actual y mueve el foco + selección al siguiente/anterior radio.

**Alternativa considerada**: Gestionar el foco en cada `Radio` individualmente con `tabIndex` y `onKeyDown` por radio. Se descarta: requiere coordinar estado entre múltiples componentes hijos y complica la lógica de `Radio` standalone.

**Racional**: Centralizar la lógica de navegación en el grupo es más simple y alineado con el ARIA Authoring Practices Guide (APG) para radiogroups. El `Radio` individual solo necesita exponer su `<input>` como focusable.

---

### D5: Valor `onChange(value: string)` en lugar de `onChange(event)`

**Decisión**: El callback del grupo recibe directamente el `string` del valor seleccionado, no el `ChangeEvent` nativo. Para compatibilidad con React Hook Form, el `RadioGroup` también acepta una prop `ref` que apunta al input actualmente seleccionado.

**Alternativa considerada**: Exponer el evento nativo. Aumenta la verbosidad del consumidor sin beneficio adicional dado que el grupo ya abstrae la selección.

**Racional**: Patrón de HeroUI y la propia API del `CheckboxGroup` de esta librería. La prop `name` + el input nativo interno garantizan la interoperabilidad con formularios HTML.

---

### D6: Render prop en children

**Decisión**: `children` acepta `React.ReactNode | ((context: RadioGroupContextValue) => React.ReactNode)`. Si es función, se invoca con el contexto actual.

**Racional**: Permite personalización avanzada del layout sin exponer un API de slots adicional. Mantiene el contrato de composición simple para el caso común.

## Risks / Trade-offs

- **[Risk] Modificación de `Radio.tsx` para consumir contexto** → El `Radio` existente funcionará sin cambios cuando se use standalone, pero requiere que el contexto sea `null`-safe. _Mitigación_: `useRadioGroupContext()` retorna `null` fuera del grupo; todo el código de consumo usa optional chaining.

- **[Risk] Navegación por flechas con radios deshabilitados** → La lógica de navegación debe saltear radios con `isDisabled`. Si todos están deshabilitados, no debe entrar en un loop infinito. _Mitigación_: verificar que existan radios habilitados antes de intentar navegar.

- **[Trade-off] `<fieldset>` vs `<div role="radiogroup">`** → `<fieldset>` con `<legend>` es preferible semánticamente pero tiene limitaciones de estilado en algunos navegadores (Safari tiene bugs históricos con flex en fieldset). _Mitigación_: usar `display: contents` en el fieldset y aplicar flex en el wrapper interno.

- **[Trade-off] Render prop aumenta complejidad de tipos** → `children: ReactNode | ((ctx) => ReactNode)` requiere un type guard. _Trade-off aceptado_: la flexibilidad justifica la complejidad mínima.
