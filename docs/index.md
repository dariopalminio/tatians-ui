---
type: wiki
slug: index
title: "Índice de documentación"
status: IN-PROGRESS
substatus: IN-PROGRESS
parent: null
updated: 2026-09-25
---

# 📚 Índice de documentación

> Este índice es el punto de entrada principal para LLMs y humanos.
> Lee este archivo primero para orientarte antes de abrir cualquier otro nodo.
> Formato de cada entrada: wikilink + link markdown a la ruta relativa + título.
> El slug del wikilink es el declarado en el frontmatter del documento (convención SDDF) o, si no lo
> declara, el derivado del nombre del archivo o del directorio. Cuando un archivo no tiene frontmatter,
> se enlaza solo por ruta. Usa foam (foambubble.github.io/foam) para visualizar el grafo.
>
> Generado por `memory-system index`: no edites las entradas a mano, regenera con `/memory-system index`.

---

## ⚖️ Gobernanza (constitución → policies → guardrails)

Tres capas con jerarquía explícita: la **constitución** es el documento supremo; las **policies** la desarrollan en reglas de gobernanza; los **guardrails** la hacen verificable como checklists que bloquean. Ante conflicto, prevalece la constitución.

### Raíz (constitución)

- [[constitution]] — [constitution.md](constitution.md) — Constitución del Proyecto

### Policies (policies/)

- [[policies-index]] — [README.md](policies/README.md) — Policies
- [code-security-checklist.md](policies/code-security-checklist.md) — Guardrail: Code security check ⚠️ sin frontmatter
- [[constitution]] — [constitution.md](policies/constitution.md) — Constitución del Proyecto
- [[definition-of-done-story-template]] — [definition-of-done-story.md](policies/definition-of-done-story.md) — Definition of Done
- [test-e2e-checklist.md](policies/test-e2e-checklist.md) — Guardrail: E2E Testing with Playwright + Cucumber ⚠️ sin frontmatter
- [test-unit-components-checklist.md](policies/test-unit-components-checklist.md) — Guardrail: React Component Testing with Vitest + Testing Library ⚠️ sin frontmatter

### Guardrails (guardrails/)

- [[guardrails-index]] — [README.md](guardrails/README.md) — Guardrails

---

## 🎯 Producto y requisitos

### Producto (product/)

- [[product-index]] — [README.md](product/README.md) — Producto
- [[objectives]] — [objectives.md](product/objectives.md) — Objetivos
- [[stakeholders]] — [stakeholders.md](product/stakeholders.md) — Stakeholders
- [[vision]] — [vision.md](product/vision.md) — Visión del producto

### Requisitos (requirements/)

- [[requirements-index]] — [README.md](requirements/README.md) — Requisitos

---

## 🗂️ Especificaciones (specs/)

- [[specs-index]] — [README.md](specs/README.md) — Especificaciones

### L3 — Proyecto (specs/01-projects/)

- [backlog.md](specs/01-projects/PROJ-001-tatians-ui/backlog.md) — 📋 **Checklist de features a construir** ⚠️ sin frontmatter
- [[PROJ-001-tatians-ui]] — [project.md](specs/01-projects/PROJ-001-tatians-ui/project.md) — Especificación de Requisitos

### L2 — Épicas (specs/02-epics/)

- [[EPIC-001-mvp]] — [epic.md](specs/02-epics/EPIC-001-mvp/epic.md) — Especificación de Requisitos
- [[EPIC-002-fundation]] — [epic.md](specs/02-epics/EPIC-002-fundation/epic.md) — Especificación de Requisitos
- [release-spec-03-ai-friendly.md](specs/02-epics/release-spec-03-ai-friendly.md) — Release Spec: 1.1.0 - AI-Friendly ⚠️ sin frontmatter
- [release-spec-04-expansion.md](specs/02-epics/release-spec-04-expansion.md) — Release Spec: 1.2.0 - High-Priority Expansion ⚠️ sin frontmatter
- [release-spec-05-specialized.md](specs/02-epics/release-spec-05-specialized.md) — Release Spec: 1.3.0 - Specialized and Complex Components ⚠️ sin frontmatter

### L1 — Historias de usuario (specs/03-stories/)

> **Convención de directorio:** cada `STORY-NNN-*/` contiene `story.md` como nodo principal y, según la
> fase alcanzada, puede contener además `analyze.md`, `design.md`, `tasks.md`, `testcases.md`,
> `*-report.md`, `fix-directives.md` o `finvest-evaluation-report.md`. Esos artefactos derivados no se
> enumeran aquí: se leen desde el directorio de la historia. Los templates (`templates/`) tampoco se
> listan porque sus wikilinks son placeholders.

