import '@testing-library/jest-dom';
import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import { configureAxe } from 'vitest-axe';

// Configure axe-core
export const axe = configureAxe({
  rules: {
    // Disable specific rules if needed
  },
});

// Cleanup after each test
afterEach(() => {
  cleanup();
});
