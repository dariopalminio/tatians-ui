// cucumber.cjs — profile configuration for @cucumber/cucumber
// NOTE: Using .cjs extension because apps/react-demo has "type": "module" in package.json.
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
  import: ['test/e2e/support/hooks.ts', 'test/e2e/step_definitions/**/*.ts'],
  loader: ['ts-node/esm'],
  publishQuiet: true,
};

module.exports = {

  // ── Default: run all scenarios except @wip ──────────────────────────────
  default: {
    ...common,
    paths: ['test/e2e/features/**/*.feature'],
    tags: 'not @wip',
    format: [
      'progress',
      'html:test/e2e/reports/cucumber-report.html',
      'json:test/e2e/reports/cucumber-report.json',
    ],
  },

  // ── Smoke: fast sanity check — @smoke tagged scenarios only ─────────────
  smoke: {
    ...common,
    paths: ['test/e2e/features/**/*.feature'],
    tags: '@smoke and not @wip',
    format: [
      'progress',
      'html:test/e2e/reports/smoke-report.html',
      'json:test/e2e/reports/smoke-report.json',
    ],
  },

  // ── Sanity: smoke + variants/state — @smoke or @sanity ─────────────────────
  sanity: {
    ...common,
    paths: ['test/e2e/features/**/*.feature'],
    tags: '(@smoke or @sanity) and not @wip',
    format: [
      'progress',
      'html:test/e2e/reports/sanity-report.html',
      'json:test/e2e/reports/sanity-report.json',
    ],
  },

  // ── Regression: complete regression — all non-wip scenarios ───────────────────
  regression: {
    ...common,
    paths: ['test/e2e/features/**/*.feature'],
    tags: 'not @wip',
    format: [
      'progress',
      'html:test/e2e/reports/regression-report.html',
      'json:test/e2e/reports/regression-report.json',
    ],
  },

  // ── CI: all non-wip with JUnit XML for GitHub Actions ───────────────────
  ci: {
    ...common,
    paths: ['test/e2e/features/**/*.feature'],
    tags: 'not @wip',
    format: [
      'progress',
      'html:test/e2e/reports/cucumber-report.html',
      'json:test/e2e/reports/cucumber-report.json',
      'junit:test/e2e/reports/junit-report.xml',
    ],
  },

  single: {
    ...common,
    paths: [],                         // vacío para no interferir
    // sin paths fijos, se usará el argumento de CLI
    tags: 'not @wip',
    format: ['progress'],             // opcional, puedes personalizar
  },

};
