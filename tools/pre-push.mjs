// Runs the unit tests of packages/ui related to the changes of the current branch.
// Vitest follows the import graph, so a change in Button also runs the tests of ButtonGroup.
//
// Usage:
//   node tools/pre-push.mjs          (pnpm test:related)
//   node tools/pre-push.mjs --hook   (.githooks/pre-push: reads the pushed refs from stdin)

import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const uiDir = join(root, 'packages', 'ui');
const require = createRequire(import.meta.url);
const { resolveBase } = require('../apps/react-demo/scripts/changed-features.cjs');

/** False when the push only deletes remote branches or has nothing to send. */
function pushesCommits() {
  return readFileSync(0, 'utf8')
    .split('\n')
    .filter(Boolean)
    .some((line) => !/^0+$/.test(line.split(' ')[1]));
}

/** Commit where the branch left its base, or null when the base is not available locally. */
function findMergeBase(ref) {
  try {
    return execFileSync('git', ['merge-base', ref, 'HEAD'], {
      cwd: root,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return null;
  }
}

// Git exports GIT_DIR and similar variables to its hooks. They are relative to the root, so
// they would break the git commands that Vitest runs from packages/ui.
for (const name of Object.keys(process.env)) {
  if (name.startsWith('GIT_')) delete process.env[name];
}

if (process.argv.includes('--hook') && !pushesCommits()) process.exit(0);

const { ref } = resolveBase(root);
const mergeBase = findMergeBase(ref);
const selection = mergeBase ? ['--changed', mergeBase] : [];
console.log(
  mergeBase
    ? `[test:related] Tests relacionados con los cambios desde ${ref} (${mergeBase.slice(0, 7)})`
    : `[test:related] No se encuentra la base ${ref}: se ejecutan todos los tests`,
);

const vitest = join(uiDir, 'node_modules', 'vitest', 'vitest.mjs');
const { status } = spawnSync(process.execPath, [vitest, 'run', ...selection], {
  cwd: uiDir,
  stdio: ['ignore', 'inherit', 'inherit'],
});
process.exit(status ?? 1);
