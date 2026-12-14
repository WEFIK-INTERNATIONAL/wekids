/* ============================================================
   Draws every shipped image from the sources in this folder.

     npm run brand                 icons, favicons, Apple icon, og.png
     npm run brand -- shots URL    the install-sheet screenshots, taken
                                   from a running build (npm run preview)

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
import { readFileSync, copyFileSync, rmSync } from 'node:fs';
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
  const jobs = [
    { path: '/', w: 412, h: 915, scale: 2, mobile: true, out: 'icons/shot-phone.jpg' },
    { path: '/?screen=pictures', w: 412, h: 915, scale: 2, mobile: true, out: 'icons/shot-phone-pics.jpg' },
    { path: '/?screen=letters', w: 1280, h: 800, scale: 1, mobile: false, out: 'icons/shot-wide.jpg' },
  ];
  for (const job of jobs) {
    const ctx = await browser.newContext({
      viewport: { width: job.w, height: job.h },
      deviceScaleFactor: job.scale,
      isMobile: job.mobile,
      hasTouch: job.mobile,
      serviceWorkers: 'block',
    });
    await ctx.addInitScript(() => {
      localStorage.setItem('wekids-v1', JSON.stringify({
        langs: ['en', 'bn', 'es', 'fr', 'ar'], lang: 'en', chosen: true, stars: 12,
      }));
    });
    const tab = await ctx.newPage();
    await tab.goto(new URL(job.path, base).href, { waitUntil: 'networkidle' });
    await tab.evaluate(() => document.fonts.ready);
    await tab.waitForTimeout(600);
    /* JPEG: these are mostly photographs, and a PNG of one is a megabyte. */
    await tab.screenshot({ path: join(root, job.out), type: 'jpeg', quality: 84 });
    console.log(`  ${job.out}  ${job.w * job.scale}×${job.h * job.scale}`);
    await ctx.close();
  }
}

const browser = await chromium.launch();
try {
  if (process.argv[2] === 'shots') {
    const base = process.argv[3];
    if (!base) throw new Error('usage: npm run brand -- shots http://localhost:4181');
    await shots(browser, base);
  } else {
    await icons(browser);
  }
} finally {
  await browser.close();
}
