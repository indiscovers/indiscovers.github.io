import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { formId } from './src/contact.js';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'production-csp',
      apply: 'build',
      transformIndexHtml() {
        return [
          {
            tag: 'meta',
            injectTo: 'head-prepend',
            attrs: {
              'http-equiv': 'Content-Security-Policy',
              content: `default-src 'none'; base-uri 'none'; form-action 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src https://formspree.io/f/${formId}`,
            },
          },
        ];
      },
    },
  ],
  base: '/',
});
