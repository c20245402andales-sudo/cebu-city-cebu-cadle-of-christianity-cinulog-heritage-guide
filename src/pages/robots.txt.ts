import type { APIContext } from 'astro';

export const prerender = true;

export function GET({ site }: APIContext) {
  const directives = ['User-agent: *', 'Allow: /', 'Disallow: /api/'];
  if (site) directives.push(`Sitemap: ${new URL('/sitemap-index.xml', site).href}`);

  return new Response(`${directives.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
