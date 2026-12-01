# Guardrail: E2E Testing with Playwright + Cucumber

Applies to every BDD end-to-end suite built with `@cucumber/cucumber` + Playwright + TypeScript.
Does not apply to unit tests, component tests, or backend/API-only tests.

## Mandatory rules

**On breach:** `(error)` blocks delivery — stop, name the rule id, fix it before continuing.
`(warn)` does not block — apply it, or state why you did not. A semantic rule that fails is raised
for human judgement; never resolve one silently.

### Deterministic rules (ESLint / tsc / cucumber-js)

Rule ids below are emitted as the message prefix of each `no-restricted-syntax` entry, so they are
greppable in the ESLint output. The full config is in *How to run the validation*.

#### Step definitions, hooks & Page Objects

- [ ] No `Given` / `When` / `Then` / `Before` / `After` receives an arrow function; all use `async function (this: PlaywrightWorld)` — ESLint: `bdd-no-arrow-steps` (error)
- [ ] Every step and hook annotates `this` as `PlaywrightWorld`, and the annotation type-checks — `tsc --noEmit` (error)
- [ ] No `this.page.*` access inside `Given` or `When` steps; they delegate to Page Objects — ESLint: `bdd-no-page-in-given-when` (error)
- [ ] No `this.page.*` access inside `Then` steps other than to build an assertion locator — ESLint: `bdd-prefer-page-object-in-then` (warn)
- [ ] No `expect()` call inside a `Given` or `When` step — ESLint: `bdd-no-assert-in-given-when` (error)
- [ ] No `expect()` call inside `pages/`; Page Objects perform actions or return values, they never assert — ESLint: `bdd-no-assert-in-page-object` (error)
- [ ] No module-level `let` / `var` in `step_definitions/`; scenario state lives on `this` — ESLint: `bdd-no-module-state` (error)
- [ ] `test` is never imported from `@playwright/test`; only `chromium`, `expect` and types are — ESLint: `no-restricted-imports` (error)
- [ ] No `.page` access inside `BeforeAll` / `AfterAll` (no World instance exists there) — ESLint: `bdd-no-page-in-global-hooks` (error)
- [ ] The `After` hook closes `page`, `context` and `browser` inside a `finally` block — grep (error)
- [ ] The `After` hook attaches a screenshot via `this.attach()` when the scenario failed — grep (warn)
- [ ] No step is *undefined* or *ambiguous* — `cucumber-js --dry-run` (error)

#### Configuration & secrets

- [ ] No literal `http://` or `https://` URL inside `step_definitions/`; base URL comes from `utils/config.ts` — ESLint: `bdd-no-hardcoded-url` (error)
- [ ] No credential literal in `step_definitions/`; credentials come from `utils/config.ts` + env vars — ESLint: `bdd-no-hardcoded-credentials` (error)
- [ ] Every profile in the Cucumber config file declares `publishQuiet: true` — grep (error)
- [ ] The Cucumber config file is named `cucumber.js`, `cucumber.cjs` or `cucumber.mjs`, with the extension matching the host package: a package declaring `"type": "module"` MUST name a CommonJS config `.cjs` — glob (error)
- [ ] Every profile excludes work in progress with `not @wip` in its tag expression — grep (error)
- [ ] `package.json` defines `test:e2e:smoke`, `test:e2e:sanity` and `test:e2e:regression`, each selecting the Cucumber config profile of the same name — grep (error)
- [ ] Those profiles' tag expressions are cumulative: `@smoke`, then `@smoke or @sanity`, then `@smoke or @sanity or @regression` (`not @wip` is an acceptable superset for the last) — grep (error)
- [ ] `tsconfig` declares `"module": "commonjs"` in CommonJS projects, or an ESM module setting (`"NodeNext"`, `"ESNext"`) together with the `ts-node/esm` loader in ESM projects (`"type": "module"`) — grep (error)
- [ ] `reports/` and `*.auth.json` are git-ignored — `git check-ignore` (error)

#### Feature files & tags

