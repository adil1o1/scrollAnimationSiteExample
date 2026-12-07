import { defineConfig } from 'astro/config';
import { appendFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

/**
 * Zwei Umgebungsvariablen steuern Vorschau- und Live-Build:
 *
 *   SITE_URL  Adresse, unter der die Seite läuft (für canonical/og:url)
 *   NOINDEX   'true' = Suchmaschinen aussperren (Vorschau/Demo)
 *
 * Ohne Variablen entsteht der Live-Build für www.hofhelden.net (indexierbar).
 * Der GitHub-Workflow (.github/workflows/deploy.yml) setzt beide für die Demo.
 */
const SITE_URL = process.env.SITE_URL || 'https://www.hofhelden.net';
const NOINDEX = process.env.NOINDEX === 'true';

/** Schreibt bei NOINDEX zusätzlich einen X-Robots-Tag-Header in die .htaccess. */
const noindexHeader = {
  name: 'hofhelden-noindex',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!NOINDEX) return;
      await appendFile(
        fileURLToPath(new URL('.htaccess', dir)),
        '\n# Vorschau: nicht indexieren\n<IfModule mod_headers.c>\n  Header set X-Robots-Tag "noindex, nofollow"\n</IfModule>\n',
      );
    },
  },
};

// Statischer Export: `npm run build` erzeugt den Ordner dist/,
// der 1:1 auf den Webspace (IONOS, Hostinger …) hochgeladen wird.
export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  compressHTML: true,
  build: {
    format: 'directory',
    inlineStylesheets: 'always',
  },
  integrations: [noindexHeader],
  vite: {
    define: {
      __NOINDEX__: JSON.stringify(NOINDEX),
    },
  },
});
