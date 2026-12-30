import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

import { themeAndCsp } from './scripts/build/theme-and-csp.js';
import { xPosts } from './scripts/build/x-posts.js';
import { defaultLanguage, jobTitle, siteName, siteUrl, themeColors } from './src/config/site.js';
import { tiktokProfile, xProfile } from './src/config/social.js';
import { translations } from './src/i18n/index.js';
import { shareMetadata } from './src/i18n/id.js';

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
  plugins: [react(), xPosts, themeAndCsp],
  base: '/',
});
