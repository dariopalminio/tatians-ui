import '@testing-library/jest-dom';
import 'vitest-axe/extend-expect';
import { expect, afterEach } from 'vitest';
import { act, cleanup } from '@testing-library/react';
import { configureAxe } from 'vitest-axe';
import * as axeMatchers from 'vitest-axe/matchers';

expect.extend(axeMatchers);

// Web Storage for the happy-dom environment.
// Node >= 25 ships its own `localStorage` / `sessionStorage` globals, which are
// `undefined` unless Node runs with `--localstorage-file`. Vitest's happy-dom
// environment does not override globals that already exist, so those Node
// globals shadow happy-dom's storage and `localStorage.clear()` throws.
// Installing fresh in-memory happy-dom `Storage` instances works on every Node
// version (CI runs Node 18, where a `--no-experimental-webstorage` flag would be
// rejected) and never reads Node's getter, which would print an
// ExperimentalWarning.
if (typeof Storage === 'function') {
  for (const key of ['localStorage', 'sessionStorage'] as const) {
    Object.defineProperty(globalThis, key, {
      value: new Storage(),
      configurable: true,
      writable: true,
    });
  }
}

// Configure axe-core
export const axe = configureAxe({
  rules: {
    // Disable specific rules if needed
  },
});

// Flush all pending React 18 concurrent mode updates before cleanup
// Prevents "not wrapped in act()" warnings from deferred state updates during unmounting
afterEach(async () => {
  await act(async () => {});
  cleanup();
});
