---
type: testcases
id: STORY-029
slug: STORY-029-switch-icono-thumb-orientacion-testcases
title: "Test Cases: Switch con icono en thumb y orientacion de grupo"
story: STORY-029
created: 2026-06-10
updated: 2026-06-10
related:
  - STORY-029-switch-icono-thumb-orientacion
---

<!-- Referencias -->
[[STORY-029-switch-icono-thumb-orientacion]]

# Casos de Prueba: Switch con icono en thumb y orientacion de grupo

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 4 |
| CT   | 8 |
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
| UT-001 | Unit | SwitchThumb sin thumbIcon no renderiza wrapper interno | SwitchThumb sin prop `thumbIcon` | Se evalua el render | El span tiene clase `ui-switch__thumb` y NO contiene ningun hijo `.ui-switch__thumb-icon` | D-1, D-2 |
| UT-002 | Unit | SwitchThumb con thumbIcon renderiza el wrapper span interior | SwitchThumb con `thumbIcon=<span />` | Se evalua el render | El span `.ui-switch__thumb` contiene un `<span class="ui-switch__thumb-icon">` con el icono | D-1, D-2, AC-1 |
| UT-003 | Unit | SwitchGroup sin orientation usa vertical como valor por defecto | SwitchGroup montado sin prop `orientation` | Se evalua el render | El div tiene clase `ui-switch-group` sin la clase `ui-switch-group--horizontal` | D-3, D-4, AC-3 |
| UT-004 | Unit | SwitchGroup con orientation horizontal aplica modificador CSS correcto | SwitchGroup con `orientation="horizontal"` | Se evalua el render | El div tiene ambas clases: `ui-switch-group` y `ui-switch-group--horizontal` | D-3, D-4, AC-2 |
| CT-001 | Component | thumbIcon tiene aria-hidden en el wrapper icono | SwitchThumb montado con `thumbIcon=<span>icono</span>` | Se renderiza el componente | El `span.ui-switch__thumb-icon` tiene `aria-hidden="true"` | D-2, AC-1 |
| CT-002 | Component | thumbIcon no aparece en el accessible name del switch | Switch completo montado con `thumbIcon=<span>sol</span>` y etiqueta visible | Se consulta el nombre accesible del button | El texto del icono no forma parte del accessible name; solo el texto de la etiqueta lo compone | D-2, AC-1 |
| CT-003 | Component | SwitchThumb sin thumbIcon renderiza DOM identico a STORY-026 | SwitchThumb montado sin ninguna prop extra | Se renderiza | El span `.ui-switch__thumb` no tiene hijos; estructura identica a la de STORY-026 | D-2, retrocompat |
| CT-004 | Component | SwitchGroup orientacion vertical no contiene clase --horizontal | SwitchGroup sin `orientation` (o `orientation="vertical"`) con dos hijos Switch | Se renderiza | El div raiz no contiene la clase `ui-switch-group--horizontal` | D-4, AC-3 |
| CT-005 | Component | SwitchGroup orientacion horizontal contiene clase --horizontal | SwitchGroup con `orientation="horizontal"` y dos hijos Switch | Se renderiza | El div raiz contiene la clase `ui-switch-group--horizontal` | D-4, AC-2 |
| CT-006 | Component | SwitchGroup renderiza data-testid por defecto | SwitchGroup montado sin prop `testId` | Se renderiza | El div tiene `data-testid="ui-switch-group"` | D-3, SwitchGroupProps |
| CT-007 | Component | SwitchGroup acepta testId personalizado | SwitchGroup montado con `testId="my-group"` | Se renderiza | El div tiene `data-testid="my-group"` | D-3, SwitchGroupProps |
| CT-008 | Component | Switch.Group es accesible como subcomponente compound | `<Switch.Group orientation="horizontal">` montado directamente | Se renderiza | El div con clase `ui-switch-group--horizontal` aparece en el DOM; confirma el Object.assign en Switch.tsx | D-3, compound |
| IT-001 | Integration | thumbIcon en SwitchThumb no interfiere con aria-checked del control padre | Switch completo con `thumbIcon` en el thumb montado | Se renderiza el arbol completo Switch (Control + Thumb con icono) | El `<button role="switch">` tiene `aria-checked` correcto; el icono esta dentro del thumb con `aria-hidden`; no hay contaminacion de accesibilidad | D-2, AC-1 |
| IT-002 | Integration | SwitchGroup con dos switches conserva estados independientes | `Switch.Group` con dos Switch hijos con estados distintos (`defaultSelected`) | El usuario hace clic en uno de los switches | Solo el switch interactuado alterna su estado; el otro switch permanece sin cambio | D-5, AC-2 |
| E2E-001 | End-to-End | Switch con thumbIcon: icono visible en thumb y aria-hidden en la demo | El desarrollador configura `thumbIcon` con un nodo React valido (ej. icono de sol/luna) | El componente se renderiza en la demo | El icono aparece visible dentro del thumb; el elemento icono tiene `aria-hidden="true"` | AC-1 |
| E2E-002 | End-to-End | Grupo horizontal: switches en fila con espaciado por tokens | `Switch.Group` con `orientation="horizontal"` y dos o mas switches | El grupo se renderiza en la demo | Los switches se disponen en fila (eje horizontal); el espaciado entre ellos usa tokens CSS `--ui-spacing-*` | AC-2 |
| E2E-003 | End-to-End | Grupo vertical por defecto: columna con ancho completo | `Switch.Group` sin prop `orientation` y dos o mas switches | El grupo se renderiza en la demo | Los switches se disponen en columna (eje vertical); cada switch ocupa el ancho completo disponible del contenedor | AC-3 |

