---
agent: speckit.specify
---
CRITICAL INSTRUCTION ON FILE PATHS:
You must NEVER create folders in the root directory (e.g., do NOT create /specs/ or /docs/).
All output files (spec.md, plan.md, tasks.md) MUST be saved strictly within the active feature directory inside `.specify/specs/`.
Example: If the current feature is "004-login", save to `.specify/specs/004-login/`.
Check the current working directory or the output of the `create-new-feature` script before saving.

CRITICAL INSTRUCTION ON FEATURE BRANCH FORMAT:
The branch name MUST follow `feat/###-short-name`.
When writing `spec.md`, the header MUST be:
`**Feature Branch**: `feat/###-short-name``
Do NOT use the legacy branch form without prefix (e.g., `###-short-name`).

CRITICAL INSTRUCTION ON FEATURE NUMBERING:
Feature numbers are GLOBAL and MUST be strictly consecutive across all features.
Do NOT reset numbering by short-name.
Example: if latest existing feature is `027-*`, the next feature MUST be `028-*`.
If `-Number` is provided manually, it MUST be equal to or greater than the next available global number.
