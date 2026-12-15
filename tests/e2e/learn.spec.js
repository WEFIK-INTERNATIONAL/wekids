import { test, expect } from '@playwright/test';

/* The learning garden: Pip, the subjects and their games, the daily
   adventure, the garden, stickers, and the grown-up's week and limit.
   Every test starts from a board whose languages are already chosen,
   and a journey with the age it names. */

function seed(page, journey = {}) {
  return page.addInitScript((j) => {
    /* Printing opens a dialog a test can't close. */
    window.print = () => { window.__printed = true; };
    if (sessionStorage.getItem('seeded')) return;
    localStorage.setItem('wekids-v1', JSON.stringify({ langs: ['en'], lang: 'en', chosen: true, muted: true }));
    localStorage.setItem('wekids-journey', JSON.stringify(j));
    sessionStorage.setItem('seeded', '1');
  }, { age: 'explorer', ...journey });
}

async function hold(page, selector, ms = 1400) {
  const box = await page.locator(selector).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(ms);
  await page.mouse.up();
}

/* Taps the right answer of the question on screen, the way a child
   would, and waits for the next one (or the end card). */
async function answerRight(page, topic) {
  const i = await page.evaluate((t) => [...document.querySelectorAll(`#screen-${t} .act-choice`)].findIndex((b) => b.choice.ok), topic);
  const round = await page.evaluate(() => state.act.round);
  await page.locator(`#screen-${topic} .act-choice`).nth(i).click();
  await page.waitForFunction((r) => state.act.ended || (state.act.round === r + 1 && !state.act.locked), round, { timeout: 15000 });
}

