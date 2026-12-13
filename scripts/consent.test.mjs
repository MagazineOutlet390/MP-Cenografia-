import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../public/consent.js', import.meta.url), 'utf8');

function visit(previousChoice) {
  const scripts = [];
  const storage = new Map(previousChoice ? [['mp-cookie-preference-v1', previousChoice]] : []);
  let reloads = 0;
  const context = {
    window: {},
    URL,
    localStorage: {
      getItem: key => storage.get(key),
      setItem: (key, value) => storage.set(key, value)
    },
    document: {
      cookie: '_ga=test',
      createElement: () => ({}),
      head: { appendChild: script => scripts.push(script.src) }
    },
    location: {href: 'https://mpcenografia.com/', hostname: 'mpcenografia.com', reload: () => reloads++}
  };
  runInNewContext(source, context);
  return {window: context.window, location: context.location, scripts, reloads: () => reloads};
}

test('default and refusal keep GTM unloaded', () => {
  const page = visit();
  assert.equal(page.window.dataLayer[0][2].analytics_storage, 'denied');
  page.window.mpCookiePreferences.set(false);
  assert.equal(page.scripts.length, 0);
  assert.equal(visit('deny').scripts.length, 0);
});

test('acceptance loads one container and revocation disables analytics', () => {
  const page = visit();
  page.window.mpCookiePreferences.set(true);
  page.window.mpCookiePreferences.set(true);
  assert.deepEqual(page.scripts, ['https://www.googletagmanager.com/gtm.js?id=GTM-5CDLZ6V3']);
  assert.equal(visit('allow').scripts.length, 1);
  page.window.mpCookiePreferences.set(false);
  assert.equal(page.window.mpAnalyticsAllowed, false);
  assert.equal(page.reloads(), 1);
});

test('rapid routing queues only distinct consented pages and drops unrelated query fields', () => {
  const page = visit();
  page.location.href = 'https://mpcenografia.com/?utm_source=qa&email=private';
  page.window.mpObserveRoute();
  page.window.mpCookiePreferences.set(true);
  page.location.href = 'https://mpcenografia.com/contato/';
  page.window.mpObserveRoute();
  page.window.mpObserveRoute();
  const views = page.window.dataLayer.filter(item => item[1] === 'page_view');
  assert.equal(views.length, 1);
  assert.equal(views[0][2].page_location, page.location.href);
  assert.equal(views[0][2].page_referrer, 'https://mpcenografia.com/?utm_source=qa');
  page.window.dataLayer.find(item => typeof item === 'function')();
  page.location.href = 'https://mpcenografia.com/sobre/';
  page.window.mpObserveRoute();
  assert.equal(page.window.dataLayer.filter(item => item[1] === 'page_view').length, 1);
});
