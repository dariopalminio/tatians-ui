# Presets de SpecAgile

## bdd-cucumber

El preset [bdd-cucumber.yaml](./bdd-cucumber.yaml) guía a SpecAgile para convertir los requisitos y escenarios de una propuesta temporal (`spec.md`) en una especificación viva (`.feature`) para cada capacidad con interfaz de usuario. Al archivar el cambio, el `.feature` queda como única fuente de verdad de la capacidad.

## Activación

Desde la raíz del repositorio, enlaza el preset local con el proyecto.

```sh
pnpm exec specagile preset add bdd-cucumber ./tools
```

Si el cambio ya existe, sustituye la entrada `schema` de su archivo `.specagile.yaml` por la siguiente línea.

```yaml
preset: bdd-cucumber
```

## Correspondencia 1:1

Para cada requisito de `ADDED` o `MODIFIED`, crea o actualiza una `Rule:` en `specs/features/<dominio>/<capacidad>/<feature>.feature`. Conserva el nombre del requisito y su texto normativo con `MUST`.

Cada escenario del requisito debe tener un escenario propio en esa regla, con el mismo nombre, condiciones, resultado esperado y nivel de verificación. Usa nombres únicos dentro del requisito.

Por ejemplo, si el requisito «Rechazo de acceso» contiene dos escenarios, la tabla de trazabilidad tendrá dos filas aunque ambos casos muestren el mismo mensaje de error.

| Escenario del `spec.md`                 | Escenario del `.feature`                | Nivel |
| --------------------------------------- | --------------------------------------- | ----- |
| Access denied for an incorrect password | Access denied for an incorrect password | E2E   |
| Access denied for a locked account      | Access denied for a locked account      | E2E   |

Ambos escenarios pueden compartir pasos y definiciones de Cucumber. Deben permanecer separados incluso si se podrían expresar como filas de un mismo `Scenario Outline`.

## Verificación y archivo

1. **Antes de implementar**, prepara los escenarios y sus pasos. Comprueba que Cucumber descubre los E2E sin pasos ambiguos ni indefinidos y demuestra el fallo esperado (RED) para el comportamiento nuevo.
2. **Al terminar la implementación**, verifica la correspondencia 1:1 en ambos sentidos y ejecuta cada escenario en su nivel. Registra los resultados y la evidencia de éxito (GREEN).
3. **Antes de archivar**, comprueba que cada regla modificada o añadida contiene exactamente los escenarios del delta. Si faltan, sobran, se duplican o se agrupan escenarios, detén el archivo. Para las capacidades con interfaz de usuario, elige `Archive without syncing`.

| Etiqueta de nivel     | Quién verifica el escenario                                                               |
| --------------------- | ----------------------------------------------------------------------------------------- |
| Sin etiqueta de nivel | Cucumber ejecuta el escenario E2E en el navegador.                                        |
| `@unit`               | Una prueba unitaria o de componente con el mismo título que el escenario.                 |
| `@build`              | Una prueba del paquete compilado con el mismo título que el escenario.                    |
| `@manual`             | Una persona registra el resultado. El escenario queda pendiente hasta que haya evidencia. |

Si el cambio también incluye capacidades sin interfaz de usuario, sincroniza primero solo sus archivos `spec.md` con `sa-sync-specs` y después archiva el cambio sin sincronizar.
