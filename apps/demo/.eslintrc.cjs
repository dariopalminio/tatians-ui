module.exports = {
  root: true,
  env: {
    node: true,
    es2022: true,
  },
  parser: '@typescript-eslint/parser',
  parserOptions: {
    project: './tsconfig.cucumber.json',
    tsconfigRootDir: __dirname,
  },
  plugins: ['@typescript-eslint'],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
  ],
  rules: {
    // Atrapa promesas sin await — crítico en step definitions de Playwright
    '@typescript-eslint/no-floating-promises': 'error',
    // Prohíbe hacer await de valores que no son thenables
    '@typescript-eslint/await-thenable': 'error',
    '@typescript-eslint/no-explicit-any': 'warn',
    // Permite this: PlaywrightWorld como parámetro en funciones de step definitions
    '@typescript-eslint/no-this-alias': 'off',
    // Permite parámetros prefijados con _ (convención TypeScript para intencionalmente no usados)
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
  },
  ignorePatterns: [
    'src/',
    'dist/',
    'dist-cucumber/',
    'node_modules/',
    'tests/e2e/reports/',
    'tests/e2e/test-results/',
  ],
};
