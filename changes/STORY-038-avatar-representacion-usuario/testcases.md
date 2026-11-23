---
type: testcases
id: STORY-038
slug: STORY-038-avatar-representacion-usuario-testcases
title: "Test Cases: Avatar — representación visual del usuario con fallback"
story: STORY-038
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-038-avatar-representacion-usuario
---

[[STORY-038-avatar-representacion-usuario]]

# Casos de Prueba: Avatar

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 2 |
| CT   | 16 |
| IT   | 2 |
| API  | 0 |
| E2E  | 6 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| UT-001 | Unit | getInitials — dos tokens | `getInitials("Ana Pérez")` | Se llama | Retorna "AP" | AC-2 |
| UT-002 | Unit | getInitials — un solo token | `getInitials("Ana")` | Se llama | Retorna "A" | AC-2 |
| CT-001 | Component | Imagen visible con src válido | `<Avatar src="cdn/ana.jpg" alt="Ana Pérez" />` | Se monta | `<img>` presente con `alt="Ana Pérez"` | AC-1 |
| CT-002 | Component | alt en imagen accesible | `<Avatar src="cdn/ana.jpg" alt="Ana Pérez" />` | Se monta | `img` tiene atributo `alt` | AC-1 |
| CT-003 | Component | Fallback a iniciales "AP" cuando imagen falla | `<Avatar src="cdn/roto.jpg" name="Ana Pérez" />` | `onError` disparado en img | "AP" visible; img no renderizada | AC-2 |
| CT-004 | Component | Fallback a ícono genérico sin src ni name | `<Avatar />` | Se monta | SVG de ícono genérico visible | AC-2 |
| CT-005 | Component | Fallback a ícono si hay src pero no name y la imagen falla | `<Avatar src="cdn/roto.jpg" />` | `onError` disparado | SVG ícono genérico visible | AC-2 |
| CT-006 | Component | Iniciales máximo 2 letras para nombre compuesto | `<Avatar name="Ana María Pérez" />` | Se monta | Iniciales "AM" (primeras 2 palabras) | AC-2 |
| CT-007 | Component | Clases de size correctas | `<Avatar size="sm" />`, `size="lg"` | Se monta | Clase `ui-avatar--sm` / `--lg` presente | AC-3 |
| CT-008 | Component | Clase de shape circle | `<Avatar shape="circle" />` | Se monta | Clase `ui-avatar--circle` presente | AC-3 |
| CT-009 | Component | Clase de shape square | `<Avatar shape="square" />` | Se monta | Clase `ui-avatar--square` presente | AC-3 |
| CT-010 | Component | Size y shape parametrizados (3 × 2 = 6 combinaciones) | Cada combinación de size × shape | Se monta | Clases correctas presentes | AC-3 |
| CT-011 | Component | data-testid por defecto | `<Avatar />` | Se monta | `getByTestId("ui-avatar")` retorna elemento | API pública |
| CT-012 | Component | testId personalizado | `testId="user-avatar"` | Se monta | `getByTestId("user-avatar")` retorna elemento | API pública |
| CT-013 | Component | Wrapper tiene aria-label cuando no hay imagen | `<Avatar name="Ana Pérez" />` | Se monta | `aria-label="Ana Pérez"` en el contenedor | criterio no funcional |
| CT-014 | Component | Wrapper tiene aria-label con nombre genérico si no hay name | `<Avatar />` | Se monta | `aria-label` descriptivo presente en contenedor | criterio no funcional |
| CT-015 | Component | Cambio de src reinicia estado hasFailed | `<Avatar src="cdn/roto.jpg" name="AP" />` → cambio a src válido | Se actualiza prop `src` | `<img>` vuelve a mostrarse | AC-1 |
| CT-016 | Component | Accesibilidad axe-core | Avatar con imagen y Avatar con iniciales | axe-core | Sin violaciones WCAG 2.1 AA | criterio no funcional |
| IT-001 | Integration | Avatar importado desde paquete | `import { Avatar }` | Se renderiza en demo | Monta sin errores | design.md |
| IT-002 | Integration | Avatar visible en demo con variantes | AvatarDemo | Navega a `/avatar` | Imagen, iniciales e ícono genérico renderizan | requerimiento demo |
| E2E-001 | End-to-End | Avatar con imagen válida en demo | Demo con src válido | Página carga | Imagen visible con alt correcto | AC-1 |
| E2E-002 | End-to-End | Avatar muestra iniciales cuando imagen falla | Demo simulando error de carga | onError disparado | Iniciales "AP" visibles; sin imagen rota | AC-2 |
| E2E-003 | End-to-End | Avatar sin src ni name muestra ícono genérico | Demo sin src ni name | Página carga | SVG genérico visible | AC-2 |
| E2E-004 | End-to-End | Avatar sm/lg visibles en demo | Demo con size="sm" y size="lg" | Página carga | Avatares de distintos tamaños visibles | AC-3 |
| E2E-005 | End-to-End | Avatar square en demo | Demo con shape="square" | Página carga | Avatar cuadrado visible | AC-3 |
| E2E-006 | End-to-End | Avatar accesible en demo | Demo con Avatar imagen y Avatar iniciales | Página carga | Sin violaciones ARIA relevantes | criterio no funcional |

## Notas de cobertura

- tasks.md no presente.
- UT-001 y UT-002 prueban la función pura `getInitials`.
- CT-010 es un test parametrizado (6 iteraciones de size × shape).
- CT-015 verifica el reinicio de `useAvatarFallback` ante cambio de `src`.
- Escenario 1 Gherkin → E2E-001; Escenario 2 → E2E-002 + E2E-003; Escenario 3 → E2E-004 + E2E-005.

## Test Cases Progress for STORY-038

- [ ] UT-001: getInitials — dos tokens
- [ ] UT-002: getInitials — un solo token
- [ ] CT-001: Imagen visible con src válido
- [ ] CT-002: alt en imagen accesible
- [ ] CT-003: Fallback a iniciales "AP" cuando imagen falla
- [ ] CT-004: Fallback a ícono genérico sin src ni name
- [ ] CT-005: Fallback a ícono si hay src pero no name y la imagen falla
- [ ] CT-006: Iniciales máximo 2 letras para nombre compuesto
- [ ] CT-007: Clases de size correctas
- [ ] CT-008: Clase de shape circle
- [ ] CT-009: Clase de shape square
- [ ] CT-010: Size y shape parametrizados (6 combinaciones)
- [ ] CT-011: data-testid por defecto
- [ ] CT-012: testId personalizado
- [ ] CT-013: Wrapper tiene aria-label cuando no hay imagen
- [ ] CT-014: Wrapper tiene aria-label con nombre genérico si no hay name
- [ ] CT-015: Cambio de src reinicia estado hasFailed
- [ ] CT-016: Accesibilidad axe-core
- [ ] IT-001: Avatar importado desde paquete
- [ ] IT-002: Avatar visible en demo con variantes
- [ ] E2E-001: Avatar con imagen válida en demo
- [ ] E2E-002: Avatar muestra iniciales cuando imagen falla
- [ ] E2E-003: Avatar sin src ni name muestra ícono genérico
- [ ] E2E-004: Avatar sm/lg visibles en demo
- [ ] E2E-005: Avatar square en demo
- [ ] E2E-006: Avatar accesible en demo
