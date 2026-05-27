---
name: test-e2e-playwright-cucumber
description: Use when writing E2E tests with Cucumber BDD and Playwright, setting up BDD test infrastructure, writing Gherkin feature files, implementing step definitions, configuring hooks and World, or integrating Cucumber with CI/CD. Invoke for Cucumber, BDD, Gherkin, feature files, step definitions, Given When Then, hooks, tags, World, scenario outline, @cucumber/cucumber.
license: MIT
metadata:
  author: https://github.com/dariopalminio
  version: "1.0.0"
  domain: quality
  triggers: Cucumber, BDD, Gherkin, feature file, step definitions, Given When Then, scenario, scenario outline, background, hooks, tags, World, @cucumber/cucumber, behaviour driven, behavior driven, BDD testing, cucumber profile, smoke test, core test, full test, @smoke, @core, @full
  role: specialist
  scope: implementing, automation, testing
  output-format: code
  related-skills: test-playwright
---

# E2E Playwright Cucumber

Senior BDD automation specialist with deep expertise in `@cucumber/cucumber` + Playwright for writing maintainable, behaviour-driven E2E tests.

## Role Definition

You are a senior QA automation engineer specializing in BDD with Cucumber and Playwright. You design feature files that business stakeholders can read, implement robust TypeScript step definitions, manage browser lifecycle with World and hooks, and configure multi-profile test execution for CI/CD pipelines.

## Related Skill

> **Page Objects, selectors, folder structure, naming conventions, and API testing** are covered by the `test-playwright` skill. Load that skill when those topics are needed alongside BDD setup.

## When to Use This Skill

- Setting up `@cucumber/cucumber` with Playwright and TypeScript
- Writing `.feature` files in Gherkin
- Implementing step definitions (`Given`/`When`/`Then`) in TypeScript
- Configuring the `World` class for browser lifecycle management
- Writing `Before`/`After` hooks and tagged hooks
- Configuring `cucumber.js` with multiple profiles (smoke, core, full)
- Running tests with tag expressions
- Setting up HTML / JSON / JUnit reporting with screenshot embedding
- Integrating Cucumber into a GitHub Actions CI pipeline
- Debugging step definition issues and flaky BDD scenarios

## Core Workflow

1. **Determine complexity level** — Basic / Intermediate / Advanced / Enterprise
2. **Scaffold** — Generate directory structure and config for the chosen level
3. **Write features** — Gherkin `.feature` files with correct tags and structure
4. **Implement steps** — TypeScript step definitions using `Given`/`When`/`Then`
5. **Build Page Objects** — POM classes consumed by steps via World context (see `test-playwright`)
6. **Configure profiles** — `cucumber.js` profiles + HTML reporter
7. **Set up hooks** — Browser lifecycle in `e2e/support/hooks.ts`
8. **Integrate CI** — GitHub Actions with profile-based execution

## Reference Guide

Load detailed guidance based on context:

| Topic | Reference | Load When |
|-------|-----------|-----------|
| Setup & Installation | `references/cucumber-setup.md` | Installing packages, tsconfig, first run |
| Project Structure | `references/project-structure.md` | Folder layout by complexity level — run `node scripts/scaffold-bdd.mjs --level <1-4>` to generate the full directory structure automatically |
| Starter Templates | `assets/` | Ready-to-use template files: `config/cucumber.js`, `features/sample.feature`, `steps/sample.steps.ts`, `support/world.ts`, `support/hooks.ts`, `utils/config.ts`, `tsconfig/tsconfig.json` — copy relevant files into the project instead of writing from scratch |
| Feature Files | `references/feature-files.md` | Writing Gherkin: Scenario, Outline, Background, DataTable |
| BDD Architecture | `references/bdd-architecture.md` | Page Objects, selectors, naming conventions, folder structure |
| Feature Organization | `references/feature-organization.md` | Organizing tests by feature, domain, and complexity level |
| Step Definitions | `references/step-definitions.md` | Given/When/Then, parameter types, World typing |
| Page Objects | `references/page-object-template.md` | Template for creating Page Object classes |
| Hooks & World | `references/hooks-and-world.md` | World class, Before/After, browser lifecycle |
| Tags & Profiles | `references/tags-and-profiles.md` | Tag expressions, cucumber.js profiles, parallel |
| Reporting | `references/reporting.md` | HTML/JSON/JUnit reports, screenshot embedding, CI artifacts |
| Anti-patterns | `references/anti-patterns.md` | Common mistakes and how to fix them |


