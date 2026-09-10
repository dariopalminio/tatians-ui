---
type: testcases
id: STORY-033
slug: STORY-033-tabs-navegacion-secciones-testcases
title: "Test Cases: Tabs — navegación entre secciones"
story: STORY-033
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-033-tabs-navegacion-secciones
---

[[STORY-033-tabs-navegacion-secciones]]

# Casos de Prueba: Tabs — navegación entre secciones

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 18 |
| IT   | 2 |
| API  | 0 |
| E2E  | 7 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | Clic en tab muestra panel y aria-selected="true" | Tabs con 3 tabs, primera seleccionada | Clic en "Detalles" | Tab "Detalles" tiene aria-selected="true"; su panel es visible; los demás ocultos | AC-1 |
| CT-002 | Component | Tab inicial seleccionada por defecto | `defaultSelectedKey="resumen"` | Se monta en el DOM | Tab "Resumen" tiene aria-selected="true" y tabIndex=0 | AC-1 |
| CT-003 | Component | Modo controlado: selectedKey + onSelectionChange | `selectedKey="detalles"` | Clic en otra tab | onSelectionChange se invoca con la nueva key | AC-1 |
| CT-004 | Component | role="tablist", role="tab", role="tabpanel" presentes | Tabs renderizado | Se monta en el DOM | tablist, tabs y tabpanels tienen sus roles ARIA correctos | AC-1 |
| CT-005 | Component | aria-controls y aria-labelledby vinculan tab↔panel | Tabs con IDs | Se monta en el DOM | Tab.aria-controls = TabPanel.id; TabPanel.aria-labelledby = Tab.id | AC-1 |
| CT-006 | Component | Tab deshabilitada: aria-disabled="true", no seleccionable | Tab con isDisabled=true | Clic en esa tab | selectedKey no cambia; aria-disabled="true" presente | AC-2 |
| CT-007 | Component | Tab deshabilitada: tecla Enter no selecciona | Tab con isDisabled=true tiene foco | Enter | selectedKey no cambia | AC-2 |
| CT-008 | Component | ArrowRight mueve foco al siguiente tab | Foco en primer tab | ArrowRight | Foco pasa al segundo tab | AC-3 |
| CT-009 | Component | End mueve foco al último tab | Foco en primer tab | End | Foco pasa al último tab | AC-3 |
| CT-010 | Component | Home mueve foco al primer tab | Foco en último tab | Home | Foco pasa al primer tab | AC-3 |
| CT-011 | Component | Roving tabindex: solo tab activa tiene tabIndex=0 | Tabs con 3 pestañas, "Resumen" activa | Se monta | Solo "Resumen" tiene tabIndex=0; las demás tabIndex=-1 | AC-3 |
| CT-012 | Component | variant="underlined" aplica clase | `variant="underlined"` | Se monta | Clase `ui-tabs--underlined` presente | AC-1 |
| CT-013 | Component | orientation="vertical" aplica clase | `orientation="vertical"` | Se monta | Clase `ui-tabs--vertical` presente | AC-1 |
| CT-014 | Component | size="sm/md/lg" aplica clase | `size="sm"` | Se monta | Clase `ui-tabs--sm` presente | AC-1 |
| CT-015 | Component | data-testid="ui-tabs" por defecto | Sin testId | Se monta | `screen.getByTestId("ui-tabs")` retorna el elemento | API pública |
| CT-016 | Component | testId personalizado | `testId="my-tabs"` | Se monta | `screen.getByTestId("my-tabs")` retorna el elemento | API pública |
| CT-017 | Component | ArrowRight salta tabs deshabilitadas | Tab 2 isDisabled | ArrowRight desde Tab 1 | Foco pasa a Tab 3 (omite Tab 2) | AC-2, AC-3 |
| CT-018 | Component | Accesibilidad axe-core sin violaciones | Tabs con 3 tabs y aria completo | Se ejecuta axe | Sin violaciones WCAG 2.1 AA | criterio no funcional |
| IT-001 | Integration | Tabs importado desde paquete UI | `import { Tabs } from "@tatians-react-ui-lib/ui"` | Se renderiza en demo | Monta sin errores; alternancia de paneles funciona | design.md Components |
| IT-002 | Integration | Tabs visible en apps/react-demo con variantes | TabsDemo con variantes y orientación | Navega a `/tabs` | Todas las variantes renderizan sin errores | requerimiento demo |
| E2E-001 | End-to-End | Clic en pestaña muestra panel en demo | Demo con 3 pestañas | Clic en "Detalles" | Panel "Detalles" visible; otros ocultos | AC-1 |
| E2E-002 | End-to-End | Pestaña deshabilitada no seleccionable en demo | Demo con tab disabled | Clic en tab disabled | Selección no cambia | AC-2 |
| E2E-003 | End-to-End | ArrowRight mueve foco en demo | Foco en tablist | ArrowRight | Siguiente tab enfocada | AC-3 (ArrowRight) |
| E2E-004 | End-to-End | End mueve a última tab en demo | Foco en tablist | End | Última tab enfocada | AC-3 (End) |
| E2E-005 | End-to-End | Home mueve a primera tab en demo | Foco en tablist | Home | Primera tab enfocada | AC-3 (Home) |
| E2E-006 | End-to-End | Variant solid en demo | Demo con variant="solid" | La página carga | Clase ui-tabs--solid presente | AC-1 |
| E2E-007 | End-to-End | Orientation vertical en demo | Demo con orientation="vertical" | La página carga | Layout vertical visible | AC-1 |

