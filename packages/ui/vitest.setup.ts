import '@testing-library/jest-dom';
import 'vitest-axe/extend-expect';
import { expect, afterEach } from 'vitest';
import { act, cleanup } from '@testing-library/react';
import { configureAxe } from 'vitest-axe';
import * as axeMatchers from 'vitest-axe/matchers';

expect.extend(axeMatchers);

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
