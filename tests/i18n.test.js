import assert from 'node:assert/strict';
import test from 'node:test';
import { navigation } from '../src/config/navigation.js';
import { defaultLanguage, languages } from '../src/config/site.js';
import descriptions from '../src/content/descriptions.json' with { type: 'json' };
import { translations } from '../src/i18n/index.js';

test('every language has the same non-empty UI keys, separate from CMS paragraphs', () => {
  assert.deepEqual(Object.keys(translations).sort(), Object.keys(languages).sort());
  const keys = Object.keys(translations[defaultLanguage]).sort();
  for (const [language, messages] of Object.entries(translations)) {
    assert.deepEqual(Object.keys(messages).sort(), keys, language);
    for (const key of keys) {
      assert.match(messages[key], /\S/, language + '.' + key);
      assert.equal(Object.hasOwn(descriptions[language], key), false, key);
    }
  }
});

test('dynamic navigation and contact feedback keys resolve in both languages', () => {
  const labels = navigation.map(({ label }) => label);
  const feedback = ['sending', 'sent', 'invalidForm', 'sendError', 'copied', 'manual'];
  for (const messages of Object.values(translations)) {
    for (const key of [...labels, ...feedback]) assert.ok(Object.hasOwn(messages, key), key);
  }
});
