import { test, expect } from '@playwright/test';

/* Sound, touch, the remote control, installing, and every screen at
   the sizes it meets: a 320-point phone, a phone on its side, a
   television. Chromium only — it is the browser that lets a test stand
   in for the voices and the vibration motor. */

test.beforeEach(({ browserName }) => {
  test.skip(browserName !== 'chromium', 'Stand-in voices and vibration need Chromium');
});

function seed(page, { board = {}, journey = {} } = {}) {
  return page.addInitScript((o) => {
    if (sessionStorage.getItem('seeded')) return;
    localStorage.setItem('wekids-v1', JSON.stringify({ langs: ['en'], lang: 'en', chosen: true, muted: true, ...o.board }));
    localStorage.setItem('wekids-journey', JSON.stringify({ age: 'explorer', ...o.journey }));
    sessionStorage.setItem('seeded', '1');
  }, { board, journey });
}

/* Three voices the way a Windows laptop with Edge lists them: a
   novelty voice, a clear one on the device, and a natural one online.
   Every line said is written down instead of spoken. */
function fakeVoices(page, { onlineFails = false } = {}) {
  return page.addInitScript((failOnline) => {
    const voices = [
      { name: 'Zarvox', lang: 'en-US', localService: true, voiceURI: 'zarvox', default: true },
      { name: 'Samantha', lang: 'en-US', localService: true, voiceURI: 'samantha', default: false },
      { name: 'Microsoft Aria Online (Natural) - English (United States)', lang: 'en-US', localService: false, voiceURI: 'aria', default: false },
    ];
    window.__said = [];
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
    speechSynthesis.getVoices = () => voices;
    speechSynthesis.cancel = () => {};
    speechSynthesis.speak = (u) => {
      window.__said.push({ text: u.text, voice: u.voice && u.voice.name, rate: u.rate, pitch: u.pitch });
      setTimeout(() => {
        if (failOnline && u.voice && !u.voice.localService) u.onerror && u.onerror({ error: 'network' });
        else u.onend && u.onend();
      }, 5);
    };
  }, onlineFails);
}

function fakeVibration(page) {
  return page.addInitScript(() => {
    window.__buzz = [];
    Object.defineProperty(Navigator.prototype, 'vibrate', { configurable: true, value: (p) => { window.__buzz.push(p); return true; } });
  });
}

async function hold(page, selector, ms = 1400) {
  const box = await page.locator(selector).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(ms);
  await page.mouse.up();
}

const choiceIndex = (page, topic, ok) => page.evaluate(([t, want]) =>
  [...document.querySelectorAll(`#screen-${t} .act-choice`)].findIndex((b) => b.choice.ok === want), [topic, ok]);

