import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { locales } from '../fixtures/locales.mjs';

async function ready(page, route = '/') {
  await page.goto(route);
  await page.waitForFunction(() => window.DogsRoom?.load?.complete === true);
}

test.describe('localized Room smoke', () => {
  for (const locale of locales) {
    test(`${locale.code} loads without runtime or asset failures`, async ({ page }) => {
      const errors = [];
      page.on('console', (message) => {
        if (message.type() === 'error') errors.push(message.text());
      });
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('response', (response) => {
        if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
      });
      await ready(page, locale.route);
      await expect(page.locator('html')).toHaveAttribute('lang', locale.lang);
      if (locale.dir) await expect(page.locator('html')).toHaveAttribute('dir', locale.dir);
      await expect(page.locator('.hotspot')).toHaveCount(7);
      await expect(page.locator('[data-action]')).toHaveCount(9);
      expect(errors).toEqual([]);
    });

    test(`${locale.code} keeps Dog directly clickable through the hotspot layer`, async ({ page }) => {
      await ready(page, locale.route);
      await page.evaluate(() => {
        const canvas = document.querySelector('#room');
        const bounds = DogSprite.bounds(window.DogsRoom.dog);
        const rect = canvas.getBoundingClientRect();
        const dogY = rect.top + ((bounds.y + bounds.h / 2) / canvas.height) * rect.height;
        document.body.scrollBy(0, dogY - document.body.clientHeight / 2);
      });
      await page.waitForTimeout(50);
      const point = await page.evaluate(() => {
        const canvas = document.querySelector('#room');
        const bounds = DogSprite.bounds(window.DogsRoom.dog);
        const rect = canvas.getBoundingClientRect();
        return {
          x: rect.left + ((bounds.x + bounds.w / 2) / canvas.width) * rect.width,
          y: rect.top + ((bounds.y + bounds.h / 2) / canvas.height) * rect.height
        };
      });
      const before = await page.locator('#caption').textContent();
      await page.mouse.click(point.x, point.y);
      await expect(page.locator('#caption')).not.toHaveText(before);
    });
  }
});

test('all game actions and music retain localized state', async ({ page, browserName }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));
  await ready(page);
  for (const button of await page.locator('[data-action]').all()) {
    await button.click();
    await page.waitForTimeout(100);
    await expect(page.locator('#caption')).not.toHaveText('');
  }
  const music = page.locator('#music');
  await music.click();
  const playbackError = 'The music file could not be played in this browser.';
  if (browserName === 'webkit') {
    await expect.poll(async () =>
      await music.getAttribute('aria-pressed') === 'true'
        || await page.locator('#caption').textContent() === playbackError
    ).toBe(true);
    const pressed = await music.getAttribute('aria-pressed');
    if (pressed === 'true') {
      await page.locator('#room-motion').click();
      await page.waitForTimeout(400);
      expect(await page.evaluate(() => window.DogsRoom.music.active.paused)).toBe(false);
      await page.locator('#room-motion').click();
    } else {
      await expect(page.locator('#caption')).toHaveText(playbackError);
    }
  } else {
    await expect(music).toHaveAttribute('aria-pressed', 'true');
    await page.locator('#room-motion').click();
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => window.DogsRoom.music.active.paused)).toBe(false);
    await page.locator('#room-motion').click();
  }
  await music.click();
  await expect(music).toHaveAttribute('aria-pressed', 'false');
  expect(pageErrors).toEqual([]);
});

test('primary Room pause freezes state, persists, and resumes one loop', async ({ page }) => {
  test.setTimeout(120_000);
  for (const locale of locales) {
    await page.setViewportSize({ width: 375, height: 812 });
    await ready(page, locale.route);
    await page.locator('[data-action="sparkle"]').click();
    const button = page.locator('#room-motion');
    const box = await button.boundingBox();
    expect(box?.width, `${locale.code} width`).toBeGreaterThanOrEqual(44);
    expect(box?.height, `${locale.code} height`).toBeGreaterThanOrEqual(44);
    await button.click();
    await expect.poll(() => page.evaluate(() => window.DogsRoom.motion.paused)).toBe(true);
    const paused = await page.evaluate(() => ({
      caption: document.querySelector('#caption').textContent,
      dog: { x: window.DogsRoom.dog.x, y: window.DogsRoom.dog.y, step: window.DogsRoom.dog.step?.t ?? 0 },
      props: JSON.stringify(window.DogsRoom.props),
      frames: window.DogsRoom.motion.frames
    }));
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => ({
      caption: document.querySelector('#caption').textContent,
      dog: { x: window.DogsRoom.dog.x, y: window.DogsRoom.dog.y, step: window.DogsRoom.dog.step?.t ?? 0 },
      props: JSON.stringify(window.DogsRoom.props),
      frames: window.DogsRoom.motion.frames
    }))).toEqual(paused);

    await page.reload();
    await page.waitForFunction(() => window.DogsRoom?.load?.complete === true);
    await expect(button).toHaveText(await button.getAttribute('data-label-resume'));
    for (let index = 0; index < 3; index += 1) {
      await button.click();
      await button.click();
    }
    await button.click();
    const startFrames = await page.evaluate(() => window.DogsRoom.motion.frames);
    await page.waitForTimeout(350);
    const frameDelta = (await page.evaluate(() => window.DogsRoom.motion.frames)) - startFrames;
    expect(frameDelta, `${locale.code} loop count`).toBeGreaterThan(0);
    expect(frameDelta, `${locale.code} loop count`).toBeLessThan(40);
  }
});

