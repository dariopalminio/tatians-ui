---
type: testcases
id: STORY-039
slug: STORY-039-dropdown-menus-contextuales-testcases
title: "Test Cases: Dropdown — menús contextuales de acciones"
story: STORY-039
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-039-dropdown-menus-contextuales
---

[[STORY-039-dropdown-menus-contextuales]]

# Casos de Prueba: Dropdown

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 19 |
| IT   | 2 |
| API  | 0 |
| E2E  | 8 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | Clic en trigger abre el menú | Dropdown con trigger y 3 ítems | Clic en trigger | Menu visible; `aria-expanded="true"` en trigger | AC-1 |
| CT-002 | Component | Segundo clic cierra el menú | Menú abierto | Clic en trigger nuevamente | Menu oculto; `aria-expanded="false"` | AC-1 |
| CT-003 | Component | Clic en ítem accionable invoca onAction y cierra | Menú abierto; ítem "Editar" con onAction | Clic en "Editar" | onAction() invocado; menú cerrado | AC-1 |
| CT-004 | Component | Foco regresa al trigger al cerrar con selección | Menú abierto | Clic en ítem accionable | Foco en el trigger | AC-1 |
| CT-005 | Component | Ítem disabled no invoca onAction al hacer clic | Menú con ítem `isDisabled=true` | Clic en ítem disabled | onAction no invocado | AC-2 |
| CT-006 | Component | Ítem disabled tiene aria-disabled="true" | Menú con ítem disabled | Se monta | `aria-disabled="true"` en el ítem | AC-2 |
| CT-007 | Component | Escape cierra el menú | Menú abierto | Tecla Escape | Menú oculto; `aria-expanded="false"` | AC-2 |
| CT-008 | Component | Escape devuelve foco al trigger | Menú abierto | Tecla Escape | Foco en el trigger | AC-2 |
| CT-009 | Component | Clic fuera cierra el menú | Menú abierto | Clic fuera del Dropdown | Menú oculto | AC-2 |
| CT-010 | Component | ArrowDown mueve foco al siguiente ítem | Menú abierto; foco en primer ítem | ArrowDown | Foco en segundo ítem accionable | AC-3 |
| CT-011 | Component | ArrowUp mueve foco al ítem anterior | Menú abierto; foco en segundo ítem | ArrowUp | Foco en primer ítem | AC-3 |
| CT-012 | Component | ArrowDown omite ítems disabled | Menú con ítem disabled entre dos accionables | ArrowDown desde primer ítem | Foco salta al ítem después del disabled | AC-3 |
| CT-013 | Component | Enter activa ítem accionable | Foco en ítem "Editar" | Tecla Enter | onAction invocado; menú cerrado | AC-3 |
| CT-014 | Component | Ítem color="danger" tiene clase CSS de danger | Dropdown con ítem `color="danger"` | Se monta | Clase `ui-dropdown__item--danger` presente | AC-2 |
| CT-015 | Component | role="menu" en el panel | Dropdown montado | Menú abierto | `role="menu"` en el panel | criterio no funcional |
| CT-016 | Component | role="menuitem" en ítems | Dropdown con ítems | Menú abierto | Cada ítem tiene `role="menuitem"` | criterio no funcional |
| CT-017 | Component | Trigger tiene aria-haspopup="menu" | Dropdown montado | Se monta | `aria-haspopup="menu"` en el trigger | criterio no funcional |
| CT-018 | Component | data-testid por defecto ui-dropdown | `<Dropdown testId="ui-dropdown" />` | Se monta | `getByTestId("ui-dropdown")` retorna elemento | API pública |
| CT-019 | Component | Accesibilidad axe-core con menú abierto | Dropdown con menú abierto | axe-core | Sin violaciones WCAG 2.1 AA | criterio no funcional |
| IT-001 | Integration | Dropdown importado desde paquete | `import { Dropdown }` | Se renderiza en demo | Monta sin errores | design.md |
| IT-002 | Integration | Dropdown visible en demo | DropdownDemo | Navega a `/dropdown` | Menú se abre y cierra; ítems accionan | requerimiento demo |
| E2E-001 | End-to-End | Clic en trigger abre menú en demo | Demo con Dropdown "Acciones" | Clic en "Acciones" | Menú con ítems visible; aria-expanded="true" | AC-1 |
| E2E-002 | End-to-End | Seleccionar ítem cierra menú y dispara acción en demo | Demo con ítem "Editar" | Clic en "Editar" | Acción invocada; menú cerrado | AC-1 |
| E2E-003 | End-to-End | Ítem disabled no cierra el menú en demo | Demo con ítem "Duplicar" disabled | Clic en "Duplicar" | Menú permanece abierto; acción no invocada | AC-2 |
| E2E-004 | End-to-End | Escape cierra el menú y regresa foco en demo | Menú abierto en demo | Tecla Escape | Menú cerrado; foco en trigger | AC-2 |
| E2E-005 | End-to-End | Clic fuera cierra menú en demo | Menú abierto | Clic en área fuera | Menú cerrado | AC-2 |
| E2E-006 | End-to-End | Navegación ArrowDown/Enter en demo | Demo con menú abierto | ArrowDown × 2, Enter | Tercer ítem accionado; menú cerrado | AC-3 |
| E2E-007 | End-to-End | Ítem danger se muestra con color distinto en demo | Demo con ítem "Eliminar" color="danger" | Menú abierto | Color rojo/danger visible en ítem | AC-2 |
| E2E-008 | End-to-End | Dropdown accesible en demo | Demo con menú abierto | Página carga + menú abierto | role="menu", aria-expanded, role="menuitem" presentes | criterio no funcional |

