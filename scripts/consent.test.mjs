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
    localStorage: {
      getItem: key => storage.get(key),
      setItem: (key, value) => storage.set(key, value)
    },
    document: {
      cookie: '_ga=test',
      createElement: () => ({}),
      head: { appendChild: script => scripts.push(script.src) }
    },
    location: {hostname: 'mpcenografia.com', reload: () => reloads++}
  };
  runInNewContext(source, context);
  return {window: context.window, scripts, reloads: () => reloads};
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
