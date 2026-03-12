import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import importPlugin from 'eslint-plugin-import'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  /* Ignore build output */
  globalIgnores(['dist']),

  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    plugins: {
      import: importPlugin,
    },

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },

    rules: {
      /* -----------------------------
         React & Hooks Discipline
      ------------------------------ */
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      /* -----------------------------
         Architecture Protection
      ------------------------------ */
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['../features/*'],
              message:
                'Do not import business logic directly into components or pages.',
            },
            {
              group: ['../integrations/*'],
              message:
                'Integrations must be accessed via services or adapters only.',
            },
          ],
        },
      ],

      /* -----------------------------
         Code Quality (Soft rules)
      ------------------------------ */
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'prefer-const': 'error',

      /* -----------------------------
         Import Hygiene
      ------------------------------ */
      'import/no-duplicates': 'error',
    },
  },
])