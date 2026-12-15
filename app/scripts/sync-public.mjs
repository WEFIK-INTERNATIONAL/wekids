/* The site's static files live in the repo root, next to the page that
   uses them, so index.html also opens straight off the disk. This copies
   them into app/public/, Vite's public folder, so the build serves each
   at the same URL. index.html, app.js and styles.css are not copied:
   the wekids-shell plugin in vite.config.ts reads, minifies and hashes
   those. The credits.json files and the .md credits are left behind;
   credits.html is built from the .md files instead. */
import { cpSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('../..', import.meta.url));
const out = fileURLToPath(new URL('../public', import.meta.url));

export const PUBLIC_FILES = [
  'manifest.webmanifest', '_headers', 'favicon.ico', 'apple-touch-icon.png', 'og.png',
  '404.html', 'privacy.html', 'welcome.html', 'get.html', 'get.js', 'site.css', 'doc.css', 'robots.txt', 'sitemap.xml', '.well-known',
  'icons', 'photos', 'sounds',
];

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const f of PUBLIC_FILES) {
  const from = join(root, f);
  if (!existsSync(from)) throw new Error(`sync-public: missing ${f}`);
  cpSync(from, join(out, f), {
    recursive: true,
    filter: (src) => !src.endsWith('.md') && !src.endsWith('credits.json'),
  });
}
console.log(`sync-public: ${PUBLIC_FILES.length} entries copied to app/public/`);
