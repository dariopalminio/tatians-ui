---
alwaysApply: false
type: story
id: STORY-040
slug: STORY-040-refactor-e2e-tests
title: "refactor de la decoherencia entre el guardrail E2E y el código implementado"
status: COMPLETED
substatus: DONE
parent: EPIC-002-fundation
created: 2026-09-09
updated: 2026-09-09
related:
  - EPIC-002-fundation
---
[[EPIC-002-fundation]]

# 📖 Historia: refactor de la decoherencia entre el guardrail E2E y el código implementado

**Como** tester 
**Quiero** que la implementación de testing suite E2E sobre la apps/demo sea consistente y coherente con el guardrail definido.
**Para** asegurar que los tests reflejan fielmente las reglas y convenciones definidas en el guardrail E2E.

## Criterios de aceptación

- La suite de tests E2E debe reflejar todas las reglas y convenciones definidas en el guardrail.
- Todos los `Given`/`When` deben utilizar Page Objects en lugar de interactuar directamente con `this.page`.
- Los tests deben pasar sin errores de lint relacionados con las reglas `bdd-*`.
- La ejecución de `pnpm test:e2e:regression` debe completar todos los escenarios sin fallos.
- La documentación debe estar actualizada y consistente con la estructura de los tests y los Page Objects.
- Se hizo una auditoría y se guardó en el archivo `audit.md`.
- Se aplicaron todas las correcciones de los errores yproblemas detectados en `audit.md`.

