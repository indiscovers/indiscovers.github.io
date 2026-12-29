import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { formId } from './src/contact.js';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'theme-and-csp',
      transformIndexHtml(_, ctx) {
        const theme = readFileSync(new URL('./theme.js', import.meta.url), 'utf8').trim().replace(/\r\n?/g, '\n');
        const script = { tag: 'script', injectTo: 'head-prepend', children: theme };
        if (ctx.server) return [script];

        const hash = createHash('sha256').update(theme).digest('base64');
        return [
          {
            tag: 'meta',
            injectTo: 'head-prepend',
            attrs: {
              'http-equiv': 'Content-Security-Policy',
              content: `default-src 'none'; base-uri 'none'; form-action 'none'; script-src 'self' 'sha256-${hash}'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src https://formspree.io/f/${formId}`,
            },
          },
          script,
        ];
      },
    },
  ],
  base: '/',
});
