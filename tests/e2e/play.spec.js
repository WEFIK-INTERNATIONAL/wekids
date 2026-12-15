import { test, expect } from '@playwright/test';

/* WeKids 2.0: the Journey map, eggs and friends, the new games, moving
   to a new device, and the welcome page. The games are driven through
   the same globals the app runs on, so each test is about the rule
   (finish, unlock, hatch), not about how fast a finger can be. */

test.beforeEach(({ browserName }) => {
  test.skip(browserName !== 'chromium', 'The quick check; WebKit runs the layout suites');
});

function seed(page, journey = {}) {
  return page.addInitScript((j) => {
    if (sessionStorage.getItem('seeded')) return;
    localStorage.setItem('wekids-v1', JSON.stringify({ langs: ['en'], lang: 'en', chosen: true, muted: true }));
    localStorage.setItem('wekids-journey', JSON.stringify({ age: 'explorer', ...j }));
    sessionStorage.setItem('seeded', '1');
  }, journey);
}

async function open(page) {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.waitForFunction(() => typeof levelDef === 'function');
  return errors;
}

test('every Journey level is a playable game, at every age', async ({ page }) => {
  await seed(page);
  await open(page);
  const bad = await page.evaluate(() => {
    const out = [];
    for (const age of ['little', 'explorer', 'big']) {
      J.age = age;
      for (let n = 0; n < 120; n++) {
        const d = levelDef(n);
        if (!d || !fits(d) || !PLAYABLE.has(d.type)) out.push(`${age} ${n}`);
      }
    }
    return out;
  });
  expect(bad).toEqual([]);
});

test('finishing a level unlocks the next, and a world brings its friend', async ({ page }) => {
  await seed(page);
  const errors = await open(page);
  await page.click('#mapBtn');
  await expect(page.locator('#screen-map .level-node.is-next')).toHaveCount(1);
  await page.click('#screen-map .level-node.is-next');
  await page.evaluate(() => complete(state.act, { q: 5, r: 5 }));
  await expect(page.locator('.end-level')).toBeVisible();
  expect(await page.evaluate(() => [J.map.at, J.map.stars[0]])).toEqual([1, 3]);

  const world = await page.evaluate(async () => {
    for (let n = 1; n < PER_WORLD; n++) {
      const d = levelDef(n);
      state.mapLevel = n;
      navigate({ screen: d.topic, sub: d.id });
      await new Promise((r) => setTimeout(r, 120));
      state.mapLevel = n;
      complete(state.act, { q: 1, r: 1 });
    }
    return { done: J.map.at === PER_WORLD, friend: !!J.friends.bunny };
  });
  expect(world).toEqual({ done: true, friend: true });
  expect(errors).toEqual([]);
});

test('a full egg hatches a new friend', async ({ page }) => {
  await seed(page, { egg: 25 });
  await open(page);
  await page.evaluate(() => navigate({ screen: 'friends' }));
  await page.click('.egg-card');
  await expect.poll(() => page.evaluate(() => [Object.keys(J.friends).length, J.egg])).toEqual([1, 0]);
  await expect(page.locator('.friend-book .is-got')).toHaveCount(1, { timeout: 8000 });
});

test('number bubbles end when enough right ones are popped', async ({ page }) => {
  test.setTimeout(60000); // bubbles rise in real time, a few a second
  await seed(page);
  await open(page);
  await page.evaluate(() => navigate({ screen: 'maths', sub: 'pop-num' }));
  await expect.poll(async () => page.evaluate(() => {
    const good = [...document.querySelectorAll('.pop-bubble')].find((b) => b.ok && !b.popped);
    if (good) good.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    return state.act.ended;
  }), { timeout: 55000, intervals: [250] }).toBe(true);
});

test('tracing passes only when the letter is covered', async ({ page }) => {
  await seed(page);
  await open(page);
  await page.evaluate(() => navigate({ screen: 'reading', sub: 'trace' }));
  await page.waitForFunction(() => state.act && state.act.inkCtx);
  expect(await page.evaluate(() => state.act.check())).toBe(false);
  expect(await page.evaluate(() => {
    const g = state.act.glyphAt();
    const c = state.act.inkCtx;
    c.font = g.font; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#f00';
    c.fillText(g.glyph, g.x, g.y);
    return state.act.check();
  })).toBe(true);
});

test('the jigsaw is solved by swapping pieces home', async ({ page }) => {
  await seed(page);
  await open(page);
  await page.evaluate(() => navigate({ screen: 'puzzles', sub: 'jigsaw' }));
  const board = page.locator('.jig');
  await expect(board).toBeVisible();
  await page.evaluate(() => {
    const b = document.querySelector('.jig');
    for (let i = 0; i < b.children.length; i++) {
      const want = [...b.children].find((x) => Number(x.dataset.i) === i);
      const here = b.children[i];
      if (want !== here) { here.click(); want.click(); }
    }
  });
  await expect(board).toHaveClass(/is-solved/);
});

