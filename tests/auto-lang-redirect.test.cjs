const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { Script } = require('node:vm');

const html = readFileSync(join(__dirname, '../index.html'), 'utf8');
const inlineScript = html.match(/<script id="auto-lang-redirect">([\s\S]*?)<\/script>/);
assert.ok(inlineScript);
const redirectScript = new Script(inlineScript[1], { filename: 'index.html' });
const appScript = new Script(readFileSync(join(__dirname, '../app.js'), 'utf8'), { filename: 'app.js' });
const manualKey = 'lernfino_web_lang_manual';

function runRedirect({
  url = 'https://lernfino.com/',
  navigator = { languages: ['tr-TR'] },
  localStorage = { getItem: () => null },
} = {}) {
  const location = new URL(url);
  const redirects = [];
  location.replace = (target) => redirects.push(target);
  const documentElement = { hidden: false };
  redirectScript.runInNewContext({ window: { location }, document: { documentElement }, navigator, localStorage, URLSearchParams });
  return { redirects, hidden: documentElement.hidden };
}

test('runs synchronously in the head before the stylesheet', () => {
  assert.match(html, /<head>[\s\S]*<script id="auto-lang-redirect">[\s\S]*<\/script>\s*<link rel="stylesheet"[^>]*\/>\s*<\/head>/);
  assert.ok(inlineScript.index < html.indexOf('rel="stylesheet"'));
});

test('redirects a Turkish visitor and preserves the entire query and hash', () => {
  const suffix = '?utm_source=instagram&utm_campaign=launch%20offer#features';
  assert.deepEqual(runRedirect({ url: `https://lernfino.com/${suffix}` }), {
    redirects: [`/tr/${suffix}`], hidden: true,
  });
});

for (const [locale, lang] of Object.entries({
  'de-DE': 'de', 'zh-CN': 'zh', 'zh-Hans': 'zh', 'pt-BR': 'pt', 'ar-SA': 'ar',
  'es-ES': 'es', 'fr-FR': 'fr', 'it-IT': 'it', 'pl-PL': 'pl', 'ru-RU': 'ru',
  'uk-UA': 'uk', 'hi-IN': 'hi', 'vi-VN': 'vi', 'id-ID': 'id',
})) {
  test(`redirects ${locale} to /${lang}/`, () => {
    assert.deepEqual(runRedirect({ navigator: { languages: [locale] } }), {
      redirects: [`/${lang}/`], hidden: true,
    });
  });
}

test('checks browser preferences in order and keeps English when it matches first', () => {
  assert.deepEqual(runRedirect({ navigator: { languages: ['ja-JP', 'en-US', 'tr-TR'] } }), {
    redirects: [], hidden: false,
  });
  assert.deepEqual(runRedirect({ navigator: { languages: ['ja-JP', 'de-DE', 'tr-TR'] } }).redirects, ['/de/']);
  assert.deepEqual(runRedirect({ navigator: { languages: ['ja-JP'] } }).redirects, []);
});

test('falls back to navigator.language on /index.html', () => {
  assert.deepEqual(runRedirect({
    url: 'https://lernfino.com/index.html', navigator: { language: 'tr-TR' },
  }).redirects, ['/tr/']);
});

test('skips explicit lang parameters, localized pages and file URLs', () => {
  for (const url of [
    'https://lernfino.com/?lang=en', 'https://lernfino.com/?lang=',
    'https://lernfino.com/tr/', 'https://lernfino.com/pricing/', 'file:///index.html',
  ]) {
    assert.deepEqual(runRedirect({ url }), { redirects: [], hidden: false }, url);
  }
});

test('skips search crawlers and social previews', () => {
  for (const userAgent of ['Googlebot', 'facebookexternalhit/1.1', 'BingPreview', 'Lighthouse']) {
    assert.deepEqual(runRedirect({ navigator: { languages: ['tr-TR'], userAgent } }), {
      redirects: [], hidden: false,
    }, userAgent);
  }
});

test('continues detection when browser storage is unavailable', () => {
  const localStorage = { getItem() { throw new Error('Storage blocked'); } };
  assert.deepEqual(runRedirect({ localStorage }).redirects, ['/tr/']);
});

test('a manual English selection is saved before navigating and prevents a redirect loop', () => {
  const saved = new Map();
  const localStorage = {
    getItem: (key) => saved.get(key) ?? null,
    setItem: (key, value) => saved.set(key, value),
  };
  let currentUrl = new URL('https://lernfino.com/tr/#features');
  const location = {
    protocol: currentUrl.protocol,
    hash: currentUrl.hash,
    set href(target) {
      assert.equal(saved.get(manualKey), 'en');
      currentUrl = new URL(target, currentUrl);
    },
  };
  const window = { location };
  const attributes = { 'data-page-lang': 'tr', 'data-base': '..' };
  const document = {
    documentElement: { getAttribute: (name) => attributes[name] },
    addEventListener() {},
  };
  const context = { window, document, localStorage, URLSearchParams };
  appScript.runInNewContext(context);
  assert.equal(saved.get(manualKey), undefined);
  context.switchPageLanguage('en');
  assert.equal(saved.get(manualKey), 'en');
  assert.equal(currentUrl.href, 'https://lernfino.com/#features');
  assert.deepEqual(runRedirect({ url: currentUrl.href, localStorage }), { redirects: [], hidden: false });
});
