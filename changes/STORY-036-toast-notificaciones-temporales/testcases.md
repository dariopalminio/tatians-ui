---
type: testcases
id: STORY-036
slug: STORY-036-toast-notificaciones-temporales-testcases
title: "Test Cases: Toast — notificaciones temporales de feedback"
story: STORY-036
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-036-toast-notificaciones-temporales
---

[[STORY-036-toast-notificaciones-temporales]]

# Casos de Prueba: Toast

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 15 |
| IT   | 2 |
| API  | 0 |
| E2E  | 4 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | Toast success visible con ícono y texto | `<Toast variant="success" title="OK" isVisible />` | Se monta | Toast visible con title "OK"; ícono de success | AC-1 |
| CT-002 | Component | Toast auto-dismiss invoca onClose tras timeout | `<Toast timeout={1000} onClose={fn} isVisible />` | Fake timer avanza 1000ms | fn() invocado | AC-1 |
| CT-003 | Component | Hover pausa el timer | `<Toast timeout={3000} onClose={fn} isVisible />` | MouseEnter; timer no avanza | fn() no invocado aún | criterio no funcional |
| CT-004 | Component | MouseLeave reanuda el timer | Toast con timer pausado | MouseLeave | Timer reanuda y fn() se invoca al expirar | criterio no funcional |
| CT-005 | Component | Clic en botón X invoca onClose | `<Toast isVisible onClose={fn} />` | Clic en botón X | fn() invocado | AC-2 |
| CT-006 | Component | Toast error tiene role="alert" | `<Toast variant="error" isVisible />` | Se monta | role="alert"; aria-live="assertive" | criterio no funcional |
| CT-007 | Component | Toast success tiene role="status" | `<Toast variant="success" isVisible />` | Se monta | role="status"; aria-live="polite" | criterio no funcional |
| CT-008 | Component | Botón cerrar tiene aria-label | `<Toast isVisible />` | Se monta | Botón X tiene aria-label (no solo icono) | criterio no funcional |
| CT-009 | Component | timeout=0 no invoca onClose automáticamente | `<Toast timeout={0} onClose={fn} isVisible />` | Tiempo pasa | fn() no invocado | AC-2 |
| CT-010 | Component | data-testid por defecto ui-toast-{variant} | `<Toast variant="success" isVisible />` | Se monta | `getByTestId("ui-toast-success")` retorna el elemento | API pública |
| CT-011 | Component | testId personalizado | `testId="my-toast"` | Se monta | `getByTestId("my-toast")` retorna el elemento | API pública |
| CT-012 | Component | description visible | `<Toast description="Guardado exitosamente" isVisible />` | Se monta | Texto "Guardado exitosamente" en DOM | AC-1 |
| CT-013 | Component | isVisible=false no renderiza Toast | `<Toast isVisible={false} />` | Se monta | Toast no está en el DOM | AC-1, AC-2 |
| CT-014 | Component | Variantes de color: warning/info/default tienen role="status" | Cada variante | Se monta | role="status" presente | criterio no funcional |
| CT-015 | Component | Accesibilidad axe-core | Toast visible con textos | axe-core | Sin violaciones WCAG 2.1 AA | criterio no funcional |
| IT-001 | Integration | Toast importado desde paquete | `import { Toast }` | Se renderiza en demo | Monta sin errores | design.md |
| IT-002 | Integration | Toast visible en demo con variantes | ToastDemo | Navega a `/toast` | Variantes renderizan | requerimiento demo |
| E2E-001 | End-to-End | Toast success auto-dismiss en demo | Demo con timeout=3000 | 3s pasan | Toast desaparece | AC-1 |
| E2E-002 | End-to-End | Toast error cierre manual en demo | Demo con error Toast y sin auto-dismiss | Clic en X | Toast desaparece | AC-2 |
| E2E-003 | End-to-End | Otros toasts permanecen tras cerrar uno | Demo con 2 toasts | Cerrar el primero | El segundo permanece visible | AC-2 |
| E2E-004 | End-to-End | Toast accesible en demo | Demo con Toast visible | La página carga | role="status" o role="alert" presentes | criterio no funcional |

## Notas de cobertura

- tasks.md no presente.
- CT-003 y CT-004 usan fake timers de Vitest.
- Escenario 1 Gherkin → E2E-001; Escenario 2 → E2E-002 + E2E-003.

## Test Cases Progress for STORY-036

- [ ] CT-001: Toast success visible con ícono y texto
- [ ] CT-002: Toast auto-dismiss invoca onClose tras timeout
- [ ] CT-003: Hover pausa el timer
- [ ] CT-004: MouseLeave reanuda el timer
- [ ] CT-005: Clic en botón X invoca onClose
- [ ] CT-006: Toast error tiene role="alert"
- [ ] CT-007: Toast success tiene role="status"
- [ ] CT-008: Botón cerrar tiene aria-label
- [ ] CT-009: timeout=0 no invoca onClose automáticamente
- [ ] CT-010: data-testid por defecto ui-toast-{variant}
- [ ] CT-011: testId personalizado
- [ ] CT-012: description visible
- [ ] CT-013: isVisible=false no renderiza Toast
- [ ] CT-014: Variantes warning/info/default tienen role="status"
- [ ] CT-015: Accesibilidad axe-core
- [ ] IT-001: Toast importado desde paquete
- [ ] IT-002: Toast visible en demo con variantes
- [ ] E2E-001: Toast success auto-dismiss en demo
- [ ] E2E-002: Toast error cierre manual en demo
- [ ] E2E-003: Otros toasts permanecen tras cerrar uno
- [ ] E2E-004: Toast accesible en demo