- [ ] Every scenario carries at least one domain tag (`@auth`, `@checkout`, …) and one run-level tag (`@smoke`, `@sanity`, `@regression`) — grep (error)
- [ ] Every `.feature` file contains at least one `@smoke` scenario — grep (error)
- [ ] No `Background` block exceeds 3 steps — grep (warn)

#### Structure & naming

- [ ] The package that runs the E2E suite keeps the Cucumber config at its root and uses `tests/e2e/{step_definitions,pages,support,utils,reports}`. Use the project's shared specification directory for `.feature` files when it defines one. In this repository, `apps/react-demo/cucumber.cjs` reads the root `specs/features/`. `test-data/` is required only once the suite uses fixtures — glob (error)
- [ ] `step_definitions/` mirrors the **folder** structure of the configured feature directory. In this repository, `specs/features/` and `apps/react-demo/tests/e2e/step_definitions/` both use `<domain>/<capability>/`. A feature can reuse steps defined in other files, including those under another capability. When a feature defines no steps of its own, its header comment identifies the files that provide its steps — glob (error)
- [ ] Feature and step files are kebab-case: `<feature>.feature`, `<feature>.steps.ts` — glob (error)
- [ ] Page Object file and class names match exactly and are PascalCase with a `Page` suffix: `LoginPage.ts` → `class LoginPage` — glob (warn)
- [ ] Helper modules follow `<domain>-helpers.ts` / `<entity>-builder.ts` and use named exports — glob (warn)

---

### Semantic rules (AI / human review)

- [ ] Scenarios are declarative — they state *what* the system does, never *how* the UI is driven.
- [ ] Each scenario covers exactly one business behaviour.
- [ ] Step text uses domain language: no UI details ("clicks the blue Submit button") and no technical jargon ("POST to /api/users").
- [ ] All steps of a scenario sit at the same level of abstraction; no conjunctive steps ("logs in *and* opens the profile").
- [ ] Each scenario establishes its own preconditions; no scenario depends on another having run first.
- [ ] `Scenario Outline` is used only for genuine variations of one behaviour, never to group unrelated cases.
- [ ] Test data comes from factories or named entities, never from hardcoded database IDs.
- [ ] Coverage includes the unhappy path (validation errors, API failures), not only the happy path.
- [ ] Locators follow the priority `getByRole` > `getByLabel` / `getByPlaceholder` > `getByTestId` > `getByText` > CSS/XPath, with CSS/XPath as a last resort. The order ranks locators by how closely they match how a user finds the element, which is what makes a broken locator informative: **use `getByRole` / `getByLabel` whenever the element exposes an accessible role and name** — in a library bound to WCAG 2.1 AA that locator doubles as an accessibility assertion, so a break is a product defect, not test rot. Reach for `getByTestId` when (a) the element has no meaningful role — wrappers, skeletons, dividers, layout regions; (b) you must pick one instance among structurally identical ones, where it always beats `nth()` / `first()`; or (c) the target is demo-app scaffolding rather than library surface. Never locate an actionable element by `getByText`.
  - A constitution that declares `data-testid` a public API (e.g. `docs/policies/constitution.md`, Principio Inamovible 5) governs what the library must **expose to its consumers** so their suites stay stable. It does not decide which locator the library's **own** suite reaches for first — that is what this rule decides.
- [ ] `nth()`, `first()` and `last()` appear only where the position is semantically meaningful, with the reason stated in a comment.
- [ ] The assigned run-level tag matches the real scope of the scenario: `@smoke` for the critical happy path, `@sanity` for variants and validation errors, `@regression` for edge cases, accessibility and integrations.
- [ ] Page Objects expose business actions (`login()`, `checkout()`), not one-to-one wrappers over locators.
- [ ] No credentials or personal data are committed in `.feature` files, fixtures or versioned test data.

## Minimum expected structure

A monorepo with shared living specifications can use the following layout.

