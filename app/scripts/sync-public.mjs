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
  '404.html', 'privacy.html', 'welcome.html', 'get.html', 'get.js', 'first.js', 'welcome.js', 'site.css', 'doc.css', 'robots.txt', 'sitemap.xml', '.well-known',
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
/* The welcome page's scrolling: Lenis (MIT) and GSAP with ScrollTrigger
   (GSAP's no-charge standard licence), served from this site like
   everything else, since the page may load nothing from anywhere else. */
const VENDOR = {
  'lenis.min.js': 'lenis/dist/lenis.min.js',
  'gsap.min.js': 'gsap/dist/gsap.min.js',
  'ScrollTrigger.min.js': 'gsap/dist/ScrollTrigger.min.js',
};
mkdirSync(join(out, 'vendor'), { recursive: true });
for (const [name, from] of Object.entries(VENDOR)) {
  cpSync(fileURLToPath(new URL(`../node_modules/${from}`, import.meta.url)), join(out, 'vendor', name));
}
console.log(`sync-public: ${PUBLIC_FILES.length} entries and ${Object.keys(VENDOR).length} vendor scripts copied to app/public/`);
