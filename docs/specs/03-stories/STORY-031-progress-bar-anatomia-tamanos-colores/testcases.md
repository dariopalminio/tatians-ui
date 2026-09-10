---
type: testcases
id: STORY-031
slug: STORY-031-progress-bar-anatomia-tamanos-colores-testcases
title: "Test Cases: ProgressBar — anatomía compuesta, tamaños y colores"
story: STORY-031
created: 2026-06-11
updated: 2026-06-11
related:
  - STORY-031-progress-bar-anatomia-tamanos-colores
---

<!-- Referencias -->
[[STORY-031-progress-bar-anatomia-tamanos-colores]]

# Casos de Prueba: ProgressBar — anatomía compuesta, tamaños y colores

## Resumen de cobertura

| Tipo | Cantidad |
|------|----------|
| UT   | 0 |
| CT   | 19 |
| IT   | 2 |
| API  | 0 |
| E2E  | 7 |
| EV   | 0 |

## Tabla de casos

| ID | Tipo | Escenario | Dado | Cuando | Entonces | Ref |
|----|------|-----------|------|--------|----------|-----|
| CT-001 | Component | Anatomía completa renderiza correctamente | `<ProgressBar value={60}><Track><Fill/></Track><Output/></ProgressBar>` | Se monta en el DOM | role="progressbar", aria-valuenow="60", aria-valuemin="0", aria-valuemax="100"; Output muestra "60%"; Fill con --ui-progress-bar-value: 60% | AC-1 |
| CT-002 | Component | Fill ocupa el porcentaje correcto del track | `<ProgressBar value={40} />` con Track y Fill | Se monta en el DOM | El elemento raíz tiene `--ui-progress-bar-value: 40%` en inline style | AC-1, AC-2 |
| CT-003 | Component | Output muestra porcentaje formateado | `<ProgressBar value={75}><Output /></ProgressBar>` | Se monta en el DOM | El output contiene el texto "75%" | AC-1 |
| CT-004 | Component | aria-label cuando no hay Label visible | `<ProgressBar value={40} aria-label="Descarga en progreso" />` | Se monta en el DOM | role="progressbar" con aria-label="Descarga en progreso"; no hay texto de etiqueta visible | AC-2 |
| CT-005 | Component | aria-labelledby enlaza con Label externo | `<ProgressBar value={50} aria-labelledby="lbl" />` con `<label id="lbl">` | Se monta en el DOM | El elemento tiene aria-labelledby="lbl" | AC-1 |
| CT-006 | Component | size="sm" aplica clase correcta | `<ProgressBar value={50} size="sm" />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--sm` | AC-3 |
| CT-007 | Component | size="md" aplica clase correcta | `<ProgressBar value={50} size="md" />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--md` | AC-3 |
| CT-008 | Component | size="lg" aplica clase correcta | `<ProgressBar value={50} size="lg" />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--lg` | AC-3 |
| CT-009 | Component | color="default" aplica clase correcta | `<ProgressBar value={50} color="default" />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--default` | AC-1 |
| CT-010 | Component | color="primary" aplica clase correcta (default) | `<ProgressBar value={50} />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--primary` | AC-1 |
| CT-011 | Component | color="secondary" aplica clase correcta | `<ProgressBar value={50} color="secondary" />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--secondary` | AC-1 |
| CT-012 | Component | color="warning" aplica clase correcta | `<ProgressBar value={50} color="warning" />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--warning` | AC-1 |
| CT-013 | Component | color="danger" aplica clase correcta | `<ProgressBar value={50} color="danger" />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--danger` | AC-1 |
| CT-014 | Component | color="success" aplica clase correcta | `<ProgressBar value={50} color="success" />` | Se monta en el DOM | El root tiene la clase `ui-progress-bar--success` | AC-1 |
| CT-015 | Component | data-testid por defecto | `<ProgressBar value={0} />` | Se monta en el DOM | `screen.getByTestId("ui-progress-bar")` retorna el elemento | AC-1 |
| CT-016 | Component | testId personalizado | `<ProgressBar value={0} testId="my-pb" />` | Se monta en el DOM | `screen.getByTestId("my-pb")` retorna el elemento | — |
| CT-017 | Component | value 0 → fill 0% | `<ProgressBar value={0} />` con Fill | Se monta en el DOM | `--ui-progress-bar-value: 0%` | AC-1 |
| CT-018 | Component | value 100 → fill 100% | `<ProgressBar value={100} />` con Fill | Se monta en el DOM | `--ui-progress-bar-value: 100%` | AC-1 |
| CT-019 | Component | Accesibilidad sin violaciones WCAG 2.1 AA | `<ProgressBar value={50} aria-label="Progreso" />` | Se ejecuta auditoría axe-core | Sin violaciones de accesibilidad | criterio no funcional |
| IT-001 | Integration | ProgressBar importado desde paquete UI | `import { ProgressBar } from "@tatians-react-ui-lib/ui"` en apps/react-demo | Se importa y renderiza en ProgressBarDemo | Monta sin errores; barra de relleno visible | design.md Components |
| IT-002 | Integration | ProgressBar visible en apps/react-demo con todas las variantes | ProgressBarDemo con size y color de todas las variantes | Se navega a `/progress-bar` en apps/react-demo | Todas las variantes renderizan sin errores de consola | design.md Components |
| E2E-001 | End-to-End | Anatomía completa con valor en demo | Usuario navega a `/progress-bar` con ProgressBar value={60} | La página carga | Fill ocupa aprox. 60% del track; Output muestra "60%"; role="progressbar" presente | AC-1 |
| E2E-002 | End-to-End | Sin label visible, aria-label en demo | Demo muestra ProgressBar sin Label | La página carga | Barra visible sin texto de etiqueta; aria-label presente en DOM | AC-2 |
| E2E-003 | End-to-End | size="sm" visible en demo | Demo muestra ProgressBar con size="sm" | La página carga | Barra pequeña visible | AC-3 (sm) |
| E2E-004 | End-to-End | size="md" visible en demo | Demo muestra ProgressBar con size="md" | La página carga | Barra mediana visible | AC-3 (md) |
| E2E-005 | End-to-End | size="lg" visible en demo | Demo muestra ProgressBar con size="lg" | La página carga | Barra grande visible | AC-3 (lg) |
| E2E-006 | End-to-End | color primary en demo | Demo muestra ProgressBar con color="primary" | La página carga | Barra con color primary visible | AC-1 |
| E2E-007 | End-to-End | Transición CSS al cambiar value en demo | Demo con valor cambiante (slider o botón) | Se cambia el valor | El fill anima suavemente con transición CSS | criterio no funcional |