```
<repo>/
├── specs/features/accounts/sign-in/login.feature
└── <e2e-package>/                    ← e.g. apps/react-demo/
    ├── cucumber.cjs                  ← profiles, publishQuiet, tag expressions
    ├── tsconfig.json
    └── tests/e2e/
        ├── step_definitions/accounts/sign-in/login.steps.ts   ← mirrors specs/features/
        ├── pages/auth/LoginPage.ts
        ├── support/{world.ts,hooks.ts}
        ├── utils/config.ts           ← baseUrl, credentials, timeouts
        ├── test-data/auth/*.auth.json ← git-ignored
        └── reports/                  ← git-ignored
```

```typescript
// tests/e2e/step_definitions/accounts/sign-in/login.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';        // never `test` from this package
import { PlaywrightWorld } from '@support/world';
import { LoginPage } from '@pages/auth/LoginPage';

Given('the user is on the login page', async function (this: PlaywrightWorld) {
  await new LoginPage(this.page).open();          // no this.page.* here
});

When(
  'the user logs in with {string} and {string}',
  async function (this: PlaywrightWorld, email: string, password: string) {
    await new LoginPage(this.page).login(email, password);   // action only, no expect()
  }
);

Then('the user should be redirected to the dashboard', async function (this: PlaywrightWorld) {
  await expect(this.page).toHaveURL(/dashboard/); // assertions live only in Then
});
```

```typescript
// tests/e2e/support/hooks.ts — teardown must never leak a browser process
After(async function (this: PlaywrightWorld, scenario) {
  try {
    if (scenario.result?.status === Status.FAILED) {
      this.attach(await this.page.screenshot({ fullPage: true }), 'image/png');
    }
  } finally {
    await this.page?.close();
    await this.context?.close();
    await this.browser?.close();
  }
});
```

## How to run the validation

Run these from the package that owns the E2E suite, or from the repository root when it re-exports
the scripts (in this repo the root forwards `test:e2e`, `test:e2e:smoke`, `test:e2e:sanity`,
`test:e2e:regression` and `test:e2e:changed`). The suite needs the app served at the base URL from
`utils/config.ts`; cucumber does not start it.

```bash
# e2e
pnpm test:e2e
# smoke testing
pnpm test:e2e:smoke
# sanity testing
pnpm test:e2e:sanity
# regression testing
pnpm test:e2e:regression
# selective: .feature files changed vs the base branch (auto-detected, or E2E_BASE_REF), all non-wip scenarios
pnpm test:e2e:changed
```

On a pull request, CI runs `test:e2e:changed` together with `test:e2e:sanity`. The
[Cucumber living-spec runbook](../runbooks/runbook-cucumber-living-spec.md) explains how the
changed set is detected.

Each package owning an E2E suite must expose a `lint` script running ESLint over `tests/e2e`, so the
`bdd-*` rules run in CI. A monorepo task runner silently skips packages that define no `lint`, which
makes a green lint job meaningless.

On ESLint 9+ the same blocks go into `eslint.config.mjs` as two flat-config entries, replacing each
`overrides` item's `files` + `rules` with a top-level object of the same shape.

`bdd-no-hardcoded-credentials` is the same mechanism at `warn` severity, with a project-specific
credential pattern.

**`bdd-prefer-page-object-in-then` cannot be automated alongside the error-severity rules.**
`no-restricted-syntax` accepts a single severity per file, and the `Given`/`When` selectors need
`error`, so its `Then` selector
(`CallExpression[callee.name='Then'] MemberExpression[object.object.type='ThisExpression'][object.property.name='page']`)
would have to share that severity — which would wrongly block the assertion locators the rule
explicitly permits. Treat it as a semantic review rule, or implement it as a custom ESLint rule.

Note that `bdd-no-page-in-given-when` deliberately allows `new LoginPage(this.page)` and
`expect(this.page)` — it only forbids driving the page directly from a step.

## Verification

| Level | Action |
|-------|--------|
| Deterministic | Run the commands above; ESLint and `tsc` must report zero errors, `--dry-run` zero undefined or ambiguous steps, and every grep check must pass. |
| Semantic | Review the semantic checklist against the diff (AI or human reviewer) and attach the result to the PR. |

