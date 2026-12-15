/* ============================================================
   Draws every shipped image from the sources in this folder.

     npm run brand                 icons, favicons, Apple icon, og.png
     npm run brand -- shots URL    the install-sheet screenshots, taken
                                   from a running build (npm run preview)
     npm run brand -- tour URL     the welcome page's phone tour frames
     npm run brand -- splash       the iPhone and iPad launch images, and
                                   their <link> tags in index.html

   Headless Chromium from the project's own Playwright, so it runs the
   same on Linux, macOS and CI — no sips, no Inkscape, no ImageMagick.

   Sources:
     wekids-mark.svg        the symbol: launcher, PWA and Apple icons
     wekids-favicon.svg     one tile and the W, for 16–64 px
     wekids-monochrome.svg  one colour, for Android themed icons
     wekids-logo*.svg       the lockup, for documents and the og card
     og.html                the 1200×630 social card

   Everything lands under new file names (icons/wekids-*), because
   /icons/* is served immutable for a year: a redraw must be a new URL.
   ============================================================ */
import { chromium } from '@playwright/test';
import { readFileSync, writeFileSync, copyFileSync, rmSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const src = (name) => readFileSync(join(root, 'brand', name), 'utf8');

/* The sizes Chrome, Edge, Samsung Internet and the Windows/macOS
   installers pick from. 192 and 512 are the two Chrome requires. */
const ANY = [48, 72, 96, 128, 144, 152, 192, 256, 384, 512];
const MASKABLE = [192, 512];

/* An SVG drawn into a size×size box, `fill` of the box (the rest is
   padding), on `bg`. Maskable icons keep the symbol inside the 80%
   safe circle Android crops to: the mark's own bounding box is about
   80% of its 512 grid, so at 70% its corners stay inside. */
const page = (svg, size, { bg = 'transparent', fill = 1 } = {}) => `<!DOCTYPE html>
<html><body style="margin:0;width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg}">
<div style="width:${size * fill}px;height:${size * fill}px">${svg.replace('<svg ', '<svg width="100%" height="100%" ')}</div>
</body></html>`;

async function shoot(tab, html, size, out) {
  await tab.setViewportSize({ width: size, height: size });
  await tab.setContent(html);
  await tab.screenshot({ path: join(root, out), omitBackground: true });
  console.log(`  ${out}`);
}

async function icons(browser) {
  const tab = await browser.newPage();
  const mark = src('wekids-mark.svg');
  const fav = src('wekids-favicon.svg');

  for (const s of ANY) await shoot(tab, page(mark, s), s, `icons/wekids-${s}.png`);
  for (const s of MASKABLE) {
    await shoot(tab, page(mark, s, { bg: '#FFFFFF', fill: 0.7 }), s, `icons/wekids-maskable-${s}.png`);
  }
  await shoot(tab, page(src('wekids-monochrome.svg'), 512, { fill: 0.7 }), 512, 'icons/wekids-monochrome-512.png');

  /* iOS fills a transparent pixel with black and rounds the corners
     itself, so the Apple icon is opaque and a little padded. */
  await shoot(tab, page(mark, 180, { bg: '#FFFFFF', fill: 0.86 }), 180, 'apple-touch-icon.png');

  for (const s of [32, 64]) await shoot(tab, page(fav, s), s, `icons/wekids-favicon-${s}.png`);
  copyFileSync(join(root, 'brand/wekids-favicon.svg'), join(root, 'icons/wekids.svg'));
  console.log('  icons/wekids.svg');

  /* The path every browser and unfurler asks for on its own. */
  const tmp16 = join(tmpdir(), 'wekids-fav-16.png');
  const tmp48 = join(tmpdir(), 'wekids-fav-48.png');
  await tab.setViewportSize({ width: 16, height: 16 });
  await tab.setContent(page(fav, 16));
  await tab.screenshot({ path: tmp16, omitBackground: true });
  await tab.setViewportSize({ width: 48, height: 48 });
  await tab.setContent(page(fav, 48));
  await tab.screenshot({ path: tmp48, omitBackground: true });
  execFileSync('node', [join(root, 'brand/ico.mjs'), join(root, 'favicon.ico'),
    tmp16, join(root, 'icons/wekids-favicon-32.png'), tmp48], { stdio: 'inherit' });
  rmSync(tmp16);
  rmSync(tmp48);

  /* Android 13+ themed icons: the launcher tints this one-colour layer
     to the wallpaper. 108dp per density; the symbol sits well inside
     the 66dp circle every launcher mask keeps. Bubblewrap draws the
     other launcher icons; it does not draw this one. */
  const DENSITIES = { mdpi: 108, hdpi: 162, xhdpi: 216, xxhdpi: 324, xxxhdpi: 432 };
  for (const [d, s] of Object.entries(DENSITIES)) {
    await shoot(tab, page(src('wekids-monochrome.svg'), s, { fill: 0.58 }), s,
      `android/app/src/main/res/mipmap-${d}/ic_monochrome.png`);
  }

  /* The social card. Opened from disk so its relative font, logo and
     photo URLs resolve against this folder. */
  await tab.setViewportSize({ width: 1200, height: 630 });
  await tab.goto(`file://${join(root, 'brand/og.html')}`);
  await tab.evaluate(() => document.fonts.ready);
  await tab.screenshot({ path: join(root, 'og.png') });
  console.log('  og.png');
}

/* The install sheet shows these beside the icon. They are the real
   app: a fresh profile would open on "Which languages?", so the save
   is seeded with all five switched on and the question answered. */
async function shots(browser, base) {
  /* New names whenever they change: /icons/ is cached for a year. */
  const jobs = [
    { path: '/', w: 412, h: 915, scale: 2, mobile: true, out: 'icons/shot3-phone-home.jpg' },
    { path: '/?screen=map', w: 412, h: 915, scale: 2, mobile: true, out: 'icons/shot3-phone-journey.jpg' },
    { path: '/?screen=reading', w: 412, h: 915, scale: 2, mobile: true, out: 'icons/shot3-phone-games.jpg' },
    { path: '/', w: 1280, h: 800, scale: 1, mobile: false, out: 'icons/shot3-wide.jpg' },
  ];
  for (const job of jobs) {
    const ctx = await browser.newContext({
      viewport: { width: job.w, height: job.h },
      deviceScaleFactor: job.scale,
      isMobile: job.mobile,
      hasTouch: job.mobile,
      serviceWorkers: 'block',
    });
    /* A board a few days in: a world finished, an egg half full. */
    await ctx.addInitScript(() => {
      localStorage.setItem('wekids-v1', JSON.stringify({
        langs: ['en', 'bn', 'es', 'fr', 'ar'], lang: 'en', chosen: true, stars: 46,
      }));
      const day = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
      localStorage.setItem('wekids-journey', JSON.stringify({
        age: 'explorer', days: [day(5), day(3), day(2), day(1), day(0)], egg: 17,
        map: { at: 8, stars: { 0: 3, 1: 3, 2: 2, 3: 3, 4: 3, 5: 2, 6: 3, 7: 2 } },
        friends: { bunny: day(2), panda: day(1), dolphin: day(0) },
      }));
    });
    const tab = await ctx.newPage();
    await tab.goto(new URL(job.path, base).href, { waitUntil: 'networkidle' });
    await tab.evaluate(() => document.fonts.ready);
    await tab.waitForTimeout(1200);
    /* JPEG: these are mostly photographs, and a PNG of one is a megabyte. */
    await tab.screenshot({ path: join(root, job.out), type: 'jpeg', quality: 84 });
    console.log(`  ${job.out}  ${job.w * job.scale}×${job.h * job.scale}`);
    await ctx.close();
  }
}

/* The welcome page's phone tour: the real app at phone size, played
   through — the home screen, a sum, the cheer for the right answer,
   the Journey, the friends — and where each tap lands, as a share of
   the screen, for the finger the page draws over it. */
async function tour(browser, base) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, serviceWorkers: 'block',
  });
  await ctx.addInitScript(() => {
    localStorage.setItem('wekids-v1', JSON.stringify({ langs: ['en', 'bn', 'es', 'fr', 'ar'], lang: 'en', chosen: true, stars: 46, muted: true }));
    const day = (n) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toISOString().slice(0, 10); };
    localStorage.setItem('wekids-journey', JSON.stringify({
      age: 'explorer', days: [day(5), day(3), day(2), day(1), day(0)], egg: 17,
      map: { at: 8, stars: { 0: 3, 1: 3, 2: 2, 3: 3, 4: 3, 5: 2, 6: 3, 7: 2 } },
      friends: { bunny: day(2), panda: day(1), dolphin: day(0), owl: day(0) },
    }));
  });
  const tab = await ctx.newPage();
  await tab.goto(new URL('/', base).href, { waitUntil: 'networkidle' });
  await tab.evaluate(() => document.fonts.ready);
  await tab.waitForTimeout(1200);
  const at = (sel) => tab.evaluate((s) => {
    const r = (typeof s === 'string' ? document.querySelector(s) : null).getBoundingClientRect();
    return [Math.round(((r.left + r.width / 2) / innerWidth) * 1000) / 10, Math.round(((r.top + r.height / 2) / innerHeight) * 1000) / 10];
  }, sel);
  const snap = async (name) => {
    await tab.screenshot({ path: join(root, `icons/tour-${name}.jpg`), type: 'jpeg', quality: 80 });
    console.log(`  icons/tour-${name}.jpg`);
  };
  const taps = {};
  await snap('1-home');
  taps.home = await at('.home-card[data-screen="maths"]');
  await tab.evaluate(() => navigate({ screen: 'maths', sub: 'add' }));
  await tab.waitForTimeout(1500);
  await snap('2-game');
  taps.game = await tab.evaluate(() => {
    const b = [...document.querySelectorAll('.act-choice')].find((x) => x.choice && x.choice.ok);
    const r = b.getBoundingClientRect();
    return [Math.round(((r.left + r.width / 2) / innerWidth) * 1000) / 10, Math.round(((r.top + r.height / 2) / innerHeight) * 1000) / 10];
  });
  await tab.evaluate(() => [...document.querySelectorAll('.act-choice')].find((x) => x.choice && x.choice.ok).click());
  await tab.waitForTimeout(450);
  await snap('3-cheer');
  await tab.evaluate(() => navigate({ screen: 'map' }));
  await tab.waitForTimeout(1200);
  await snap('4-journey');
  await tab.evaluate(() => navigate({ screen: 'friends' }));
  await tab.waitForTimeout(1200);
  await snap('5-friends');
  console.log(`  taps: ${JSON.stringify(taps)}`);
  await ctx.close();
}

