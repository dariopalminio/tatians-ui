// cucumber.cjs — profile configuration for @cucumber/cucumber
// NOTE: Using .cjs extension because apps/react-demo has "type": "module" in package.json.
// Using --import with ts-node/esm loader (ESM-native TypeScript support).
//
// Usage:
//   npx cucumber-js --config cucumber.cjs                  (default profile — every E2E scenario)
//   npx cucumber-js --config cucumber.cjs --profile smoke  (smoke: happy path only)
//   npx cucumber-js --config cucumber.cjs --profile sanity (sanity: smoke + variants/state)
//   npx cucumber-js --config cucumber.cjs --profile regression (regression: every E2E scenario)
//   npx cucumber-js --config cucumber.cjs --profile ci     (CI: all + JUnit XML)
//   npx cucumber-js --config cucumber.cjs --profile changed (features changed vs the base branch: auto-detected or E2E_BASE_REF)

// TS_NODE_PROJECT must be set in the environment before running cucumber-js
// so that ts-node/esm picks up tsconfig.cucumber.json instead of tsconfig.json.
// The npm scripts set this via cross-env.
const { getChangedFeatures, toRunnerPaths, describe } = require('./scripts/changed-features.cjs');

// Scenarios that Cucumber does not run: work in progress and the ones verified at another
// level (LSPEC-12, docs/guardrails/bdd-cucumber-checklist.md).
const E2E_ONLY = 'not @wip and not @manual and not @api and not @unit and not @build';

const common = {
  import: ['tests/e2e/support/hooks.ts', 'tests/e2e/step_definitions/**/*.ts'],
  loader: ['ts-node/esm'],
  publishQuiet: true,
  // Scenarios share no state (each one launches its own browser), so they can run in
  // parallel. Serial by default; CI sets E2E_WORKERS.
  parallel: Number(process.env.E2E_WORKERS) || 0,
};

const suite = {
  ...common,
  paths: ['../../specs/features/**/*.feature'],
};

module.exports = {

  // ── Default: every E2E scenario ─────────────────────────────────────────
  default: {
    ...suite,
    tags: E2E_ONLY,
    format: [
      'progress',
      'html:tests/e2e/reports/cucumber-report.html',
      'json:tests/e2e/reports/cucumber-report.json',
    ],
  },

  // ── Smoke: fast sanity check — @smoke tagged scenarios only ─────────────
  smoke: {
    ...suite,
    tags: `@smoke and ${E2E_ONLY}`,
    format: [
      'progress',
      'html:tests/e2e/reports/smoke-report.html',
      'json:tests/e2e/reports/smoke-report.json',
    ],
  },

  // ── Sanity: smoke + variants/state — @smoke or @sanity ─────────────────────
  sanity: {
    ...suite,
    tags: `(@smoke or @sanity) and ${E2E_ONLY}`,
    format: [
      'progress',
      'html:tests/e2e/reports/sanity-report.html',
      'json:tests/e2e/reports/sanity-report.json',
    ],
  },

  // ── Regression: every run level ──────────────────────────────────────────────
  regression: {
    ...suite,
    tags: `(@smoke or @sanity or @regression) and ${E2E_ONLY}`,
    format: [
      'progress',
      'html:tests/e2e/reports/regression-report.html',
      'json:tests/e2e/reports/regression-report.json',
    ],
  },

  // ── CI: every E2E scenario with JUnit XML for GitHub Actions ────────────
  ci: {
    ...suite,
    tags: E2E_ONLY,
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
    tags: E2E_ONLY,
    format: ['progress'],             // opcional, puedes personalizar
  },

  // ── Changed: selective run of the .feature files changed vs a base ref ────
  // Getter: Cucumber only reads the requested profile, so git runs only with
  // --profile changed. Runs every E2E scenario of each changed feature,
  // whatever its run-level tag. With no changed features, `paths` stays empty
  // and Cucumber falls back to ./features/ (absent here): 0 scenarios, exit 0.
  get changed() {
    const result = getChangedFeatures();
    console.error(describe(result));
    return {
      ...common,
      paths: toRunnerPaths(result.files, result.root),
      tags: E2E_ONLY,
      format: [
        'progress',
        'html:tests/e2e/reports/changed-report.html',
        'json:tests/e2e/reports/changed-report.json',
        'junit:tests/e2e/reports/changed-junit.xml',
      ],
    };
  },

};
