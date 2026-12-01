// changed-features.cjs — detecta las .feature de la living spec que cambiaron respecto a una base.
// NOTE: .cjs porque apps/react-demo es "type": "module" y cucumber.cjs lo carga con require().
//
// Git es la fuente de verdad: se seleccionan las features añadidas, modificadas o renombradas
// (--diff-filter=AMR) desde el merge-base entre la base y HEAD. La comparación es contra el
// working tree, así que en local también entran los cambios sin commitear y las features nuevas
// sin trackear; en CI (working tree limpio) equivale a `git diff <base>...HEAD`.
//
// Base: E2E_BASE_REF (p. ej. origin/main). En CI se deriva de github.base_ref.
//
// Uso como CLI (lista las features detectadas):
//   node apps/react-demo/scripts/changed-features.cjs
//   E2E_BASE_REF=origin/epic/mvp node apps/react-demo/scripts/changed-features.cjs

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const DEFAULT_BASE_REF = 'origin/main';
const FEATURE_PATHSPEC = ':(glob)specs/features/**/*.feature';

/** Ejecuta git sin shell (portable a Windows) y devuelve stdout. */
function git(args, cwd) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

/** Separa la salida de un comando git invocado con -z. */
function splitNul(output) {
  return output.split('\0').filter(Boolean);
}

/** Ref base contra la que se calcula el diff. */
function resolveBaseRef() {
  return process.env.E2E_BASE_REF || DEFAULT_BASE_REF;
}

/**
 * Features de specs/features/ añadidas, modificadas o renombradas desde el merge-base
 * entre `base` y HEAD (incluye cambios locales sin commitear y archivos sin trackear).
 *
 * @param {{ base?: string, cwd?: string }} [options]
 * @returns {{ base: string, mergeBase: string, root: string, files: string[] }}
 *   `files` son rutas relativas a la raíz del repo, con separador "/".
 */
function getChangedFeatures({ base = resolveBaseRef(), cwd = process.cwd() } = {}) {
  const root = git(['rev-parse', '--show-toplevel'], cwd).trim();

  try {
    git(['rev-parse', '--verify', '--quiet', `${base}^{commit}`], root);
  } catch {
    const branch = base.replace(/^origin\//, '');
    throw new Error(
      `[e2e:changed] La ref base "${base}" no existe. ` +
        `Ejecuta "git fetch origin ${branch}" o define E2E_BASE_REF con una ref válida.`,
    );
  }

  const mergeBase = git(['merge-base', base, 'HEAD'], root).trim();

  const changed = splitNul(
    git(['diff', '--name-only', '-z', '--diff-filter=AMR', mergeBase, '--', FEATURE_PATHSPEC], root),
  );
  const untracked = splitNul(
    git(['ls-files', '--others', '--exclude-standard', '-z', '--', FEATURE_PATHSPEC], root),
  );

  const files = [...new Set([...changed, ...untracked])]
    .map((file) => file.replace(/\\/g, '/'))
    .filter((file) => fs.existsSync(path.join(root, file)))
    .sort();

  return { base, mergeBase, root, files };
}

/**
 * Convierte rutas relativas a la raíz del repo en rutas relativas al cwd del runner.
 * Cucumber interpreta `paths` como glob: en Windows "\" actuaría como escape, por eso se
 * normaliza a "/".
 *
 * @param {string[]} files
 * @param {string} root
 * @param {string} [cwd]
 * @returns {string[]}
 */
function toRunnerPaths(files, root, cwd = process.cwd()) {
  return files.map((file) => path.relative(cwd, path.join(root, file)).replace(/\\/g, '/'));
}

/** Texto legible con el resultado de la detección. */
function describe({ base, mergeBase, files }) {
  const header = `[e2e:changed] ${files.length} feature(s) cambiadas vs ${base} (merge-base ${mergeBase.slice(0, 7)})`;
  if (files.length === 0) return `${header}: ninguna`;
  return [header, ...files.map((file) => `  - ${file}`)].join('\n');
}

module.exports = { DEFAULT_BASE_REF, resolveBaseRef, getChangedFeatures, toRunnerPaths, describe };

if (require.main === module) {
  try {
    console.log(describe(getChangedFeatures()));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
