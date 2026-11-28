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
  overrides: [
    {
      // Reglas deterministas del guardrail docs/policies/test-e2e-checklist.md.
      // El id de la regla va como prefijo del mensaje para poder grepearlo en la salida.
      //
      // NOTA: `bdd-prefer-page-object-in-then` (warn en el guardrail) no puede convivir
      // aquí: no-restricted-syntax admite una única severidad por fichero, y estos
      // selectores necesitan 'error'. La variante Then queda como revisión semántica.
      files: ['tests/e2e/step_definitions/**/*.ts'],
      rules: {
        'no-restricted-syntax': [
          'error',
          // Selector ancho a propósito: casa `this.page.*` y también `this.algunPage.page.*`,
          // que atraviesa el Page Object para conducir la página igual de directamente.
          // No casa lo que el guardrail permite (`new XPage(this.page)`, `expect(this.page)`,
          // `new AxeBuilder({ page: this.xPage.page })`), donde `.page` no es el objeto de otro
          // MemberExpression.
          {
            selector:
              "CallExpression[callee.name='Given'] MemberExpression[object.property.name='page']",
            message:
              'bdd-no-page-in-given-when: un step Given no conduce la página (ni por this.page ni a través de un Page Object); delega en un método del Page Object.',
          },
          {
            selector:
              "CallExpression[callee.name='When'] MemberExpression[object.property.name='page']",
            message:
              'bdd-no-page-in-given-when: un step When no conduce la página (ni por this.page ni a través de un Page Object); delega en un método del Page Object.',
          },
          {
            selector:
              "CallExpression[callee.name='Given'] CallExpression[callee.name='expect']",
            message:
              'bdd-no-assert-in-given-when: un step Given establece precondiciones, no asserta; usa locator.waitFor() para sincronizar.',
          },
          {
            selector:
              "CallExpression[callee.name='When'] CallExpression[callee.name='expect']",
            message:
              'bdd-no-assert-in-given-when: un step When ejecuta la acción; las aserciones van en el Then.',
          },
          {
            selector:
              'CallExpression[callee.name=/^(Given|When|Then|Before|After)$/] > ArrowFunctionExpression',
            message:
              'bdd-no-arrow-steps: usa async function (this: PlaywrightWorld) — una arrow function no puede recibir el World.',
          },
          {
            selector: "Program > VariableDeclaration[kind=/^(let|var)$/]",
            message:
              'bdd-no-module-state: el estado del escenario vive en this (el World), no en variables de módulo.',
          },
          {
            selector: 'Literal[value=/^https?:\\/\\//]',
            message:
              'bdd-no-hardcoded-url: la URL base viene de tests/e2e/utils/config.ts, no literal en el step.',
          },
        ],
        'no-restricted-imports': [
          'error',
          {
            paths: [
              {
                name: '@playwright/test',
                importNames: ['test'],
                message:
                  'no-restricted-imports: el runner es cucumber-js; de @playwright/test sólo se importan chromium, expect y tipos.',
              },
            ],
          },
        ],
      },
    },
    {
      // Los Page Objects ejecutan acciones o devuelven valores; nunca assertan.
      files: ['tests/e2e/pages/**/*.ts'],
      rules: {
        'no-restricted-syntax': [
          'error',
          {
            selector: "CallExpression[callee.name='expect']",
            message:
              'bdd-no-assert-in-page-object: un Page Object no assert; devuelve el locator o el valor y assert en el Then.',
          },
        ],
      },
    },
    {
      // BeforeAll/AfterAll no reciben instancia de World: no hay page ahí.
      files: ['tests/e2e/support/**/*.ts'],
      rules: {
        'no-restricted-syntax': [
          'error',
          {
            selector:
              "CallExpression[callee.name=/^(BeforeAll|AfterAll)$/] MemberExpression[property.name='page']",
            message:
              'bdd-no-page-in-global-hooks: BeforeAll/AfterAll no tienen World, así que no existe this.page.',
          },
        ],
      },
    },
  ],
  ignorePatterns: [
    'src/',
    'dist/',
    'dist-cucumber/',
    'node_modules/',
    'tests/e2e/reports/',
    'tests/e2e/test-results/',
  ],
};
