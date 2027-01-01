# Tasks

Los comandos se ejecutan desde la raíz del repositorio. Las ejecuciones E2E reales necesitan la demo en `http://localhost:5173` (`pnpm --dir apps/react-demo dev --port 5173 --strictPort`).

`pnpm --filter "@tatians-react-ui-lib/ui" type-check` ya falla antes de este cambio con un único error, `TS2688` de `minimatch`. En las tareas, "sin errores nuevos" significa que solo aparece ese.

Abreviaturas: `BADGE_FEATURE` es `specs/features/content-and-feedback/communicate-with-users/badge.feature`. Las decisiones citadas son las de `design.md`.

## 1. Paso de tema compartido

Va en un commit propio: toca la suite del Toast, no el Badge.

- [x] 1.1 Mover `useTheme()` de `apps/react-demo/tests/e2e/pages/ToastPage.ts` a `DemoPage.ts`, y usar `DemoPage` en los dos pasos de `toast.steps.ts` que lo llaman (`I use the {word} theme` y `I switch from the light theme to the dark theme`), sin cambiar sus textos ni `toast.feature`. Verificar: `pnpm test:e2e:single ../../specs/features/content-and-feedback/communicate-with-users/toast.feature` está en GREEN antes y después del cambio, y pasan `pnpm --filter demo-tatians-react-ui-lib lint:e2e` y `typecheck:e2e`.

## 2. Badge

- [x] 2.1 Escribir `BADGE_FEATURE` con las etiquetas `@content-and-feedback @communicate-with-users @badge` y todo el delta: 17 `Rule:`, con el nombre y el texto normativo en español copiados del `spec.md`, y 33 escenarios con su título exacto, pasos en inglés y el nivel de la tabla de la decisión 8 (22 E2E, 9 `@unit`, 2 `@build`).
  - `The indicator shows its color on the requested corner` es un `Scenario Outline` con las cuatro combinaciones de `color` y `placement`; `The badges have no accessibility violations in either theme`, uno con los dos temas.
  - Los escenarios que comprueban una ausencia (indicador oculto, punto decorativo) o la navegación con Tab afirman antes que el indicador es visible, para que no pasen sin él.
  - Verificar: `pnpm lint:spec` pasa y su recuento sube en 22 E2E, 9 `@unit` y 2 `@build` respecto al de antes.
- [x] 2.2 Escribir en `packages/ui/tests/package/package-exports.build.ts` los tests de los dos escenarios `@build`, con su título exacto:
  - `The published package offers the badge as a client component`: `import` y `require` renderizan un Badge con su `content`, ambos archivos empiezan con `"use client"`, y los `.d.ts` exportan `Badge`, `BadgeProps`, `BadgeColor`, `BadgeVariant`, `BadgePlacement` y `BadgeShape`.
  - `An invalid badge option does not compile`: compila en memoria con la API de TypeScript en modo strict (decisión 8) un consumidor válido, sin errores, y uno inválido por cada prop (`color`, `variant`, `placement`, `shape`), con el error en esa prop.
  - Verificar: tras `pnpm build`, `pnpm --filter "@tatians-react-ui-lib/ui" test:build` falla solo en los tests del Badge (RED).
- [x] 2.3 Crear el esqueleto en `packages/ui/src/components/Badge/`: `types.ts` con la API de la decisión 2, `Badge.tsx`, que solo renderiza la raíz `<span>` con su hijo, e `index.ts` con `"use client"`; y exportar `Badge` y sus cinco tipos desde `packages/ui/src/index.ts`. Cada prop lleva JSDoc. El de `ariaLabel` explica la composición de la decisión 4, y el de `content`, que el indicador sobresale del hijo y conviene reservarle espacio. Verificar: tras `pnpm build`, `An invalid badge option does not compile` pasa, del otro escenario `@build` solo falla el renderizado del contenido, y `type-check` no da errores nuevos.
- [x] 2.4 Crear la demo y la automatización E2E:
  - Demo: `pages/BadgePage.tsx`, `components/BadgeDemo.tsx` con las secciones, los ejemplos y los `testId` de la decisión 8, la ruta `/badge` en `App.tsx` y la entrada en el grupo "Feedback" de `layout/DemoSidebar.tsx`. La sección de botones muestra también la composición recomendada, con el Badge dentro del botón.
  - E2E: `tests/e2e/pages/BadgePage.ts` y `step_definitions/content-and-feedback/communicate-with-users/badge.steps.ts`. Los pasos nuevos nombran el badge para no chocar con los existentes, y el tema se cambia con `DemoPage`.
  - Verificar: el menú lateral abre `/badge` sin errores en la consola; `pnpm test:e2e:single` con `../../BADGE_FEATURE --dry-run` descubre los 22 escenarios E2E (26 ejecuciones) sin pasos indefinidos ni ambiguos; sin `--dry-run`, todos fallan en su aserción (RED) menos `A badge with nothing to show leaves only its child`, que el esqueleto ya cumple; `lint:e2e` y `typecheck:e2e` pasan.
