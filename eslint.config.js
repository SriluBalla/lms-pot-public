import js from '@eslint/js';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';

const focusUnused = process.env.LINT_SCOPE === 'unused'

export default [
  { ignores: ['dist'] },
  {
    files: ['**/*.{test,spec}.{js,jsx,ts,tsx}'],
    rules: {
      // 🛑 CRITICAL FIX: Disable the rule that automatically deletes imports in test files
      'unused-imports/no-unused-imports': 'off', 
      
      // OPTIONAL: If 'no-unused-vars' is also causing issues within tests, turn it off or relax it.
      'no-unused-vars': 'off', 
      
      // Ensure that imports required for mocking are not considered errors
      'import/no-extraneous-dependencies': 'off',
    },
    // --- Configuration for React ---
    settings: {
      react: { 
        version: 'detect' // Automatically detect the version of React installed
      },
    },
    // -------------------------------

    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    plugins: {
      ...(focusUnused ? { 'unused-imports': unusedImports } : {
        // ADDED core react plugin for standard rules
        'react': react, 
        'react-hooks': reactHooks,
        'react-refresh': reactRefresh,
        'unused-imports': unusedImports,
      }),
    },
    rules: focusUnused
      ? {
          // Focus mode: only unused imports/vars
          'no-unused-vars': 'off',
          // Keep these for modern JSX
          'react/react-in-jsx-scope': 'off', 
          'react/jsx-uses-react': 'off',
          
          'unused-imports/no-unused-imports': 'error', // 🔧 autofix removes unused imports
          'unused-imports/no-unused-vars': [
            'warn',
            { args: 'none', ignoreRestSiblings: true },
          ],
        }
      : {
          // Your normal rules
          ...js.configs.recommended.rules,
          ...react.configs.recommended.rules, // ADDED: Imports recommended base rules for React
          ...reactHooks.configs.recommended.rules,
          
          // OVERRIDES for modern React JSX runtime
          'react/react-in-jsx-scope': 'off', // Required for React 17+
          'react/jsx-uses-react': 'off',     // Required for React 17+
          
          // Enforce prop-types checks, as you have the package installed
          'react/prop-types': 'error',

          'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
          'react-refresh/only-export-components': [
            'warn',
            { allowConstantExport: true },
          ],
          
          // (Optional) keep plugin available but off in normal mode
          'unused-imports/no-unused-imports': 'off',
          'unused-imports/no-unused-vars': 'off',
        },
  },
]