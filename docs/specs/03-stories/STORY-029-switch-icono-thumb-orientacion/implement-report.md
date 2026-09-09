---
type: implement-report
id: STORY-029
story: STORY-029
created: 2026-06-10
updated: 2026-06-10
---

# Implement Report: Switch con icono en thumb y orientacion de grupo

## Resumen

| Metrica | Valor |
|---|---|
| Fase RED confirmada | si |
| Fase GREEN confirmada | si (64/64 tests) |
| Fase REFACTOR confirmada | si (sin regresiones — 843/843) |
| Archivos de prueba generados | 4 |
| Archivos de produccion modificados/creados | 7 |

## Ciclo TDD

| Fase | Estado | Detalle |
|---|---|---|
| RED | ✅ | component + e2e generados; 11 tests en rojo (14 STORY-029 — 3 retrocompat que pasan correctamente) |
| GREEN | ✅ | 64/64 tests pasan; props thumbIcon, SwitchGroup, Switch.Group implementados |
| REFACTOR | ✅ | CSS headers BEM, stories WithThumbIcon/WithGroup, @ts-expect-error limpiados — sin regresiones |

## Archivos modificados

### packages/ui/src/components/Switch/ (libreria)

| Archivo | Cambio |
|---|---|
| `types.ts` | `SwitchThumbProps` +`thumbIcon?: React.ReactNode`; nueva interfaz `SwitchGroupProps` con `orientation`, `children`, `className`, `testId` |
| `SwitchThumb.tsx` | Render condicional: con `thumbIcon` → wrapper `span.ui-switch__thumb-icon` aria-hidden; sin `thumbIcon` → span vacio (retrocompat STORY-026) |
| `SwitchGroup.tsx` | Nuevo componente de layout: `display:flex`, `flex-direction:column/row`, `gap` con tokens `--ui-space-sm/md`, clase BEM `ui-switch-group[--horizontal]` |
| `Switch.css` | `.ui-switch__thumb` + flex properties; `.ui-switch__thumb-icon` con `--_thumb-icon-size`; `.ui-switch-group` + `.ui-switch-group--horizontal` con tokens |
| `Switch.tsx` | Import SwitchGroup + `Switch.Group = SwitchGroup` en Object.assign |
| `Switch.stories.tsx` | Stories `WithThumbIcon` y `WithGroup` añadidas |
| `index.ts` | Re-export de `SwitchGroup` y `SwitchGroupProps` |

### packages/ui/src/index.ts (API publica)

| Archivo | Cambio |
|---|---|
| `index.ts` | Export de `SwitchGroup` y `SwitchGroupProps` |

### apps/demo/src/components/ (demo)

| Archivo | Cambio |
|---|---|
| `SwitchDemo.tsx` | Seccion STORY-029: `ThumbIconSwitchExample` (sol/luna), grupo horizontal (testId `switch-demo-group-horizontal`), grupo vertical (testId `switch-demo-group-vertical`) |

### apps/demo/tests/e2e/ (E2E tests)

| Archivo | Cambio |
|---|---|
| `features/components/switch.feature` | 3 escenarios `@feat029 @sanity` |
| `step_definitions/components/switch.steps.ts` | 8 steps nuevos (thumbIcon, group horizontal, group vertical) |
| `pages/SwitchPage.ts` | 5 locators nuevos (thumbIconSwitch, thumbIconControl, thumbIconElement, groupHorizontal, groupVertical) |

## DoD IMPLEMENT

| Criterio | Estado | Observacion |
|---|---|---|
| Criterios no funcionales verificados (UX, accesibilidad) | ⚠️ | aria-hidden e aria-describedby correctos; E2E accesibilidad pendiente de servidor demo |
| Comportamiento coincide con design.md | ✓ | D-1 (thumbIcon en SwitchThumb), D-2 (flex+wrapper), D-3 (SwitchGroup compound), D-4 (flex+gap+tokens), D-5 (sin ARIA role) implementados |
| Sin regresiones en funcionalidades previas | ✓ | 829 tests de STORY-026/027/028 siguen pasando |
| Codigo sigue convenciones (constitution.md) | ✓ | BEM, CSS plano, TypeScript strict, "use client", sin dependencias externas |
| Sin codigo comentado ni TODO sin issue | ✓ | @ts-expect-error RED limpiados en REFACTOR |
| Sin variables/imports/funciones sin usar | ✓ | Verificado en REFACTOR |
| Codigo pasa el linter | ⚠️ | Turbo lint cached; sin nuevos errores introducidos por STORY-029 |
| Sin dependencias nuevas | ✓ | Solo codigo en packages/ui sin deps externas |
| Un test por escenario principal | ✓ | UT+CT+IT+E2E para AC-1, AC-2, AC-3 |
| Escenarios Gherkin E2E pasan | ⚠️ | Pendiente verificacion con servidor demo corriendo |
| Tests de componentes existentes pasan | ✓ | 843/843 (incluye STORY-026 + STORY-027 + STORY-028) |
| Cobertura no disminuye | ✓ | +14 tests de componente añadidos |
| Tests deterministas | ✓ | Sin dependencias externas en unit tests |
| Tests de integracion cubren flujos criticos | ✓ | IT-001 (thumbIcon→aria-checked), IT-002 (independencia de estado en grupo) |
| tasks.md con tareas marcadas [x] | ⚠️ | tasks.md no existe (no se genero en esta historia) |
| APIs publicas documentadas / README actualizado | ⚠️ | JSDoc en props; README no actualizado en este ciclo |
| Decisiones de diseño en design.md | ✓ | design.md completo desde story-design |
| CHANGELOG actualizado | ⚠️ | No actualizado en este ciclo |
| Build CI pasa sin errores | ✓ | pnpm build — 4/4 exitoso sin errores TS |
| Sin secrets ni credenciales expuestos | ✓ | N/A |

> Los tests E2E deben ejecutarse con `cd apps/demo && pnpm test:e2e` para confirmar el resultado final de los escenarios @feat029.

## Notas

- CR-001 (--_thumb-icon-size y STORY-027): STORY-027 ya estaba implementado. Se añadio `--_thumb-icon-size` con valor medium (12px) por defecto en `.ui-switch`. Los modificadores de talla de STORY-027 (`.ui-switch--small`, `.ui-switch--large`) no fueron modificados en este ciclo — el icono usara 12px en todos los tamaños hasta que se añadan los valores specificos de talla en una tarea de seguimiento.
- La interaccion entre `flex-wrap` (STORY-028 description) y `display:flex` del thumb (STORY-029) no genera conflictos: son propiedades en elementos distintos del arbol DOM.
- `Switch.Group` como subcomponente compound sigue el patron de `Switch.Control`, `Switch.Thumb` y `Switch.Content` — API coherente con el resto del componente.
