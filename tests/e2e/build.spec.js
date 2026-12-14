import { test, expect } from '@playwright/test';
import { createServer } from 'node:http';
import { mkdtempSync, readFileSync, writeFileSync, existsSync, statSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname, normalize } from 'node:path';

/* The production build: what the host serves from dist/. */
test.describe('production build', () => {
  test('fonts come from our own site', async ({ page }) => {
    const outside = [];
    page.on('request', (r) => {
      if (/fonts\.(googleapis|gstatic)\.com/.test(r.url())) outside.push(r.url());
    });
    await page.addInitScript(() => {
      localStorage.setItem('wekids-v1', JSON.stringify({ langs: ['en', 'bn'], lang: 'bn', chosen: true }));
    });
    await page.goto('/');
    await page.waitForFunction(() => typeof LETTERS_BY_LANG !== 'undefined');
    const loaded = await page.evaluate(async () => {
      const faces = await Promise.all([
        document.fonts.load('800 40px "Baloo Da 2"', 'অ'),
        document.fonts.load('600 40px "Baloo 2"', 'A'),
        document.fonts.load('800 40px "Baloo Bhaijaan 2"', 'ب'),
        document.fonts.load('400 40px "Andika"', 'a'),
      ]);
      return faces.map((f) => f.length);
    });
    expect(loaded, 'each family has a face for its script').toEqual([1, 1, 1, 1]);
    expect(outside, 'requests to Google Fonts').toEqual([]);
  });

  /* The worker files a page load as the offline board. Privacy and
     Credits are page loads too, and once one of them was filed as the
     board: a parent reading the credits online meant the next offline
     start opened the credits instead of the app. */
  test('the grown-up pages open offline and never replace the board', async ({ page, context, browserName }) => {
    test.skip(browserName !== 'chromium', 'Offline emulation with a service worker is reliable in Chromium');
    await page.addInitScript(() => {
      localStorage.setItem('wekids-v1', JSON.stringify({ langs: ['en'], lang: 'en', chosen: true }));
    });
    await page.goto('/');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await page.goto('/credits.html');
    await page.goto('/privacy.html');
    await context.setOffline(true);
    try {
      await page.goto('/?screen=play');
      await page.waitForFunction(() => typeof LETTERS_BY_LANG !== 'undefined');
      await expect(page.locator('#screen-play')).toBeVisible();
      await page.goto('/credits.html');
      await expect(page.locator('h1')).toHaveText('Photo and sound credits');
      await page.goto('/privacy.html');
      await expect(page.locator('h1')).toHaveText('Privacy');
    } finally {
      await context.setOffline(false);
    }
  });
});

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon',
  '.svg': 'image/svg+xml', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.woff': 'font/woff',
};

function twoReleases(oldDir, newDir) {
  let dir = oldDir;
  let down = false;
  const server = createServer((req, res) => {
    /* "No signal": the connection drops without an answer. */
    if (down) { req.socket.destroy(); return; }
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    /* Cloudflare's auto-trailing-slash. */
    if (path.endsWith('/index.html')) {
      res.writeHead(307, { location: path.slice(0, -'index.html'.length), 'cache-control': 'no-cache' }).end();
      return;
    }
    let file = normalize(join(dir, path));
    if (!file.startsWith(dir)) { res.writeHead(403).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) {
      res.writeHead(404, { 'content-type': TYPES['.html'] });
      res.end(existsSync(join(dir, '404.html')) ? readFileSync(join(dir, '404.html')) : 'Not found');
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'cache-control': 'no-cache' });
    res.end(readFileSync(file));
  });
  return {
    server,
    use(which) { dir = which === 'old' ? oldDir : newDir; },
    /* Losing the signal also drops the connections already open, as a
       tablet leaving the wifi does. Leaving them pooled and resetting
       each request on them instead trips a libsoup assertion in
       Playwright's Linux WebKit ("This is a WebKit bug"), which then
       loses the worker and the caches for the rest of the page load. */
    offline(on) {
      down = on;
      if (on) server.closeAllConnections();
    },
  };
}

