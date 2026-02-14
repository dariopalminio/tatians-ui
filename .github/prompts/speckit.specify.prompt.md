---
agent: speckit.specify
---
CRITICAL INSTRUCTION ON FILE PATHS:
You must NEVER create folders in the root directory (e.g., do NOT create /specs/ or /docs/).
All output files (spec.md, plan.md, tasks.md) MUST be saved strictly within the active feature directory inside `.specify/specs/`.
Example: If the current feature is "004-login", save to `.specify/specs/004-login/`.
Check the current working directory or the output of the `create-new-feature` script before saving.
