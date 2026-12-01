// changed-features.cjs — detecta las .feature de la living spec que cambiaron respecto a una base.
// NOTE: .cjs porque apps/react-demo es "type": "module" y cucumber.cjs lo carga con require().
//
// Git es la fuente de verdad: se seleccionan las features añadidas, modificadas o renombradas
// (--diff-filter=AMR) desde el merge-base entre la base y HEAD. La comparación es contra el
// working tree, así que en local también entran los cambios sin commitear y las features nuevas
// sin trackear; en CI (working tree limpio) equivale a `git diff <base>...HEAD`.
//
// Base, por orden de prioridad:
//   1. E2E_BASE_REF, si está definida (CI la toma de github.base_ref).
//   2. Auto: la rama de integración más cercana de nivel inferior a la actual (ver BRANCH_LEVELS).
//      Ej.: feat/x creada desde epic/fundation → epic/fundation; epic/fundation → main.
//   3. origin/main, si no se puede inferir (HEAD detached o sin candidatos).
//
// Uso como CLI (lista las features detectadas):
//   node apps/react-demo/scripts/changed-features.cjs
//   E2E_BASE_REF=origin/epic/mvp node apps/react-demo/scripts/changed-features.cjs

const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const FALLBACK_BASE_REF = 'origin/main';
const FEATURE_PATHSPEC = ':(glob)specs/features/**/*.feature';
const REMOTE = 'origin';

// Jerarquía de ramas por convención de nombres (Conventional Branch). Una rama solo puede tener
// como base otra de nivel estrictamente inferior: así nunca se elige una rama hermana ni una
// rama creada después a partir de la actual.
const BRANCH_LEVELS = [
  { level: 0, pattern: /^(main|master|develop|development)$/ },
  { level: 1, pattern: /^epic\// },
];
// feat/, fix/, hotfix/, chore/, doc/ y cualquier otro nombre.
const TOPIC_LEVEL = 2;

/** Ejecuta git sin shell (portable a Windows) y devuelve stdout. */
function git(args, cwd) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
}

/** Como git(), pero devuelve null si el comando falla. */
function tryGit(args, cwd) {
  try {
    return git(args, cwd).trim();
  } catch {
    return null;
  }
}

/** Separa la salida de un comando git invocado con -z. */
function splitNul(output) {
  return output.split('\0').filter(Boolean);
}

/** Nivel jerárquico de una rama según su nombre. */
function branchLevel(name) {
  const match = BRANCH_LEVELS.find(({ pattern }) => pattern.test(name));
  return match ? match.level : TOPIC_LEVEL;
}

/**
 * Infiere la rama base de la actual: entre las ramas locales y de origin con nivel inferior,
 * la de merge-base más cercano a HEAD (menos commits propios por delante).
 *
 * @param {string} root
 * @returns {{ ref: string, ahead: number } | null}
 */
function detectParentBranch(root) {
  const current = tryGit(['symbolic-ref', '--short', '-q', 'HEAD'], root);
  if (!current) return null; // HEAD detached

  const currentLevel = branchLevel(current);
  const refs = git(
    ['for-each-ref', '--format=%(refname)', 'refs/heads', `refs/remotes/${REMOTE}`],
    root,
  )
    .split('\n')
    .filter(Boolean);

  let best = null;
  for (const refname of refs) {
    const isLocal = refname.startsWith('refs/heads/');
    const name = isLocal
      ? refname.slice('refs/heads/'.length)
      : refname.slice(`refs/remotes/${REMOTE}/`.length);
    if (name === 'HEAD' || name === current) continue;

    const level = branchLevel(name);
    if (level >= currentLevel) continue;

    const ref = isLocal ? name : `${REMOTE}/${name}`;
    const mergeBase = tryGit(['merge-base', ref, 'HEAD'], root);
    if (!mergeBase) continue; // historias no relacionadas

    const ahead = Number(git(['rev-list', '--count', `${mergeBase}..HEAD`], root).trim());
    // Más cercano gana. En empate el diff es idéntico (mismo merge-base); se muestra la rama
    // de nivel más alto (la más inmediata) y, a igual nivel, la local.
    const better =
      !best ||
      ahead < best.ahead ||
      (ahead === best.ahead && level > best.level) ||
      (ahead === best.ahead && level === best.level && isLocal && !best.isLocal);
    if (better) best = { ref, ahead, level, isLocal };
  }

  return best && { ref: best.ref, ahead: best.ahead };
}

/**
 * Ref base contra la que se calcula el diff y de dónde salió.
 *
 * @param {string} root
 * @returns {{ ref: string, source: 'E2E_BASE_REF' | 'auto' | 'default', ahead?: number }}
 */
function resolveBase(root) {
  if (process.env.E2E_BASE_REF) return { ref: process.env.E2E_BASE_REF, source: 'E2E_BASE_REF' };
  const detected = detectParentBranch(root);
  if (detected) return { ref: detected.ref, source: 'auto', ahead: detected.ahead };
  return { ref: FALLBACK_BASE_REF, source: 'default' };
}

/**
 * Features de specs/features/ añadidas, modificadas o renombradas desde el merge-base
 * entre la base y HEAD (incluye cambios locales sin commitear y archivos sin trackear).
 *
 * @param {{ base?: string, cwd?: string }} [options] `base` fuerza la ref y omite la detección.
 * @returns {{ base: string, source: string, ahead?: number, mergeBase: string, root: string, files: string[] }}
 *   `files` son rutas relativas a la raíz del repo, con separador "/".
 */
function getChangedFeatures({ base, cwd = process.cwd() } = {}) {
  const root = git(['rev-parse', '--show-toplevel'], cwd).trim();
  const resolved = base ? { ref: base, source: 'option' } : resolveBase(root);

  if (tryGit(['rev-parse', '--verify', '--quiet', `${resolved.ref}^{commit}`], root) === null) {
    const branch = resolved.ref.replace(new RegExp(`^${REMOTE}/`), '');
    throw new Error(
      `[e2e:changed] La ref base "${resolved.ref}" no existe. ` +
        `Ejecuta "git fetch ${REMOTE} ${branch}" o define E2E_BASE_REF con una ref válida.`,
    );
  }

  const mergeBase = git(['merge-base', resolved.ref, 'HEAD'], root).trim();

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

  return { base: resolved.ref, source: resolved.source, ahead: resolved.ahead, mergeBase, root, files };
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
function describe({ base, source, ahead, mergeBase, files }) {
  const origin = {
    auto: `auto: rama base más cercana, ${ahead} commit(s) por delante`,
    E2E_BASE_REF: 'E2E_BASE_REF',
    default: 'por defecto: no se pudo inferir la rama base',
    option: 'opción base',
  }[source];
  const header =
    `[e2e:changed] ${files.length} feature(s) cambiadas vs ${base} ` +
    `(${origin}; merge-base ${mergeBase.slice(0, 7)})`;
  if (files.length === 0) return `${header}: ninguna`;
  return [header, ...files.map((file) => `  - ${file}`)].join('\n');
}

module.exports = {
  FALLBACK_BASE_REF,
  branchLevel,
  detectParentBranch,
  resolveBase,
  getChangedFeatures,
  toRunnerPaths,
  describe,
};

if (require.main === module) {
  try {
    console.log(describe(getChangedFeatures()));
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