test.describe('Voices', () => {
  test('the most natural voice is chosen, never a novelty one, and a grown-up can pick another', async ({ page }) => {
    await fakeVoices(page);
    await seed(page, { board: { muted: false } });
    await page.goto('/');
    expect(await page.evaluate(() => pickVoice().name)).toContain('Aria');
    expect(await page.evaluate(() => voiceScore({ name: 'Zarvox', lang: 'en-US', localService: true, voiceURI: '' }))).toBeLessThan(0);
    await hold(page, '#parentBtn');
    const options = await page.locator('#voiceSelect option').allTextContents();
    expect(options[0]).toContain('Best on this device');
    expect(options.some((o) => o.includes('Zarvox'))).toBe(false);
    await page.selectOption('#voiceSelect', 'Samantha');
    expect(await page.evaluate(() => pickVoice().name)).toBe('Samantha');
    expect(await page.evaluate(() => localStorage.getItem('wekids-voice-name'))).toBe('Samantha');
  });

  test('the voice list stays short on a device with dozens of voices', async ({ page }) => {
    await page.addInitScript(() => {
      const voices = Array.from({ length: 40 }, (_, i) => ({ name: `Microsoft Voice ${i} Online (Natural) - English`, lang: i % 2 ? 'en-GB' : 'en-US', localService: false, voiceURI: `v${i}`, default: !i }));
      speechSynthesis.getVoices = () => voices;
    });
    await seed(page);
    await page.goto('/');
    await page.waitForFunction(() => typeof openParent === 'function');
    await page.evaluate(() => openParent());
    const options = await page.locator('#voiceSelect option').count();
    expect(options, 'best on this device, and five more').toBeLessThanOrEqual(6);
    await expect(page.locator('#voiceTry')).toBeVisible();
  });

  test('speech is paced for the child’s age', async ({ page }) => {
    await fakeVoices(page);
    await seed(page, { board: { muted: false }, journey: { age: 'big' } });
    await page.goto('/?screen=letters');
    await page.locator('#lettersGrid .magnet').first().click();
    await page.waitForFunction(() => window.__said.length > 0);
    const big = await page.evaluate(() => window.__said[0]);
    await page.evaluate(() => { J.age = 'little'; window.__said = []; });
    await page.locator('#lettersGrid .magnet').nth(1).click();
    await page.waitForFunction(() => window.__said.length > 0);
    const little = await page.evaluate(() => window.__said[0]);
    expect(big.rate).toBeGreaterThan(little.rate);
    expect([big.pitch, little.pitch]).toEqual([1, 1]);
  });

  test('when the online voice fails, the same line is said by the device’s own', async ({ page }) => {
    await fakeVoices(page, { onlineFails: true });
    await seed(page, { board: { muted: false } });
    await page.goto('/?screen=colors');
    await page.locator('#colorsGrid .magnet').first().click();
    await page.waitForFunction(() => window.__said.length >= 2);
    const [first, second] = await page.evaluate(() => window.__said);
    expect(first.voice).toContain('Aria');
    expect(second).toMatchObject({ text: first.text, voice: 'Samantha' });
  });

  test('Pip talks only when it helps: no robot cheers, a tip once, a question once', async ({ page }) => {
    await fakeVoices(page);
    await seed(page, { board: { muted: false, stars: 3 } });
    await page.goto('/?screen=maths');
    await page.click('#screen-maths .act-card[data-act="more"]');
    await page.waitForFunction(() => window.__said.length === 1);
    const tap = async (ok) => page.locator('#screen-maths .act-choice').nth(await choiceIndex(page, 'maths', ok)).click();
    const next = (r) => page.waitForFunction((n) => state.act.round === n && !state.act.locked, r, { timeout: 15000 });
    await tap(false);
    await tap(true);
    await page.waitForTimeout(700);
    let said = await page.evaluate(() => window.__said.map((x) => x.text));
    expect(said).toHaveLength(3); // the question, one kind tip, and — because it took two goes — the why
    await next(1);
    await tap(false); // a second slip in the same game is not talked about
    await tap(true);
    await next(2);
    await tap(true);
    await next(3);
    said = await page.evaluate(() => window.__said);
    expect(said.filter((x) => /try|another go|look again|not that/i.test(x.text))).toHaveLength(1);
    expect(said.some((x) => /Yaaay|Woohoo|Hooray|Yippee/.test(x.text))).toBe(false);
    expect(said.every((x) => x.pitch === 1 && x.rate >= 0.8)).toBe(true);
    const asks = said.map((x) => x.text).filter((t) => /^Which number/.test(t));
    expect(asks.every((t, i) => i === 0 || t !== asks[i - 1])).toBe(true);
  });

  test('a grown-up can switch Pip’s voice off, and nothing is said after that', async ({ page }) => {
    await fakeVoices(page);
    await seed(page, { board: { muted: false } });
    await page.goto('/');
    await hold(page, '#parentBtn');
    await expect(page.locator('#speechToggle')).toBeChecked();
    await expect(page.locator('#effectsToggle')).toBeChecked();
    await expect(page.locator('#voiceRow')).toBeVisible();
    await page.locator('#speechToggle').uncheck();
    await expect(page.locator('#voiceRow')).toBeHidden();
    expect(await page.evaluate(() => localStorage.getItem('wekids-speech'))).toBe('off');
    await page.goto('/?screen=letters');
    await page.evaluate(() => { window.__said = []; });
    await page.locator('#lettersGrid .magnet').first().click();
    await page.waitForTimeout(600);
    expect(await page.evaluate(() => window.__said)).toEqual([]);
  });

  test('a line with no recording is not fetched on a device with no voice', async ({ page }) => {
    const asked = [];
    page.on('request', (r) => { if (r.url().includes('/sounds/voice/en/')) asked.push(r.url()); });
    await page.addInitScript(() => { speechSynthesis.getVoices = () => []; });
    await seed(page, { board: { muted: false } });
    await page.goto('/?screen=maths');
    await page.click('#screen-maths .act-card[data-act="more"]');
    await page.waitForTimeout(500);
    expect(asked).toEqual([]);
  });
});