test('primary Room pause is keyboard operable with visible focus', async ({ page }) => {
  await ready(page);
  const button = page.locator('#room-motion');
  await button.focus();
  const focus = await button.evaluate((element) => ({
    matches: element.matches(':focus-visible'),
    outline: getComputedStyle(element).outlineStyle
  }));
  expect(focus.matches).toBeTruthy();
  expect(focus.outline).not.toBe('none');
  await page.keyboard.press('Enter');
  await expect.poll(() => page.evaluate(() => window.DogsRoom.motion.paused)).toBe(true);
  await page.keyboard.press('Space');
  await expect.poll(() => page.evaluate(() => window.DogsRoom.motion.paused)).toBe(false);
});

test('keyboard reaches every primary control without a trap', async ({ page }) => {
  await ready(page);
  const visited = new Set();
  for (let index = 0; index < 45; index += 1) {
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => {
      const active = document.activeElement;
      return active?.id || active?.getAttribute('data-action') || '';
    });
    if (focused) visited.add(focused);
  }
  for (const action of ['pet', 'sparkle', 'mouse', 'snake', 'ribbon', 'bows', 'bag', 'box', 'dinner']) {
    expect(visited.has(action), action).toBeTruthy();
  }
});

test('asset failure resolves loading and reports a degraded state', async ({ page }) => {
  await page.route('**/assets/room.jpg', (route) => route.abort());
  await page.goto('/');
  await page.waitForFunction(() => window.DogsRoom?.load?.complete === true);
  expect(await page.evaluate(() => window.DogsRoom.load.failed)).toContain('/assets/room.jpg');
  await expect(page.locator('#caption')).not.toContainText(/loading/i);
  await expect(page.locator('#caption')).toHaveText(/artwork.*unavailable/i);
});

test('reduced motion freezes decorative toy transforms', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ready(page);
  await page.locator('[data-action="snake"]').click();
  await page.waitForFunction(() => window.DogsRoom.props.snake.on);
  const first = await page.evaluate(() => window.DogsRoom.props.snake.x);
  await page.waitForTimeout(700);
  const second = await page.evaluate(() => window.DogsRoom.props.snake.x);
  expect(second).toBe(first);
});

test('the page keeps every runtime request same-origin', async ({ page }) => {
  const external = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (url.protocol.startsWith('http') && url.origin !== 'http://127.0.0.1:4317') external.push(url.href);
  });
  await ready(page);
  await page.locator('[data-action="mouse"]').click();
  await page.waitForTimeout(500);
  expect(external).toEqual([]);
});

