import test from 'node:test';
import assert from 'node:assert/strict';
import { UNITS } from '../content/manifest.js';
import { ACTIVE_STRUGGLE_WORDS, COMPLETED_STRUGGLE_WORDS, MAX_ACTIVE_STRUGGLE_WORDS, resolveCustomVocabulary, rankStruggleWords, strugglePriority, focusLimitEnabled, FOCUS_LIMIT_KEY } from '../content/vocab/custom-focus.js';
import { reviewCards, reviewIdentity } from '../vocab-review-identity.js';
import { getVocabProgressEntry } from '../progress.js';
import { createDeck } from '../vocab-deck.js';

const normalize = value => String(value || '')
  .toLocaleLowerCase('id')
  .normalize('NFKD')
  .replace(/[’']/g, '')
  .replace(/[^\p{L}\p{N}]+/gu, ' ')
  .trim();

test('struggling bank stays within 100 cards in each direction, including Random', () => {
  const words = resolveCustomVocabulary(UNITS);
  assert.equal(words.length, Math.min(MAX_ACTIVE_STRUGGLE_WORDS, ACTIVE_STRUGGLE_WORDS.length));
  const before = JSON.stringify(ACTIVE_STRUGGLE_WORDS);
  for (const mode of ['i2e', 'e2i', 'random']) {
    const cards = reviewCards(words, mode);
    const deck = createDeck(cards, { items: {} }, false, 0, false, Math.random, mode);
    if (mode === 'random') {
      for (const direction of ['i2e', 'e2i']) {
        const count = deck.active.filter(id => reviewIdentity(id).direction === direction).length;
        assert.equal(count, words.length, 'Random keeps both independent directions');
        assert.ok(count <= 100);
      }
    } else {
      assert.equal(deck.total, words.length);
      assert.ok(deck.total <= 100);
    }
  }
  assert.equal(JSON.stringify(ACTIVE_STRUGGLE_WORDS), before);
});

test('active cap protects runtime against excess definitions without capping Completed', () => {
  const activeLength = ACTIVE_STRUGGLE_WORDS.length;
  const completedLength = COMPLETED_STRUGGLE_WORDS.length;
  try {
    for (let n = 0; n < 101; n++) {
      const definition = { id: `id-focus-test-${n}`, form: `test ${n}`, meaning: 'test' };
      ACTIVE_STRUGGLE_WORDS.push(definition);
      COMPLETED_STRUGGLE_WORDS.push({ ...definition, id: `id-focus-completed-test-${n}` });
    }
    assert.equal(resolveCustomVocabulary(UNITS).length, 100);
    assert.equal(resolveCustomVocabulary(UNITS, 'completed').length, completedLength + 101);
  } finally {
    ACTIVE_STRUGGLE_WORDS.length = activeLength;
    COMPLETED_STRUGGLE_WORDS.length = completedLength;
  }
});

test('December retirement preserves both review directions on the original identities', () => {
  const completed = resolveCustomVocabulary(UNITS, 'completed');
  const lessons = UNITS.flatMap(unit => unit.vocabulary);
  const activeIds = new Set(resolveCustomVocabulary(UNITS).map(card => card.id));
  for (const [form, id, bank] of [
    ['ongkos', 'id-focus-ongkos', completed],
    ['bahan', 'id-focus-bahan', completed],
    ['hampir', 'id-focus-hampir', completed],
    ['jadwal', 'id-t01-v11', lessons],
    ['pengeluaran', 'id-t05-v28', lessons]
  ]) {
    assert.ok(bank.some(card => card.id === id && card.form === form), `${form} remains reviewable`);
    assert.ok(!activeIds.has(id));
    const recognition = { correct: 7, know: 7, confidenceHistory: [1, 1, 1] };
    const production = { correct: 1, know: 1, confidenceHistory: [1] };
    const progress = { items: {}, vocabDirections: { i2e: { [id]: recognition }, e2i: { [id]: production } } };
    const card = bank.find(card => card.id === id);
    for (const review of reviewCards([card], 'random')) {
      const direction = reviewIdentity(review.id).direction;
      assert.strictEqual(getVocabProgressEntry(progress, review.id), direction === 'i2e' ? recognition : production);
    }
  }
});

test('personal focus vocabulary resolves to one stable card identity per word', () => {
  const resolved = resolveCustomVocabulary(UNITS, 'active', { limit: false });
  assert.equal(resolved.length, ACTIVE_STRUGGLE_WORDS.length);
  assert.equal(new Set(resolved.map(card => card.id)).size, resolved.length);

  const lessonByForm = new Map();
  for (const card of UNITS.flatMap(unit => unit.vocabulary)) {
    const key = normalize(card.form);
    if (!lessonByForm.has(key)) lessonByForm.set(key, []);
    lessonByForm.get(key).push(card);
  }

  ACTIVE_STRUGGLE_WORDS.forEach(definition => {
    const matches = lessonByForm.get(normalize(definition.form)) || [];
    const card = resolved.find(card => normalize(card.form) === normalize(definition.form));
    if (matches.length) {
      assert.ok(matches.some(match => match.id === card.id), `${definition.form} should reuse a lesson card ID`);
      assert.equal(card.focusCanonical, true);
    } else {
      assert.ok(card.id.startsWith('id-focus-'), `${definition.form} should get a stable personal focus ID`);
      assert.equal(card.focusCanonical, false);
    }
  });
});

test('ambiguous focus forms explicitly select a canonical lesson identity', () => {
  const cards = UNITS.flatMap(unit => unit.vocabulary);
  for (const definition of [...ACTIVE_STRUGGLE_WORDS, ...COMPLETED_STRUGGLE_WORDS]) {
    const matches = cards.filter(card => normalize(card.form) === normalize(definition.form));
    if (definition.canonicalId) {
      assert.ok(matches.some(card => card.id === definition.canonicalId), `${definition.form}: canonical ID must match the form`);
    }
    if (new Set(matches.map(card => card.id)).size > 1) {
      assert.ok(definition.canonicalId || definition.preferredUnitId, `${definition.form}: disambiguate lesson identities`);
    }
  }
});

test('completed focus words remain reviewable without duplicating active or lesson cards', () => {
  const active = resolveCustomVocabulary(UNITS, 'active', { limit: false });
  const completed = resolveCustomVocabulary(UNITS, 'completed');
  const activeIds = new Set(active.map(card => card.id));
  const lessonForms = new Set(UNITS.flatMap(unit => unit.vocabulary).map(card => normalize(card.form)));
  assert.equal(completed.length, COMPLETED_STRUGGLE_WORDS.length);
  assert.equal(new Set(completed.map(card => card.id)).size, completed.length);
  for (const card of completed) {
    assert.ok(!activeIds.has(card.id), `${card.form} cannot be active and completed`);
    assert.ok(!lessonForms.has(normalize(card.form)), `${card.form} remains reviewable in its normal lesson`);
    assert.ok(card.id.startsWith('id-focus-'), `${card.form} keeps its personal focus identity`);
  }
});

test('Top 100 defaults on, persists an explicit off, and never hides full-bank identities', () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key) ?? null };
  assert.equal(focusLimitEnabled(storage), true);
  values.set(FOCUS_LIMIT_KEY, 'false');
  assert.equal(focusLimitEnabled(storage), false);
  const all = resolveCustomVocabulary(UNITS, 'active', { limit: focusLimitEnabled(storage) });
  assert.equal(all.length, ACTIVE_STRUGGLE_WORDS.length);
  assert.ok(all.length > 100);
  values.set(FOCUS_LIMIT_KEY, 'true');
  const top = resolveCustomVocabulary(UNITS, 'active', { limit: focusLimitEnabled(storage) });
  assert.deepEqual(top, all.slice(0, 100));
  assert.deepEqual(resolveCustomVocabulary(UNITS, 'completed', { limit: true }), resolveCustomVocabulary(UNITS, 'completed', { limit: false }));
});

test('common terms rank ahead of uncommon terms while everyday recall gaps get priority', () => {
  const definitions = ['peron', 'perselisihan', 'meminjamkan', 'anggota', 'menurut'].map(form => ({ form }));
  const before = [...definitions];
  const ranked = rankStruggleWords(definitions);
  assert.deepEqual(ranked.map(d => d.form), ['menurut', 'anggota', 'meminjamkan', 'perselisihan', 'peron']);
  assert.deepEqual(definitions, before, 'ranking never changes curated membership/order');
  const top = resolveCustomVocabulary(UNITS);
  for (const form of ['meminjamkan', 'membungkus', 'mengembalikan', 'sebagian besar', 'anggota', 'kebutuhan']) {
    assert.ok(top.some(card => card.form === form), `${form} is in the common-use rotation`);
  }
  const rankedAll = rankStruggleWords(ACTIVE_STRUGGLE_WORDS);
  for (let n = 1; n < rankedAll.length; n++) assert.ok(strugglePriority(rankedAll[n - 1]) <= strugglePriority(rankedAll[n]));
});
