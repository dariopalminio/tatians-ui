---
alwaysApply: false
type: guardrail
kind: transition
enforcement: error
from: VERIFY/IN-PROGRESS
to: VERIFY/DONE
applies-to: story
slug: dod-story-verify
title: "DoD VERIFY — Story (transition guardrail)"
created: 2026-09-25
updated: 2026-09-25
---

# DoD VERIFY — Story

- [ ] Los archivos .feature de pruebas E2E se ubican en `specs/features/`
- [ ] Los archivos .feature se organizan como `specs/features/<domain>/<capability>/<feature-name>.feature`
- [ ] Las pruebas pasan exitosamente
- [ ] No hay errores críticos ni bloqueantes
- [ ] El comportamiento coincide con lo especificado en `design.md` y `story.md`
- [ ] No fix que resolver
