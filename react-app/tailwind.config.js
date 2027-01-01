import { heroui } from '@heroui/react';

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
    './node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
    './node_modules/@heroui/react/node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: { extend: {} },
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            primary: { DEFAULT: '#631906', foreground: '#ffffff' },
            background: '#ffffff',
            foreground: '#28211e',
            divider: '#d9b8aa',
          },
        },
      },
    }),
  ],
};