test.describe('Touch and Pip', () => {
  test('answers buzz differently, Pip reacts, and a grown-up can turn the buzz off', async ({ page }) => {
    await fakeVibration(page);
    /* A few stars already, so the first-star sticker (which buzzes too)
       is not earned in the middle of this. */
    await seed(page, { board: { stars: 3 } });
    await page.goto('/?screen=maths');
    await page.click('#screen-maths .act-card[data-act="more"]');
    await page.locator('#screen-maths .act-choice').nth(await choiceIndex(page, 'maths', false)).click();
    await expect(page.locator('#screen-maths .act-top .pip')).toHaveClass(/pip--oops/);
    expect(await page.evaluate(() => window.__buzz)).toEqual([40]);
    await page.locator('#screen-maths .act-choice').nth(await choiceIndex(page, 'maths', true)).click();
    await expect(page.locator('#screen-maths .act-top .pip')).toHaveClass(/pip--cheer/);
    expect(await page.evaluate(() => window.__buzz)).toEqual([40, [30, 60, 30]]);
    await page.evaluate(() => { localStorage.setItem('wekids-haptics', 'off'); window.__buzz = []; });
    await page.waitForFunction(() => !state.act.locked, null, { timeout: 15000 });
    await page.locator('#screen-maths .act-choice').nth(await choiceIndex(page, 'maths', true)).click();
    expect(await page.evaluate(() => window.__buzz)).toEqual([]);
  });

  test('every vibration is long enough to feel, and tapping or painting never buzzes', async ({ page }) => {
    await fakeVibration(page);
    await seed(page);
    await page.goto('/');
    const pulses = await page.evaluate(() => Object.values(BUZZ).flatMap((p) => [].concat(p).filter((_, i) => i % 2 === 0)));
    expect(Math.min(...pulses)).toBeGreaterThanOrEqual(20);
    await page.evaluate(() => { sfx.pop(); sfx.place(3); sfx.flip(); sfx.tick(); });
    expect(await page.evaluate(() => window.__buzz)).toEqual([]);
  });

  test('sound effects switch off on their own; the buzz and the voice stay', async ({ page }) => {
    await fakeVoices(page);
    await fakeVibration(page);
    await page.addInitScript(() => {
      window.__tones = 0;
      const make = AudioContext.prototype.createOscillator;
      AudioContext.prototype.createOscillator = function () { window.__tones += 1; return make.call(this); };
    });
    await seed(page, { board: { muted: false, stars: 3 } });
    await page.goto('/?screen=maths');
    await page.click('#screen-maths .act-card[data-act="more"]');
    await page.evaluate(() => { localStorage.setItem('wekids-effects', 'off'); window.__tones = 0; window.__buzz = []; });
    await page.locator('#screen-maths .act-choice').nth(await choiceIndex(page, 'maths', false)).click();
    expect(await page.evaluate(() => [window.__tones, window.__buzz])).toEqual([0, [40]]);
    expect(await page.evaluate(() => window.__said.map((x) => x.text).slice(-1)[0])).toMatch(/try|go|look|not that/i);
  });

  test('three right in a row lights a flame', async ({ page }) => {
    await seed(page);
    await page.goto('/?screen=maths');
    await page.click('#screen-maths .act-card[data-act="more"]');
    for (let i = 0; i < 3; i++) {
      await page.locator('#screen-maths .act-choice').nth(await choiceIndex(page, 'maths', true)).click();
      if (i < 2) await page.waitForFunction((r) => state.act.round === r && !state.act.locked, i + 1, { timeout: 15000 });
    }
    await expect(page.locator('#screen-maths .combo')).toHaveText('🔥 3 in a row!');
  });
});

