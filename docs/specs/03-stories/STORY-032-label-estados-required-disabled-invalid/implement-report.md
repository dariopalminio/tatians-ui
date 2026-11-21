---
type: implement-report
id: STORY-032
story: STORY-032
created: 2026-09-10
updated: 2026-09-10
---

<!-- Referencias -->
[[STORY-032-label-estados-required-disabled-invalid]]

# Implement Report: Label — estados required, disabled e invalid

## Resumen

| Métrica | Valor |
|---|---|
| Fase RED confirmada | sí |
| Fase GREEN confirmada | sí |
| Fase REFACTOR confirmada | sí (con hallazgo de accesibilidad y corrección de token) |
| Archivos de prueba generados | 4 |
| Archivos de producción generados | 3 creados + 7 modificados |
| Modo de ejecución | interactive |
| Tipo de historia | **extensión de componente existente** (no creación) |

## Ciclo TDD

| Fase | Estado | Detalle |
|---|---|---|
| RED | ✅ | Tipos `component` y `e2e` generados; `eval` omitido (`skill: none`, omisión válida). Rojo confirmado: **9 de 16 CT fallan** (CT-001/003/005/006/007/008/009/010/014) y **7 ya pasan** por backward-compat (CT-002/004/011/012/013/015/016) — comportamiento esperado en una historia de extensión. Los 6 escenarios E2E fallan porque la ruta `/label` no existía (0 undefined, 0 ambiguous). |
| GREEN | ✅ | Capa `frontend` (`code-frontend-library-react`). 16/16 CT y 6/6 E2E en verde. |
| REFACTOR | ✅ | Capa `frontend`. Refactor **no vacío** y con un hallazgo de accesibilidad que cambió el alcance (ver abajo). |

### Naturaleza de la historia

A diferencia de STORY-030 y STORY-031, aquí **no se creó un componente nuevo**: se extendió `Label`, que ya existía en `packages/ui/src/components/Input/Label.tsx` y se mantiene ahí (`design.md` → Decisions). La backward-compatibility era criterio no funcional explícito, y se verificó de tres formas: las props nuevas son todas opcionales con default; CT-011/012/013 la comprueban directamente; y la suite completa pasó de 878 a 893 tests sin ningún fallo (+15 = los 16 CT nuevos menos el placeholder sustituido).

> Nota sobre `story.md`: afirma que los cambios deben ser compatibles con «los consumidores existentes (Input, Checkbox, RadioGroup, Switch)». Verificado que **ninguno de esos componentes importa `Label`**; los únicos consumidores reales son `Input.stories.tsx` y el barrel público `packages/ui/src/index.ts`. El radio de regresión era bastante menor de lo que sugería la historia.

### Artefactos generados

**Fase RED (tests — contrato):**
- `packages/ui/src/components/Input/Label.test.tsx` — CT-001…CT-016 (reescrito: contenía un único test placeholder)
- `apps/react-demo/test/e2e/features/components/label.feature` — E2E-001…E2E-006
- `apps/react-demo/test/e2e/step_definitions/components/label.steps.ts` — 5 steps nuevos, reutilizando los 4 genéricos de `link.steps.ts`
- `apps/react-demo/test/e2e/pages/LabelPage.ts`

**Fase GREEN (producción):**
- Creados: `packages/ui/src/components/Input/Label.stories.tsx`, `apps/react-demo/src/components/LabelDemo.tsx`, `apps/react-demo/src/pages/LabelPage.tsx`
- Modificados: `packages/ui/src/components/Input/{types.ts, Label.tsx, Label.css}`, `apps/react-demo/src/App.tsx`, `apps/react-demo/src/layout/DemoSidebar.tsx`