test('dot to dot completes in order, and the sprint keeps a best score', async ({ page }) => {
  await seed(page);
  await open(page);
  await page.evaluate(() => navigate({ screen: 'puzzles', sub: 'dots' }));
  const dots = page.locator('.dot-pt');
  for (let i = 0, n = await dots.count(); i < n; i++) await dots.nth(i).click();
  await expect(page.locator('.dot-board')).toHaveClass(/is-done/);

  await page.evaluate(() => navigate({ screen: 'maths', sub: 'sprint' }));
  await page.click('.act-stage--speed .big-btn');
  await page.evaluate(() => {
    const a = [...document.querySelectorAll('.act-stage--speed .act-choice')];
    const right = a.find((b) => b.choice && b.choice.ok) || a[0];
    right.click();
    state.act.finishNow();
  });
  await expect(page.locator('.act-stage--speed .end-card')).toBeVisible();
  expect(await page.evaluate(() => typeof J.best.sprint)).toBe('number');
});

test('the mystery photo and colouring book open and play', async ({ page }) => {
  await seed(page);
  const errors = await open(page);
  await page.evaluate(() => navigate({ screen: 'science', sub: 'reveal' }));
  await expect(page.locator('.reveal-box')).toBeVisible();
  await page.evaluate(() => navigate({ screen: 'create', sub: 'colour' }));
  const region = page.locator('.colour-page .cz').first();
  await region.dispatchEvent('click');
  await expect(region).not.toHaveAttribute('fill', /^#fff$/i);
  expect(errors).toEqual([]);
});

test('a backup file moves everything to a new device', async ({ page, context }) => {
  await seed(page, { quests: 12, egg: 7 });
  await open(page);
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.evaluate(() => document.querySelector('#backupSave').click()),
  ]);
  const file = await download.path();
  const fs = await import('node:fs');
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  expect(JSON.parse(data.data['wekids-journey']).quests).toBe(12);

  const fresh = await context.newPage();
  await fresh.goto('/');
  await fresh.evaluate(() => { localStorage.clear(); });
  await fresh.goto('/?play'); // a new device meets the welcome page first; "Play" opens the app
  await fresh.waitForFunction(() => typeof levelDef === 'function');
  fresh.on('dialog', (d) => d.accept());
  await fresh.setInputFiles('#backupFile', file);
  await fresh.waitForLoadState('load');
  await expect.poll(() => fresh.evaluate(() => JSON.parse(localStorage.getItem('wekids-journey') || '{}').egg)).toBe(7);
});

const ANDROID_UA = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36';

test('someone new meets WeKids on the welcome page; everyone else goes straight in', async ({ browser }) => {
  const empty = { cookies: [], origins: [] }; // not the config's "already welcomed" browser
  const fresh = await browser.newContext({ storageState: empty });
  const page = await fresh.newPage();
  await page.goto('/');
  await page.waitForURL(/\/welcome\.html$/);
  await page.goto('/?screen=letters');
  await page.waitForFunction(() => typeof LETTERS_BY_LANG !== 'undefined');
  expect(new URL(page.url()).pathname, 'a shortcut opens the app').toBe('/');
  await page.goto('/?play');
  await page.waitForFunction(() => typeof LETTERS_BY_LANG !== 'undefined');
  expect(await page.evaluate(() => [location.search, localStorage.getItem('wekids-welcomed')])).toEqual(['', '1']);
  await page.goto('/');
  await page.waitForFunction(() => typeof LETTERS_BY_LANG !== 'undefined');
  expect(new URL(page.url()).pathname, 'having chosen to play, they go straight in next time').toBe('/');
  await fresh.close();

  const player = await browser.newContext({ storageState: empty });
  await player.addInitScript(() => localStorage.setItem('wekids-v1', JSON.stringify({ langs: ['en'], lang: 'en', chosen: true })));
  const again = await player.newPage();
  await again.goto('/');
  await again.waitForFunction(() => typeof LETTERS_BY_LANG !== 'undefined');
  expect(new URL(again.url()).pathname, 'someone who has played goes straight in').toBe('/');
  await player.close();
});