- [[STORY-001-project-structure]] — [story.md](specs/03-stories/STORY-001-project-structure/story.md) — story
- [[STORY-002-button]] — [story.md](specs/03-stories/STORY-002-button/story.md) — story
- [[STORY-003-theming-system]] — [story.md](specs/03-stories/STORY-003-theming-system/story.md) — story
- [[STORY-004-input]] — [story.md](specs/03-stories/STORY-004-input/story.md) — story
- [[STORY-005-icons]] — [story.md](specs/03-stories/STORY-005-icons/story.md) — story
- [[STORY-006-layout-system]] — [story.md](specs/03-stories/STORY-006-layout-system/story.md) — story
- [[STORY-007-checkbox]] — [story.md](specs/03-stories/STORY-007-checkbox/story.md) — story
- [requirements.md](specs/03-stories/STORY-008-checkbox-group-component/checklists/requirements.md) — Specification Quality Checklist: Componente CheckboxGroup ⚠️ sin frontmatter
- [data-model.md](specs/03-stories/STORY-008-checkbox-group-component/data-model.md) — Data Model: CheckboxGroup ⚠️ sin frontmatter
- [plan.md](specs/03-stories/STORY-008-checkbox-group-component/plan.md) — Implementation Plan: [FEATURE] ⚠️ sin frontmatter
- [quickstart.md](specs/03-stories/STORY-008-checkbox-group-component/quickstart.md) — Quickstart: CheckboxGroup Component ⚠️ sin frontmatter
- [research.md](specs/03-stories/STORY-008-checkbox-group-component/research.md) — Research: CheckboxGroup Component ⚠️ sin frontmatter
- [[STORY-008-checkbox-group-component]] — [story.md](specs/03-stories/STORY-008-checkbox-group-component/story.md) — Feature Specification: Componente CheckboxGroup
- [[STORY-009-divider]] — [story.md](specs/03-stories/STORY-009-divider/story.md) — story
- [[STORY-010-modal]] — [story.md](specs/03-stories/STORY-010-modal/story.md) — story
- [[STORY-011-design-tokens]] — [story.md](specs/03-stories/STORY-011-design-tokens/story.md) — story
- [requirements.md](specs/03-stories/STORY-012-ai-friendly-button/checklists/requirements.md) — Specification Quality Checklist: AI-friendly Button ⚠️ sin frontmatter
- [data-model.md](specs/03-stories/STORY-012-ai-friendly-button/data-model.md) — Data Model: Button AI-friendly ⚠️ sin frontmatter
- [plan.md](specs/03-stories/STORY-012-ai-friendly-button/plan.md) — Implementation Plan: [FEATURE] ⚠️ sin frontmatter
- [quickstart.md](specs/03-stories/STORY-012-ai-friendly-button/quickstart.md) — Quickstart: Button AI-friendly ⚠️ sin frontmatter
- [research.md](specs/03-stories/STORY-012-ai-friendly-button/research.md) — Research: Botón AI-friendly (copiable por CLI) ⚠️ sin frontmatter
- [[STORY-012-ai-friendly-button]] — [story.md](specs/03-stories/STORY-012-ai-friendly-button/story.md) — Feature Specification: Botón AI-friendly
- [[STORY-013-menu]] — [story.md](specs/03-stories/STORY-013-menu/story.md) — story
- [data-model.md](specs/03-stories/STORY-014-app-demo-landing-page/data-model.md) — Data Model - 022 App Demo Landing Page Refactor ⚠️ sin frontmatter
- [plan.md](specs/03-stories/STORY-014-app-demo-landing-page/plan.md) — Implementation Plan: App Demo Landing Page Refactor ⚠️ sin frontmatter
- [quickstart.md](specs/03-stories/STORY-014-app-demo-landing-page/quickstart.md) — Quickstart - 022 App Demo Landing Page Refactor ⚠️ sin frontmatter
- [research.md](specs/03-stories/STORY-014-app-demo-landing-page/research.md) — Research - 022 App Demo Landing Page Refactor ⚠️ sin frontmatter
- [[STORY-014-app-demo-landing-page]] — [story.md](specs/03-stories/STORY-014-app-demo-landing-page/story.md) — Feature Specification: App Demo Landing Page
- [[STORY-015-card]] — [story.md](specs/03-stories/STORY-015-card/story.md) — story
- [[STORY-016-skeleton]] — [story.md](specs/03-stories/STORY-016-skeleton/story.md) — story
- [[STORY-017-code]] — [story.md](specs/03-stories/STORY-017-code/story.md) — story
- [[STORY-018-link]] — [story.md](specs/03-stories/STORY-018-link/story.md) — story
- [requirements.md](specs/03-stories/STORY-019-sticky-topbar-solid/checklists/requirements.md) — Specification Quality Checklist: Sticky Transparent-to-Solid Topbar ⚠️ sin frontmatter
- [data-model.md](specs/03-stories/STORY-019-sticky-topbar-solid/data-model.md) — Data Model: Sticky Transparent-to-Solid Topbar ⚠️ sin frontmatter
- [plan.md](specs/03-stories/STORY-019-sticky-topbar-solid/plan.md) — Implementation Plan: Sticky Transparent-to-Solid Topbar ⚠️ sin frontmatter
- [quickstart.md](specs/03-stories/STORY-019-sticky-topbar-solid/quickstart.md) — Quickstart: Sticky Transparent-to-Solid Topbar ⚠️ sin frontmatter
- [research.md](specs/03-stories/STORY-019-sticky-topbar-solid/research.md) — Research: Sticky Transparent-to-Solid Topbar ⚠️ sin frontmatter
- [[STORY-019-sticky-topbar-solid]] — [story.md](specs/03-stories/STORY-019-sticky-topbar-solid/story.md) — Feature Specification: Sticky Transparent-to-Solid Topbar
- [[STORY-020-select]] — [story.md](specs/03-stories/STORY-020-select/story.md) — story
- [[STORY-021-radio]] — [story.md](specs/03-stories/STORY-021-radio/story.md) — story
- [[STORY-022-radio-group]] — [story.md](specs/03-stories/STORY-022-radio-group/story.md) — story
- [[STORY-023-tooltip]] — [story.md](specs/03-stories/STORY-023-tooltip/story.md) — story
- [[STORY-024-topbar-sidebar-toggle]] — [story.md](specs/03-stories/STORY-024-topbar-sidebar-toggle/story.md) — story
- [[STORY-025-alert]] — [story.md](specs/03-stories/STORY-025-alert/story.md) — story
- [[STORY-026-switch-componente-basico]] — [story.md](specs/03-stories/STORY-026-switch-componente-basico/story.md) — Implementar componente Switch básico (MVP)
- [[STORY-027-switch-tamanios-posicion-etiqueta]] — [story.md](specs/03-stories/STORY-027-switch-tamanios-label-icono-controlado/story.md) — Switch con variantes de tamaño y posición de etiqueta
- [[STORY-028-switch-controlado-descripcion]] — [story.md](specs/03-stories/STORY-028-switch-controlado-descripcion/story.md) — Switch en modo controlado con descripción accesible
- [[STORY-029-switch-icono-thumb-orientacion]] — [story.md](specs/03-stories/STORY-029-switch-icono-thumb-orientacion/story.md) — Switch con icono en thumb y orientación de grupo
- [[STORY-030-spinner-variantes-tamano-color]] — [story.md](specs/03-stories/STORY-030-spinner-variantes-tamano-color/story.md) — Spinner — variantes de tamaño y color
- [[STORY-031-progress-bar-anatomia-tamanos-colores]] — [story.md](specs/03-stories/STORY-031-progress-bar-anatomia-tamanos-colores/story.md) — ProgressBar — anatomía compuesta, tamaños y colores
- [[STORY-032-label-estados-required-disabled-invalid]] — [story.md](specs/03-stories/STORY-032-label-estados-required-disabled-invalid/story.md) — Label — estados required, disabled e invalid
- [[STORY-033-tabs-navegacion-secciones]] — [story.md](specs/03-stories/STORY-033-tabs-navegacion-secciones/story.md) — Tabs — navegación entre secciones con variantes, selección y accesibilidad
- [[STORY-034-textarea-texto-multilinea]] — [story.md](specs/03-stories/STORY-034-textarea-texto-multilinea/story.md) — Textarea — texto multilínea con estados y validación
- [[STORY-035-number-input-entrada-numerica]] — [story.md](specs/03-stories/STORY-035-number-input-entrada-numerica/story.md) — Number Input: entrada numérica validada con stepper para cantidades de producto
- [[STORY-036-toast-notificaciones-temporales]] — [story.md](specs/03-stories/STORY-036-toast-notificaciones-temporales/story.md) — Toast — notificaciones temporales de feedback
- [[STORY-037-badge-indicadores-contadores]] — [story.md](specs/03-stories/STORY-037-badge-indicadores-contadores/story.md) — Badge — indicadores y contadores superpuestos
- [[STORY-038-avatar-representacion-usuario]] — [story.md](specs/03-stories/STORY-038-avatar-representacion-usuario/story.md) — Avatar — representación visual del usuario con fallback
- [[STORY-039-dropdown-menus-contextuales]] — [story.md](specs/03-stories/STORY-039-dropdown-menus-contextuales/story.md) — Implementar componente Dropdown (menú contextual de acciones)
- [audit.md](specs/03-stories/STORY-040-refactor-e2e-tests/audit.md) — Auditoría: coherencia entre el guardrail E2E y el código implementado ⚠️ sin frontmatter
- [plan.md](specs/03-stories/STORY-040-refactor-e2e-tests/plan.md) — Plan ⚠️ sin frontmatter
- [[STORY-040-refactor-e2e-tests]] — [story.md](specs/03-stories/STORY-040-refactor-e2e-tests/story.md) — refactor de la decoherencia entre el guardrail E2E y el código implementado
- [plan.md](specs/03-stories/STORY-041-story-fix/plan.md) — Cerrar el ciclo de corrección post-rechazo: nuevo skill `/story-fix` + estado `CODE-REVIEW/NEEDS-CHANGES` ⚠️ sin frontmatter
- [[SKILL]] — [SKILL.md](specs/03-stories/STORY-041-story-fix/skill-example/SKILL.md) — SKILL
- [[fix-report-template]] — [fix-report-template.md](specs/03-stories/STORY-041-story-fix/skill-example/assets/fix-report-template.md) — Fix Report: {{STORY_ID}}