## Notas de cobertura

- `tasks.md` no existe para esta historia — no se aplicó enriquecimiento desde tareas.
- Los 7 casos E2E son trazables a los escenarios Gherkin: 1 escenario principal (E2E-001) + 1 alternativo (E2E-002) + 3 ejemplos de size (E2E-003/004/005) + 1 color principal (E2E-006) + 1 transición CSS (E2E-007).
- Las 6 variantes de color son verificadas en CT (CT-009 a CT-014); E2E solo cubre "primary" ya que las 6 requieren scroll visual y el contrato de clase es suficiente a nivel CT.
- `value` se clampea entre 0 y 100 en el root — CT-017 y CT-018 cubren los extremos.
- No aplican tipos UT, API, EV, ST — no hay funciones de módulo puro independientes, endpoints, skills SDDF ni gestores de estado.

## Test Cases Progress for STORY-031

<!-- Generado automáticamente por story-testcases. Actualizado por story-implement en fase GREEN.
     [x] = test pasó | [ ] = pendiente | [!] = test falló -->
- [ ] CT-001: Anatomía completa renderiza correctamente
- [ ] CT-002: Fill ocupa el porcentaje correcto del track
- [ ] CT-003: Output muestra porcentaje formateado
- [ ] CT-004: aria-label cuando no hay Label visible
- [ ] CT-005: aria-labelledby enlaza con Label externo
- [ ] CT-006: size="sm" aplica clase correcta
- [ ] CT-007: size="md" aplica clase correcta
- [ ] CT-008: size="lg" aplica clase correcta
- [ ] CT-009: color="default" aplica clase correcta
- [ ] CT-010: color="primary" aplica clase correcta (default)
- [ ] CT-011: color="secondary" aplica clase correcta
- [ ] CT-012: color="warning" aplica clase correcta
- [ ] CT-013: color="danger" aplica clase correcta
- [ ] CT-014: color="success" aplica clase correcta
- [ ] CT-015: data-testid por defecto
- [ ] CT-016: testId personalizado
- [ ] CT-017: value 0 → fill 0%
- [ ] CT-018: value 100 → fill 100%
- [ ] CT-019: Accesibilidad sin violaciones WCAG 2.1 AA
- [ ] IT-001: ProgressBar importado desde paquete UI
- [ ] IT-002: ProgressBar visible en apps/react-demo con todas las variantes
- [ ] E2E-001: Anatomía completa con valor en demo
- [ ] E2E-002: Sin label visible, aria-label en demo
- [ ] E2E-003: size="sm" visible en demo
- [ ] E2E-004: size="md" visible en demo
- [ ] E2E-005: size="lg" visible en demo
- [ ] E2E-006: color primary en demo
- [ ] E2E-007: Transición CSS al cambiar value en demo
