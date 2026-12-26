import nextVitals from 'eslint-config-next/core-web-vitals';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';

// Restores the spirit of the 2021 config (Airbnb + import order +
// unused-imports + jsx-a11y, with commented rationales) on flat config:
// Next core-web-vitals already bundles react, react-hooks, and jsx-a11y.
const eslintConfig = [
  ...nextVitals,
  {
    plugins: {
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports,
    },
    rules: {
      // Deterministic import order; no hand-maintained grouping.
      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',
      // Unused imports are errors and auto-fixable; unused locals are
      // already covered by tsconfig noUnusedLocals.
      'unused-imports/no-unused-imports': 'error',
      // props.xxx over destructuring: keeps prop usage greppable and
      // matches how this codebase has always been written.
      'react/destructuring-assignment': ['error', 'never'],
    },
  },
];

export default eslintConfig;