test('"Try WeKids" offers two ways in for this device, and plays in the browser', async ({ browser }) => {
  const fs = await import('node:fs');
  const apk = fs.readFileSync('get.html', 'utf8').match(/id="apkLink" href="([^"]+)"/)[1];
  const phone = await browser.newContext({ viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true, userAgent: ANDROID_UA });
  const page = await phone.newPage();
  await page.goto('/welcome.html');
  await expect(page.locator('h1')).toContainText('learning garden');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  await page.locator('.w-hero [data-try]').click();
  const choices = page.locator('#chooser [data-for="android"] .choice');
  await expect(page.locator('#chooser')).toBeVisible();
  await expect(choices).toHaveCount(2);
  await expect(choices.first()).toHaveAttribute('href', apk);
  const box = await page.locator('#chooser').boundingBox();
  expect(box.width <= 320 && box.height <= 640, 'the chooser fits the screen').toBe(true);
  await page.getByRole('link', { name: /Play in the browser/ }).click();
  await page.waitForFunction(() => typeof LETTERS_BY_LANG !== 'undefined');
  expect(new URL(page.url()).pathname).toBe('/');
  await phone.close();

  const desk = await browser.newPage();
  await desk.goto('/welcome.html');
  await desk.locator('header [data-try]').click();
  await expect(desk.locator('#chooser [data-for="computer"] .choice:visible')).toHaveCount(2);
  await desk.keyboard.press('Escape');
  await expect(desk.locator('#chooser')).toBeHidden();
  await desk.close();
});

test('the welcome tour plays as you scroll, and simply shows every step with reduced motion', async ({ browser }) => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/welcome.html', { waitUntil: 'networkidle' });
  expect(await page.evaluate(() => document.documentElement.classList.contains('has-motion'))).toBe(true);
  const shown = () => page.evaluate(() => [...document.querySelectorAll('.cap')].findIndex((c) => getComputedStyle(c).visibility === 'visible' && +getComputedStyle(c).opacity > 0.5));
  const top = await page.evaluate(() => document.querySelector('.tour').getBoundingClientRect().top + scrollY);
  await page.evaluate((y) => scrollTo(0, y + innerHeight * 3.6), top);
  await expect.poll(shown, { timeout: 5000 }).toBe(4);
  await page.evaluate((y) => scrollTo(0, y + innerHeight * 0.6), top);
  await expect.poll(shown, { timeout: 5000 }).toBe(0);
  expect(errors).toEqual([]);
  await page.close();

  const calm = await browser.newPage({ reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });
  await calm.goto('/welcome.html', { waitUntil: 'networkidle' });
  expect(await calm.evaluate(() => document.documentElement.classList.contains('has-motion'))).toBe(false);
  for (const cap of await calm.locator('.cap').all()) await expect(cap).toBeVisible();
  await calm.close();
});

test('the download page offers every way, and marks the one for this device', async ({ browser }) => {
  const fs = await import('node:fs');
  const twa = JSON.parse(fs.readFileSync('android/twa-manifest.json', 'utf8'));
  const android = await browser.newContext({
    viewport: { width: 360, height: 740 },
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36',
  });
  const page = await android.newPage();
  await page.goto('/get.html');
  await expect(page.locator('.opt')).toHaveCount(6);
  await expect(page.locator('#opt-android')).toHaveClass(/is-best/);
  await expect(page.locator('#apkLink')).toHaveAttribute('href', `https://github.com/WEFIK-INTERNATIONAL/wekids/releases/download/android-v${twa.appVersionName}/wekids.apk`);
  await expect(page.locator('#apkSha')).toHaveText(/^[0-9a-f]{64}$/);
  expect(await page.content()).not.toContain('APK_');
  await expect(page.locator('#installNow')).toBeHidden();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  await android.close();

  const desk = await browser.newPage();
  await desk.goto('/get.html');
  await expect(desk.locator('#opt-pwa')).toHaveClass(/is-best/);
  await desk.goto('/');
  await expect(desk.locator('.panel a[href="get.html"]')).toHaveCount(1);
});

test('the preloader is in the page itself, never takes a tap, and leaves once the board is drawn', async ({ page }) => {
  await seed(page);
  expect(await (await page.request.get('/')).text()).toContain('id="boot"');
  await page.goto('/');
  const boot = page.locator('#boot');
  if (await boot.count()) expect(await boot.evaluate((b) => getComputedStyle(b).pointerEvents)).toBe('none');
  await expect(boot).toHaveCount(0, { timeout: 4000 });
  await page.reload();
  await expect(boot).toHaveCount(0, { timeout: 1500 }); // a reload in the same visit fades at once
});

test('Pip\'s greeting is a speech bubble that fits, beside Pip, on a tablet and a laptop', async ({ browser }) => {
  for (const [width, height] of [[768, 1024], [844, 390], [1280, 800]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await seed(page);
    await page.goto('/');
    await page.waitForFunction(() => typeof levelDef === 'function');
    const say = await page.evaluate(() => {
      const b = document.getElementById('heroBubble');
      const s = document.querySelector('.hero-say');
      return { position: getComputedStyle(b).position, over: s.scrollWidth - s.clientWidth, width: b.getBoundingClientRect().width };
    });
    expect(say.position, `${width}: the greeting is laid out, not floated like a game bubble`).not.toBe('absolute');
    expect(say.over, `${width}: nothing spills out of the greeting`).toBeLessThanOrEqual(0);
    expect(say.width, `${width}: the greeting has room`).toBeGreaterThan(200);
    await page.close();
  }
});