- [x] 2.5 Escribir `packages/ui/src/components/Badge/Badge.test.tsx`, comprobar que falla (RED) y después implementar el marcado de las decisiones 1, 2 y 3 en `Badge.tsx`.
  - Escenarios `@unit`, con su título exacto: `A count equal to the limit is shown in full`, `A badge without a limit of its own counts up to 99`, `The count limit does not change a badge text`, `A dot badge ignores its content`, `A badge without a color is shown as default`, `A badge without a variant is shown as solid`, `A badge without a shape is shown as a circle`, `A badge has a default identifier` y `A badge uses the identifier given by its consumer`.
  - Otros casos: `content` `"120"`, `0` y `""`; las clases de cada opción; valores inválidos con `console.warn` solo en desarrollo; sin hijo no hay clase de posición; `isInvisible` retira el indicador y conserva el mismo nodo del hijo; descripción en lugar del texto visible; punto con y sin descripción; `className`, `testId` del indicador y axe sin violaciones.
  - Verificar: `pnpm test:component:file src/components/Badge/Badge.test.tsx` pasa y, tras `pnpm build`, `test:build` queda en GREEN.
- [x] 2.6 Añadir la escala `--ui-palette-teal-*` a `tokens/primitives.css` y los 30 tokens `--ui-badge-*` de la decisión 6 a `semantic-light.css` y a los dos bloques de `semantic-dark.css`. No se modifican `--ui-action-secondary` ni los tokens de `Alert`. Verificar: hay 30 declaraciones `--ui-badge-` en el archivo claro y 60 en el oscuro, sus dos bloques son idénticos y cada valor coincide con las tablas del diseño.
- [x] 2.7 Crear `Badge.css` según las decisiones 5, 6 y 7: raíz con `isolation: isolate`, indicador anclado a la esquina con `--ui-space-sm` y `pointer-events: none`, tamaños, radios y tipografía de tokens, propiedades `--_badge-*` por color, las tres variantes, el punto con borde `fg` y la descripción visualmente oculta. Verificar: el archivo no contiene colores literales (`#`, `rgb`, `hsl`); `BADGE_FEATURE` completo queda en GREEN, y el escenario de accesibilidad confirma que axe midió el contraste de los 18 contadores.
- [x] 2.8 Crear `Badge.stories.tsx` con stories de colores, variantes, posiciones, formas, modo punto, tope, sin hijo y la composición recomendada dentro de un botón. Verificar: `pnpm --filter tatians-react-ui-lib-storybook dev` las muestra sin errores de consola y se leen bien en tema claro y oscuro.
- [x] 2.9 Añadir la entrada de `Badge` en `CHANGELOG.md`, en `[Unreleased]` → `Added`: props y valores por defecto, clases BEM, `testId` derivado, tokens y escala nuevos, accesibilidad con la composición recomendada para botones, ruta de la demo y lo que queda fuera de alcance. Verificar: cada prop, valor por defecto, clase y token citados coinciden con `types.ts`, `Badge.css` y los archivos de tokens.

## 3. Comprobación de integración

- [x] 3.1 Ejecutar la validación completa contra la demo compilada, como en CI: `pnpm build` y `pnpm --filter demo-tatians-react-ui-lib preview --port 5173 --strictPort`. Verificar: pasan `pnpm test`, `pnpm lint`, `pnpm --filter "@tatians-react-ui-lib/ui" test:build`, `pnpm --filter demo-tatians-react-ui-lib typecheck:e2e`, `pnpm test:e2e:changed` (debe incluir `badge.feature`) y `pnpm test:e2e:regression`, que también cubre el traslado de `useTheme`.

## Workflow follow-up

- Archivar con `node tools/archive-bdd.mjs add-badge --prepare`, revisar `changes/add-badge/bdd-evidence.json` y ejecutar `node tools/archive-bdd.mjs add-badge`, sin sincronizar.
- Cerrar la historia de origen: marcar Badge (FR-044) en `changes/EPIC-002-fundation/epic.md` y decidir qué hacer con `changes/STORY-037-badge-indicadores-contadores/`. Con el Toast, STORY-036 se canceló y se archivó.
