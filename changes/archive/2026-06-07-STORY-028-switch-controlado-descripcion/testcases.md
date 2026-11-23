---
type: testcases
id: STORY-028
slug: STORY-028-switch-controlado-descripcion-testcases
title: "Test Cases: Switch en modo controlado con descripción accesible"
story: STORY-028
created: 2026-06-10
updated: 2026-06-10
related:
  - STORY-028-switch-controlado-descripcion
---

<!-- Referencias -->
[[STORY-028-switch-controlado-descripcion]]

# Casos de Prueba: Switch en modo controlado con descripción accesible

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 6 |
| CT   | 9 |
| IT   | 2 |
| API  | 0 |
| E2E  | 3 |
| EV   | 0 |

## Tabla de casos

<!-- Reglas de columnas:
  ID      : prefijo-NNN donde prefijo ∈ {UT, CT, IT, API, E2E, EV, ST}; NNN secuencial desde 001
  Tipo    : Unit | Component | Integration | API | End-to-End | Eval | Store
  Escenario: descripción breve en lenguaje natural — no Gherkin estricto
  Dado    : precondición del escenario
  Cuando  : acción que dispara el comportamiento
  Entonces: resultado esperado verificable
  Ref     : AC-N (origen story.md) | D-N / sección X.Y (origen design.md) | T-NNN (origen tasks.md)
-->

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| UT-001 | Unit | isControlled es true cuando isSelected está definido | SwitchRoot con prop `isSelected={false}` | Se evalúa `isControlled` en el render | `isControlled === true` y `isChecked` toma el valor de `isSelected` | D-1 |
| UT-002 | Unit | isControlled es false cuando isSelected no se provee | SwitchRoot sin prop `isSelected` (solo `defaultSelected`) | Se evalúa `isControlled` en el render | `isControlled === false` y `isChecked` toma el valor del estado interno | D-1 |
| UT-003 | Unit | toggleChecked en modo controlado llama onChange con el nuevo valor | SwitchRoot con `isSelected={false}` y `onChange` spy | Se invoca `toggleChecked()` | `onChange` es llamado con `true` (negación de `isSelected`) | D-1, D-2, AC-1 |
| UT-004 | Unit | toggleChecked en modo no controlado actualiza estado interno sin llamar onChange | SwitchRoot sin `isSelected`, con `defaultSelected={true}` | Se invoca `toggleChecked()` | El estado interno pasa a `false` y no se invoca ningún `onChange` externo | D-1, AC-2 |
| UT-005 | Unit | onChange no se invoca cuando isDisabled es true | SwitchRoot con `isSelected={false}`, `onChange` spy e `isDisabled={true}` | Se invoca `toggleChecked()` | `onChange` no es llamado (guard de disabled activo) | D-2 |
| UT-006 | Unit | Switch controlado sin onChange no lanza error | SwitchRoot con `isSelected={false}` y sin `onChange` | Se invoca `toggleChecked()` | No se lanza ninguna excepción; el switch permanece en el valor de `isSelected` sin cambio visual | D-2, CR-001 |
| CT-001 | Component | SwitchRoot refleja aria-checked=false cuando isSelected=false | SwitchRoot montado con `isSelected={false}` | Se renderiza el componente | El `<button>` tiene `aria-checked="false"` | AC-1, D-1 |
| CT-002 | Component | SwitchRoot refleja aria-checked=true cuando isSelected=true | SwitchRoot montado con `isSelected={true}` | Se renderiza el componente | El `<button>` tiene `aria-checked="true"` | AC-1, D-1 |
| CT-003 | Component | Modo no controlado alterna visualmente con clics sucesivos | SwitchRoot montado con `defaultSelected={true}` sin `isSelected` | El usuario hace clic una vez | El estado visual cambia a `false`; en el segundo clic vuelve a `true` | AC-2, D-1 |
| CT-004 | Component | SwitchRoot añade clase y renderiza span de descripción cuando description está presente | SwitchRoot con `description="Habilitar 2FA"` | Se renderiza el componente | Tiene la clase `ui-switch--with-description` y contiene `<span class="ui-switch__description">Habilitar 2FA</span>` | AC-3, D-3 |
| CT-005 | Component | SwitchRoot no renderiza el elemento de descripción cuando description es undefined | SwitchRoot sin prop `description` | Se renderiza el componente | No existe ningún elemento con clase `ui-switch__description` ni la clase `ui-switch--with-description` en el root | D-3 |
| CT-006 | Component | El span de descripción tiene el id correcto derivado de switchId | SwitchRoot con `description="Texto"` y `id` conocido `"sw-1"` | Se renderiza el componente | `<span id="sw-1-description">` existe en el DOM | D-4, AC-3 |
| CT-007 | Component | SwitchControl aplica aria-describedby cuando descriptionId está en contexto | SwitchControl renderizado con `SwitchContext` que provee `descriptionId="sw-1-description"` | Se renderiza el `<button>` | `<button aria-describedby="sw-1-description">` está presente en el DOM | D-4, AC-3 |
| CT-008 | Component | SwitchControl no aplica aria-describedby cuando descriptionId es undefined | SwitchControl renderizado con `SwitchContext` sin `descriptionId` | Se renderiza el `<button>` | El atributo `aria-describedby` no existe en el `<button>` | D-4 |
| CT-009 | Component | Retrocompatibilidad — Switch sin isSelected ni description se comporta igual que STORY-026 | SwitchRoot con solo `defaultSelected={false}` (sin ninguna prop nueva) | Se renderiza y se hace clic | El componente funciona igual que antes de STORY-028: sin clases extra, sin aria-describedby, estado interno alternado por clic | D-1, D-3, D-4 |
| IT-001 | Integration | descriptionId fluye de SwitchRoot al contexto y SwitchControl lo aplica en el botón | SwitchRoot completo montado con `description="Texto extra"` | Se renderiza el árbol completo Switch (Root + Control) | El `<button>` dentro de SwitchControl tiene `aria-describedby` apuntando al `id` del `<span>` de descripción | D-4, AC-3 |
| IT-002 | Integration | isSelected fluye de SwitchRoot al contexto y SwitchControl refleja el valor en aria-checked | SwitchRoot completo con `isSelected={true}` | Se renderiza el árbol completo Switch (Root + Control) | `aria-checked="true"` en el `<button>` refleja la prop del padre, sin depender de estado interno | D-1, AC-1 |
| E2E-001 | End-to-End | Modo controlado: clic invoca onChange con el nuevo valor y visual refleja solo isSelected | El desarrollador provee `isSelected=false` y una función `onChange` al Switch | El usuario hace clic o presiona Space sobre el control | `onChange` es invocado con `true`; el estado visual del Switch refleja únicamente el valor de la prop `isSelected` (no estado interno) | AC-1 |
| E2E-002 | End-to-End | Modo no controlado: defaultSelected inicializa el estado y los clics lo alternan sin intervención del padre | El Switch usa `defaultSelected=true` sin `isSelected` | El componente se monta y el usuario hace clics sucesivos | El Switch inicia en `true` y alterna su estado internamente con cada clic sin notificar al padre | AC-2 |
| E2E-003 | End-to-End | Switch con descripción: texto visible y aria-describedby vinculado al control | El desarrollador provee `description="Two-factor authentication adds extra security"` | El componente se renderiza en la demo | El texto es visible en pantalla debajo del control; el `<button>` tiene `aria-describedby` apuntando al elemento de descripción | AC-3 |

