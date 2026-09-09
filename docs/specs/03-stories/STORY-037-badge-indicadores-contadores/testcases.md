---
type: testcases
id: STORY-037
slug: STORY-037-badge-indicadores-contadores-testcases
title: "Test Cases: Badge — indicadores y contadores superpuestos"
story: STORY-037
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-037-badge-indicadores-contadores
---

[[STORY-037-badge-indicadores-contadores]]

# Casos de Prueba: Badge

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 17 |
| IT   | 2 |
| API  | 0 |
| E2E  | 7 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | Indicador con content numérico visible | `<Badge content={5} color="danger"><span /></Badge>` | Se monta | Texto "5" visible en el DOM | AC-1 |
| CT-002 | Component | Indicador con content string visible | `<Badge content="new"><span /></Badge>` | Se monta | Texto "new" visible | AC-1 |
| CT-003 | Component | Sin content y sin isDot no renderiza indicador | `<Badge><span /></Badge>` | Se monta | No hay indicador en el DOM | AC-1 |
| CT-004 | Component | maxCount trunca a "99+" | `<Badge content={120} maxCount={99} />` | Se monta | Texto "99+" visible | AC-2 |
| CT-005 | Component | maxCount personalizado | `<Badge content={200} maxCount={99} />` | Se monta | Texto "99+" | AC-2 |
| CT-006 | Component | content menor que maxCount se muestra completo | `<Badge content={50} maxCount={99} />` | Se monta | Texto "50" visible sin sufijo | AC-2 |
| CT-007 | Component | isDot muestra punto sin texto | `<Badge isDot color="primary" />` | Se monta | Indicador visible; sin texto numérico | AC-2 |
| CT-008 | Component | Clases de color correctas | `<Badge content="1" color="success" />` | Se monta | Clase `ui-badge__indicator--success` presente | AC-3 |
| CT-009 | Component | Clases de placement correctas | `<Badge content="1" placement="bottom-left" />` | Se monta | Clase `ui-badge__indicator--bottom-left` presente | AC-3 |
| CT-010 | Component | variant faded aplica clase correcta | `<Badge content="1" variant="faded" />` | Se monta | Clase `ui-badge__indicator--faded` presente | AC-3 |
| CT-011 | Component | isInvisible oculta indicador | `<Badge content="5" isInvisible />` | Se monta | Clase `ui-badge__indicator--invisible` presente | AC-3 |
| CT-012 | Component | children se renderiza correctamente | `<Badge content="2"><button>Bell</button></Badge>` | Se monta | Button "Bell" en el DOM | AC-1 |
| CT-013 | Component | Contenedor tiene posición relativa | `<Badge content="1"><span /></Badge>` | Se monta | Clase `ui-badge` presente en el wrapper | AC-1 |
| CT-014 | Component | data-testid por defecto | `<Badge content="1" />` | Se monta | `getByTestId("ui-badge")` retorna el elemento | API pública |
| CT-015 | Component | testId personalizado | `testId="my-badge"` | Se monta | `getByTestId("my-badge")` retorna el elemento | API pública |
| CT-016 | Component | color parametrizado — 6 colores | Cada color: primary/secondary/success/warning/danger/default | Se monta | Clase `ui-badge__indicator--{color}` presente | AC-3 |
| CT-017 | Component | Accesibilidad axe-core | Badge con content y children | axe-core | Sin violaciones WCAG 2.1 AA | criterio no funcional |
| IT-001 | Integration | Badge importado desde paquete | `import { Badge }` | Se renderiza en demo | Monta sin errores | design.md |
| IT-002 | Integration | Badge visible en demo con variantes | BadgeDemo | Navega a `/badge` | Indicadores renderizan con distintos colores y placements | requerimiento demo |
| E2E-001 | End-to-End | Badge con counter superpuesto a ícono | Demo con Badge content="5" sobre BellIcon | Página carga | Badge "5" visible sobre ícono; posición top-right | AC-1 |
| E2E-002 | End-to-End | maxCount en demo muestra "99+" | Demo con content={120} maxCount={99} | Página carga | Texto "99+" visible | AC-2 |
| E2E-003 | End-to-End | isDot en demo muestra punto | Demo con isDot | Página carga | Punto visible sin número | AC-2 |
| E2E-004 | End-to-End | Colores semánticos visibles en demo | Demo con 6 variantes de color | Página carga | 6 indicadores con colores distintos | AC-3 |
| E2E-005 | End-to-End | placement bottom-left en demo | Demo con placement="bottom-left" | Página carga | Indicador posicionado en bottom-left | AC-3 |
| E2E-006 | End-to-End | isInvisible oculta en demo | Demo con isInvisible | Página carga | Indicador no visible al usuario | AC-3 |
| E2E-007 | End-to-End | Badge sin children renderiza de forma independiente | Demo con Badge standalone | Página carga | Indicador visible sin wrapper de children | AC-1 |

## Notas de cobertura

- tasks.md no presente.
- CT-016 es un test parametrizado (6 iteraciones).
- Escenario 1 Gherkin → E2E-001; Escenario 2 → E2E-002 + E2E-003; Escenario 3 → E2E-004 + E2E-005.
- CT-007 cubre AC-2 (isDot sin texto numérico — indicador de estado sin contador).

## Test Cases Progress for STORY-037

- [ ] CT-001: Indicador con content numérico visible
- [ ] CT-002: Indicador con content string visible
- [ ] CT-003: Sin content y sin isDot no renderiza indicador
- [ ] CT-004: maxCount trunca a "99+"
- [ ] CT-005: maxCount personalizado
- [ ] CT-006: content menor que maxCount se muestra completo
- [ ] CT-007: isDot muestra punto sin texto
- [ ] CT-008: Clases de color correctas
- [ ] CT-009: Clases de placement correctas
- [ ] CT-010: variant faded aplica clase correcta
- [ ] CT-011: isInvisible oculta indicador
- [ ] CT-012: children se renderiza correctamente
- [ ] CT-013: Contenedor tiene posición relativa
- [ ] CT-014: data-testid por defecto
- [ ] CT-015: testId personalizado
- [ ] CT-016: color parametrizado — 6 colores
- [ ] CT-017: Accesibilidad axe-core
- [ ] IT-001: Badge importado desde paquete
- [ ] IT-002: Badge visible en demo con variantes
- [ ] E2E-001: Badge con counter superpuesto a ícono
- [ ] E2E-002: maxCount en demo muestra "99+"
- [ ] E2E-003: isDot en demo muestra punto
- [ ] E2E-004: Colores semánticos visibles en demo
- [ ] E2E-005: placement bottom-left en demo
- [ ] E2E-006: isInvisible oculta en demo
- [ ] E2E-007: Badge sin children renderiza de forma independiente
