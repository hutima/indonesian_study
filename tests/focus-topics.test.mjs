import test from 'node:test';
import assert from 'node:assert/strict';
import { UNITS, TEXTBOOK_UNITS, getSelectableUnits } from '../content/manifest.js';
import { FOCUS_TOPIC_IDS, resolveCustomVocabulary } from '../content/vocab/custom-focus.js';
import { SELECTION_KEY, loadLessonSelection, normalizeLessonIds, selectedUnits, selectionVocabulary, itemsForMode } from '../lesson-selection.js';
import { reviewCards } from '../vocab-review-identity.js';
import { getVocabProgressEntry, recordVocabReview } from '../progress.js';
import { retentionDeck, reviewRetention } from '../retention-deck.js';

const store = (initial = {}) => {
  const data = new Map(Object.entries(initial));
  return { getItem: key => data.get(key) ?? null, setItem: (key, value) => data.set(key, value), removeItem: key => data.delete(key) };
};

test('Struggling and Completed are independently selectable and combine in one bank', () => {
  const units = getSelectableUnits();
  const active = [FOCUS_TOPIC_IDS.active], completed = [FOCUS_TOPIC_IDS.completed];
  assert.equal(selectionVocabulary(units, active).length, 100);
  assert.equal(selectionVocabulary(units, completed).length, resolveCustomVocabulary(UNITS, 'completed').length);
  const both = normalizeLessonIds([...active, ...completed], units);
  assert.equal(selectedUnits(units, both).length, 2);
  const cards = selectionVocabulary(units, both);
  assert.equal(cards.length, 105);
  assert.equal(new Set(cards.map(card => card.id)).size, cards.length);
  assert.equal(reviewCards(cards, 'random').length, cards.length * 2);
  assert.equal(selectionVocabulary(getSelectableUnits({ limit: false }), both).length, 120);
  for (const mode of ['grammar', 'morphology', 'reading']) assert.deepEqual(itemsForMode(units, both, mode), []);
});

test('overlapping normal/focus words use one card and both original directional histories', () => {
  const units = getSelectableUnits();
  const focus = selectionVocabulary(units, [FOCUS_TOPIC_IDS.active]);
  const canonical = focus.find(card => card.form === 'mengubah');
  const lesson = UNITS.find(unit => unit.vocabulary.some(card => card.id === canonical.id));
  assert.ok(lesson);
  const selected = [lesson.id, FOCUS_TOPIC_IDS.active, FOCUS_TOPIC_IDS.completed];
  const cards = selectionVocabulary(units, selected);
  assert.equal(cards.filter(card => card.id === canonical.id).length, 1);
  assert.ok(cards.find(card => card.id === canonical.id).focusNote);
  let progress = { items: {} };
  progress = recordVocabReview(progress, canonical.id, 'know', true, 1000000, 'i2e');
  progress = recordVocabReview(progress, canonical.id, 'again', true, 1000001, 'e2i');
  const merged = cards.find(card => card.id === canonical.id);
  for (const direction of ['i2e', 'e2i']) assert.strictEqual(getVocabProgressEntry(progress, merged.id, direction), getVocabProgressEntry(progress, canonical.id, direction));
  assert.equal(getVocabProgressEntry(progress, canonical.id, 'i2e').know, 1);
  assert.equal(getVocabProgressEntry(progress, canonical.id, 'e2i').again, 1);
});

test('lesson subsection filters do not silently remove personal vocabulary', () => {
  const units = getSelectableUnits();
  const selected = [TEXTBOOK_UNITS[0].id, FOCUS_TOPIC_IDS.active];
  const filtered = selectionVocabulary(units, selected, 'families');
  const focusIds = new Set(selectionVocabulary(units, [FOCUS_TOPIC_IDS.active]).map(card => card.id));
  assert.ok([...focusIds].every(id => filtered.some(card => card.id === id)));
  assert.ok(filtered.every(card => focusIds.has(card.id) || card.sourceRootId));
});

test('legacy dropdown selection migrates once and later topic combinations survive reload', () => {
  const units = getSelectableUnits(), fallback = [TEXTBOOK_UNITS[0].id];
  for (const deck of ['active', 'completed']) {
    const storage = store({ [SELECTION_KEY]: JSON.stringify(fallback), 'indonesian-study-vocab-deck-v1': deck });
    assert.deepEqual(loadLessonSelection(storage, units, fallback), [FOCUS_TOPIC_IDS[deck]]);
    assert.equal(storage.getItem('indonesian-study-vocab-deck-v1'), null);
    const both = [FOCUS_TOPIC_IDS.active, FOCUS_TOPIC_IDS.completed];
    storage.setItem(SELECTION_KEY, JSON.stringify(both));
    assert.deepEqual(loadLessonSelection(storage, units, fallback), both);
  }
  assert.deepEqual(loadLessonSelection(store({ [SELECTION_KEY]: '{bad json' }), units, fallback), fallback);
  assert.deepEqual(loadLessonSelection(store({ [SELECTION_KEY]: '[]' }), units, fallback), []);
});

test('retention passes and history carry across focus-only and combined topic selections', () => {
  const now = 1800000000000, units = getSelectableUnits();
  const words = selectionVocabulary(units, [FOCUS_TOPIC_IDS.active]);
  const first = retentionDeck(reviewCards(words, 'random'), { items: {} }, null, 'focus-only', true, 'random', { now, random: () => 0 });
  const passedId = first.deck.active[0];
  const reviewed = reviewRetention({ items: {} }, first.state, 'focus-only', 'know', true, now, 'random');
  const combined = reviewCards(selectionVocabulary(units, [FOCUS_TOPIC_IDS.active, FOCUS_TOPIC_IDS.completed]), 'random');
  const next = retentionDeck(combined, reviewed.progress, reviewed.state, 'combined', true, 'random', { now: now + 1, random: () => 0 });
  assert.ok(!next.deck.active.includes(passedId));
  assert.ok(getVocabProgressEntry(reviewed.progress, passedId));
});
