import { test, expect } from '@playwright/test';

/* Several children on one device. The first child is the board as it
   always was, under the original keys; every other child's keys carry
   a suffix. Changing child reloads the page. */

function seed(page, { board = {}, journey = {}, profiles = null, extra = {}, picked = false } = {}) {
  return page.addInitScript((o) => {
    window.print = () => { window.__printed = true; };
    if (sessionStorage.getItem('seeded')) return;
    localStorage.setItem('wekids-v1', JSON.stringify({ langs: ['en'], lang: 'en', chosen: true, muted: true, ...o.board }));
    localStorage.setItem('wekids-journey', JSON.stringify({ age: 'explorer', ...o.journey }));
    if (o.profiles) localStorage.setItem('wekids-profiles', JSON.stringify(o.profiles));
    Object.entries(o.extra).forEach(([k, v]) => localStorage.setItem(k, JSON.stringify(v)));
    if (o.picked) sessionStorage.setItem('wekids-picked', '1');
    sessionStorage.setItem('seeded', '1');
  }, { board, journey, profiles, extra, picked });
}

async function hold(page, selector, ms = 1400) {
  const box = await page.locator(selector).boundingBox();
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.down();
  await page.waitForTimeout(ms);
  await page.mouse.up();
}

const SAM_AND_MAYA = {
  active: 'p1',
  list: [{ id: 'p1', name: 'Sam', emoji: '🦁' }, { id: 'p2', name: 'Maya', emoji: '🐼' }],
};
const read = (page, key) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), key);

test.describe('Children', () => {
  test('a second child starts fresh, and the first keeps everything under the original keys', async ({ page }) => {
    await seed(page, { board: { stars: 7, seen: ['LA'] } });
    await page.goto('/');
    await expect(page.locator('#whoWrap')).toBeHidden();
    await hold(page, '#parentBtn');
    await expect(page.locator('#kidList .kid')).toHaveCount(1);
    await page.click('#kidAdd');
    await expect(page.locator('#kidList .kid')).toHaveCount(2);
    await page.locator('#kidList .kid').nth(1).locator('input').fill('Maya');
    await Promise.all([page.waitForEvent('load'), page.locator('#kidList .kid').nth(1).locator('.kid-go').click()]);
    await page.waitForFunction(() => typeof PROFILES !== 'undefined');
    /* Chosen from the drawer, so the picker doesn't ask again. */
    await expect(page.locator('#whoWrap')).toBeHidden();
    await expect(page.locator('#scoreNum')).toHaveText('0');
    await expect(page.locator('#heroBubble')).toContainText('Maya');
    expect(await page.evaluate(() => STORE_KEY)).toBe('wekids-v1:p2');
    expect((await read(page, 'wekids-v1')).stars).toBe(7);
    expect((await read(page, 'wekids-v1:p2')).chosen).toBe(true);
    expect((await read(page, 'wekids-profiles')).list.map((p) => p.name)).toEqual(['Child 1', 'Maya']);
    /* And back to the first child, who has everything they had. */
    await hold(page, '#parentBtn');
    await Promise.all([page.waitForEvent('load'), page.locator('#kidList .kid').first().locator('.kid-go').click()]);
    await page.waitForFunction(() => typeof PROFILES !== 'undefined');
    await expect(page.locator('#scoreNum')).toHaveText('7');
    expect(await page.evaluate(() => state.seen.has('LA'))).toBe(true);
  });

  test('with more than one child, the board asks who is playing once a visit', async ({ page }) => {
    await seed(page, { profiles: SAM_AND_MAYA, extra: { 'wekids-v1:p2': { stars: 3, seen: [], langs: ['en'], lang: 'en', chosen: true, muted: true } } });
    await page.goto('/');
    await expect(page.locator('#whoWrap')).toBeVisible();
    await expect(page.locator('.who-card')).toHaveCount(2);
    await expect(page.locator('.who-card').nth(0)).toContainText('Sam');
    await expect(page.locator('.who-card').nth(1)).toContainText('Maya');
    await Promise.all([page.waitForEvent('load'), page.locator('.who-card', { hasText: 'Maya' }).click()]);
    await page.waitForFunction(() => typeof PROFILES !== 'undefined');
    await expect(page.locator('#whoWrap')).toBeHidden();
    await expect(page.locator('#scoreNum')).toHaveText('3');
    await page.reload();
    await page.waitForFunction(() => typeof PROFILES !== 'undefined');
    await expect(page.locator('#whoWrap')).toBeHidden();
  });

  test('picking the child already playing just closes the picker', async ({ page }) => {
    await seed(page, { profiles: SAM_AND_MAYA });
    await page.goto('/');
    await page.locator('.who-card', { hasText: 'Sam' }).click();
    await expect(page.locator('#whoWrap')).toBeHidden();
    expect(await page.evaluate(() => PROFILES.active)).toBe('p1');
  });

  test('deleting a child removes only their data', async ({ page }) => {
    await seed(page, {
      profiles: SAM_AND_MAYA,
      picked: true,
      extra: { 'wekids-v1:p2': { stars: 3 }, 'wekids-journey:p2': { age: 'big' }, 'wekids-drawings:p2': [] },
    });
    await page.goto('/');
    page.on('dialog', (d) => d.accept());
    await hold(page, '#parentBtn');
    /* The child playing has no delete button. */
    await expect(page.locator('#kidList .kid').first().locator('.kid-del')).toHaveCount(0);
    await page.locator('#kidList .kid').nth(1).locator('.kid-del').click();
    await expect(page.locator('#kidList .kid')).toHaveCount(1);
    for (const k of ['wekids-v1:p2', 'wekids-journey:p2', 'wekids-drawings:p2']) expect(await read(page, k)).toBeNull();
    expect(await read(page, 'wekids-v1')).not.toBeNull();
    expect((await read(page, 'wekids-profiles')).list.map((p) => p.id)).toEqual(['p1']);
  });

  test('the report and the reset name the child, and a name is only ever text', async ({ page }) => {
    const name = '<img src=x onerror="window.__xss=1">';
    await seed(page, {
      picked: true,
      profiles: { active: 'p1', list: [{ id: 'p1', name, emoji: '🦁' }, { id: 'p2', name: 'Maya', emoji: '🐼' }] },
    });
    await page.goto('/');
    await expect(page.locator('#heroBubble')).toContainText(name.slice(0, 20));
    await hold(page, '#parentBtn');
    await page.click('#printBtn');
    await expect(page.locator('#report h1')).toContainText(name.slice(0, 20));
    await expect(page.locator('#report img')).toHaveCount(0);
    let asked = '';
    page.once('dialog', (d) => { asked = d.message(); d.dismiss(); });
    await page.click('#resetBtn');
    expect(asked).toContain(name.slice(0, 20));
    expect(await page.evaluate(() => window.__xss)).toBeUndefined();
  });
});
