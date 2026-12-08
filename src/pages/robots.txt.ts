import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const rules = import.meta.env.PUBLIC_SITE_RELEASE === 'true'
    ? `User-agent: *\nAllow: /\nSitemap: ${new URL('/sitemap.xml', site)}\n`
    : 'User-agent: *\nDisallow: /\n';
  return new Response(rules, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