## Notas de cobertura

- tasks.md no presente.
- CT-012 verifica que `useDropdownKeyboard` omite ítems disabled en la navegación.
- Escenario 1 Gherkin → E2E-001 + E2E-002; Escenario 2 → E2E-003 + E2E-004; Escenario 3 → E2E-006.
- CT-019 y E2E-008 verifican ARIA con el menú abierto — el panel debe estar en el DOM para que axe-core lo evalúe.

## Test Cases Progress for STORY-039

- [ ] CT-001: Clic en trigger abre el menú
- [ ] CT-002: Segundo clic cierra el menú
- [ ] CT-003: Clic en ítem accionable invoca onAction y cierra
- [ ] CT-004: Foco regresa al trigger al cerrar con selección
- [ ] CT-005: Ítem disabled no invoca onAction al hacer clic
- [ ] CT-006: Ítem disabled tiene aria-disabled="true"
- [ ] CT-007: Escape cierra el menú
- [ ] CT-008: Escape devuelve foco al trigger
- [ ] CT-009: Clic fuera cierra el menú
- [ ] CT-010: ArrowDown mueve foco al siguiente ítem
- [ ] CT-011: ArrowUp mueve foco al ítem anterior
- [ ] CT-012: ArrowDown omite ítems disabled
- [ ] CT-013: Enter activa ítem accionable
- [ ] CT-014: Ítem color="danger" tiene clase CSS de danger
- [ ] CT-015: role="menu" en el panel
- [ ] CT-016: role="menuitem" en ítems
- [ ] CT-017: Trigger tiene aria-haspopup="menu"
- [ ] CT-018: data-testid por defecto ui-dropdown
- [ ] CT-019: Accesibilidad axe-core con menú abierto
- [ ] IT-001: Dropdown importado desde paquete
- [ ] IT-002: Dropdown visible en demo
- [ ] E2E-001: Clic en trigger abre menú en demo
- [ ] E2E-002: Seleccionar ítem cierra menú y dispara acción en demo
- [ ] E2E-003: Ítem disabled no cierra el menú en demo
- [ ] E2E-004: Escape cierra el menú y regresa foco en demo
- [ ] E2E-005: Clic fuera cierra menú en demo
- [ ] E2E-006: Navegación ArrowDown/Enter en demo
- [ ] E2E-007: Ítem danger se muestra con color distinto en demo
- [ ] E2E-008: Dropdown accesible en demo
