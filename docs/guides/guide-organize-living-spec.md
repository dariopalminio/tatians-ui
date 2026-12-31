---
type: guide
slug: guide-organize-living-spec
title: "Organizar las especificaciones vivas con Gherkin"
parent: guides-index
created: 2026-11-24
updated: 2026-12-28
---

# Organizar las especificaciones vivas con Gherkin

El `.feature` es la única fuente de verdad de cada capacidad con interfaz de usuario. Contiene todos sus requisitos y todos sus escenarios, también los que no se comprueban en el navegador. Esta guía explica dónde va cada archivo, cómo se escribe y qué pasa al archivar un cambio.

## Dónde va cada archivo

```text
specs/features/
└── <domain-name>/
    └── <capability-name>/
        └── <feature-name>.feature
```

- **Dominio.** Área funcional del producto, como la entrada de datos.
- **Capacidad.** Resultado que agrupa comportamientos afines, como introducir valores.
- **Feature.** Archivo Gherkin que describe un comportamiento, con sus variantes y errores.

Ejemplo en una librería de componentes:

```text
specs/features/
└── data-entry/
    ├── enter-values/
    │   ├── number-input.feature
    │   └── textarea.feature
    └── choose-options/
        └── select.feature
```

Ejemplo en un comercio electrónico:

```text
specs/features/
├── compras/                           # dominio
│   ├── gestionar-pedidos/             # capacidad
│   │   ├── confirmar-pedido.feature
│   │   └── cancelar-pedido.feature
│   └── gestionar-carrito/
│       └── actualizar-carrito.feature
└── pagos/
    └── procesar-pagos/
        └── pagar-pedido.feature
```

Cada capacidad tiene una única especificación permanente en `specs/features/`. Consulta [LSPEC-37](../guardrails/bdd-cucumber-checklist.md#requirements-and-permanent-specifications) para migrar especificaciones anteriores.

## Cómo se escribe

Cada requisito es una `Rule:`. Su descripción es el texto normativo, con `MUST`, y debajo van sus escenarios:

```gherkin
Rule: Pausa por interacción
  La cuenta del cierre automático MUST pausarse mientras el puntero está sobre el Toast o el foco
  está dentro de él.

  @sanity @state
  Scenario: The countdown pauses under the pointer and resumes with the remaining time
    When I save the changes
    ...

  @unit
  Scenario: The countdown stays paused while the pointer or the focus remains
    Given a toast paused with the pointer over it and the focus inside
    When the pointer leaves and the focus stays inside
    Then the countdown is still paused
```

El nombre y el texto de la regla van en español. Los escenarios y los pasos van en inglés, para reutilizar los pasos existentes. El ejemplo completo es [toast.feature](../../specs/features/content-and-feedback/communicate-with-users/toast.feature).

### Quién verifica cada escenario

| Etiqueta | Lo verifica | Cuándo usarla |
|---|---|---|
| ninguna | Cucumber, en el navegador | Siempre que el usuario pueda ver el comportamiento |
| `@api` | Un test de integración que llama directamente a la API | Respuestas y efectos observables de una petición |
| `@unit` | Un test unitario o de componente | Valores por defecto, props, detalles de tiempo |
| `@build` | Un test del paquete compilado | Exportaciones, formatos, directivas |
| `@manual` | Una persona | Lo que no se puede automatizar, como oír un lector de pantalla |

- Va en la línea del escenario. Cucumber excluye las tres.
- `@smoke`, `@sanity` y `@regression` indican cuándo se ejecuta un escenario. Los llevan los E2E y los `@manual`, donde señalan en qué ronda de pruebas tocan. Las pruebas `@api`, `@unit` y `@build` se ejecutan independientemente de estos filtros y omiten esas etiquetas.
- Cada escenario `@api`, `@unit` o `@build` necesita un test activo **titulado exactamente igual**. El título debe ser único entre los tres niveles.
- `@unit` no sirve para evitar automatizar algo visible ni para que un escenario deje de fallar.

Los tests `@unit` viven junto a su componente. Los `@build` viven en `packages/ui/tests/package/` y se ejecutan, tras `pnpm build`, con `pnpm --filter "@tatians-react-ui-lib/ui" test:build`.

### Features sin `Rule:`

Las features anteriores a este formato siguen siendo válidas. Cuando un cambio toque uno de sus requisitos, conviértelo en una `Rule:` y mueve dentro sus escenarios. El resto se queda encima de la primera regla.

## Comprobación automática

```bash
pnpm lint:spec
```

`pnpm lint` incluye esta comprobación estática en CI. Verifica rutas, etiquetas, estructura de las reglas y unicidad de títulos para `@api`, `@unit` y `@build`. Cada fallo cita el identificador del [checklist BDD](../guardrails/bdd-cucumber-checklist.md). Para confirmar que el test correspondiente se ejecutó y conocer su resultado, consulta el informe de su suite.

## Qué pasa en un cambio

1. **Especificar.** El delta va en `changes/<cambio>/specs/<ruta>/spec.md`. Es una propuesta temporal. Si la capacidad ya existe, parte de lo que dice su `.feature`.
2. **Diseñar.** El `design.md` fija el nivel de cada escenario y justifica los que no son E2E. Es el momento de revisarlo, antes de que haya código.
3. **Implementar.** Antes de escribir código, todos los requisitos y escenarios del delta pasan al `.feature`, cada uno con su nivel.
4. **Archivar.** Sigue el [procedimiento de revisión y archivo](../guardrails/bdd-cucumber-checklist.md#how-to-run-the-validation) para comprobar la cobertura y registrar la evidencia del cambio.

El asistente de archivado propone sincronizar como opción recomendada. No la elijas en estas capacidades: la comprobación previa se detendría.
