import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { formEndpoint } from '../../src/config/contact.js';
import { siteUrl, storageKeys } from '../../src/config/site.js';
import { xWidgetUrl } from '../../src/config/social.js';

function contentSecurityPolicy(theme) {
  const hash = createHash('sha256').update(theme).digest('base64');
  // Cloudflare can append a version segment to the beacon script URL.
  const beacon = 'https://static.cloudflareinsights.com/beacon.min.js';
  const rum = new URL('/cdn-cgi/rum', siteUrl).href;
  return [
    "default-src 'none'",
    "base-uri 'none'",
    "form-action 'none'",
    `script-src 'self' 'sha256-${hash}' ${beacon} ${beacon}/`,
    `frame-src ${xWidgetUrl}`,
    "style-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    `connect-src ${formEndpoint} ${rum}`,
  ].join('; ');
}

export const themeAndCsp = {
  name: 'theme-and-csp',
  transformIndexHtml(_, ctx) {
    // Hash the exact inline script after normalizing Windows line endings.
    const theme = readFileSync(new URL('../../src/theme.js', import.meta.url), 'utf8')
      .trim()
      .replace('%THEME_STORAGE_KEY%', storageKeys.theme)
      .replace(/\r\n?/g, '\n');
    const script = { tag: 'script', injectTo: 'head-prepend', children: theme };
    if (ctx.server) return [script];

    return [
      {
        tag: 'meta',
        injectTo: 'head-prepend',
        attrs: {
          'http-equiv': 'Content-Security-Policy',
          content: contentSecurityPolicy(theme),
        },
      },
      script,
    ];
  },
};
