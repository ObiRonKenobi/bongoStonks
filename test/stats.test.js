import test from 'node:test';
import assert from 'node:assert/strict';
import { Stats } from '../src/stats.js';

test('both paws count as two drum hits but only one stroke', () => {
  const stats = new Stats();
  assert.deepEqual(stats.hit('both', 0), { hits: 2, combo: 1, wpm: 0 });
  assert.deepEqual(stats.hit('right', 1000), { hits: 3, combo: 2, wpm: 24 });
  assert.equal(stats.read(2600).combo, 0);
  assert.equal(stats.hit('left', 2800).combo, 1);
  assert.deepEqual(stats.read(13000), { hits: 4, combo: 0, wpm: 0 });
});
