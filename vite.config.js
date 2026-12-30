import { prepareXPost } from './scripts/x-embed.js';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { formEndpoint } from './src/config/contact.js';
import {
  defaultLanguage,
  jobTitle,
  siteName,
  siteUrl,
  storageKeys,
  themeColors,
} from './src/config/site.js';
import { translations } from './src/i18n/index.js';
import { shareMetadata } from './src/i18n/id.js';
import { tiktokProfile, xProfile, xWidgetUrl } from './src/config/social.js';

export default defineConfig({
  define: {
    'import.meta.env.SITE_NAME': JSON.stringify(siteName),
    'import.meta.env.JOB_TITLE': JSON.stringify(jobTitle),
    'import.meta.env.SITE_DESCRIPTION': JSON.stringify(translations[defaultLanguage].description),
    'import.meta.env.SHARE_LOCALE': JSON.stringify(shareMetadata.locale),
    'import.meta.env.SHARE_TITLE': JSON.stringify(shareMetadata.title),
    'import.meta.env.SHARE_IMAGE_ALT': JSON.stringify(shareMetadata.imageAlt),
    'import.meta.env.SITE_URL': JSON.stringify(siteUrl),
    'import.meta.env.DEFAULT_LANGUAGE': JSON.stringify(defaultLanguage),
    'import.meta.env.THEME_COLOR': JSON.stringify(themeColors.light),
    'import.meta.env.TIKTOK_URL': JSON.stringify(tiktokProfile.url),
    'import.meta.env.X_URL': JSON.stringify(xProfile.url),
    'import.meta.env.X_HANDLE': JSON.stringify(xProfile.handle),
  },
  plugins: [
    react(),
    {
      name: 'x-posts',
      enforce: 'pre',
      transform(source, id) {
        if (!id.endsWith('/src/content/x.json')) return;
        return JSON.stringify({ posts: JSON.parse(source).posts.map(prepareXPost) });
      },
    },
    {
      name: 'theme-and-csp',
      transformIndexHtml(_, ctx) {
        const theme = readFileSync(new URL('./theme.js', import.meta.url), 'utf8')
          .trim()
          .replace('%THEME_STORAGE_KEY%', storageKeys.theme)
          .replace(/\r\n?/g, '\n');
        const script = { tag: 'script', injectTo: 'head-prepend', children: theme };
        if (ctx.server) return [script];

        const hash = createHash('sha256').update(theme).digest('base64');
        return [
          {
            tag: 'meta',
            injectTo: 'head-prepend',
            attrs: {
              'http-equiv': 'Content-Security-Policy',
              content: `default-src 'none'; base-uri 'none'; form-action 'none'; script-src 'self' 'sha256-${hash}'; frame-src ${xWidgetUrl}; style-src 'self'; img-src 'self'; font-src 'self'; connect-src ${formEndpoint}`,
            },
          },
          script,
        ];
      },
    },
  ],
  base: '/',
});
