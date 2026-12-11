// @ts-check
import { defineConfig, envField } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

const configuredSiteUrl = process.env.SITE_URL?.trim()
  || process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const normalizedSiteUrl = configuredSiteUrl
  ? new URL(configuredSiteUrl.startsWith('http') ? configuredSiteUrl : `https://${configuredSiteUrl}`)
  : undefined;

if (normalizedSiteUrl && normalizedSiteUrl.protocol !== 'https:') {
  throw new Error('SITE_URL must use HTTPS.');
}

export default defineConfig({
  ...(normalizedSiteUrl ? {
    site: normalizedSiteUrl.origin,
    integrations: [sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/+$/, '') || '/';
        return pathname !== '/thanks' && pathname !== '/error';
      },
    })],
  } : {}),
  output: 'static',
  adapter: vercel(),
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_CC_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      RESEND_FROM_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
