// cucumber.cjs — profile configuration for @cucumber/cucumber
// NOTE: Using .cjs extension because apps/react-demo has "type": "module" in package.json.
// Using --import with ts-node/esm loader (ESM-native TypeScript support).
//
// Usage:
//   npx cucumber-js --config cucumber.cjs                  (default profile — all non-wip)
//   npx cucumber-js --config cucumber.cjs --profile smoke  (smoke: happy path only)
//   npx cucumber-js --config cucumber.cjs --profile sanity (sanity: smoke + variants/state)
//   npx cucumber-js --config cucumber.cjs --profile regression (regression: all non-wip scenarios)
//   npx cucumber-js --config cucumber.cjs --profile ci     (CI: all + JUnit XML)

// TS_NODE_PROJECT must be set in the environment before running cucumber-js
// so that ts-node/esm picks up tsconfig.cucumber.json instead of tsconfig.json.
// The npm scripts set this via cross-env.
const common = {
  import: ['tests/e2e/support/hooks.ts', 'tests/e2e/step_definitions/**/*.ts'],
  loader: ['ts-node/esm'],
  publishQuiet: true,
};

const suite = {
  ...common,
  paths: ['../../specs/features/**/*.feature'],
};

module.exports = {

  // ── Default: run all scenarios except @wip ──────────────────────────────
  default: {
    ...suite,
    tags: 'not @wip',
    format: [
      'progress',
      'html:tests/e2e/reports/cucumber-report.html',
      'json:tests/e2e/reports/cucumber-report.json',
    ],
  },

  // ── Smoke: fast sanity check — @smoke tagged scenarios only ─────────────
  smoke: {
    ...suite,
    tags: '@smoke and not @wip',
    format: [
      'progress',
      'html:tests/e2e/reports/smoke-report.html',
      'json:tests/e2e/reports/smoke-report.json',
    ],
  },

  // ── Sanity: smoke + variants/state — @smoke or @sanity ─────────────────────
  sanity: {
    ...suite,
    tags: '(@smoke or @sanity) and not @wip',
    format: [
      'progress',
      'html:tests/e2e/reports/sanity-report.html',
      'json:tests/e2e/reports/sanity-report.json',
    ],
  },

  // ── Regression: complete regression — all non-wip scenarios ───────────────────
  regression: {
    ...suite,
    tags: 'not @wip',
    format: [
      'progress',
      'html:tests/e2e/reports/regression-report.html',
      'json:tests/e2e/reports/regression-report.json',
    ],
  },

  // ── CI: all non-wip with JUnit XML for GitHub Actions ───────────────────
  ci: {
    ...suite,
    tags: 'not @wip',
    format: [
      'progress',
      'html:tests/e2e/reports/cucumber-report.html',
      'json:tests/e2e/reports/cucumber-report.json',
      'junit:tests/e2e/reports/junit-report.xml',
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
