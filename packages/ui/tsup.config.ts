import { defineConfig } from 'tsup';
import { copyFileSync } from 'fs';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  // Load only the ambient types the source uses. Without this, TypeScript picks up
  // every hoisted `@types/*`, including the empty `@types/minimatch` stub (TS2688).
  dts: { compilerOptions: { types: ['node'] } },
  clean: true,
  outDir: 'dist',
  // Bundling drops the directive of each source file, and React Server Components need it.
  banner: { js: '"use client";' },
  onSuccess: async () => {
    copyFileSync('dist/index.css', 'dist/styles.css');
  }
});
