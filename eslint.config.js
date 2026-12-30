import js from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

export default defineConfig([
  globalIgnores(['dist/', 'test-results/', 'playwright-report/', '.wrangler/']),
  js.configs.recommended,
  {
    files: ['src/**/*.{js,jsx}', 'theme.js'],
    extends: [reactHooks.configs.flat.recommended],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: { 'no-empty': ['error', { allowEmptyCatch: true }] },
  },
  {
    files: ['*.{js,mjs}', 'scripts/**/*.js', 'tests/**/*.js'],
    ignores: ['theme.js'],
    languageOptions: { globals: globals.nodeBuiltin },
  },
  {
    files: ['e2e/**/*.js', 'docs/refactor/*.mjs'],
    languageOptions: { globals: { ...globals.nodeBuiltin, ...globals.browser } },
  },
]);
