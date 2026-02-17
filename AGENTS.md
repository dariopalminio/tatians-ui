# AGENTS Guidelines for This Repository

## 📋 Repository Overview

This is a **React/Next.js component library monorepo** built with:
- **Turborepo** for build orchestration
- **pnpm** as package manager
- **TypeScript** with strict mode
- **CSS variables + zero-runtime styling** (no CSS-in-JS)
- **Spec-driven development** using GitHub Spec Kit as standard for feature specifications, planning, and task management

## 🧠 Context for AI Agents

This repository has a `.specify/memory/constitution.md` file that serves as the **single source of truth** for AI agents. The constitution defines:

- 📋 **Global standards**: Naming conventions, file structure, coding patterns
- 🏗️ **Architecture decisions**: How components should be built
- 📁 **File paths**: Where to read/write specifications
- 🎯 **Feature structure**: How to organize feature directories (`{{ID}}-{{name}}`)
- 🚫 **Prohibited patterns**: What NOT to do
- ✅ **Definition of Done**: When a feature is complete

### 🔍 How to use the constitution

1. **Always read** `.specify/memory/constitution.md` first for context
2. **Follow its rules** for all code generation and file operations
3. **Refer to it** when unsure about conventions
4. **Do not override** unless explicitly instructed

# Instructions for AI Agents (Copilot, Claude, Cursor)

## 📁 Spec-Driven Development (SDD) Structure

This project uses **Spec Kit** with a custom directory structure. Please follow these rules for all `/speckit.*` commands:

### 📂 Specification Files Location

- **Feature directory**: `.specify/specs/{{ID}}-{{name}}/`
- **Spec file**: `.specify/specs/{{ID}}-{{name}}/spec.md`
- **Plan file**: `.specify/specs/{{ID}}-{{name}}/plan.md`
- **Tasks file**: `.specify/specs/{{ID}}-{{name}}/tasks.md`
- **Research file**: `.specify/specs/{{ID}}-{{name}}/research.md`
- **Contracts directory**: `.specify/specs/{{ID}}-{{name}}/contracts/`

### 📄 Memory and Configuration Files

- **Constitution**: `.specify/memory/constitution.md`
- **Templates**: `.specify/templates/`

### 🚫 Prohibited Actions

- **DO NOT** use the default path `specs/feat/`
- **DO NOT** create files in the project root
- **DO NOT** modify PowerShell scripts without confirmation

### 🔍 Current Feature Example

If the current branch is `feat/008-layout-sidebar-hibrid`:
- ID = `008`
- name = `layout-sidebar-hibrid`
- Full path = `.specify/specs/008-layout-sidebar-hibrid/`

### 🛠️ Command Workflow

When executing `/speckit.specify`, `/speckit.plan`, or `/speckit.tasks`:
1. Extract ID and name from current branch (`feat/XXX-name`)
2. Build path: `.specify/specs/XXX-name/`
3. Check if directory exists; create if needed
4. Save/write files to that location

### ✅ Validation

- Always verify files are created in `.specify/specs/` not in `specs/feat/`
- If you see the wrong path being used, correct it immediately

## 🔧 Additional Context

- All component code is in `packages/ui/src/`
- Demo app is in `apps/demo/`
- Storybook is in `apps/storybook/`
- Tests: unit tests next to components, E2E tests in `apps/demo/e2e/specs/`