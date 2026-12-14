import js from '@eslint/js'
import prettierRecommended from 'eslint-plugin-prettier/recommended'
import simpleImportSort from 'eslint-plugin-simple-import-sort'
import unusedImports from 'eslint-plugin-unused-imports'
import vue from 'eslint-plugin-vue'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  {
    ignores: ['docs/.vitepress/dist', 'docs/.vitepress/cache'],
  },

  js.configs.recommended,
  tseslint.configs.recommended,
  vue.configs['flat/recommended'],

  {
    files: ['**/*.{ts,mts,js,mjs,vue}'],

    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: ['.vue'],
      },
    },

    plugins: {
      'unused-imports': unusedImports,
      'simple-import-sort': simpleImportSort,
    },

    rules: {
      // The build uses console.warn to flag posts that need fixing,
      // such as a missing excerpt.
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      // Theme components such as Tags and Comment do not clash with HTML elements.
      'vue/multi-word-component-names': 'off',
      '@typescript-eslint/no-explicit-any': 'warn',

      // unused-imports reports unused variables too,
      // so the TypeScript rule would report them twice.
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],

      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^node:'],
            // Packages
            ['^@?\\w'],
            // Side-effect imports, such as CSS files.
            ['^\\u0000'],
            // Parent imports. Put `..` last.
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            // Other relative imports. Put same-folder imports and `.` last.
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
    },
  },

  prettierRecommended,

  // After Prettier's config, which turns `curly` off.
  // The `all` option does not clash with Prettier.
  {
    rules: {
      curly: ['error', 'all'],
    },
  },
)
