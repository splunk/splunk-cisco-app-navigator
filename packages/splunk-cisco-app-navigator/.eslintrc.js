module.exports = {
    extends: '@splunk/eslint-config/browser-prettier',
    overrides: [
        {
            files: ['src/main/webapp/pages/products/index.jsx'],
            rules: {
                camelcase: 'off',
                'react/prop-types': 'off',
            },
        },
        {
            files: [
                'src/main/webapp/common/render.jsx',
                'src/main/webapp/common/shellTheme.js',
                'src/main/webapp/pages/products/index.jsx',
                'src/main/webapp/pages/products/render.jsx',
                'src/main/webapp/pages/user_guide/index.jsx',
            ],
            rules: {
                'import/no-extraneous-dependencies': ['error', {
                    devDependencies: true,
                    optionalDependencies: false,
                }],
            },
        },
    ],
};
