import assert from 'node:assert/strict';
import test from 'node:test';
import { CHARACTER_ASSETS } from '../src/characters.js';

const PARTS = ['head', 'leftPawUp', 'leftPawDown', 'rightPawUp', 'rightPawDown'];

test('the supplied characters are present and nothing else', () => {
  assert.deepEqual(Object.keys(CHARACTER_ASSETS).sort(), ['alligator', 'bear', 'penguin']);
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
