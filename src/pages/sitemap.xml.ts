import type { APIRoute } from 'astro';
import { SITE_URL, defaultLocale, locales, pagePaths } from '../config';

// Hand-written sitemap with hreflang alternates (no extra dependency).
export const GET: APIRoute = () => {
  const abs = (path: string) => new URL(path, SITE_URL).href;
  const urls = Object.values(pagePaths).flatMap((paths) =>
    locales.map((locale) => {
      const alternates = [
        ...locales.map(
          (l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(paths[l])}"/>`,
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(paths[defaultLocale])}"/>`,
      ].join('\n');
      return `  <url>\n    <loc>${abs(paths[locale])}</loc>\n${alternates}\n  </url>`;
    }),
  );
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
