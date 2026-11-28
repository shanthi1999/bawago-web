import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tseslint from 'typescript-eslint';

const layerRule = (patterns) => ['error', { patterns }];

export default tseslint.config(
  { ignores: ['dist', 'node_modules', 'coverage'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/consistent-type-imports': 'error',
      'no-restricted-imports': layerRule([
        {
          group: ['../*', '../../*', '../../../*'],
          message: 'Use the "@/" alias for cross-folder imports.',
        },
      ]),
    },
  },
  {
    files: ['src/shared/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': layerRule([
        {
          group: ['@/features/*', '@/pages/*', '@/app/*'],
          message: 'shared/ must stay domain-agnostic.',
        },
      ]),
    },
  },
  {
    files: ['src/features/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': layerRule([
        {
          group: ['@/pages/*', '@/app/*'],
          message: 'features/ cannot depend on pages/ or app/.',
        },
        {
          group: ['@/features/*/*'],
          message: 'Import other features only through their public index.',
        },
      ]),
    },
  },
  {
    files: ['src/pages/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': layerRule([
        { group: ['@/app/*'], message: 'pages/ cannot depend on app/.' },
        {
          group: ['@/features/*/*'],
          message: 'Import features only through their public index.',
        },
      ]),
    },
  },
);
