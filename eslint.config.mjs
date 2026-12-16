import { configs as storybookConfigs } from 'eslint-plugin-storybook';
import nextVitals from 'eslint-config-next/core-web-vitals';
import { defineConfig, globalIgnores } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';

export default defineConfig([
  ...nextVitals,
  ...storybookConfigs['flat/recommended'],
  globalIgnores(['dist/**', 'storybook-static/**', 'playwright/.cache/**', 'test-results/**', 'playwright-report/**']),
  {
    plugins: { '@stylistic': stylistic },
    rules: {
      'no-trailing-spaces': 'error',
      'max-len': ['error', { code: 150, comments: 100 }],
      'react/jsx-max-props-per-line': ['error', { maximum: { single: 2, multi: 1 } }],
      'react/jsx-props-no-multi-spaces': 'error',
      'react/jsx-wrap-multilines': 'error',
      semi: ['error', 'always'],
      indent: ['error', 2],
      quotes: ['error', 'single'],
      'jsx-quotes': ['error', 'prefer-double'],
      'comma-dangle': ['error', 'never'],
      'import/no-unresolved': 'error',
      'import/namespace': 'error',
      'import/default': 'error',
      'import/export': 'error',
      'import/no-named-as-default': 'warn',
      'import/no-named-as-default-member': 'warn',
      'import/no-duplicates': 'warn',
      'import/no-absolute-path': 'error',
      'import/order': ['warn', {
        groups: ['builtin', 'external', 'internal', ['parent', 'sibling'], 'index', 'unknown'],
        'newlines-between': 'always',
        alphabetize: { order: 'desc', caseInsensitive: true }
      }],
      'react/function-component-definition': ['error', { namedComponents: 'function-declaration' }],
      'no-var': 'error',
      'prefer-const': 'error',
      'no-extra-semi': 'error',
      'no-unused-vars': 'error',
      '@stylistic/jsx-curly-spacing': ['error', { when: 'never', children: true }],
      'jsx-a11y/click-events-have-key-events': 'off',
      'jsx-a11y/no-static-element-interactions': 'off',
      'jsx-a11y/anchor-is-valid': ['error', {
        components: ['next/link'],
        specialLink: ['hrefLeft', 'hrefRight'],
        aspects: ['invalidHref', 'preferButton']
      }]
    }
  },
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      'no-unused-vars': 'off',
      '@typescript-eslint/no-unused-vars': 'error'
    }
  }
]);
