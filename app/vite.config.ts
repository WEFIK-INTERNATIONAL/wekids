import { defineConfig, minify, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { creditsPage } from './scripts/credits.mjs';

const repoRoot = fileURLToPath(new URL('..', import.meta.url));
const { version } = JSON.parse(readFileSync(`${repoRoot}package.json`, 'utf8')) as { version: string };

/* The page is index.html from the repo root, read fresh on every run,
   with four changes:
   - the Google Fonts links go; src/main.css brings our own copies;
   - styles.css becomes src/main.css, which Vite bundles and hashes;
   - app.js becomes /assets/app-<hash>.js, minified. It stays a classic
     script rather than a module, because its top-level names (state,
     byId, mediaUrls, …) are what the end-to-end tests read. In dev it
     is served straight from the repo root, so a reload shows an edit;
   - "dev" in the grown-ups panel becomes the release's version.
   It also emits credits.html, built from the two CREDITS.md files. */
function shell(): Plugin {
  let isBuild = false;
  let scriptName = '';
  return {
    name: 'wekids-shell',
    configResolved(c) { isBuild = c.command === 'build'; },
    async buildStart() {
      if (!isBuild) return;
      const source = readFileSync(`${repoRoot}app.js`, 'utf8');
      /* Top-level names are kept: mangling them would break the tests,
         and the comments are most of the saving anyway. */
      const { code, errors } = await minify('app.js', source, {
        compress: true, mangle: { toplevel: false }, module: false,
      });
      if (errors.length) throw new Error(`wekids-shell: app.js did not minify: ${errors[0]?.message}`);
      const hash = createHash('sha256').update(code).digest('hex').slice(0, 8);
      scriptName = `assets/app-${hash}.js`;
      this.emitFile({ type: 'asset', fileName: scriptName, source: code });
      this.emitFile({ type: 'asset', fileName: 'credits.html', source: creditsPage(repoRoot, version) });
    },
    transformIndexHtml: {
      order: 'pre',
      handler() {
        let html = readFileSync(`${repoRoot}index.html`, 'utf8');
        const swap = (re: RegExp, to: string, what: string) => {
          if (!re.test(html)) throw new Error(`wekids-shell: ${what} not found in index.html`);
          html = html.replace(re, to);
        };
        swap(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">\s*/, '', 'fonts preconnect');
        swap(/<link rel="preconnect" href="https:\/\/fonts\.gstatic\.com" crossorigin>\s*/, '', 'fonts preconnect');
        swap(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]*" rel="stylesheet">/, '', 'Google Fonts link');
        swap(/<link rel="stylesheet" href="styles\.css">/, '<link rel="stylesheet" href="/src/main.css">', 'styles.css link');
        swap(/<script src="app\.js"><\/script>/,
          isBuild ? `<script src="/${scriptName}"></script>` : `<script src="/@fs${repoRoot}app.js"></script>`,
          'app.js script');
        swap(/<span id="appVersion">dev<\/span>/, `<span id="appVersion">${version}</span>`, 'version');
        return html;
      },
    },
  };
}

export default defineConfig({
  plugins: [
    shell(),
    VitePWA({
      /* Our own worker, published as /sw.js. */
      strategies: 'injectManifest',
      srcDir: 'src',
      filename: 'sw.ts',
      injectRegister: false,
      manifest: false,
      injectManifest: {
        globPatterns: [
          'index.html',
          'first.js',
          'assets/*.{js,css}',
          /* The scripts the app writes in. latin-ext, Vietnamese and the rest stay
             on the server and come only if a page ever needs them. */
          'assets/*-{latin,bengali,arabic}-[0-9]*.woff2',
          'manifest.webmanifest',
          'icons/wekids-192.png',
          'icons/wekids-512.png',
          'icons/wekids-96.png',
          'icons/wekids-favicon-32.png',
          'icons/wekids.svg',
          'apple-touch-icon.png',
          /* The two grown-up pages, so they open without a signal too. */
          'privacy.html',
          'credits.html',
          'doc.css',
        ],
        /* app.js and the hashed assets are named after their contents. */
        dontCacheBustURLsMatching: /^assets\//,
      },
    }),
  ],
  /* Filled from the repo root by scripts/sync-public.mjs. */
  publicDir: 'public',
  /* A missing file is a 404, never the app: a missing sound answered
     with index.html would be filed by the worker as that sound. */
  appType: 'mpa',
  server: { fs: { allow: ['..'] } },
  build: {
    /* The repo root's dist/ is what the host serves. */
    outDir: '../dist',
    emptyOutDir: true,
    /* Small inline fonts would dodge the font cache; keep them as files. */
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
  },
  preview: { port: 4181, strictPort: true },
});
