module.exports = {
  plugins: [
    'babel-plugin-dev-expression',
    [
      'transform-define',
      {
        // Leave process.env.NODE_ENV for the consumer's runtime or bundler.
        RECHARTS_PUBLISHED: true,
      },
    ],
  ],
  presets: [
    [
      '@babel/preset-env',
      {
        modules: false,
        targets: {
          browsers: 'supports es6-module',
        },
      },
    ],
    '@babel/preset-react',
    '@babel/preset-typescript',
  ],
  env: {
    commonjs: {
      plugins: [
        [
          '@babel/plugin-transform-modules-commonjs',
          {
            loose: false,
          },
        ],
      ],
    },
  },
};