test.describe('The learning garden', () => {
  test('home has Pip, the week and today’s adventure, and opens every subject', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await seed(page);
    await page.goto('/');
    await expect(page.locator('#heroPip .pip')).toBeVisible();
    await expect(page.locator('#heroWeek .week-day')).toHaveCount(7);
    await expect(page.locator('#advSteps .adv-pip')).toHaveCount(3);
    for (const topic of ['maths', 'reading', 'science', 'puzzles', 'stories', 'create', 'music', 'calm']) {
      await page.click(`.home-card[data-screen="${topic}"]`);
      await expect(page.locator(`#screen-${topic} .act-card`).first()).toBeVisible();
      await page.click('#backBtn');
      await expect(page.locator('#screen-home')).toBeVisible();
    }
    expect(errors).toEqual([]);
  });

  test('the games on offer follow the child’s age, set by a grown-up', async ({ page }) => {
    await seed(page, { age: 'little' });
    await page.goto('/');
    await page.click('.home-card[data-screen="maths"]');
    await expect(page.locator('#screen-maths .act-card[data-act="count"]')).toBeVisible();
    await expect(page.locator('#screen-maths .act-card[data-act="add"]')).toHaveCount(0);
    await page.click('#backBtn');
    await hold(page, '#parentBtn');
    await page.locator('#parentWrap .segmented--age .seg', { hasText: '7–9' }).click();
    await page.click('#parentClose');
    await page.click('.home-card[data-screen="maths"]');
    await expect(page.locator('#screen-maths .act-card[data-act="times"]')).toBeVisible();
    await expect(page.locator('#screen-maths .act-card[data-act="count"]')).toHaveCount(0);
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('wekids-journey')).age)).toBe('big');
  });

  test('a maths game: a wrong tap costs nothing, right answers earn stars, and it is remembered', async ({ page }) => {
    await seed(page, { age: 'little' });
    await page.goto('/');
    await page.click('.home-card[data-screen="maths"]');
    await page.click('#screen-maths .act-card[data-act="count"]');
    await expect(page.locator('#screen-maths .act-choice')).toHaveCount(3);
    const wrong = await page.evaluate(() => [...document.querySelectorAll('#screen-maths .act-choice')].findIndex((b) => !b.choice.ok));
    await page.locator('#screen-maths .act-choice').nth(wrong).click();
    await expect(page.locator('#screen-maths .act-choice').nth(wrong)).toHaveClass(/is-wrong/);
    for (let i = 0; i < 5; i++) await answerRight(page, 'maths');
    await expect(page.locator('#screen-maths .end-card')).toBeVisible();
    await expect(page.locator('#screen-maths .end-stars')).toContainText('+5');
    expect(await page.evaluate(() => state.stars)).toBe(5);
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('wekids-journey')));
    expect(saved.acts.count).toMatchObject({ n: 1, q: 5, r: 4 });
    expect(saved.stickers.star1).toBeTruthy();
    /* Back goes to the list of maths games, which now shows stars. */
    await page.click('#backBtn');
    await expect(page.locator('#screen-maths .act-card[data-act="count"] .act-stars')).toContainText('★');
  });

  test('spelling: letters tapped in order fill the slots', async ({ page }) => {
    await seed(page);
    await page.goto('/?screen=reading');
    await page.click('#screen-reading .act-card[data-act="spell"]');
    const answer = await page.evaluate(() => state.act.cur.answer);
    const pick = (letter) => page.evaluate((c) => [...document.querySelectorAll('#screen-reading .act-tile')]
      .findIndex((b) => !b.disabled && b.tile.value === c), letter);
    /* A letter out of turn wiggles and fills nothing. */
    const notFirst = await page.evaluate((c) => [...document.querySelectorAll('#screen-reading .act-tile')].findIndex((b) => b.tile.value !== c), answer[0]);
    await page.locator('#screen-reading .act-tile').nth(notFirst).click();
    await expect(page.locator('#screen-reading .slot.is-filled')).toHaveCount(0);
    for (const c of answer) await page.locator('#screen-reading .act-tile').nth(await pick(c)).click();
    await expect(page.locator('#screen-reading .slot.is-filled')).toHaveCount(answer.length);
    await expect(page.locator('#screen-reading .act-explain')).toContainText(answer.join(', '));
  });

  test('pairs: matching every pair finishes the game', async ({ page }) => {
    await seed(page);
    await page.goto('/?screen=puzzles');
    await page.click('#screen-puzzles .act-card[data-act="memory"]');
    const keys = await page.evaluate(() => [...document.querySelectorAll('.mem-card')].map((b) => b.card.key));
    const done = new Set();
    for (let i = 0; i < keys.length; i++) {
      if (done.has(i)) continue;
      const j = keys.findIndex((k, x) => x !== i && k === keys[i]);
      done.add(i);
      done.add(j);
      await page.locator('.mem-card').nth(i).click();
      await page.locator('.mem-card').nth(j).click();
    }
    await expect(page.locator('#screen-puzzles .end-card')).toBeVisible({ timeout: 5000 });
  });

  test('a story turns its pages, then asks one question', async ({ page }) => {
    await seed(page, { age: 'little' });
    await page.goto('/?screen=stories');
    await page.click('#screen-stories .act-card[data-act="story-seed"]');
    await expect(page.locator('#screen-stories .scene .sp').first()).toBeVisible();
    while (!(await page.locator('.story-next').textContent()).includes('Question')) await page.click('.story-next');
    await page.click('.story-next');
    await expect(page.locator('#screen-stories .act-ask')).toHaveText('What does a seed need to grow?');
    await page.locator('#screen-stories .act-choice', { hasText: 'Water and sun' }).click();
    await expect(page.locator('#screen-stories .end-card')).toBeVisible();
    expect(await page.evaluate(() => JSON.parse(localStorage.getItem('wekids-journey')).stories)).toContain('seed');
  });

  test('today’s adventure: three stops, each ticked when done, then a prize', async ({ page }) => {
    await seed(page);
    await page.goto('/');
    await page.click('#advBtn');
    await expect(page.locator('.path-node')).toHaveCount(3);
    await expect(page.locator('.path-node.is-next')).toHaveCount(1);
    /* The first stop opens its game; finishing it ticks the stop. */
    await page.locator('.path-node').first().click();
    const topic = await page.evaluate(() => state.act.def.topic);
    await page.evaluate(() => complete(state.act, { q: 1, r: 1 }));
    await page.locator(`#screen-${topic} .end-card .big-btn`, { hasText: 'Back to my adventure' }).click();
    await expect(page.locator('.path-node').first()).toHaveClass(/is-done/);
    /* The quest stop happens off the screen; the tick comes back with them. */
    await page.locator('.path-node').nth(2).click();
    await page.click('#screen-explore .big-btn');
    await page.click('#screen-explore .big-btn');
    await expect(page.locator('.path-node').nth(2)).toHaveClass(/is-done/);
    await page.locator('.path-node').nth(1).click();
    await page.evaluate(() => complete(state.act, { stars: 1 }));
    await page.click('#backBtn');
    await expect(page.locator('.path-step--end.is-open')).toBeVisible();
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('wekids-journey')));
    expect(saved.advDone).toBe(1);
    expect(saved.quests).toBe(1);
    expect(saved.stickers.adv).toBeTruthy();
  });

  test('the garden has a bed for each area of learning, and the sticker book says how to earn each', async ({ page }) => {
    await seed(page);
    await page.goto('/?screen=garden');
    await expect(page.locator('.bed')).toHaveCount(7);
    await expect(page.locator('.bed').first()).toContainText('Reading & letters');
    await page.click('#backBtn');
    await page.click('.home-card[data-screen="stickers"]');
    await expect(page.locator('.sticker')).toHaveCount(await page.evaluate(() => STICKERS.length));
    await expect(page.locator('.sticker').first()).toContainText('Earn your first star.');
  });

  test('the day’s limit puts Pip to sleep, and only a held press carries on', async ({ page }) => {
    await seed(page);
    await page.goto('/');
    await page.evaluate(() => { J.limit = 15; J.secs[dayKey()] = 15 * 60; checkLimits(); });
    await expect(page.locator('#restWrap')).toBeVisible();
    await page.click('#restMore');
    await expect(page.locator('#restWrap')).toBeVisible();
    await hold(page, '#restMore');
    await expect(page.locator('#restWrap')).toBeHidden();
    expect(await page.evaluate(() => J.extra[dayKey()])).toBe(10);
  });

  test('the limit waits for the game in hand to finish', async ({ page }) => {
    await seed(page);
    await page.goto('/?screen=maths');
    await page.click('#screen-maths .act-card[data-act="more"]');
    await page.evaluate(() => { J.limit = 15; J.secs[dayKey()] = 15 * 60; checkLimits(); });
    await expect(page.locator('#restWrap')).toBeHidden();
    await page.evaluate(() => complete(state.act, { q: 1, r: 1 }));
    await expect(page.locator('#restWrap')).toBeVisible({ timeout: 5000 });
  });

  test('grown-ups see the week and can print a report in the early-years areas', async ({ page }) => {
    await seed(page);
    await page.goto('/');
    await hold(page, '#parentBtn');
    await expect(page.locator('#weekReport .week-day')).toHaveCount(7);
    await expect(page.locator('#weekReport .grow-row')).toHaveCount(7);
    await page.click('#printBtn');
    expect(await page.evaluate(() => window.__printed)).toBe(true);
    await expect(page.locator('#report tbody tr')).toHaveCount(7);
    await expect(page.locator('#report')).toContainText('Communication and language');
  });

  test('reset clears the journey but keeps the grown-up’s settings', async ({ page }) => {
    await seed(page, { age: 'big', limit: 45, quests: 4, stickers: { quest: '2026-01-01' } });
    await page.goto('/');
    page.on('dialog', (d) => d.accept());
    await hold(page, '#parentBtn');
    await page.click('#resetBtn');
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('wekids-journey')));
    expect(saved).toMatchObject({ age: 'big', limit: 45, quests: 0 });
    expect(saved.stickers).toEqual({});
  });
});