test.describe('Remote control and keyboard', () => {
  test('arrows move between buttons, OK presses, Back goes back', async ({ page }) => {
    await seed(page);
    await page.goto('/');
    await page.locator('.home-card[data-screen="maths"]').focus();
    await page.keyboard.press('ArrowRight');
    expect(await page.evaluate(() => document.activeElement.dataset.screen)).toBe('reading');
    await page.keyboard.press('ArrowDown');
    expect(await page.evaluate(() => document.activeElement.dataset.screen)).toBe('create');
    await page.keyboard.press('Enter');
    await expect(page.locator('#screen-create')).toBeVisible();
    await page.keyboard.press('Backspace');
    await expect(page.locator('#screen-home')).toBeVisible();
  });

  test('on the letters the arrows still walk the alphabet', async ({ page }) => {
    await seed(page);
    await page.goto('/?screen=letters');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    expect(await page.evaluate(() => state.letterItem.id)).toBe('LB');
    await page.keyboard.press('Escape');
    await expect(page.locator('#screen-home')).toBeVisible();
  });
});

test.describe('Installing', () => {
  test('the grown-ups panel says how to install on this browser', async ({ page }) => {
    await seed(page);
    await page.goto('/');
    await hold(page, '#parentBtn');
    await expect(page.locator('#installHelp')).not.toBeEmpty();
  });

  test('every iPhone and iPad launch image the page names is there', async ({ page, request }) => {
    await page.goto('/');
    const hrefs = await page.locator('link[rel="apple-touch-startup-image"]').evaluateAll((ls) => ls.map((l) => l.getAttribute('href')));
    expect(hrefs.length).toBeGreaterThanOrEqual(30);
    for (const href of hrefs) {
      const res = await request.get(`/${href}`);
      expect(res.status(), href).toBe(200);
      expect(res.headers()['content-type']).toContain('image/png');
    }
  });
});

test.describe('Every screen, every size', () => {
  for (const [w, h] of [[320, 568], [844, 390], [1920, 1080]]) {
    test(`${w}×${h}: no sideways scrolling, and every answer on screen`, async ({ browser }) => {
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: w < 900 });
      const page = await ctx.newPage();
      await seed(page);
      await page.goto('/');
      await page.waitForFunction(() => typeof ACTIVITIES !== 'undefined');
      await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important}' });
      const problems = await page.evaluate(async () => {
        const wait = (ms) => new Promise((r) => setTimeout(r, ms));
        const out = [];
        const check = (place) => {
          if (document.documentElement.scrollWidth > innerWidth + 1) out.push(`${place}: scrolls sideways`);
          const low = [...document.querySelectorAll('.act-choice')].filter((e) => e.getBoundingClientRect().bottom > innerHeight + 1);
          if (low.length) out.push(`${place}: ${low.length} answers below the fold`);
        };
        for (const age of ['little', 'explorer', 'big']) {
          J.age = age;
          navigate({ screen: 'home' }); await wait(60); check(`${age} home`);
          for (const def of ACTIVITIES.filter(fits)) {
            navigate({ screen: def.topic, sub: def.id }); await wait(60); check(`${age} ${def.id}`);
          }
        }
        for (const s of ['today', 'explore', 'garden', 'stickers', ...Object.keys(TOPICS)]) { navigate({ screen: s }); await wait(60); check(s); }
        openParent(); await wait(60); check('grown-ups'); closeParent();
        return out;
      });
      expect(problems).toEqual([]);
      await ctx.close();
    });
  }
});
