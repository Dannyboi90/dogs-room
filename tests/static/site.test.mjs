import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { access, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { alternateHrefs, locales } from '../fixtures/locales.mjs';

const root = new URL('../../', import.meta.url);
const read = (file) => readFile(new URL(file, root), 'utf8');
const cspDirectives = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "media-src 'self'",
  "font-src 'self'",
  "connect-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-src 'none'",
  "worker-src 'none'"
];

test('all ten localized routes have complete privacy-safe metadata', async () => {
  for (const locale of locales) {
    const html = await read(locale.file);
    assert.match(html, new RegExp(`<html lang="${locale.lang}"(?:\\s|>)`));
    if (locale.dir) assert.match(html, new RegExp(`<html lang="${locale.lang}" dir="${locale.dir}"`));
    else assert.doesNotMatch(html, /<html[^>]* dir="rtl"/);
    assert.ok(
      html.includes(`<link rel="canonical" href="https://room.catnamed.dog${locale.route}">`),
      `${locale.file} has the wrong canonical URL`
    );
    assert.match(html, /<meta name="referrer" content="no-referrer">/);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
    assert.match(html, /<canvas id="room" class="screen"[^>]* role="img"/s);
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
    const description = html.match(/<meta name="description" content="([^"]+)">/)?.[1];
    assert.ok(title, `${locale.file} is missing title`);
    assert.ok(description, `${locale.file} is missing description`);
    assert.ok(html.includes(`<meta property="og:title" content="${title}">`));
    assert.ok(html.includes(`<meta property="og:description" content="${description}">`));
    assert.ok(html.includes(`<meta property="og:url" content="https://room.catnamed.dog${locale.route}">`));
    assert.ok(html.includes(`<meta name="twitter:title" content="${title}">`));
    assert.ok(html.includes(`<meta name="twitter:description" content="${description}">`));
    assert.match(html, /<meta name="twitter:card" content="summary_large_image">/);

    const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)?.[1];
    assert.ok(csp, `${locale.file} is missing CSP`);
    for (const directive of cspDirectives) assert.ok(csp.includes(directive), `${locale.file}: ${directive}`);

    for (const [hreflang, href] of alternateHrefs) {
      assert.ok(
        html.includes(`<link rel="alternate" hreflang="${hreflang}" href="${href}">`),
        `${locale.file} is missing ${hreflang}`
      );
    }

    for (const action of ['pet', 'sparkle', 'mouse', 'snake', 'ribbon', 'bows', 'bag', 'box', 'dinner']) {
      assert.match(html, new RegExp(`data-action="${action}"`), `${locale.file}: missing ${action}`);
    }
    assert.match(html, /id="room-motion"[^>]*data-label-pause="[^"]+"[^>]*data-label-resume="[^"]+"/);
  }
});

test('robots.txt permits public crawling without listing providers or paths', async () => {
  assert.equal((await read('robots.txt')).trim(), 'User-agent: *\nAllow: /');
});

