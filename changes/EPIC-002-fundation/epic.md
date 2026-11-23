---
type: project
id: EPIC-002
slug: EPIC-002-fundation
title: "Especificación de Requisitos"
date: 2026-04-19
status: DEVELOP
substatus: IN-PROGRESS
parent: PROJ-001-tatians-ui
branch: epic/fundation
related:
  - PROJ-001-tatians-ui
---

<!-- Referencias -->
[[PROJ-001-tatians-ui]]

# Release Spec: 1.0.1 - Foundation Components

## Descripcion General

Este release prioriza componentes de alta frecuencia de uso que desbloquean casos reales de aplicaciones CRUD, dashboards y flujos de formulario.

Se excluyen explicitamente los componentes ya incluidos en el MVP (1.0.0): Alert, Button, ButtonGroup, Card, Checkbox, CheckboxGroup, Code, Divider, Input, Link, Menu (vertical), Modal, Select, Skeleton, Tooltip, ThemeProvider, ThemeToggle, AppLayout, Sidebar, Topbar, Content, Footer, icons.

## Criterios de Priorizacion

1. Alta demanda transversal en productos web.
2. Dependencia funcional para otros componentes.
3. Cobertura de requisitos funcionales pendientes en navegacion, seleccion y formularios.
4. Bajo riesgo tecnico relativo frente a componentes avanzados de fechas/data-grid.

## Componentes Propuestos para Release 02 (Alta Prioridad)


- [x] icons/ - Agregar iconos nuevos a la Librería de iconos: SunIcon, MoonIcon.

### Navegacion

- [ ] Dropdown (FR-016)
Razon: habilita menus contextuales y acciones de overflow; base para patrones de Navbar y acciones en tablas/listados.

- [ ] Menu (horizontal) (FR-012)
Razon: completa la navegacion superior para sitios/documentacion y se complementa con Topbar existente.

- [ ] Navbar (FR-013)
Razon: pieza estructural para aplicaciones multipagina; reutiliza layout y menu horizontal.

- [ ] Tabs (FR-017)
Razon: patron esencial de navegacion intra-pagina; alto uso y complejidad controlada.

### Seleccion

- [x] Radio (FR-020) - componente standalone de seleccion exclusiva.
Razon: completa la familia de seleccion binaria/exclusiva junto a Checkbox y Select.

- [x] Radio Group (FR-020)
Razon: requisito formal de agrupacion y navegacion por teclado para radios.

- [x] Switch (FR-023), STORY-026, STORY-027, STORY-028, STORY-029
Razon: control moderno para estados booleanos en settings/preferencias.

- [x] SwitchGroup (FR-023), STORY-029
Razon: control moderno para estados booleanos en settings/preferencias.

### Formulario y entrada de datos

- [x] Label, STORY-032 (estados required/disabled/invalid, hecho) — pendiente la exclusión automática del asterisco por inspección del DOM

- [x] Textarea (FR-032)
Razon: requerido para formularios de contenido largo.

- [x] Number Input (FR-033)
Razon: entrada numérica validada, por ejemplo los susados en carritos de compra para incrementar o decrementa un producto.

### Feedback y Estado

- [ ] Toast (FR-038)
Razon: feedback no bloqueante indispensable para acciones exitosas/error en UX moderna.

- [x] Spinner (FR-039), STORY-030
Razon: indicador de carga basico para estados asincronos.

- [s] Progress (FR-040), STORY-031 (modo determinado, hecho) — pendiente STORY-032 (indeterminado + escala)
Razon: feedback de avance en uploads/procesos largos.

### Data Display Basico

- [ ] Badge (FR-044)
Razon: etiquetas y contadores ampliamente usados en listas, tablas y menues.

- [ ] Avatar (FR-043)
Razon: componente transversal para perfiles, comentarios y encabezados.

## Resultado Esperado del Release 02

1. Cobertura de los patrones mas frecuentes de navegacion superior y formularios.
2. Mejor DX para construir aplicaciones completas sin depender de librerias externas.
3. Base lista para componentes avanzados de Release 03.

## Dependencias Clave

1. Navbar depende de Menu (horizontal) y Dropdown.
2. Varias experiencias de formulario dependen de Radio Group, Switch, Textarea y Number Input.
3. Patrones de feedback avanzado se apoyan en Toast, Spinner y Progress.