---

## 🧭 Dominio y arquitectura

### Dominios (domains/)

- [[domains-index]] — [README.md](domains/README.md) — Dominios

### Arquitectura (architecture/)

- [[architecture-index]] — [README.md](architecture/README.md) — Arquitectura
- [css-scope.md](architecture/css-scope.md) — CSS Scope Policy ⚠️ sin frontmatter
- [layout-system.md](architecture/layout-system.md) — 📐 **Sistema de Layout - Tatians UI** ⚠️ sin frontmatter
- [menu-system.md](architecture/menu-system.md) — Menu System (Feature 020) ⚠️ sin frontmatter

### Decisiones de arquitectura (adr/)

- [[adr-index]] — [README.md](adr/README.md) — Decisiones de arquitectura

---

## 📖 Guías y operación

### Guías (guides/)

- [[guides-index]] — [README.md](guides/README.md) — Guías

### Runbooks (runbooks/)

- [[runbooks-index]] — [README.md](runbooks/README.md) — Runbooks

---

## 🔗 Artefactos externos

Nodos de otros harnesses (OpenSpec, Spec-kit) indexados en modo solo lectura; sus rutas son relativas a este directorio.
El motor los agrupa con un subtítulo por origen (`OpenSpec — specs`, `OpenSpec — changes`, `Speckit — features`,
`Mapeados desde el harness`). Un slug externo que coincide con el de un nodo propio se indexa con sufijo `-external`.
Las capas que el harness ya modela (p. ej. `specs/` en Speckit y OpenSpec) aparecen como `_(gestionado por el harness)_`.

_(sin artefactos externos)_

---

## 📊 Estado del grafo

| Métrica | Valor |
|---------|-------|
| Nodos indexados | 93 |
| Nodos con frontmatter | 61 |
| Nodos sin frontmatter | 32 |
| Wikilinks pendientes | 4 |
| Enlaces locales, anchors y wikilinks de documentación activa | `node scripts/check-doc-links.js` |
| Última regeneración | ver `updated` en el frontmatter |

> El resultado de enlaces no se mantiene como un número manual: el checker lo genera y la CI lo exige.

---

*Generado por el skill `memory-system`. Regenera con `/memory-system index`.*

---

## ⚠️ Nodos pendientes

Wikilinks presentes en los nodos indexados cuyo slug no resuelve a ningún artefacto:

- [[STORY-027-switch-tamanios-label-icono-controlado-design]] ⚠️ nodo pendiente
- [[STORY-028-switch-controlado-descripcion-design]] ⚠️ nodo pendiente
- [[STORY-029-switch-icono-thumb-orientacion-design]] ⚠️ nodo pendiente
- [[{{STORY_SLUG}}]] ⚠️ nodo pendiente