test('localized 404 routes retain status, copy, direction, and return links', async ({ page }) => {
  const englishChrome = [
    "Skip to Dog's Room",
    'catnamed.dog home',
    'Page not found',
    'Has anyone checked under Dog?',
    'She may be sitting on this page. Check the address or head home while we wait for her to move.',
    'Back to the homepage',
    'Meet Dog',
    "Dog's Room",
    'A personal home for Dog, AI curiosity, and small experiments.',
    'Made by Daniel, for Dog.'
  ];
  for (const locale of locales) {
    const missing = locale.route === '/' ? '/missing-room-page' : `${locale.route}missing-room-page`;
    const response = await page.goto(missing);
    expect(response?.status(), locale.code).toBe(404);
    await expect(page.locator('#not-found-heading')).toHaveText(locale.notFound);
    await expect(page).toHaveTitle(`${locale.notFound} | catnamed.dog`);
    await expect(page.locator('html')).toHaveAttribute('lang', locale.lang);
    await expect(page.locator('html')).toHaveAttribute('dir', locale.dir || 'ltr');
    await expect(page.locator('.cnd-skip')).toHaveText(locale.skip);
    await expect(page.locator('#not-found-footer')).toHaveText(locale.footer);
    await expect(page.locator('#not-found-owner')).toHaveText(locale.owner);
    for (const wordmark of await page.locator('.cnd-wordmark').all()) {
      await expect(wordmark).toHaveAttribute('aria-label', locale.wordmarkLabel);
    }
    await expect(page.locator('#not-found-room')).toHaveAttribute('href', `https://room.catnamed.dog${locale.route}`);
    await expect(page.locator('#not-found-home')).toHaveAttribute('href', `https://catnamed.dog${locale.route}`);
    await expect(page.locator('#not-found-dog')).toHaveAttribute('href', `https://catnamed.dog${locale.route}dog/`);
    const bodyText = await page.locator('body').innerText();
    if (locale.code !== 'en') {
      for (const leaked of englishChrome) expect(bodyText, `${locale.code}: ${leaked}`).not.toContain(leaked);
    }
  }

  // Check all additional readings, including RTL Persian, and keep an unknown-language fallback.
  for (const [code, info] of Object.entries({"de":["de","Seite nicht gefunden"],"tr":["tr","Sayfa bulunamadı"],"fa":["fa","صفحه پیدا نشد"],"zh-hans":["zh-Hans","找不到页面"],"zh-hant":["zh-Hant","找不到網頁"],"ja":["ja","ページが見つかりません"],"ko":["ko","페이지를 찾을 수 없어요"],"la":["la","Pagina non inventa"],"tok":["tok","lipu li weka"],"eo":["eo","Paĝo ne trovita"]})) {
    const response = await page.goto('/' + code + '/unknown-room-page');
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', info[0]);
    await expect(page.locator('html')).toHaveAttribute('dir',code==='fa'?'rtl':'ltr');
    await expect(page.locator('#not-found-heading')).toHaveText(info[1]);
    await expect(page.locator('#not-found-room')).toHaveAttribute('href','https://room.catnamed.dog/?reading='+info[0]);
    await expect(page.locator('#not-found-home')).toHaveAttribute('href','https://catnamed.dog/'+code+'/');
  }
  const response = await page.goto('/zz/unknown-room-page');
  expect(response?.status()).toBe(404);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#not-found-heading')).toHaveText('Page not found');
  await expect(page.locator('.cnd-skip')).toHaveText(locales[0].skip);
  await expect(page.locator('#not-found-footer')).toHaveText(locales[0].footer);
  await expect(page.locator('#not-found-owner')).toHaveText(locales[0].owner);
});

test('the Room loop stops on the visibility event and resumes once', async ({ page }) => {
  await ready(page);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  const before = await page.evaluate(() => window.DogsRoom.dog.step?.t ?? 0);
  await page.waitForTimeout(400);
  const hidden = await page.evaluate(() => window.DogsRoom.dog.step?.t ?? 0);
  expect(hidden).toBeCloseTo(before, 1);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect.poll(() => page.evaluate(() => window.DogsRoom.dog.step?.t ?? 0)).toBeGreaterThan(hidden);
});

test('pause and visibility recovery do not create overlapping loops', async ({ page }) => {
  await ready(page);
  const button = page.locator('#room-motion');
  await button.click();
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await button.click();
  const pausedFrames = await page.evaluate(() => window.DogsRoom.motion.frames);
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.DogsRoom.motion.frames)).toBe(pausedFrames);
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect.poll(() => page.evaluate(() => window.DogsRoom.motion.frames)).toBeGreaterThan(pausedFrames);
});

test('touch controls work in every locale at phone width', async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: 'http://127.0.0.1:4317',
    hasTouch: true,
    isMobile: true,
    viewport: { width: 375, height: 812 }
  });
  const page = await context.newPage();
  for (const locale of locales) {
    await ready(page, locale.route);
    const before = await page.locator('#caption').textContent();
    await page.locator('[data-action="pet"]').tap();
    await expect(page.locator('#caption')).not.toHaveText(before);
  }
  await context.close();
});

test('hotspot targets meet the WCAG minimum at narrow widths', async ({ page }) => {
  for (const locale of locales) {
    for (const width of [320, 375]) {
      await page.setViewportSize({ width, height: 812 });
      await ready(page, locale.route);
      const undersized = await page.locator('.hotspot').evaluateAll((targets) =>
        targets
          .map((target) => {
            const rect = target.getBoundingClientRect();
            return rect.width < 24 || rect.height < 24
              ? `${target.getAttribute('aria-label')}: ${rect.width}x${rect.height}`
              : null;
          })
          .filter(Boolean)
      );
      expect(undersized, `${locale.code} ${width}px`).toEqual([]);
    }
  }
});