/* What an installed WeKids shows while it starts on an iPhone or iPad.
   Android draws its own from the manifest (name, icon, background
   colour); iOS shows a blank white screen unless it is handed an image
   of exactly the screen's size, so there is one per screen — portrait
   for phones, both ways round for iPads. [points wide, points high,
   pixels per point]. */
const SPLASH = [
  [440, 956, 3], [402, 874, 3], [430, 932, 3], [393, 852, 3], [428, 926, 3], [390, 844, 3], [375, 812, 3],
  [414, 896, 3], [414, 896, 2], [414, 736, 3], [375, 667, 2], [320, 568, 2],
  [1032, 1376, 2], [1024, 1366, 2], [834, 1210, 2], [834, 1194, 2], [820, 1180, 2], [834, 1112, 2],
  [810, 1080, 2], [768, 1024, 2], [744, 1133, 2],
];

async function splash(browser) {
  const logo = src('wekids-logo.svg');
  const tab = await browser.newPage();
  mkdirSync(join(root, 'icons/splash'), { recursive: true });
  const links = [];
  const draw = async (w, h, out) => {
    const lw = Math.round(Math.min(w * 0.62, h * 0.9) * (w > h ? 0.62 : 1));
    await tab.setViewportSize({ width: w, height: h });
    await tab.setContent(`<!DOCTYPE html><html><body style="margin:0;width:${w}px;height:${h}px;display:grid;place-items:center;background:#F4F7FA">
<div style="width:${lw}px">${logo.replace('<svg ', '<svg width="100%" ')}</div></body></html>`);
    await tab.screenshot({ path: join(root, out) });
    console.log(`  ${out}`);
  };
  for (const [pw, ph, r] of SPLASH) {
    const ipad = pw >= 700;
    for (const portrait of ipad ? [true, false] : [true]) {
      const [w, h] = portrait ? [pw * r, ph * r] : [ph * r, pw * r];
      const out = `icons/splash/wekids-splash-${w}x${h}.png`;
      await draw(w, h, out);
      links.push(`<link rel="apple-touch-startup-image" media="(device-width: ${pw}px) and (device-height: ${ph}px) and (-webkit-device-pixel-ratio: ${r}) and (orientation: ${portrait ? 'portrait' : 'landscape'})" href="${out}">`);
    }
  }
  const page = join(root, 'index.html');
  const html = readFileSync(page, 'utf8');
  const block = /<!-- splash:start -->[\s\S]*<!-- splash:end -->/;
  if (!block.test(html)) throw new Error('index.html has no <!-- splash:start --> … <!-- splash:end --> block');
  writeFileSync(page, html.replace(block, `<!-- splash:start -->\n${links.join('\n')}\n<!-- splash:end -->`));
  console.log(`  index.html: ${links.length} launch images`);
}

const browser = await chromium.launch();
try {
  if (process.argv[2] === 'splash') {
    await splash(browser);
  } else if (process.argv[2] === 'tour') {
    if (!process.argv[3]) throw new Error('usage: npm run brand -- tour http://localhost:4181');
    await tour(browser, process.argv[3]);
  } else if (process.argv[2] === 'shots') {
    const base = process.argv[3];
    if (!base) throw new Error('usage: npm run brand -- shots http://localhost:4181');
    await shots(browser, base);
  } else {
    await icons(browser);
  }
} finally {
  await browser.close();
}