**Fase REFACTOR:**
- `packages/ui/src/tokens/semantic-light.css` — **recalibración de `--ui-status-error`** (ver abajo)
- `packages/ui/src/components/Input/Label.css` — `.ui-label__required` migrado al token semántico
- `packages/ui/src/components/Input/Label.tsx` — `placementKey` extraído a const con nota `// AI:`
- `packages/ui/src/components/Input/types.ts` — JSDoc documentando la asimetría `REQUIRED` (elemento) vs `STATE_REQUIRED` (modificador)

**Documentación:**
- `CHANGELOG.md` — entrada `Changed` del componente y dos entradas `Fixed` de accesibilidad.

## Hallazgo de accesibilidad en REFACTOR y su resolución

El encargo inicial del refactor era migrar `.ui-label__required` del primitivo `--ui-palette-error-700` (con fallback hardcodeado `#a82424`) al token semántico, por violar la regla de solo-tokens-semánticos. **El subagente se negó a aplicarlo** y activó el escape hatch, aportando mediciones de contraste. El orquestador verificó las cifras de forma independiente y son correctas:

| Color | Sobre blanco | Umbral AA (texto normal) | Resultado |
|---|---|---|---|
| `error-500` `#e53e3e` (valor de `--ui-status-error`) | **4.13:1** | 4.5:1 | ❌ |
| `error-600` `#cc2d2d` | **5.28:1** | 4.5:1 | ✅ |
| `error-700` `#a82424` (asterisco, valor previo) | **7.14:1** | 4.5:1 | ✅ (pero 2.30:1 en tema oscuro) |

`.ui-label` es 14px / peso 500, es decir **texto normal**: el umbral aplicable es 4.5:1, no el 3:1 de texto grande.

Esto destapó un problema mayor que el original: **`.ui-label--invalid`, implementado en la fase GREEN de esta misma historia para satisfacer AC-2, rendía 4.13:1 y por tanto incumplía el criterio no funcional WCAG 2.1 AA de `story.md`**. La causa raíz no era el asterisco sino el token `--ui-status-error`, mal calibrado en el tema claro, con cuatro consumidores afectados.

**Decisión del usuario:** recalibrar el token en lugar de parchear localmente. Se cambió `--ui-status-error` de `error-500` a `error-600` en `semantic-light.css`, lo que:
1. Lleva `.ui-label--invalid` a 5.28:1 y desbloquea el criterio de accesibilidad de esta historia
2. Corrige de paso `.ui-select__label--required::after`, `.ui-select__description` y `.ui-radio-group__error`
3. Hace segura la migración original del asterisco, que se aplicó a continuación — **y que además arregla el tema oscuro**, donde el primitivo ciego al tema dejaba el asterisco en 2.30:1

El tema oscuro no se tocó (`error-400`, ya conforme).

> El subagente señaló con acierto que CT-015 (axe-core) **no habría detectado** esta degradación: axe en happy-dom no resuelve custom properties ni calcula contraste. El guardarraíl aquí fue el juicio, no el test.

## Verificación ejecutada

Todas las comprobaciones se reejecutaron por el orquestador tras la recalibración del token, no sólo por los subagentes.

| Comando | Resultado |
|---|---|
| `pnpm --filter @tatians-react-ui-lib/ui exec vitest run …/Label.test.tsx` | **16/16 pass** |
| `pnpm exec turbo run test --force` (suite completa) | 37 ficheros, **893 pass, 13 skipped, 0 fail** |
| `pnpm --filter demo-tatians-react-ui-lib run test:e2e:single label.feature` | **6/6 escenarios, 24/24 steps** |
| `pnpm run test:e2e:smoke` (suite smoke completa) | **59 escenarios, 261 steps, 0 fallidos** |
| `pnpm build` | 4/4 tareas ok |

Baseline previo: 878 tests unitarios y 58 escenarios smoke. El delta (+15 tests, +1 escenario smoke) corresponde exactamente a lo aportado por STORY-032. **La suite se reejecutó con `--force` en todos los casos**: `turbo` cachea la tarea `test` y una invocación normal devuelve un verde sin ejecutar nada (defecto registrado en el verify-report de STORY-031).