## Notas de cobertura

- `tasks.md` no existe para esta historia; los casos se derivan exclusivamente de `story.md` (AC-1, AC-2, AC-3) y `design.md` (D-1 a D-4).
- **CR-001** (Switch controlado sin `onChange`): cubierto por UT-006 como caso borde. Si se decide añadir `console.warn` en DEV mode en una iteración futura, ese caso deberá actualizarse con la expectativa del warning.
- El caso borde de `flex-wrap` + `labelPlacement` (interacción STORY-027 × STORY-028) no está cubierto en este artefacto — pertenece a una historia de integración cruzada entre ambas features, no al scope de STORY-028 aislada.
- Cobertura mínima cumplida por tipo:
  - UT: happy path (UT-001 a UT-004) + casos de error/borde (UT-005, UT-006) ✓
  - CT: renderizado correcto (CT-001 a CT-004) + casos edge de prop/evento (CT-005 a CT-009) ✓
  - IT: flujo positivo de integración entre SwitchRoot y SwitchControl (IT-001, IT-002) ✓
  - E2E: trazabilidad 1-a-1 con cada escenario Gherkin de story.md (E2E-001→AC-1, E2E-002→AC-2, E2E-003→AC-3) ✓

## Test Cases Progress for STORY-028

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->
- [x] UT-001: isControlled es true cuando isSelected está definido
- [x] UT-002: isControlled es false cuando isSelected no se provee
- [x] UT-003: toggleChecked en modo controlado llama onChange con el nuevo valor
- [x] UT-004: toggleChecked en modo no controlado actualiza estado interno sin llamar onChange
- [x] UT-005: onChange no se invoca cuando isDisabled es true
- [x] UT-006: Switch controlado sin onChange no lanza error
- [x] CT-001: SwitchRoot refleja aria-checked=false cuando isSelected=false
- [x] CT-002: SwitchRoot refleja aria-checked=true cuando isSelected=true
- [x] CT-003: Modo no controlado alterna visualmente con clics sucesivos
- [x] CT-004: SwitchRoot añade clase y renderiza span de descripción cuando description está presente
- [x] CT-005: SwitchRoot no renderiza el elemento de descripción cuando description es undefined
- [x] CT-006: El span de descripción tiene el id correcto derivado de switchId
- [x] CT-007: SwitchControl aplica aria-describedby cuando descriptionId está en contexto
- [x] CT-008: SwitchControl no aplica aria-describedby cuando descriptionId es undefined
- [x] CT-009: Retrocompatibilidad — Switch sin isSelected ni description se comporta igual que STORY-026
- [x] IT-001: descriptionId fluye de SwitchRoot al contexto y SwitchControl lo aplica en el botón
- [x] IT-002: isSelected fluye de SwitchRoot al contexto y SwitchControl refleja el valor en aria-checked
- [ ] E2E-001: Modo controlado: clic invoca onChange con el nuevo valor y visual refleja solo isSelected
- [ ] E2E-002: Modo no controlado: defaultSelected inicializa el estado y los clics lo alternan sin intervención del padre
- [ ] E2E-003: Switch con descripción: texto visible y aria-describedby vinculado al control
