import js from '@eslint/js';
import globals from 'globals';

export default [
  { ignores: ['node_modules/', '**/data/', 'coverage/'] },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.node },
    },
    rules: {
      eqeqeq: ['error', 'always'],
      'no-var': 'error',
      'prefer-const': 'error',
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', caughtErrors: 'none' }],
    },
  },
  {
    files: ['15_browser_dom/**/*.js', 'projects/expense-tracker/src/**/*.js'],
    languageOptions: { globals: { ...globals.browser } },
  },
  {
    // ES2026 globals that ESLint's environment lists may not know yet
    files: ['14_modern_js/**/*.js'],
    languageOptions: { globals: { Temporal: 'readonly', Iterator: 'readonly' } },
  },
];
