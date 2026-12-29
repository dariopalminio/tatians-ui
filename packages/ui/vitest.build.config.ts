import { defineConfig } from 'vitest/config';

/** Tests of the built package: they read `dist`, so they run after the build. */
export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/package/**/*.build.ts'],
  },
});
