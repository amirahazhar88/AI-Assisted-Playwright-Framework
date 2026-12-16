// Lint rules for the UI tests. Run with `npm run lint`.
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import playwright from 'eslint-plugin-playwright';
import prettier from 'eslint-config-prettier';

export default tseslint.config(
  { ignores: ['node_modules/', 'playwright-report/', 'test-results/'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      // A missing await lets a step run after the test has already moved on.
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/await-thenable': 'error',
      // A fixture used only for its side effect (such as logging in) is renamed with a leading _.
      '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    },
  },
  // Playwright rules: no test.only, no hard waits, every test asserts something.
  { ...playwright.configs['flat/recommended'], files: ['tests/**/*.ts'] },
  // Turn off style rules that Prettier owns.
  prettier,
);
