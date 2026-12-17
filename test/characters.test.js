import assert from 'node:assert/strict';
import test from 'node:test';
import { CHARACTER_ASSETS } from '../src/characters.js';

const PARTS = ['head', 'leftPawUp', 'leftPawDown', 'rightPawUp', 'rightPawDown'];
const EXPECTED = ['alligator', 'batman', 'bear', 'giants', 'goblin', 'optimus', 'penguin', 'spiderman'];

test('the supplied characters are present and nothing else', () => {
  assert.deepEqual(Object.keys(CHARACTER_ASSETS).sort(), EXPECTED);
});

test('each character is labelled for the Settings list', () => {
  for (const [key, parts] of Object.entries(CHARACTER_ASSETS)) {
    assert.ok(parts.name?.trim().length > 0, key);
  }
});

test('each character supplies all five stage parts', () => {
  for (const [key, parts] of Object.entries(CHARACTER_ASSETS)) {
    for (const part of PARTS) {
      assert.ok(parts[part]?.trim().length > 0, `${key}.${part}`);
    }
  }
});

test('each character keeps the mouth and eye hooks the widget animates', () => {
  for (const [key, parts] of Object.entries(CHARACTER_ASSETS)) {
    assert.match(parts.head, /id="mouthIdle"/, key);
    assert.match(parts.head, /id="mouthExcited"/, key);
    assert.match(parts.head, /class="char-eyes"/, key);
  }
});

test('no character pulls in a remote or stylesheet dependency', () => {
  // The widget must render offline and without font downloads.
  for (const [key, parts] of Object.entries(CHARACTER_ASSETS)) {
    for (const part of PARTS) {
      assert.doesNotMatch(parts[part], /https?:\/\//, `${key}.${part}`);
      assert.doesNotMatch(parts[part], /<style|<script|<image\b/i, `${key}.${part}`);
    }
  }
});

test('every character defines unique element ids', () => {
  // Duplicate gradient or clip ids make the first match win, so later characters render wrong.
  const seen = new Map();
  for (const [key, parts] of Object.entries(CHARACTER_ASSETS)) {
    const ids = [...parts.head.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
    for (const id of ids) {
      // mouthIdle and mouthExcited are contract hooks re-created per character, never live together.
      if (id === 'mouthIdle' || id === 'mouthExcited') continue;
      assert.equal(seen.has(id), false, `${id} is reused by ${seen.get(id)} and ${key}`);
      seen.set(id, key);
    }
  }
});
