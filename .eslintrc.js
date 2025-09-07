module.exports = {
  env: {
    browser: true,
    jest: true,
  },
  extends: 'airbnb-base',
  rules: {
    'no-console': 'off',
    'linebreak-style': 'off',
    indent: ['error', 2],
    'class-methods-use-this': 'off',
  },
};
