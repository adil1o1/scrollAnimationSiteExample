import type { APIRoute } from 'astro';

/**
 * robots.txt
 * Vorschau (NOINDEX=true): Crawler dürfen die Seiten abrufen, damit sie das
 * noindex-Signal (Meta-Tag + X-Robots-Tag) überhaupt sehen. Ein "Disallow"
 * würde genau das verhindern und kann trotzdem zu indexierten URLs führen.
 */
export const GET: APIRoute = () =>
  new Response(
    __NOINDEX__
      ? '# Vorschau: Indexierung per noindex (Meta-Tag und HTTP-Header) gesperrt\nUser-agent: *\nAllow: /\n'
      : 'User-agent: *\nAllow: /\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
