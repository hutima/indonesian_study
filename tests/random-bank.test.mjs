import test from 'node:test';
import assert from 'node:assert/strict';
import { reviewCards, reviewIdentity } from '../vocab-review-identity.js';
import { createDeck, reviewVocab } from '../vocab-deck.js';
import { getCardStats, getVocabProgressEntry } from '../progress.js';
import { retentionDeck, reviewRetention, normalizeRetention } from '../retention-deck.js';
import { advanceVocabScheduling, returnVocabToDue, sortReviewCards } from '../vocab-review-state.js';
import { dueBuckets } from '../vocab-charts.js';

const entry = (last, dueAt) => ({ correct: 1, know: 1, wrong: 0, first: last, last, dueAt, confidenceHistory: [1] });

test('Random includes all 69 unpracticed reverse cards plus every due recognition card', () => {
  const now = Date.now(), remaining = 17;
  const words = Array.from({ length: 69 }, (_, i) => ({ id: 'word-' + i, form: 'kata-' + i, meaning: 'word-' + i }));
  const progress = { items: {}, vocabDirections: { i2e: Object.fromEntries(words.map((card, i) => [card.id, entry(now - 1000, i < remaining ? 0 : now + 86400000)])), e2i: {} } };
  const cards = reviewCards(words, 'random');
  assert.equal(cards.length, 138);
  const deck = createDeck(cards, progress, true, now, true, () => .3, 'random');
  assert.equal(deck.total, 69 + remaining);
  assert.equal(deck.active.filter(id => reviewIdentity(id).direction === 'e2i').length, 69);
  assert.equal(deck.active.filter(id => reviewIdentity(id).direction === 'i2e').length, remaining);
  assert.equal(dueBuckets(cards, progress, now, 'random')[0], deck.total);
  assert.equal(new Set(deck.active).size, deck.total);
  assert.strictEqual(reviewCards(words, 'i2e'), words, 'fixed directions preserve the original word bank');
});

test('both directions of one word are independent queue entries with canonical progress IDs', () => {
  const now = Date.now(), words = [{ id: 'kata', form: 'kata', meaning: 'word' }];
  const cards = reviewCards(words, 'random'), original = { items: {} };
  const start = createDeck(cards, original, true, now, false, Math.random, 'random');
  assert.deepEqual(start.active, ['kata::i2e', 'kata::e2i']);
  const first = reviewVocab(start, original, 'know', true, now, 'random');
  assert.deepEqual(first.deck.active, ['kata::e2i']);
  assert.equal(getCardStats(first.progress, 'kata::i2e', now, 'random').seen, 1);
  assert.equal(getCardStats(first.progress, 'kata::e2i', now, 'random').seen, 0);
  assert.deepEqual(Object.keys(first.progress.vocabDirections.i2e), ['kata']);
  const second = reviewVocab(first.deck, first.progress, 'know', true, now + 1, 'random');
  assert.deepEqual(Object.keys(second.progress.vocabDirections.e2i), ['kata']);
  assert.equal(second.deck.completed, 2);
  assert.deepEqual(start.active, ['kata::i2e', 'kata::e2i'], 'Undo can restore the original directional queue');
  assert.equal(getVocabProgressEntry(first.progress, 'kata', 'e2i'), undefined, 'Undo restores the ungraded reverse history');
});

test('Hard retries the same direction and Uncertain schedules only that direction', () => {
  const now = Date.now(), cards = reviewCards([{ id: 'kata' }], 'random');
  const start = createDeck(cards, { items: {} }, true, now);
  const hard = reviewVocab(start, { items: {} }, 'again', true, now, 'random');
  assert.deepEqual(hard.deck.active, ['kata::e2i']);
  assert.deepEqual(hard.deck.middle, ['kata::i2e']);
  assert.equal(getCardStats(hard.progress, 'kata', now, 'i2e').hard, 1);
  assert.equal(getCardStats(hard.progress, 'kata', now, 'e2i').seen, 0);
  const unsure = reviewVocab(hard.deck, hard.progress, 'unsure', true, now, 'random');
  assert.deepEqual(unsure.deck.active, ['kata::i2e']);
  assert.ok(getCardStats(unsure.progress, 'kata', now, 'e2i').dueAt > now);
});

test('legacy recognition history does not populate the unpracticed reverse direction', () => {
  const now = Date.now(), state = { items: { kata: entry(now, now + 86400000) } };
  const cards = reviewCards([{ id: 'kata' }], 'random');
  assert.equal(getCardStats(state, 'kata::i2e', now, 'random').seen, 1);
  assert.equal(getCardStats(state, 'kata::e2i', now, 'random').seen, 0);
  assert.deepEqual(createDeck(cards, state, true, now, false, Math.random, 'random').active, ['kata::e2i']);
});

test('mixed retention preserves both directions through reload and rests only the passed direction', () => {
  const now = Date.now(), words = [{ id: 'kata' }], cards = reviewCards(words, 'random');
  const initial = retentionDeck(cards, { items: {} }, null, 'random-both-v2', true, 'random', { now, random: () => 0 });
  assert.deepEqual(initial.deck.active, ['kata::i2e', 'kata::e2i']);
  const result = reviewRetention({ items: {} }, initial.state, 'random-both-v2', 'know', true, now, 'random');
  assert.equal(result.state.passedAt[JSON.stringify(['i2e', 'kata'])], now);
  const restored = normalizeRetention(JSON.parse(JSON.stringify(result.state)), now);
  const resumed = retentionDeck(cards, result.progress, restored, 'random-both-v2', true, 'random', { now });
  assert.deepEqual(resumed.deck.active, ['kata::e2i']);
  const newBatch = retentionDeck(cards, result.progress, restored, 'another-selection', true, 'random', { now });
  assert.deepEqual(newBatch.deck.active, ['kata::e2i']);
  const reverseFixed = retentionDeck(words, result.progress, restored, 'fixed-reverse', true, 'e2i', { now });
  assert.deepEqual(reverseFixed.deck.active, ['kata']);
});

test('fast-forward, return-to-due and last-seen sorting keep each direction separate', () => {
  const now = Date.now(), day = 86400000, cards = reviewCards([{ id: 'kata', form: 'kata', meaning: 'word' }], 'random');
  const original = { items: {}, vocabDirections: { i2e: { kata: entry(now - 100, now + 3 * day) }, e2i: { kata: entry(now, now + 5 * day) } } };
  const shifted = advanceVocabScheduling(original, cards, day, now, 'random');
  assert.equal(shifted.vocabDirections.i2e.kata.dueAt, now + 2 * day);
  assert.equal(shifted.vocabDirections.e2i.kata.dueAt, now + 4 * day);
  assert.deepEqual(Object.keys(shifted.vocabDirections.i2e), ['kata']);
  const returned = returnVocabToDue(shifted, 'kata::e2i', now, 'random');
  assert.equal(returned.vocabDirections.e2i.kata.dueAt, now);
  assert.equal(returned.vocabDirections.i2e.kata.dueAt, now + 2 * day);
  assert.deepEqual(sortReviewCards(cards, returned, 'random').map(c => c.id), ['kata::e2i', 'kata::i2e']);
  assert.equal(original.vocabDirections.e2i.kata.dueAt, now + 5 * day);
});
