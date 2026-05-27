// cucumber.cjs — profile configuration for @cucumber/cucumber
// NOTE: Using .cjs extension because apps/demo has "type": "module" in package.json.
// Using --import with ts-node/esm loader (ESM-native TypeScript support).
//
// Usage:
//   npx cucumber-js --config cucumber.cjs                  (default profile — all non-wip)
//   npx cucumber-js --config cucumber.cjs --profile smoke  (smoke: happy path only)
//   npx cucumber-js --config cucumber.cjs --profile core   (core: smoke + variants/state)
//   npx cucumber-js --config cucumber.cjs --profile full   (full: all scenarios)
//   npx cucumber-js --config cucumber.cjs --profile ci     (CI: all + JUnit XML)

// TS_NODE_PROJECT must be set in the environment before running cucumber-js
// so that ts-node/esm picks up tsconfig.cucumber.json instead of tsconfig.json.
// The npm scripts set this via cross-env.
const common = {
  import: ['tests/e2e/support/hooks.ts', 'tests/e2e/step_definitions/**/*.ts'],
  loader: ['ts-node/esm'],
  publishQuiet: true,
};

module.exports = {
  // ── Default: run all scenarios except @wip ──────────────────────────────
  default: {
    ...common,
    paths: ['tests/e2e/features/**/*.feature'],
    tags: 'not @wip',
    format: [
      'progress',
      'html:e2e/reports/cucumber-report.html',
      'json:e2e/reports/cucumber-report.json',
    ],
  },

  // ── Smoke: fast sanity check — @smoke tagged scenarios only ─────────────
  smoke: {
    ...common,
    paths: ['tests/e2e/features/**/*.feature'],
    tags: '@smoke and not @wip',
    format: [
      'progress',
      'html:e2e/reports/smoke-report.html',
      'json:e2e/reports/smoke-report.json',
    ],
  },

  // ── Core: smoke + variants/state — @smoke or @core ─────────────────────
  core: {
    ...common,
    paths: ['tests/e2e/features/**/*.feature'],
    tags: '(@smoke or @core) and not @wip',
    format: [
      'progress',
      'html:e2e/reports/core-report.html',
      'json:e2e/reports/core-report.json',
    ],
  },

  // ── Full: complete regression — all non-wip scenarios ───────────────────
  full: {
    ...common,
    paths: ['tests/e2e/features/**/*.feature'],
    tags: 'not @wip',
    format: [
      'progress',
      'html:e2e/reports/full-report.html',
      'json:e2e/reports/full-report.json',
    ],
  },

  // ── CI: all non-wip with JUnit XML for GitHub Actions ───────────────────
  ci: {
    ...common,
    paths: ['tests/e2e/features/**/*.feature'],
    tags: 'not @wip',
    format: [
      'progress',
      'html:e2e/reports/cucumber-report.html',
      'json:e2e/reports/cucumber-report.json',
      'junit:e2e/reports/junit-report.xml',
    ],
  },
};
