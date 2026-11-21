---
alwaysApply: false
type: guardrail
kind: transition
enforcement: error
from: PLAN/IN-PROGRESS
to: PLAN/DONE
applies-to: story
slug: dod-story-plan
title: "DoD PLAN — Story (transition guardrail)"
created: 2026-09-25
updated: 2026-09-25
---

# DoD PLAN — Story

## ✅ Criterios de Planificación

- [ ] La historia tiene un diseño asociado en `design.md` si es necesario (UI/UX, arquitectura, etc.)
- [ ] DEBE existir tasks.md o testcases.md o ambos (serán input para la planificación)
- [ ] No hay decisiones de arquitectura aplazadas — toda ambigüedad técnica está resuelta en design.md o registrada como CR
- [ ] Si tasks.md existe DEBE contener únicamente tareas atómicas para todos los escenarios principales de story.md
- [ ] Si testcases.md existe DEBE contener pruebas definidas para todos los escenarios principales de story.md
