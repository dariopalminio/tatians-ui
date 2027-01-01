# Cucumber.js en el monorepo

Consulta el [checklist BDD](./bdd-cucumber-checklist.md) para interpretar las reglas
`LSPEC`, elegir el nivel de verificación y revisar la evidencia. Esta guía describe
cómo ejecutar y mantener la suite de la demo.

## Organización de la suite

Cada aplicación mantiene una sola suite en `<app>/tests/e2e/`. La de
[react-demo](../../apps/react-demo/tests/e2e/) consume las especificaciones de
`specs/features/` mediante los perfiles de [cucumber.cjs](../../apps/react-demo/cucumber.cjs).
Al modificar un perfil, conserva la carga de TypeScript y comprueba qué escenarios
descubre antes y después del cambio.

- En `step_definitions/<dominio>/<capacidad>/`, reutiliza los pasos existentes y
  verifica los resultados en los pasos `Then`.
- En `pages/`, los Page Objects encapsulan los localizadores y las acciones del navegador.
- En `support/world.ts`, `PlaywrightWorld` guarda el estado de cada escenario.
  Los hooks de `support/hooks.ts` gestionan el navegador y la limpieza.

Si un flujo requiere varias aplicaciones, ubica su automatización en un paquete
de workspace en `tests/e2e/` en la raíz, con su propio `package.json` y configuración
de Cucumber. Mantén los flujos de una sola aplicación en su suite local.

## Ejecución desde la raíz

Instala las dependencias con `pnpm install` y Chromium con
`pnpm --dir apps/react-demo exec playwright install chromium`. Para ejecutar los
escenarios, inicia `pnpm dev` en otra terminal o define `BASE_URL` si la demo se
sirve en una dirección distinta de `http://localhost:5173`.

```sh
pnpm lint:spec
pnpm --dir apps/react-demo typecheck:e2e
pnpm --dir apps/react-demo lint:e2e
pnpm test:e2e:smoke
pnpm test:e2e:sanity
pnpm test:e2e:regression
```

Usa `pnpm test:e2e` para la suite completa o `pnpm test:e2e:changed` para los
archivos modificados respecto de la referencia base. Puedes definir `E2E_BASE_REF`
para elegir esa referencia.

Define `E2E_WORKERS` para repartir los escenarios entre varios procesos. La
[estrategia de testing](../guides/guide-testing-strategy.md) indica qué ejecuta el CI.

## Selección por archivo y escenario

El perfil `single` resuelve la ruta desde `apps/react-demo/`. Estos ejemplos
seleccionan los escenarios E2E de Button y luego solo el de la línea 13.

```sh
pnpm test:e2e:single ../../specs/features/actions-and-dialogs/trigger-actions/button.feature
pnpm test:e2e:single ../../specs/features/actions-and-dialogs/trigger-actions/button.feature:13
```

Añade `--dry-run` para comprobar la selección y la resolución de pasos sin iniciar
el navegador. Para archivos con varios niveles, contrasta los resultados de
Cucumber con los informes de las demás suites según el [procedimiento de verificación](./bdd-cucumber-checklist.md#verification).
