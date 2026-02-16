---
name: specify-custom-paths
description: Configura rutas personalizadas para Spec Kit usando estructura .specify/
version: 1.0.0
author: Tatians Team
---

# Skill: Rutas Personalizadas para Spec Kit

## 📋 Descripción
Esta skill enseña a Copilot a usar la estructura `.specify/` en lugar de la predeterminada `specs/feat/` para todos los comandos de Spec Kit (`/speckit.*`).

## 🎯 Comportamiento esperado

Cuando ejecutes comandos como `/speckit.specify`, `/speckit.plan`, `/speckit.tasks`, etc.:

1. **Lee los specs desde**: `.specify/specs/{{ID}-{name}}/spec.md`
2. **Lee la constitución desde**: `.specify/memory/constitution.md`
3. **Lee los templates desde**: `.specify/templates/`
4. **Escribe archivos en**: `.specify/specs/{{ID}-{name}}/` (NUNCA en `specs/feat/`)

## 🔧 Instrucciones para Copilot

### Para comandos `/speckit.*`:

1. **Identificar feature activa**: Usa `git branch` para obtener el nombre completo de la rama actual (ej. `feat/006-icon-button-components`)
2. **Extraer el ID-name numérico**: Si comienza con `feat/`, toma el string después de `feat/` (ej. `006-icon-button-components`) y en otro caso, si el formato es diferente, extrae el ID-name numérico localizado después del primer `/`.
3. **Construir rutas**:
   - Feature dir: `.specify/specs/{{ID}-{name}}/`
   - Spec file: `.specify/specs/{{ID}-{name}}/spec.md`
   - Plan file: `.specify/specs/{{ID}-{name}}/plan.md`
   - Tasks file: `.specify/specs/{{ID}-{name}}/tasks.md`
   - Constitution: `.specify/memory/constitution.md`
   - Templates: `.specify/templates/`

### Validaciones:

- ✅ **Verificar existencia**: Antes de crear, comprueba si el directorio `.specify/specs/{{ID}-{name}}/` existe
- ✅ **Extraer ID-name**: De `feat/006-icon-button-components` → ID-name = `006-icon-button-components`
- ✅ **Crear si no existe**: Si no existe, créalo antes de escribir archivos
- ❌ **NO usar** la ruta `specs/feat/` bajo ninguna circunstancia

### Ejemplo de uso:

```bash
# Feature: feat/006-icon-button-components (rama actual)
# ID-name extraído: 006-icon-button-components

/speckit.specify
# Debe crear: .specify/specs/006-icon-button-components/spec.md

/speckit.plan  
# Debe crear: .specify/specs/006-icon-button-components/plan.md

/speckit.tasks
# Debe crear: .specify/specs/006-icon-button-components/tasks.md