/* ---------- A device that used the board before it was WeKids -----
   The same origin, opened first with the old names in place: progress
   under magnet-board-v1, a photo and Bangla download in magnet-media,
   fonts in magnet-fonts (one of them Google's), an old shell cache and
   a grown-up's recording in the kiddo-voice database. Then the WeKids
   build is served and opened once with a signal. Everything has to
   arrive under the new names, nothing twice, and the app has to open
   without a signal afterwards.

   It answers the way Cloudflare does, too. With html_handling
   "auto-trailing-slash", /index.html is a 307 to /. A worker that files
   that redirected answer as its offline page cannot use it for a page
   load: the browser refuses a redirected response for a navigation. */

test.describe('upgrade from the old names', () => {
  let site;
  let base;
  let oldDir;
  const newDir = join(process.cwd(), 'dist');

  test.beforeAll(async () => {
    /* The "old site" is only somewhere to stand on the same origin
       while the old caches are written: a bare page, and the real
       photos and sounds to fill them with. */
    oldDir = mkdtempSync(join(tmpdir(), 'wekids-old-'));
    writeFileSync(join(oldDir, 'index.html'), '<!doctype html><title>old</title><p>old</p>');
    symlinkSync(join(newDir, 'photos'), join(oldDir, 'photos'));
    symlinkSync(join(newDir, 'sounds'), join(oldDir, 'sounds'));
    site = twoReleases(oldDir, newDir);
    await new Promise((r) => site.server.listen(0, '127.0.0.1', r));
    base = `http://127.0.0.1:${site.server.address().port}`;
  });

  test.afterAll(async () => {
    if (site) await new Promise((r) => site.server.close(r));
    if (oldDir) rmSync(oldDir, { recursive: true, force: true });
  });

  test('keeps the download, the progress and the recordings, and works offline', async ({ page }, info) => {
    test.skip(!/(-chromium|-iphone-15-pro-max|-ipad-air)$/.test(info.project.name), 'Chromium, iPhone and iPad portrait');
    test.setTimeout(120000);

    const booted = async (what) => {
      await page.waitForFunction(() => typeof LETTERS_BY_LANG !== 'undefined', null, { timeout: 20000 })
        .catch(() => { throw new Error(`${what}: the app did not start (blank or unstyled page)`); });
      await expect(page.locator('.home-card[data-screen="letters"]'), what).toBeVisible();
    };
    const opensOffline = async (what, photo) => {
      site.offline(true);
      try {
        await page.reload();
        await booted(what);
        const offline = await page.evaluate(async (p) => ({
          bangla: (await document.fonts.load('800 40px "Baloo Da 2"', 'অ')).length,
          photo: (await fetch(p)).ok,
        }), photo);
        expect(offline.bangla, `${what}: Bangla font offline`).toBe(1);
        expect(offline.photo, `${what}: a downloaded photo offline`).toBe(true);
      } finally {
        site.offline(false);
      }
    };

    // 1. The device as the old board left it.
    site.use('old');
    await page.goto(`${base}/`);
    const progress = { langs: ['en', 'bn'], lang: 'bn', chosen: true, stars: 7, seen: ['LA'] };
    const urls = ['photos/cat.jpg', 'photos/dog.jpg', 'photos/apple.jpg', 'photos/lion.jpg',
      'sounds/cat.m4a', 'sounds/bangla/7.m4a', 'sounds/bangla/letters/1.m4a', 'sounds/bangla/letters/1-word.m4a'];
    await page.evaluate(async ({ p, list }) => {
      localStorage.setItem('magnet-board-v1', JSON.stringify(p));
      const media = await caches.open('magnet-media');
      await media.addAll(list.map((u) => `./${u}`));
      const fonts = await caches.open('magnet-fonts');
      await fonts.put('/assets/kept-by-upgrade-test.woff2', new Response('x', { headers: { 'content-type': 'font/woff2' } }));
      await fonts.put('https://fonts.gstatic.com/s/upgrade-test.woff2', new Response('x'));
      await (await caches.open('magnet-shell-v35')).put('./', new Response('old shell'));
      await new Promise((resolve, reject) => {
        const req = indexedDB.open('kiddo-voice', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('clips');
        req.onsuccess = () => {
          const tx = req.result.transaction('clips', 'readwrite');
          tx.objectStore('clips').put({ type: 'audio/mp4', data: new Uint8Array([1, 2, 3]).buffer }, 'en:S0');
          tx.oncomplete = () => { req.result.close(); resolve(); };
          tx.onerror = () => reject(tx.error);
        };
        req.onerror = () => reject(req.error);
      });
    }, { p: progress, list: urls });
    const before = await page.evaluate(() => caches.keys());
    expect(before).toEqual(expect.arrayContaining(['magnet-media', 'magnet-fonts', 'magnet-shell-v35']));

    // 2. WeKids on the same origin, opened once with a signal.
    site.use('new');
    const navigations = [];
    page.on('load', () => navigations.push(page.url()));
    await page.reload();
    await booted('first open as WeKids');
    await expect.poll(async () => page.evaluate(async () => {
      const reg = await navigator.serviceWorker.getRegistration();
      const names = await caches.keys();
      return reg?.active?.state === 'activated' && !!navigator.serviceWorker.controller
        && !names.some((n) => n.startsWith('magnet-'));
    }), { timeout: 60000 }).toBe(true);
    /* No reload loop: the one reload above, and nothing after it. */
    await page.waitForTimeout(1500);
    expect(navigations.length, `page loads after the upgrade: ${navigations}`).toBe(1);

    const after = await page.evaluate(async (list) => {
      const names = await caches.keys();
      const media = await caches.open('wekids-media');
      let kept = 0;
      for (const u of list) if (await media.match(`./${u}`)) kept += 1;
      const fontKeys = (await (await caches.open('wekids-fonts')).keys()).map((r) => r.url);
      const shellName = names.find((n) => /^wekids-shell-[0-9a-f]{8}$/.test(n));
      const shell = shellName ? await caches.open(shellName) : null;
      const shellRedirected = [];
      if (shell) for (const r of await shell.keys()) if ((await shell.match(r)).redirected) shellRedirected.push(r.url);
      return {
        names, kept, fontKeys, shellName, shellRedirected,
        store: JSON.parse(localStorage.getItem('wekids-v1')),
        oldStore: localStorage.getItem('magnet-board-v1'),
        stars: document.getElementById('scoreNum').textContent,
      };
    }, urls);
    expect(after.names.filter((n) => n.startsWith('magnet-')), 'old cache names left').toEqual([]);
    expect(after.shellName, `new shell cache in ${after.names}`).toBeTruthy();
    expect(after.kept, 'downloaded files carried into wekids-media').toBe(urls.length);
    expect(after.fontKeys.some((u) => u.endsWith('/assets/kept-by-upgrade-test.woff2')), 'fonts cache carried').toBe(true);
    expect(after.fontKeys.some((u) => u.includes('/assets/baloo-da-2-bengali-800')), 'new fonts cached').toBe(true);
    expect(after.fontKeys.filter((u) => !u.startsWith(base)), 'Google font copies dropped').toEqual([]);
    expect(after.shellRedirected, 'redirected answers in the shell cache').toEqual([]);
    expect(after.store).toMatchObject(progress);
    expect(after.oldStore).toBeNull();
    expect(after.stars).toBe('7');

    /* The grown-up's recording moved into wekids-voice, and the old
       database is gone. The app loaded it as one of its own clips. */
    await expect.poll(() => page.evaluate(() => ownClips.has('en:S0'))).toBe(true);
    const dbs = await page.evaluate(async () => (indexedDB.databases ? (await indexedDB.databases()).map((d) => d.name) : null));
    if (dbs) {
      expect(dbs).toContain('wekids-voice');
      expect(dbs).not.toContain('kiddo-voice');
    }

    // 3. No signal, then a signal, then none again.
    await opensOffline('first open with no signal after the upgrade', urls[0]);
    await page.reload();
    await booted('back online');
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('wekids-v1')).stars)).toBe(7);
    await opensOffline('offline again', urls[3]);
  });
});