test('companion does not obstruct toy controls at 375px', async ({ page }) => {
  for (const locale of locales) {
    await page.setViewportSize({ width: 375, height: 812 });
    await ready(page, locale.route);
    const controls = page.locator('.toys button');
    for (const control of await controls.all()) {
      await control.evaluate(button => button.scrollIntoView({ block: 'center', behavior: 'instant' }));
      const reachable = await control.evaluate(button => {
        const r=button.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2;
        return y < document.body.getBoundingClientRect().bottom && button.contains(document.elementFromPoint(x,y));
      });
      expect(reachable, locale.code+' '+await control.innerText()).toBe(true);
    }
    const obstructed = await controls.evaluateAll((buttons) =>
      buttons
        .map((button) => {
          const rect = button.getBoundingClientRect();
          const y=rect.top+rect.height/2;
          if(y>=document.body.getBoundingClientRect().bottom||y<0)return null;
          const point = document.elementFromPoint(rect.left + rect.width / 2, y);
          return point && !button.contains(point) ? button.textContent.trim() : null;
        })
        .filter(Boolean)
    );
    expect(obstructed, locale.code).toEqual([]);
  }
});

test('companion control name is localized in each page language', async ({ page }) => {
  for (const locale of locales) {
    await ready(page, locale.route);
    const name = await page.locator('#paw-menu').getAttribute('aria-label');
    expect(name, locale.code).toBeTruthy();
    if (locale.code === 'ar') expect(name).toBe('أزرار دانيال ودوغ');
    else if (locale.code === 'cs') expect(name).toBe('Ovládání Daniela a Dog');
    else if (locale.code === 'es') expect(name).toBe('Controles de Daniel y Dog');
    else if (locale.code === 'fr') expect(name).toBe('Commandes de Daniel et Dog');
    else if (locale.code === 'hi') expect(name).toBe('डैनियल और डॉग के नियंत्रण');
    else if (locale.code === 'it') expect(name).toBe('Comandi di Daniel e Dog');
    else if (locale.code === 'pt') expect(name).toBe('Controles de Daniel e Dog');
    else if (locale.code === 'ru') expect(name).toBe('Управление Даниэлем и Дог');
    else if (locale.code === 'ur') expect(name).toBe('ڈینیئل اور ڈاگ کے کنٹرول');
    else expect(name).toBe('Daniel and Dog companion controls');
  }
});

test('@a11y all locales meet automated WCAG 2.2 AA checks', async ({ page }) => {
  for (const locale of locales) {
    await ready(page, locale.route);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations, locale.route).toEqual([]);
  }
});

test('@a11y localized 404 pages meet automated WCAG 2.2 AA checks', async ({ page }) => {
  for (const locale of locales) {
    const missing = locale.route === '/' ? '/missing-room-page' : `${locale.route}missing-room-page`;
    const response = await page.goto(missing);
    expect(response?.status()).toBe(404);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations, missing).toEqual([]);
  }
});

test('@a11y reflow avoids horizontal overflow', async ({ page }) => {
  test.setTimeout(180_000);
  for (const locale of locales) {
    for (const viewport of [
      { width: 320, height: 568 },
      { width: 375, height: 812 },
      { width: 390, height: 844 },
      { width: 430, height: 932 },
      { width: 640, height: 720 },
      { width: 768, height: 1024 },
      { width: 1024, height: 768 },
      { width: 1280, height: 720 },
      { width: 1440, height: 900 },
      { width: 1920, height: 1080 }
    ]) {
      await page.setViewportSize(viewport);
      await ready(page, locale.route);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${locale.code} ${viewport.width}x${viewport.height}`).toBeLessThanOrEqual(1);
    }
  }
});

test("the page keeps the reader's place when the companions arrive", async ({ page }) => {
  let arrive;
  const held = new Promise((resolve) => { arrive = resolve; });
  await page.setViewportSize({ width: 390, height: 700 });
  await page.route('**/paw/play.js*', async (route) => { await held; await route.continue(); });
  await page.goto('/', { waitUntil: 'commit' });
  await page.waitForFunction(() => document.body && document.documentElement.scrollHeight > innerHeight + 350);
  await page.waitForTimeout(500);
  const place = () => page.evaluate(() => document.querySelector('main').getBoundingClientRect().top);
  await page.evaluate(() => scrollTo({ top: 300, behavior: 'instant' }));
  await page.waitForFunction(() => scrollY > 250);
  const before = await place();
  arrive();
  await page.waitForFunction(() => document.querySelector('#paw-stage') && document.readyState === 'complete');
  // The header above can change height by a line. Losing the place would move the text by 300.
  expect(Math.abs(await place() - before)).toBeLessThanOrEqual(60);
  // The page scrolls inside the companions' frame. If the window behind it can scroll too, half the screen goes blank.
  expect(await page.evaluate(() => { scrollTo(0, 400); return { window: scrollY, sticksOut: document.documentElement.scrollHeight > innerHeight + 1 }; }))
    .toEqual({ window: 0, sticksOut: false });
});