## DoD IMPLEMENT

### Criterios de Aceptación

| Criterio | Estado | Observación |
|---|---|---|
| Criterios no funcionales de `story.md` verificados | ✓ | **Accesibilidad**: resuelto durante REFACTOR — `.ui-label--invalid` pasa de 4.13:1 a 5.28:1 y el asterisco deja de fallar en tema oscuro (ver sección anterior). CT-015 ejecuta axe-core sin violaciones. **Backward-compatibility**: verificada por CT-011/012/013 y por la suite completa sin regresiones. **Tipado**: las tres props de estado son `boolean` opcionales con default `false`. |
| Comportamiento coincide con `design.md` | ✓ | API, clases BEM de estado y la prop `hideRequiredIndicator` comprobadas por los 16 CT y los 6 E2E. Ver «Discrepancias» 1 y 2. |
| Sin regresiones | ✓ | Suite unitaria completa y suite E2E smoke en verde antes y después, incluida la recalibración del token global. |

### Criterios de Código

| Criterio | Estado | Observación |
|---|---|---|
| Sigue las convenciones de `constitution.md` | ✓ | Función plana, sin `any`, JSDoc en props públicas, `"use client"`, CSS plano, `LABEL_CSS_CLASSES` en vez de literales. **Se eliminó** una violación preexistente de la regla de solo-tokens-semánticos (el fallback hardcodeado del asterisco). |
| Sin código comentado ni `TODO` sin issue | ✓ | 0 ocurrencias. Los comentarios añadidos en CSS documentan el razonamiento de contraste, sin marcas `TODO`. |
| Sin variables, imports ni funciones sin usar | ✓ | `tsc --noEmit` sin hallazgos nuevos atribuibles a la historia. |
| Pasa linter y formateador sin errores ni warnings | ⚠️ | `pnpm lint` y `typecheck:e2e` en verde, **pero `packages/ui` sigue sin script `lint`** y los fuentes de `apps/react-demo/src` tampoco se lintean (su ESLint sólo cubre `test/e2e`). Deuda preexistente de STORY-040. Además, los tres archivos de `Input/` ya venían sin formatear desde HEAD; no se ejecutó Prettier para no generar un diff ajeno a la historia. |
| Sin dependencias nuevas | ✓ | Ningún `package.json` modificado. |

### Criterios de Tests

| Criterio | Estado | Observación |
|---|---|---|
| Al menos un test por escenario principal de `story.md` | ✓ | 16 CT + 6 E2E trazados a los AC en `testcases.md`. |
| Todos los escenarios Gherkin E2E pasan | ✓ | 6/6. |
| Todos los tests de componentes existentes pasan | ✓ | 893 pass, 13 skipped (skips preexistentes de `Sidebar.test.tsx`). |
| La cobertura no disminuye | ⚠️ | No se midió baseline (el proyecto no tiene ninguno registrado); se añadieron 15 tests netos y no se eliminó cobertura — el placeholder sustituido queda cubierto por CT-011/CT-013. |
| Tests deterministas | ✓ | CT ejecutados 3 veces y E2E 3 veces, siempre en verde. |
| Tests de integración cubren los flujos críticos | ⚠️ | IT-001 e IT-002 declarados en `testcases.md`, pero `sddf.config.yaml` no declara generador `integration`. Ambos flujos quedan cubiertos de hecho por los 6 E2E. Idéntico a STORY-030 y STORY-031. |

### Criterios de Documentación

| Criterio | Estado | Observación |
|---|---|---|
| `tasks.md` con todas las tareas `[x]` | ⚠️ | No existe `tasks.md` (la planificación usó `testcases.md`) — criterio no aplicable. |
| README/docs actualizados si cambian APIs públicas | ⚠️ | El README no mantiene inventario de componentes. La API pública se documenta vía JSDoc, Storybook y CHANGELOG. |
| Decisiones de diseño no previstas documentadas en `design.md` | ⚠️ | Surgieron dos decisiones no previstas —la prop `testId` y la recalibración de `--ui-status-error`— que están documentadas en este reporte y en el CHANGELOG, pero **no** en `design.md`. |
| CHANGELOG actualizado | ✓ | Entrada `Changed` del componente más dos entradas `Fixed` de accesibilidad. |

