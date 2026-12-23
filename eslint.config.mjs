import nextVitals from 'eslint-config-next/core-web-vitals';

const eslintConfig = [
  ...nextVitals,
  {
    rules: {
      // Plain <img> is intentional: images are static files in public/
      // and this site is a static export with no image optimizer server.
      '@next/next/no-img-element': 'off',
    },
  },
];

export default eslintConfig;
