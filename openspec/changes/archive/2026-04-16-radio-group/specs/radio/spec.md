## MODIFIED Requirements

### Requirement: Consumo de RadioGroupContext cuando está disponible
El componente `Radio` SHALL consumir `RadioGroupContext` cuando esté dentro de un `RadioGroup`. Los valores del contexto SHALL aplicarse como valores por defecto; las props locales del `Radio` tienen precedencia.

#### Scenario: Radio dentro de RadioGroup usa el value del grupo para determinar isSelected
- **WHEN** un `Radio` con `value="a"` está dentro de `<RadioGroup value="a">`
- **THEN** el radio SHALL estar seleccionado sin necesidad de pasar `isSelected` como prop local

#### Scenario: Radio dentro de RadioGroup usa el onChange del grupo
- **WHEN** el usuario hace click en un `Radio` dentro de un `RadioGroup`
- **THEN** el `RadioGroup` SHALL recibir el `onChange` con el valor del radio clickeado

#### Scenario: Prop local isDisabled={false} sobreescribe isDisabled={true} del contexto
- **WHEN** `<RadioGroup isDisabled>` contiene un `<Radio isDisabled={false}>`
- **THEN** ese radio específico SHALL estar habilitado

#### Scenario: Radio fuera de RadioGroup funciona igual que antes (retrocompatible)
- **WHEN** un `Radio` se usa sin `RadioGroup` padre
- **THEN** SHALL comportarse exactamente como antes: controlado por sus propias props `isSelected`/`onValueChange`

#### Scenario: name del contexto se aplica al input si no hay name local
- **WHEN** `<RadioGroup name="plan">` contiene un `<Radio value="a">` sin prop `name`
- **THEN** el `<input>` del radio SHALL tener `name="plan"`