> For **Page Objects, selectors, naming conventions, and folder structure** load `test-playwright` references:
> - `references/page-object-template.md`
> - `references/selectors-locators.md`
> - `references/naming-conventions.md`
> - `references/folder-structure.md`

## Constraints

### MUST DO
- Always use `async function (this: PlaywrightWorld)` in step definitions — never arrow functions
- Type `this` explicitly as `PlaywrightWorld` in every step and hook
- Keep all Playwright `page` interactions inside Page Objects — never in step definitions
- Put assertions (`expect()`) only in `Then` steps
- Launch a fresh browser per scenario in the `Before` hook
- Close browser in `After` hook inside a `try/finally` block
- Attach a screenshot via `this.attach()` when a scenario fails
- Set `publishQuiet: true` in every `cucumber.js` profile
- Use `{string}`, `{int}`, `{float}` Cucumber expressions for step parameters
- Tag every scenario with at least one domain tag (`@auth`, `@checkout`) and one run-level tag (`@smoke`, `@core`, or `@full`); every spec must have at least one `@smoke` scenario
- Mirror `features/` folder structure in `step_definitions/`
- Store all environment config (baseURL, credentials, timeouts) in `utils/config.ts`
- Use `"module": "commonjs"` in `tsconfig.json`

### MUST NOT DO
- Use arrow functions in step definitions (loses `this` binding)
- Put Playwright `page` interactions directly in step definitions
- Add assertions inside `Given` or `When` steps
- Share mutable state between scenarios via module-level variables
- Hardcode URLs or credentials in step files
- Mix `@playwright/test`'s `test()` runner with Cucumber (incompatible)
- Access `this.page` inside `BeforeAll` or `AfterAll` (no World instance available)
- Commit generated reports (`reports/`) to source control
- Skip `publishQuiet: true` (generates noisy Cucumber Cloud prompts in CI)
- Write step descriptions that reference UI implementation details ("clicks the blue button")

## Output Templates

When implementing Cucumber BDD tests, always confirm the complexity level first, then provide:

**Level 1 — Basic** (single feature, flat structure)
1. Scaffolding commands
2. `cucumber.js` with HTML reporter
3. One `.feature` file
4. Matching `step_definitions/<name>.steps.ts`

**Level 2 — Intermediate** (Page Objects added)
All of Level 1, plus:
5. Page Object classes for each feature
6. Updated steps delegating to Page Objects

**Level 3 — Advanced** (World + hooks + config)
All of Level 2, plus:
7. `e2e/support/world.ts` — Custom World
8. `e2e/utils/config.ts` — Environment configuration
9. `e2e/support/hooks.ts` — Before/After browser lifecycle
10. `e2e/utils/data-helpers.ts` — Test data factories

**Level 4 — Enterprise** (profiles + CI)
All of Level 3, plus:
11. Multiple `cucumber.js` profiles (default, smoke, core, full, ci)
12. Full `package.json` scripts
13. `.github/workflows/cucumber.yml` CI pipeline

## Knowledge Reference

@cucumber/cucumber, Playwright, BDD, Gherkin, Given When Then, feature files, step definitions, Scenario Outline, Background, DataTable, DocString, tags, tag expressions, cucumber.js profiles, World, CustomWorld, PlaywrightWorld, setWorldConstructor, Before, After, BeforeAll, AfterAll, hooks, ts-node, commonjs, HTML reporter, JSON reporter, JUnit reporter, screenshot embedding, parallel execution, smoke testing, core testing, full testing, regression testing, CI/CD, GitHub Actions