## Notas de cobertura

- `tasks.md` no existe para esta historia; los casos se derivan exclusivamente de `story.md` (AC-1, AC-2, AC-3) y `design.md` (D-1 a D-5).
- **Retrocompatibilidad** (CT-003, UT-001): STORY-026 no debe romperse al añadir `display: flex` al thumb — cubierto por UT-001 y CT-003. Los tests de STORY-026 existentes actuan como guardianes adicionales.
- **`--_thumb-icon-size` y tallas STORY-027 (CR-001)**: la interaccion entre las custom properties de tamanio del icono (`--_thumb-icon-size`) y los modificadores de talla de STORY-027 (`.ui-switch--small`, `.ui-switch--large`) no esta cubierta en este artefacto — pertenece a una prueba de integracion cruzada entre STORY-027 y STORY-029.
- **Accesibilidad del grupo (D-5)**: `SwitchGroup` no tiene rol ARIA adicional; los switches son controles independientes. No se genera caso CT para ausencia de rol porque es el comportamiento implicito de `<div>`. Si el consumidor necesita agrupar semanticamente, es su responsabilidad anadir `<fieldset>/<legend>`.
- Cobertura minima cumplida por tipo:
  - UT: happy path (UT-001/UT-002) + casos con/sin orientation (UT-003/UT-004) ✓
  - CT: renderizado correcto (CT-001..CT-005) + casos edge de API/prop (CT-006/CT-007/CT-008) ✓
  - IT: integracion thumb→control (IT-001) + independencia de estado en grupo (IT-002) ✓
  - E2E: trazabilidad 1-a-1 con cada escenario Gherkin de story.md (E2E-001→AC-1, E2E-002→AC-2, E2E-003→AC-3) ✓

## Test Cases Progress for STORY-029

<!-- Generado automaticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test paso | [ ] = pendiente | [!] = test fallo -->
- [x] UT-001: SwitchThumb sin thumbIcon no renderiza wrapper interno
- [x] UT-002: SwitchThumb con thumbIcon renderiza el wrapper span interior
- [x] UT-003: SwitchGroup sin orientation usa vertical como valor por defecto
- [x] UT-004: SwitchGroup con orientation horizontal aplica modificador CSS correcto
- [x] CT-001: thumbIcon tiene aria-hidden en el wrapper icono
- [x] CT-002: thumbIcon no aparece en el accessible name del switch
- [x] CT-003: SwitchThumb sin thumbIcon renderiza DOM identico a STORY-026
- [x] CT-004: SwitchGroup orientacion vertical no contiene clase --horizontal
- [x] CT-005: SwitchGroup orientacion horizontal contiene clase --horizontal
- [x] CT-006: SwitchGroup renderiza data-testid por defecto
- [x] CT-007: SwitchGroup acepta testId personalizado
- [x] CT-008: Switch.Group es accesible como subcomponente compound
- [x] IT-001: thumbIcon en SwitchThumb no interfiere con aria-checked del control padre
- [x] IT-002: SwitchGroup con dos switches conserva estados independientes
- [x] E2E-001: Switch con thumbIcon: icono visible en thumb y aria-hidden en la demo
- [x] E2E-002: Grupo horizontal: switches en fila con espaciado por tokens
- [x] E2E-003: Grupo vertical por defecto: columna con ancho completo
