/** @type {import("stylelint").Config} */
export default {
    extends: ['stylelint-config-standard'],
    plugins: ['stylelint-use-nesting'],
    overrides: [
        {
            // Lint <style> blocks in Vue SFCs too
            files: ['**/*.vue'],
            customSyntax: 'postcss-html',
            rules: {
                // Vue's scoped-style helpers
                'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['deep', 'global', 'slotted'] }],
            },
        },
    ],
    ignoreFiles: ['dist/**', 'node_modules/**', 'public/**', 'src/assets/**'],
    rules: {
        'declaration-no-important': true,
        // Nest `.a:hover`, `.a .b`, etc. inside `.a { }` with `&`
        'csstools/use-nesting': 'always',

        'color-function-notation': null,
        'alpha-value-notation': null,
        'color-function-alias-notation': null,
        'import-notation': null,
        'media-feature-range-notation': null,
        'keyframes-name-pattern': null,
        'at-rule-no-unknown': null,
        'no-duplicate-selectors': null,
        'color-hex-length': null,
        // Fights nesting: flags a base rule placed after a nested/hover variant of it
        'no-descending-specificity': null,
    },
};
