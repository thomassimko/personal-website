module.exports = {
  '*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
  '**/*.ts?(x)': () => 'npm run build-types',
  '*.{json,css,html,md}': ['prettier --write'],
};
