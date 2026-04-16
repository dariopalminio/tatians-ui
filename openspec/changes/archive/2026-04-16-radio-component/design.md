## Context

La librería UI ya cuenta con componentes de formulario como `Input`, `Checkbox` y `Select`. El componente `Radio` es el elemento faltante para completar el conjunto de controles de selección. El diseño debe seguir los mismos patrones arquitectónicos que `Checkbox`: componente funcional de React con soporte controlado/no controlado, Plain CSS con tokens semánticos y sin dependencias externas.

El componente se implementa en `packages/ui/src/components/Radio/` y se expone desde `packages/ui/src/index.ts`.

## Goals / Non-Goals

**Goals:**
- Componente `Radio` standalone: uso independiente sin `RadioGroup` padre obligatorio.
- Soporte controlado (`isSelected`) y no controlado (`defaultSelected`).
- Estados `isDisabled`, `isReadOnly`, `isInvalid`.
- Accesibilidad WCAG 2.1 AA: `role="radio"`, `aria-checked`, navegación por teclado.
- Sistema de slots para personalización estructural sin romper estilos base.
- Data attributes para estilado condicional externo.
- Prop `testId` con valor por defecto `ui-radio`.
- Compatibilidad con React Hook Form / Formik via `onChange` nativo + `onValueChange`.
- Storybook stories, Vitest unit tests (≥ 60 % cobertura), página demo.

**Non-Goals:**
- Componente `RadioGroup` (fuera de alcance; puede construirse externamente con múltiples `Radio`).
- Integración nativa con librerías de formularios más allá del contrato estándar `onChange`/`name`/`value`.
- Animaciones complejas o transiciones de entrada.
- Estilos de Tailwind CSS (la librería usa Plain CSS con `--ui-*` tokens, no Tailwind).

## Decisions

### D1: Componente controlado/no controlado con `useRef` + `useState` interno

**Decisión**: Implementar el patrón uncontrolled-first usando `useState` para estado interno y sincronizar con `isSelected` externo cuando se provee, igual a cómo funciona `Checkbox`.

**Alternativa considerada**: Delegar todo el estado al consumidor (solo controlado). Se descarta porque hace el componente menos flexible en formularios no controlados y aumenta el boilerplate para el consumidor.

**Racional**: Sigue el principio de menor sorpresa: si `defaultSelected` se provee sin `isSelected`, funciona como input no controlado. Si `isSelected` se provee, el padre controla el estado.

---

### D2: Input nativo oculto para compatibilidad con formularios HTML

**Decisión**: Usar un `<input type="radio">` oculto (slot `hiddenInput`) con las props `name`, `value`, `checked` y `disabled`. El elemento visual es decorativo.

**Alternativa considerada**: Implementar sin input nativo usando solo `role="radio"` y `aria-checked`. Se descarta porque rompe el envío de formularios HTML nativos (`<form>`) y la integración con librerías de formularios que usan `ref.current.value`.

**Racional**: Patrón estándar en HeroUI, Radix UI y Headless UI. El input oculto garantiza compatibilidad máxima.

---

### D3: Sistema de slots via `className` por slot

**Decisión**: Cada slot del componente (base, wrapper, hiddenInput, labelWrapper, label, control, description) acepta una prop `classNames` de tipo `Partial<Record<RadioSlot, string>>` para inyectar clases adicionales. Los estilos base son Plain CSS con BEM.

**Alternativa considerada**: Props de estilo inline por slot. Se descarta: viola la restricción "No CSS-in-JS" y dificulta tematización.

**Racional**: Patrón ligero, compatible con la arquitectura existente. El consumidor puede extender estilos sin tocar el CSS base.

---

### D4: Data attributes en el elemento `base`

**Decisión**: El contenedor raíz (div `.ui-radio`) expone `data-selected`, `data-pressed`, `data-invalid`, `data-readonly`, `data-hover`, `data-focus`, `data-focus-visible` como atributos booleanos (`""` / ausente).

**Racional**: Permite selectores CSS externos como `[data-selected]` sin depender de clases generadas. Es el patrón de HeroUI/Radix y facilita estilado de consumidores.

---

### D5: Estilos con tokens semánticos `--ui-*`

**Decisión**: El archivo `Radio.css` usa exclusivamente tokens semánticos (p.ej. `--ui-action-primary`, `--ui-border-default`, `--ui-text-default`). No usa primitivos (`--ui-palette-*`).

**Racional**: Requisito de la Constitución del proyecto. Garantiza compatibilidad automática con dark mode vía `data-theme="dark"`.

## Risks / Trade-offs

- **[Risk] Navegación por teclado entre radios sin `RadioGroup`** → El componente implementa `onKeyDown` para las teclas de flecha solo cuando el consumidor provee un `name` y existe más de un radio con el mismo `name` en el DOM. Sin `RadioGroup`, la navegación entre ítems es responsabilidad del consumidor. _Mitigación_: documentar este comportamiento en Storybook y exponer un hook auxiliar `useRadioGroup` en una iteración futura.

- **[Risk] `isReadOnly` sin soporte nativo en `<input type="radio">`** → El atributo `readOnly` no existe en `<input type="radio">`. _Mitigación_: se simula con `onChange` que llama a `preventDefault()` cuando `isReadOnly` es `true`, y se agrega `aria-readonly="true"` al elemento.

- **[Trade-off] Complejidad del sistema de slots vs. simplicidad** → El slot system añade surface API. _Trade-off aceptado_: la flexibilidad justifica la complejidad dado que es el patrón ya establecido en la librería (ver `Input`, `Select`).