test('localized pages reference existing local game, media, font, and companion assets', async () => {
  for (const locale of locales) {
    const html = await read(locale.file);
    const references = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
    for (const reference of references.filter((value) => !value.startsWith('https://') && !value.startsWith('#'))) {
      const target = new URL(reference.split('?')[0].replace(/^\//, ''), root);
      await assert.doesNotReject(() => access(target), `${locale.file}: ${reference}`);
    }
  }
});

test('game scripts cannot upload, fetch, beacon, or open a remote connection', async () => {
  const files = [
    'js/game.js',
    'js/scene.js',
    'js/dog.js',
    ...locales.filter(({ code }) => code !== 'en').flatMap(({ code }) => [`${code}/js/game.js`, `${code}/js/scene.js`])
  ];
  for (const file of files) {
    const source = await read(file);
    for (const forbidden of [
      /\bfetch\s*\(/,
      /\bXMLHttpRequest\b/,
      /\bsendBeacon\s*\(/,
      /\bWebSocket\s*\(/,
      /\bFormData\s*\(/
    ]) {
      assert.doesNotMatch(source, forbidden, `${file} contains ${forbidden}`);
    }
  }
});

test('all painted assets referenced by Scene exist', async () => {
  const scene = await read('js/scene.js');
  const spriteBlock = scene.match(/var SPRITES = \[([\s\S]*?)\];/)?.[1];
  assert.ok(spriteBlock, 'Scene sprite manifest not found');
  const spriteNames = [...spriteBlock.matchAll(/'([a-z_]+)'/g)].map((match) => match[1]);
  const required = [
    'assets/room.jpg',
    'assets/crayon-art.png',
    "assets/audio/Dog's Afternoon.mp3",
    ...spriteNames.map((name) => `assets/sprites/${name}.png`)
  ];
  for (const file of required) await assert.doesNotReject(() => access(new URL(file, root)), file);
});

test('reviewed localized game copy keeps the intended meaning', async () => {
  const [hindi, czech, russian, portuguese] = await Promise.all([
    read('hi/js/game.js'),
    read('cs/js/game.js'),
    read('ru/js/scene.js'),
    read('pt/js/game.js')
  ]);
  assert.match(hindi, /pet: \["घुर्रर्र…"/);
  assert.doesNotMatch(hindi, /घर्रर्र|घर्र-घर्र/);
  assert.match(hindi, /उसे ज़ूमीज़ आ गई!/);
  assert.match(hindi, /डॉल्फ़िन की तरह उछल रही है!/);
  assert.match(hindi, /सबसे ज़ोरदार और सबसे ख़ुशनुमा चबाना/);
  assert.match(czech, /Laf, laf, laf\. Vodu má ráda\./);
  assert.match(russian, /Её синий домик: она занимает крышу/);
  assert.match(portuguese, /Uma sacola de papel! Hora de investigar\./);
  assert.match(portuguese, /Ela sai, majestosa\./);
});

test('404 localization keeps the approved canonical copy', async () => {
  const script = await read('js/404.js');
  const verdicts = {
  "ar": "دورت تحت دوغ؟",
  "en": "Has anyone checked under Dog?",
  "fr": "Vous avez regardé sous Dog ?",
  "es": "¿Has mirado debajo de Dog?",
  "it": "Hai guardato sotto Dog?",
  "cs": "Už jste se podívali pod kočku?",
  "hi": "ये पन्ना टहलने निकल गया।",
  "ur": "یہ صفحہ سیر کو نکل گیا ہے۔",
  "ru": "Страница ушла гулять.",
  "pt": "Já olhou embaixo da Dog?",
  "de": "Diese Seite ist uns entwischt.",
  "tr": "Bu sayfa gezmeye çıkmış.",
  "fa": "این صفحه سر به هوا شده.",
  "zh-hans": "这页溜走了。",
  "zh-hant": "這一頁溜走了。",
  "ja": "このページ、どこかにお散歩中です。",
  "ko": "이 페이지가 마실 나갔어요.",
  "la": "Num sub fele quaesivisti?",
  "tok": "sina lukin ala lukin lon anpa pi soweli To?",
  "eo": "Ĉu vi serĉis sub Dog?"
};
  assert.equal(Object.keys(verdicts).length,20);
  for(const locale of locales) assert.ok(script.includes(locale.notFound + ' | catnamed.dog'));
  for(const line of Object.values(verdicts)) assert.ok(script.includes(line),line);
  assert.match(script, /code === 'ar' \|\| code === 'ur' \|\| code === 'fa' \? 'rtl' : 'ltr'/);
});

test('404 chrome strings exactly match each Room locale page', async () => {
  for (const locale of locales) {
    const html = await read(locale.file);
    assert.ok(
      html.includes(`class="cnd-skip" href="#main-content">${locale.skip}</a>`),
      `${locale.file}: skip link`
    );
    assert.ok(
      html.includes(`aria-label="${locale.wordmarkLabel}"`),
      `${locale.file}: wordmark label`
    );
    assert.ok(html.includes(`<p>${locale.footer}</p>`), `${locale.file}: footer`);
    assert.ok(html.includes(`<span>${locale.owner}</span>`), `${locale.file}: owner`);

    const script = await read('js/404.js');
    assert.ok(script.includes(`skip: '${locale.skip}'`) || script.includes(`skip: "${locale.skip}"`));
    assert.ok(script.includes(`wordmarkLabel: '${locale.wordmarkLabel}'`) || script.includes(`wordmarkLabel: "${locale.wordmarkLabel}"`));
    assert.ok(script.includes(`footer: '${locale.footer}'`) || script.includes(`footer: "${locale.footer}"`));
    assert.ok(script.includes(`owner: '${locale.owner}'`) || script.includes(`owner: "${locale.owner}"`));
  }
});

test('shared files match the checked-in synchronization manifest', async () => {
  const manifestPath = process.env.CND_SHARED_HASH_MANIFEST || new URL('../shared-files.json', import.meta.url);
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  for (const [file, expected] of Object.entries(manifest.files || {})) {
    const bytes = await readFile(new URL(file, root));
    const actual = createHash('sha256').update(bytes).digest('hex');
    assert.equal(actual, expected, file);
  }
});

test('Arabic wordmark uses the accessibility-cleared localized label', async () => {
  const html = await read('ar/index.html');
  assert.match(html, /class="cnd-wordmark"[^>]*aria-label="الصفحة الرئيسية لموقع catnamed\.dog"/);
});

test('HTML copy reflects the approved locale review', async () => {
  const [arabic, czech, english, french, italian, portuguese, russian, urdu] = await Promise.all([
    read('ar/index.html'),
    read('cs/index.html'),
    read('index.html'),
    read('fr/index.html'),
    read('it/index.html'),
    read('pt/index.html'),
    read('ru/index.html'),
    read('ur/index.html')
  ]);
  assert.match(arabic, /غرفة مرسومة باليد مع دوغ، بسّة منفوشة ولها رأي في كل شي/);
  assert.match(czech, />Prut se stuhami</);
  assert.match(english, /<title>Dog’s Room \| catnamed\.dog<\/title>/);
  assert.match(french, /Un salon douillet peint à la main/);
  assert.match(french, /maisonnette cubique bleue/);
  assert.match(italian, />Inizio</);
  assert.match(portuguese, /gata bem peluda e cheia de personalidade/);
  assert.match(portuguese, />Sacola de papel</);
  assert.match(russian, /синий домик для кошки/);
  assert.match(russian, /с очень пушистой кошкой Дог/);
  assert.match(urdu, /کینوس کو سپورٹ کرے/);
});

test('brand assets are the approved Dog head artwork', async () => {
  const expected = {
    'field/light.svg': '8bdc579d210ed9020f0dadf9f57fe33c1b1549000f75afbf78d06e6d2c6dfb97',
    'field/dark.svg': '286a1b3f2683b41a1cfb36b4408e7da9bfad7aa9167d7307a2216f192ce4110c',
    'favicon.svg': '4e82c6212797084ba0e40db66399e0bb35b1596dd8a23fec8bba03f2c537e7a1'
  };
  for (const [file, hash] of Object.entries(expected)) {
    assert.equal(createHash('sha256').update(await read(file)).digest('hex'), hash, file);
  }
  const missing = await read('404.html');
  assert.match(missing, /\.cnd-header \.cnd-wordmark\{[^}]*url\("\/field\/light\.svg"\)/);
  assert.match(missing, /prefers-color-scheme:dark[^}]*url\("\/field\/dark\.svg"\)/);
});