## Notas de cobertura

- CT-017 verifica la omisión de tabs disabled en la navegación por teclado (caso de borde crítico para WCAG).
- Los 3 escenarios Gherkin → E2E-001 (AC-1), E2E-002 (AC-2), E2E-003+004+005 (AC-3).
- tasks.md no presente.

## Test Cases Progress for STORY-033

- [ ] CT-001: Clic en tab muestra panel y aria-selected="true"
- [ ] CT-002: Tab inicial seleccionada por defecto
- [ ] CT-003: Modo controlado: selectedKey + onSelectionChange
- [ ] CT-004: role="tablist", role="tab", role="tabpanel" presentes
- [ ] CT-005: aria-controls y aria-labelledby vinculan tab↔panel
- [ ] CT-006: Tab deshabilitada: aria-disabled="true", no seleccionable
- [ ] CT-007: Tab deshabilitada: tecla Enter no selecciona
- [ ] CT-008: ArrowRight mueve foco al siguiente tab
- [ ] CT-009: End mueve foco al último tab
- [ ] CT-010: Home mueve foco al primer tab
- [ ] CT-011: Roving tabindex: solo tab activa tiene tabIndex=0
- [ ] CT-012: variant="underlined" aplica clase
- [ ] CT-013: orientation="vertical" aplica clase
- [ ] CT-014: size="sm/md/lg" aplica clase
- [ ] CT-015: data-testid="ui-tabs" por defecto
- [ ] CT-016: testId personalizado
- [ ] CT-017: ArrowRight salta tabs deshabilitadas
- [ ] CT-018: Accesibilidad axe-core sin violaciones
- [ ] IT-001: Tabs importado desde paquete UI
- [ ] IT-002: Tabs visible en apps/react-demo con variantes
- [ ] E2E-001: Clic en pestaña muestra panel en demo
- [ ] E2E-002: Pestaña deshabilitada no seleccionable en demo
- [ ] E2E-003: ArrowRight mueve foco en demo
- [ ] E2E-004: End mueve a última tab en demo
- [ ] E2E-005: Home mueve a primera tab en demo
- [ ] E2E-006: Variant solid en demo
- [ ] E2E-007: Orientation vertical en demo
