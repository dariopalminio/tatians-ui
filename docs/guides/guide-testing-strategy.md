---
type: guide
slug: guide-testing-strategy
title: "Estrategia de testing y CI"
parent: guides-index
created: 2027-01-01
updated: 2027-01-01
---

# Estrategia de testing y CI

Qué controles se ejecutan en cada momento y por qué. Esta tabla es la referencia: los demás documentos la enlazan.

| Evento | Qué se ejecuta | Dónde se define |
|---|---|---|
| Commit | ESLint sobre los archivos preparados. Si hay alguna `.feature`, también `lint:spec`. | [pre-commit](../../.githooks/pre-commit) |
| Push de cualquier rama | Tests unitarios relacionados con los cambios de la rama. | [pre-push](../../.githooks/pre-push) |
| PR hacia `main` o `epic/*` | Lint, tipos de los E2E, tests unitarios, build, tests `@build` y regresión E2E completa en Chromium. Si cambian tokens, temas, layout o Storybook, también las pruebas visuales. | [ci.yml](../../.github/workflows/ci.yml) |
| Merge o push directo a `main` o `epic/*` | Lo mismo que en la PR, salvo las pruebas visuales. | [ci.yml](../../.github/workflows/ci.yml) |
| Comando manual | Regresión E2E completa en Firefox y WebKit. | [cross-browser.yml](../../.github/workflows/cross-browser.yml) |

Las ramas `epic/*` integran el trabajo de una épica antes de llegar a `main`, así que tienen los mismos controles. De ese modo, un fallo aparece en la PR que lo introduce y no al fusionar la épica entera.

## Controles locales

`pnpm install` activa los hooks: el script `prepare` apunta `core.hooksPath` a `.githooks/`.

- **`pre-commit`** usa lint-staged. Cada paquete declara en su `.lintstagedrc.json` qué archivos revisa, y [lint-staged.config.mjs](../../lint-staged.config.mjs) cubre las `.feature`. El hook avisa de los errores, pero no modifica archivos.
- **`pre-push`** ejecuta [tools/pre-push.mjs](../../tools/pre-push.mjs). Busca la rama base igual que [`test:e2e:changed`](guide-test-e2e-changed.md#cómo-elige-la-rama-base) y pide a Vitest los tests que dependen de lo que cambió. Un cambio en `Button` también ejecuta los tests de `ButtonGroup`, porque lo importa.

Para lanzar los mismos controles a mano:

```bash
pnpm lint
pnpm test:related
```

Para saltarse un hook en un caso puntual, añade `--no-verify` a `git commit` o `git push`. El CI repite los controles.

Cada hook es una sola línea con `exec node`. Es a propósito: en algunas instalaciones de Git para Windows el shell no puede crear procesos hijos (`cygheap base mismatch`), y `exec` lo evita. Si amplías un hook, pon la lógica en el script de Node.

## Por qué la PR ejecuta toda la regresión

Un cambio en un componente puede romper un escenario `@regression` sin que nadie edite su `.feature`. Antes, ese fallo aparecía después del merge.

Se descartó ejecutar solo los escenarios de los componentes afectados. La regresión completa tardaba 226 s, y lo que corría en la PR, 153 s: la selección ahorraría como mucho 73 s a cambio de mantener un mapa entre componentes, demo y features. Además, `Button`, los iconos, `Menu`, el layout y los tokens aparecen en todas las páginas de la demo, así que un cambio en ellos pediría la suite entera de todos modos.

Los escenarios se reparten en varios procesos con `E2E_WORKERS`. Cada uno abre su propio navegador y no comparte estado con los demás. En local se ejecutan en serie salvo que definas la variable:

```powershell
$env:E2E_WORKERS = '4'; pnpm test:e2e:regression
```

## Pruebas visuales

Comparan capturas de Storybook con las de referencia, en los temas claro y oscuro. La lista de historias está en [stories.ts](../../apps/storybook/e2e/stories.ts): una por componente, la que mejor muestra sus variantes, más las de layout.

```bash
pnpm test:visual          # compara
pnpm test:visual:update   # acepta el aspecto actual como nueva referencia
```

Necesitas Docker en marcha. El navegador se ejecuta en la imagen oficial de Playwright, en local y en CI, porque las fuentes cambian de un sistema operativo a otro. Así hay un solo juego de capturas y la tolerancia puede ser estricta: un paso en la escala de un color ya hace fallar la prueba. La primera vez se descarga la imagen.

Cuando una prueba visual falla en una PR:

1. Descarga el artefacto `visual-report` y abre `index.html`. Muestra la referencia, el resultado y la diferencia.
2. Si el cambio no era intencionado, corrige el código.
3. Si lo era, ejecuta `pnpm test:visual:update`, revisa las capturas modificadas y commitéalas.

Al crear un componente, añade su historia a la lista y genera sus capturas.

Hoy la PR solo las ejecuta si cambian los archivos que afectan a muchos componentes a la vez. Las rutas están en el job `visual-scope` de [ci.yml](../../.github/workflows/ci.yml). Cuando lleven unas cinco PR sin falsos positivos, amplíalas a todo `packages/ui/src`.

## Firefox y WebKit

La PR prueba solo Chromium. Ejecuta la regresión en los otros dos navegadores cuando un cambio dependa del foco, el teclado, el scroll o CSS reciente, y antes de publicar una versión. No bloquea el merge.

En GitHub Actions, los dos a la vez. El workflow tiene que estar ya en `main` para poder lanzarlo:

```bash
gh workflow run cross-browser.yml --ref <rama>
```

En local, con la demo servida en `:5173`:

```bash
pnpm --dir apps/react-demo exec playwright install firefox webkit   # solo la primera vez
pnpm test:e2e:firefox
pnpm test:e2e:webkit
```

Cualquier otro comando E2E acepta la variable `E2E_BROWSER` (`chromium`, `firefox` o `webkit`). Sirve, por ejemplo, para repetir con `test:e2e:single` un escenario que falló. Firefox tarda varias veces más que los otros dos, porque cada escenario abre un navegador nuevo.

## Check obligatorio

El job `ci-ok` depende de todos los demás y falla si alguno falla o se cancela. Es el único que hay que exigir para fusionar, así que añadir o renombrar jobs no obliga a cambiar la protección de la rama. Si añades un job al CI, inclúyelo en su lista `needs`.

## Límites

- Con una PR de una épica hacia `main` abierta, cada push a la épica lanza el CI dos veces: una por el push y otra por la PR.
- `apps/react-demo/src` y `apps/storybook` no tienen ESLint.
- Un cambio en el CSS de un solo componente no lanza las pruebas visuales. Ejecútalas en local.
