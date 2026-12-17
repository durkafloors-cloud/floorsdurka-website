import type { APIRoute } from 'astro';
import { navigation } from '../content';

export const GET: APIRoute = ({ site }) => {
  const urls = import.meta.env.PUBLIC_SITE_RELEASE === 'true'
    ? navigation
        .filter(({ href }) => !href.includes('#'))
        .map(({ href }) => `  <url><loc>${new URL(href, site)}</loc></url>`)
        .join('\n')
    : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
