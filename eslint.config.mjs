import fjellConfig from '@fjell/common-config';
import nextVitals from 'eslint-config-next/core-web-vitals';

const config = [
  ...fjellConfig,
  ...nextVitals,
  {
    rules: {
      "max-depth": "off",
      "no-undefined": "off",
      "@typescript-eslint/no-unused-vars": "off",
      'max-params': 'off',
      'max-len': 'off',
    },
  },
];

export default config;
