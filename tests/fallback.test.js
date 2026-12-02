import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pickFallbackVerse } from '../assets/core.js';
import { FALLBACK_VERSES } from '../assets/fallback-verses.js';
import { REFERENCES, validateVerses } from '../scripts/fallback-verses.mjs';

test('bundled fallback verses are valid and match the reference list', () => {
  validateVerses(FALLBACK_VERSES);
  assert.equal(FALLBACK_VERSES.length, REFERENCES.length);
  assert.equal(FALLBACK_VERSES[0].reference, 'John 3:16');
});

test('daily fallback is stable within a local day and changes the next day', () => {
  const morning = pickFallbackVerse(FALLBACK_VERSES, 'daily', { now: new Date(2026, 11, 2, 7, 0) });
  const evening = pickFallbackVerse(FALLBACK_VERSES, 'daily', { now: new Date(2026, 11, 2, 23, 59) });
  const tomorrow = pickFallbackVerse(FALLBACK_VERSES, 'daily', { now: new Date(2026, 11, 3, 7, 0) });
  assert.equal(morning, evening);
  assert.notEqual(morning, tomorrow);
});

test('random fallback uses the random source and stays in range', () => {
  assert.equal(pickFallbackVerse(FALLBACK_VERSES, 'random', { random: () => 0 }), FALLBACK_VERSES[0]);
  assert.equal(pickFallbackVerse(FALLBACK_VERSES, 'random', { random: () => 0.999999 }), FALLBACK_VERSES.at(-1));
  assert.equal(pickFallbackVerse(FALLBACK_VERSES, 'random', { random: () => 1 }), FALLBACK_VERSES.at(-1));
});

test('returns null for an empty list', () => {
  assert.equal(pickFallbackVerse([], 'daily'), null);
});
