import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { cardDirection, nextDirectionMode, normalizeDirectionMode, normalizeAssignments } from '../vocab-direction.js';
import { createDeck, reviewVocab } from '../vocab-deck.js';
import { retentionDeck, reviewRetention } from '../retention-deck.js';
import { getVocabProgressEntry, getCardStats } from '../progress.js';
import { sortReviewCards } from '../vocab-review-state.js';
import { dueBuckets } from '../vocab-charts.js';

test('direction control cycles three ways and preserves legacy selections', () => {
  assert.equal(normalizeDirectionMode(null), 'i2e');
  assert.equal(normalizeDirectionMode('e2i'), 'e2i');
  assert.deepEqual(['i2e', 'e2i', 'random'].map(nextDirectionMode), ['e2i', 'random', 'i2e']);
  const source = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
  const start = source.indexOf("directionButton.addEventListener('click'");
  const end = source.indexOf("morphDirectionButton.addEventListener", start);
  let click;
  const saved = {};
  const ctx = vm.createContext({ directionMode: 'i2e', retention: false, randomDirections: {}, VOCAB_DIRECTION_KEY: 'direction',
    nextDirectionMode, directionButton: { addEventListener: (_, fn) => { click = fn; } },
    localStorage: { setItem: (key, value) => { saved[key] = value; } },
    startVocabDeck() {}, renderProgress() {}, render() {} });
  vm.runInContext(source.slice(start, end), ctx);
  for (const expected of ['e2i', 'random', 'i2e']) { click(); assert.equal(saved.direction, expected); }
});

test('random chooses both directions and survives flips, reloads and Undo', () => {
  const assignments = {};
  assert.equal(cardDirection('random', 'word-a', assignments, () => .1), 'i2e');
  assert.equal(cardDirection('random', 'word-b', assignments, () => .9), 'e2i');
  assert.equal(cardDirection('random', 'word-a', assignments, () => .9), 'i2e');
  const restored = normalizeAssignments(JSON.parse(JSON.stringify(assignments)));
  assert.deepEqual(restored, assignments);
  const direction = id => cardDirection('random', id, restored);
  const progress = { version: 1, items: {}, vocabDirections: { i2e: {}, e2i: {} } };
  const deck = createDeck([{ id: 'word-a' }, { id: 'word-b' }], progress, false);
  const first = reviewVocab(deck, progress, 'know', false, Date.now(), direction);
  const second = reviewVocab(first.deck, first.progress, 'know', false, Date.now() + 1, direction);
  assert.equal(getCardStats(second.progress, 'word-a', Date.now(), 'i2e').seen, 1);
  assert.equal(getCardStats(second.progress, 'word-b', Date.now(), 'e2i').seen, 1);
  assert.equal(getVocabProgressEntry(second.progress, 'word-a', 'e2i'), undefined);
  assert.equal(getVocabProgressEntry(second.progress, 'word-b', 'i2e'), undefined);
  assert.equal(getVocabProgressEntry(first.progress, 'word-b', 'e2i'), undefined, 'Undo snapshot remains unchanged');
});

test('random spaced scheduling, chart and list read each selected direction', () => {
  const now = Date.now(), cards = [{ id: 'word-a', form: 'ada' }, { id: 'word-b', form: 'baca' }];
  const state = { items: {}, vocabDirections: { i2e: { 'word-a': { know: 1, correct: 1, last: now, dueAt: now + 86400000 } }, e2i: { 'word-b': { again: 1, wrong: 1, last: now + 1, dueAt: 0 } } } };
  const direction = id => id === 'word-a' ? 'i2e' : 'e2i';
  assert.deepEqual(createDeck(cards, state, true, now, false, Math.random, direction).active, ['word-b']);
  assert.equal(dueBuckets(cards, state, now, direction)[0], 1);
  assert.deepEqual(sortReviewCards(cards, state, direction).map(c => c.id), ['word-b', 'word-a']);
});

test('random retention writes real directional reviews and five-day exclusions', () => {
  const now = Date.now(), progress = { items: {} }, cards = [{ id: 'word-a' }, { id: 'word-b' }];
  const direction = id => id === 'word-a' ? 'i2e' : 'e2i';
  const initial = retentionDeck(cards, progress, null, 'random', true, direction, { now, random: () => 0 });
  const result = reviewRetention(progress, initial.state, 'random', 'know', true, now, direction);
  assert.equal(getCardStats(result.progress, 'word-a', now, 'i2e').seen, 1);
  assert.equal(result.state.passedAt[JSON.stringify(['i2e', 'word-a'])], now);
  assert.deepEqual(retentionDeck(cards, result.progress, result.state, 'other', true, 'i2e', { now }).deck.active, ['word-b']);
});
