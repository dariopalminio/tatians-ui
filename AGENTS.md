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

- **Feature directory**: `.specify/specs/{SPEC_NAME}/`
- **Spec file**: `.specify/specs/{SPEC_NAME}/spec.md`
- **Plan file**: `.specify/specs/{SPEC_NAME}/plan.md`
- **Tasks file**: `.specify/specs/{SPEC_NAME}/tasks.md`
- **Research file**: `.specify/specs/{SPEC_NAME}/research.md`
- **Contracts directory**: `.specify/specs/{SPEC_NAME}/contracts/`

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
- SPEC_NAME = {{ID}}-{{name}} = `008-layout-sidebar-hibrid`
- Full path = `.specify/specs/008-layout-sidebar-hibrid/`

#### 🛠️ Spec Workflow

#### Specifying & Planning Workflow

When executing `/speckit.specify`, `/speckit.plan`, or `/speckit.tasks`:
1. Extract ID and name from current branch (`feat/{SPEC_NAME}`) or ID-name (XXX-name) passed in the prompt
2. Build path: `.specify/specs/{SPEC_NAME}/`
3. Check if directory exists; create if needed
4. Save/write files to that location

#### Implementation Workflow

When executing `/speckit.implement` or the activity es implementation you must do the following.
The user must pass the ID-name or SPEC_NAME (XXX-name) in the prompt, you cannot extract it from the branch name.

**PHASE 1 – Analysis**
- Read and analyze file .specify\memory\constitution.md
- Parse .specify\specs\{SPEC_NAME}\spec.md
- Read and analyze all files within the directory .specify\specs\{SPEC_NAME}
- Extract acceptance criteria as checklist
- Parse plan.md
- Extract architecture constraints
- Read data-model.md
- Read files in contracts folders
- Read \checklists\requirements.md
- Parse tasks.md
- Build ordered execution graph

**PHASE 2 – Git Branching**
Implementations of a spec should always be done in a spec feat/{SPEC_NAME} branch.
If we are not on the spec branch (we are on master or develop) we must create the spec branch: 
- Create branch feat/{SPEC_NAME}
- Checkout to feat/{SPEC_NAME}
- Work on feat/{SPEC_NAME}

**PHASE 3 – Implementation**
1. Execute ordered execution graph 
2. For each task:
- Implement code
- Run static reasoning validation
- Validate against spec acceptance criteria
- Create/update tests
- Mark task complete

**PHASE 4 – Validation**
- Ensure 100% acceptance criteria coverage
- Ensure no failing tests
- Ensure no unused code
- Ensure no TODOs remain

If a requirement is unclear:
Stop and ask for clarification.

Do not hallucinate functionality.

Termination Rules:

You MUST stop immediately when:

- All tasks in tasks.md are completed.
- All acceptance criteria from spec.md are satisfied.
- No failing tests remain.

When done, output ONLY:

=== IMPLEMENTATION COMPLETE ===

Do not re-evaluate.
Do not re-summarize.
Do not continue reasoning.
Do not loop.
Stop generation immediately after the completion marker.

### ✅ Validation

- Always verify files are created in `.specify/specs/` not in `specs/feat/`
- If you see the wrong path being used, correct it immediately

## 🔧 Additional Context

- All component code is in `packages/ui/src/`
- Demo app is in `apps/demo/`
- Storybook is in `apps/storybook/`
- Tests: unit tests next to components, E2E tests in `apps/demo/e2e/specs/`

## 🎯 Use Examples

### Example 1: New Specification (for a different GitHub agent)
User: "/speckit specify Crear spec de componente Button con variantes primary/secondary"
AI: You must extract SPEC_NAME from the current branch or ask for it if not on a feature branch

### Example 2: New Specification (for a different GitHub agent)
User: "/speckit specify 002-button-component con variantes primary/secondary"
AI: Create .specify\specs\002-button-component\spec.md using .specify\templates\spec-template.md as template, replacing placeholders with the provided information.

### Example 3: Implementation (for a different GitHub agent)
User: "/speckit phase:implement 008-layout-sidebar-hibrid"
AI: Use SPEC_NAME = "008-layout-sidebar-hibrid" → .specify/specs/008-layout-sidebar-hibrid/ → branch feat/008-layout-sidebar-hibrid → execute implementation following previous instructions.

### **Error Handling**❗ Special Situations Handling

- **If SPEC_NAME is not provided**: Ask explicitly "Which specification do you want to implement? (format: XXX-name)"
- **If the branch does not exist**: Create it before implementing
- **If any required file is missing**: Stop and report: "Missing file {file} in .specify/specs/{SPEC_NAME}/"

### Skill required
Use spec-kit-skill