### Criterios de Integración Continua

| Criterio | Estado | Observación |
|---|---|---|
| El build de CI pasa (build + tests + lint) | ⚠️ | Los tres comandos pasan en local; no se ha ejecutado en un runner de CI. |
| Sin secrets ni credenciales en el código | ✓ | Ninguno. |
| Variables de entorno documentadas | ✓ | No se introducen variables nuevas. |
| Despliegue reversible | ✓ | Cambios aditivos en la API. **Excepción a vigilar**: la recalibración de `--ui-status-error` es un cambio visual global (rojo algo más oscuro en tema claro) que afecta a cuatro componentes. |

### Criterios específicos del stack

| Criterio | Estado | Observación |
|---|---|---|
| `pnpm test` sin errores ni warnings | ✓ | 2/2 tareas turbo. |
| Tests E2E pasan en la app demo | ✓ | 6/6 del spec de Label; suite smoke completa en verde. |
| axe-core sin violaciones WCAG 2.1 AA | ✓ | CT-015. Con la salvedad, registrada arriba, de que axe en happy-dom no calcula contraste. |
| Test con `@testing-library/react` que verifica comportamiento | ✓ | 16 tests. |
| Story funcional en Storybook y se visualiza correctamente | ⚠️ | `Label.stories.tsx` creado y el build de Storybook compila, pero **no se verificó visualmente**. |
| Demostración en la app demo (Demo + Page + Route + entrada en sidebar) | ✓ | Las 4 piezas presentes; sidebar real en `apps/react-demo/src/layout/DemoSidebar.tsx`. |
| Renderiza `data-testid` por defecto y acepta `testId` | ✓ | CT-014. Prop nueva, decidida con el usuario. |

**Resultado:** sin criterios en `❌`. `$DOD_BLOQUEADO = false`.

## Discrepancias y deuda registrada

1. **`story.md` cita el token `--ui-color-danger`, que no existe** en el proyecto. `design.md` ya documentaba la correspondencia con `--ui-status-error`, que es el implementado.
2. **`design.md:57` cita `apps/react-demo/src/components/SidebarDemo.tsx`, que no existe.** El sidebar real es `apps/react-demo/src/layout/DemoSidebar.tsx`. La misma ruta obsoleta está en `code-frontend-library-react/SKILL.md:75`. Tercera historia consecutiva con esta desviación.
3. **`story.md` afirma consumidores de `Label` que no lo son** (Input, Checkbox, RadioGroup, Switch). Sólo `Input.stories.tsx` y el barrel lo importan.
4. **CT-014 era ambiguo** («`data-testid` (si aplica) o el test lo selecciona por role»). Se resolvió añadiendo `testId` con default `"ui-label"`, confirmado por el usuario. Conviene fijar la redacción de CT-014.
5. **`.ui-label--inside.ui-label--floating` (0,2,0) gana a `.ui-label--invalid` (0,1,0)**: un label flotante en estado inválido se pinta con el color de foco. Ningún test lo cubre y cambiarlo alteraría comportamiento existente; queda registrado.
6. **Exclusión del asterisco por inspección del DOM** (`closest()`) sigue fuera de alcance: se implementó la alternativa stateless con la prop `hideRequiredIndicator`, según `design.md` → Decisions.
7. **`packages/ui` sin script `lint`**; los fuentes de `apps/react-demo/src` tampoco se lintean.
8. **Sin baseline de cobertura** en el proyecto.
9. **La tarea `test` de turbo se cachea** y puede devolver verde sin ejecutar nada; toda la verificación de esta historia usó `--force`. Registrado como MEDIUM en el verify-report de STORY-031.
