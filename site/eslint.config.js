import js from '@eslint/js';
import globals from 'globals';
import pluginVue from 'eslint-plugin-vue';
import tseslint from 'typescript-eslint';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
    globalIgnores(['dist']),
    {
        files: ['**/*.{ts,tsx,vue}'],
        extends: [
            js.configs.recommended,
            tseslint.configs.recommended,
            pluginVue.configs['flat/recommended'],
            // Prettier owns formatting: turn off ESLint's formatting rules (vue/html-indent wants 2 spaces,
            // Prettier writes 4, and lint-fix flip-flopped between them). Rules below still apply.
            eslintConfigPrettier,
        ],
        languageOptions: {
            ecmaVersion: 2020,
            globals: globals.browser,
            parserOptions: {
                parser: tseslint.parser,
            },
        },
        rules: {
            // Force 1 attribute per line for both singleline and multiline tags
            'vue/max-attributes-per-line': [
                'error',
                {
                    singleline: { max: 1 },
                    multiline: { max: 1 },
                },
            ],
            'vue/multi-word-component-names': 'off',
        },
    },
]);
