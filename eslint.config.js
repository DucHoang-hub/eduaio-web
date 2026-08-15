import js from '@eslint/js';
import { globalIgnores } from 'eslint/config';
import importPlugin from 'eslint-plugin-import';
import prettierPlugin from 'eslint-plugin-prettier';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import globals from 'globals';
import tseslint from 'typescript-eslint';

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}', '*.config.{ts,js}', '*.{ts,js}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat['recommended-latest'],
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      prettier: prettierPlugin,
      import: importPlugin,
      'simple-import-sort': simpleImportSort,
    },
    rules: {
      // Prettier integration
      'prettier/prettier': 'error',

      // eslint
      '@typescript-eslint/indent': 'off',
      indent: 'off',
      quotes: 'off',
      semi: 'off',
      'comma-dangle': 'off',
      'max-len': 'off',
      'object-curly-spacing': 'off',
      'array-bracket-spacing': 'off',

      'no-console': ['warn', { allow: ['warn', 'error'] }],

      // import
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            // React
            ['^react$', '^react-dom$', '^react-router', '^react-router-dom'],

            // Third-party
            ['^@?\\w'],

            // Shared
            [
              '^@/components',
              '^@/hooks',
              '^@/layouts',
              '^@/utils',
              '^@/configs',
              '^@/constants',
              '^@/types',
              '^@/assets',
            ],

            // Features
            ['^@/features'],

            // Styles
            ['^.+\\.(css|scss|sass|less)$'],

            // Relative
            ['^\\.'],
          ],
        },
      ],

      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': 'error',

      'import/no-duplicates': 'error',
      'import/first': 'error',
      'import/newline-after-import': [
        'error',
        {
          count: 1,
        },
      ],
    },
  },
]);
